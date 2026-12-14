'use strict';

/*
 * BSR Automated Placement Engine 2.0
 * Provisional diagnostic scoring.
 * No API key or paid inference service required.
 */

window.BSRAutoGrader = (() => {

    const clamp = (n, min, max) =>
        Math.max(min, Math.min(max, n));

    const words = text =>
        (text.toLowerCase().match(/[a-z]+(?:'[a-z]+)?/g) || []);

    const sentences = text =>
        text.split(/[.!?]+/).filter(x => x.trim());

    function metrics(text) {

        const tokens = words(text);
        const count = tokens.length;
        const unique = new Set(tokens).size;

        const diversity = unique / Math.max(1, count);

        const advanced = tokens.filter(
            w => w.length >= 7
        ).length / Math.max(1, count);

        const connectors = (
            text.match(
                /\b(because|however|therefore|although|furthermore|moreover|while|consequently|firstly|finally|for example|in addition|as a result)\b/gi
            ) || []
        ).length;

        const sentenceCount = sentences(text).length;

        const repetition = tokens.filter(
            (w, i) => i > 0 && w === tokens[i - 1]
        ).length;

        return {
            count,
            unique,
            diversity,
            advanced,
            connectors,
            sentenceCount,
            repetition
        };
    }

    function coverage(text, groups) {

        const lower = text.toLowerCase();

        return groups.filter(group =>
            group.some(term => lower.includes(term))
        ).length / groups.length;
    }

    function gradeWritingTask(text, task) {

        const m = metrics(text);

        const max = task === 0 ? 2 : 3;

        const minimum = task === 0 ? 80 : 180;
        const maximum = task === 0 ? 120 : 250;

        const length = clamp(m.count / minimum, 0, 1);

        if (!m.count) {
            return {
                score: 0,
                words: 0,
                criteria: []
            };
        }

        const topics = task === 0 ? [
            ['monday'],
            ['cannot', "can't", 'unable', 'unavailable'],
            ['sorry', 'apolog'],
            ['another', 'reschedule', 'alternative'],
            ['materials', 'resources', 'notes']
        ] : [
            ['english', 'language'],
            ['employee', 'staff', 'worker'],
            ['organisation', 'organization', 'company', 'business'],
            ['challenge', 'difficult', 'problem'],
            ['recommend', 'should', 'suggest', 'training']
        ];

        const relevance = coverage(text, topics);

        const register = task === 0
            ? coverage(text, [
                ['dear', 'hello'],
                ['please', 'could', 'would'],
                ['regards', 'sincerely', 'thank']
            ])
            : clamp(
                (m.connectors + m.advanced * 10) / 5,
                0, 1
            );

        const lengthPenalty = m.count > maximum * 1.5
            ? 0.85 : 1;

        const indicators = [

            [
                'Task coverage',
                relevance * length
            ],

            [
                'Organisation indicators',
                clamp(
                    (m.sentenceCount / 6 +
                     m.connectors / 4) / 2,
                    0, 1
                ) * length
            ],

            [
                'Vocabulary indicators',
                clamp(
                    m.diversity * 0.7 +
                    m.advanced * 2,
                    0, 1
                ) * length
            ],

            [
                'Sentence structure indicators',
                clamp(
                    m.sentenceCount / 5 -
                    m.repetition / Math.max(1, m.count),
                    0, 1
                ) * length
            ],

            [
                'Register indicators',
                register * length
            ]
        ];

        const criteria = indicators.map(([name, value]) => ({
            name,
            score: Math.round(
                clamp(value * lengthPenalty, 0, 1) * max
            ),
            max
        }));

        return {
            score: criteria.reduce((a, c) => a + c.score, 0),
            words: m.count,
            criteria
        };
    }

    function gradeWriting(responses) {

        const tasks = [
            gradeWritingTask(responses[0] || '', 0),
            gradeWritingTask(responses[1] || '', 1)
        ];

        return {
            score: tasks.reduce((a, t) => a + t.score, 0),
            tasks
        };
    }

    let modelPromise = null;

    async function transcribe(blob, progress = () => {}) {

        if (!blob || !blob.size) {
            throw new Error('No speaking recording is available.');
        }

        progress('Preparing local speech recognition...');

        if (!modelPromise) {

            modelPromise = (async () => {

                const { pipeline, env } = await import(
                    'https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.7.2'
                );

                env.allowLocalModels = false;

                return pipeline(
                    'automatic-speech-recognition',
                    'onnx-community/whisper-tiny.en',
                    {
                        device: 'wasm',
                        dtype: 'q8',
                        progress_callback: event => {

                            if (event.status === 'progress') {

                                progress(
                                    'Downloading speech model: ' +
                                    Math.round(event.progress || 0) +
                                    '%'
                                );
                            }
                        }
                    }
                );

            })().catch(error => {
                modelPromise = null;
                throw error;
            });
        }

        const recognizer = await modelPromise;

        progress('Preparing recorded audio...');

        const AudioContext =
            window.AudioContext || window.webkitAudioContext;

        const context = new AudioContext();

        let decoded;

        try {

            decoded = await context.decodeAudioData(
                await blob.arrayBuffer()
            );

        } finally {

            await context.close();
        }

        const duration = decoded.duration;

        if (duration < 1) {
            throw new Error('Recording is too short to analyse.');
        }

        const offline = new OfflineAudioContext(
            1,
            Math.ceil(duration * 16000),
            16000
        );

        const source = offline.createBufferSource();

        source.buffer = decoded;
        source.connect(offline.destination);
        source.start();

        const rendered = await offline.startRendering();

        const audio = rendered.getChannelData(0);

        progress('Transcribing speaking response locally...');

        const result = await recognizer(audio, {
            chunk_length_s: 30,
            stride_length_s: 5,
            return_timestamps: false
        });

        return {
            transcript: result.text || '',
            duration
        };
    }

    function gradeSpeaking(transcript, duration) {

        const m = metrics(transcript);

        if (!m.count) {

            return {
                score: 0,
                transcript,
                duration,
                criteria: []
            };
        }

        const evidence = clamp(m.count / 120, 0, 1);

        const rate = m.count / Math.max(1, duration / 60);

        const topics = coverage(transcript, [
            ['work', 'department', 'responsib', 'job'],
            ['day', 'problem', 'solution', 'solve'],
            ['visitor', 'welcome', 'help', 'meeting'],
            ['english', 'language', 'communication'],
            ['technology', 'challenge', 'learn']
        ]);

        const indicators = [

            [
                'Speech production indicators',
                clamp(rate / 110, 0, 1)
            ],

            [
                'Vocabulary indicators',
                clamp(
                    m.diversity * 0.7 +
                    m.advanced * 2,
                    0, 1
                )
            ],

            [
                'Discourse organisation indicators',
                clamp(
                    (m.connectors + m.sentenceCount) / 10,
                    0, 1
                )
            ],

            [
                'Response development indicators',
                clamp(m.count / 220, 0, 1)
            ],

            [
                'Prompt coverage indicators',
                topics
            ]
        ];

        const criteria = indicators.map(([name, value]) => ({
            name,
            score: Math.round(
                clamp(value * evidence, 0, 1) * 5
            ),
            max: 5
        }));

        return {
            score: criteria.reduce((a, c) => a + c.score, 0),
            transcript,
            duration,
            words: m.count,
            wordsPerMinute: Math.round(rate),
            criteria
        };
    }

    return {
        transcribe,
        gradeSpeaking,
        gradeWriting
    };

})();
