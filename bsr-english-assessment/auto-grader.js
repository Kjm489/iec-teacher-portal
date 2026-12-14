'use strict';

/*
 * BSR Automated Placement Engine 2.1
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


    return {
        gradeWriting
    };

})();
