'use strict';

const $ = id => document.getElementById(id);

const el = (tag, text) => {
    const e = document.createElement(tag);
    if (text !== undefined) e.textContent = text;
    return e;
};

// =====================================================
// MODULE 1 — LISTENING
// =====================================================

const listening = [
    [
        'Everyday communication',
        'John: What time do you usually start work, Anna? Anna: Seven thirty. John: Do you drive? Anna: No, I come by motorbike. John: Lunch together? Anna: In the company cafeteria at twelve. John: Remember your employee card.',
        [
            ['What time does Anna start work?', '7:00|7:30|8:00|8:30', 1],
            ['How does Anna travel?', 'Car|Bus|Motorbike|On foot', 2],
            ['Where will they eat?', 'Home|Restaurant|Company cafeteria|Office', 2],
            ['What time is lunch?', '11:30|12:00|12:30|13:00', 1],
            ['What should Anna bring?', 'Employee card|Laptop|Notebook|Passport', 0]
        ]
    ],
    [
        'Workplace announcement',
        'Our employee training session will take place on Wednesday in Room 203, from nine until eleven. Bring a laptop for online activities. If you cannot attend, contact Human Resources before Tuesday afternoon.',
        [
            ['Which day?', 'Monday|Tuesday|Wednesday|Thursday', 2],
            ['Which room?', '102|201|203|302', 2],
            ['How long?', 'One hour|Two hours|Three hours|Four hours', 1],
            ['What should employees bring?', 'Laptop|Report|Uniform|Photograph', 0],
            ['Who should they contact?', 'Colleagues|Security|Human Resources|Finance', 2]
        ]
    ],
    [
        'Telephone conversation',
        'Customer: I am calling about a delivery expected on Wednesday. Employee: I have checked the system. A transport problem has delayed your order. Customer: When will it arrive? Employee: Friday morning. Customer: Could you confirm that in writing? Employee: Certainly, I will send a confirmation email this afternoon.',
        [
            ['Why is the customer calling?', 'Cancel an order|Ask about a delivery|Request a refund|Change an address', 1],
            ['Original delivery day?', 'Tuesday|Wednesday|Thursday|Friday', 1],
            ['Cause of delay?', 'Payment|Transport|Documentation|Staff shortage', 1],
            ['New delivery time?', 'Thursday morning|Thursday afternoon|Friday morning|Friday afternoon', 2],
            ['What will the employee do?', 'Cancel order|Contact supplier|Send confirmation email|Arrange refund', 2]
        ]
    ],
    [
        'Business meeting',
        'The purpose of this meeting is to improve internal communication. Employees report receiving conflicting information from different departments. Sarah suggests that too many communication channels are being used. The manager proposes a central communication platform. David is concerned about how easily employees will adapt and suggests additional training. The manager agrees to begin with a pilot programme in two departments.',
        [
            ['Main purpose?', 'Reduce salaries|Improve communication|Recruit employees|Introduce products', 1],
            ['Identified problem?', 'Conflicting information|Refusal to attend|Lack of qualifications|High prices', 0],
            ['Proposed solution?', 'Daily meetings|Central communication platform|Printed documents|Longer hours', 1],
            ['David’s concern?', 'Equipment costs|Internet quality|Employee adaptation|Meeting length', 2],
            ['Next step?', 'Cancel proposal|Pilot programme|New computers|Hire managers', 1]
        ]
    ],
    [
        'Professional development',
        'Technical expertise remains essential, but its value can be reduced when employees cannot communicate their knowledge effectively. Competent professionals may struggle to explain complex information or negotiate spontaneously. Language training should extend beyond grammar exercises and reflect authentic workplace demands. Mistakes, accompanied by constructive feedback, provide opportunities for improvement. Ultimately, effectiveness should be evaluated through measurable improvements in professional communication, rather than attendance or examination results alone.',
        [
            ['Central argument?', 'Technical knowledge unnecessary|Communication complements expertise|English only|Training optional', 1],
            ['Why might competent employees struggle?', 'Lack experience|Cannot communicate knowledge effectively|Unwilling to learn|Insufficient technical training', 1],
            ['Training should focus on?', 'Grammar only|Unrelated tasks|Authentic workplace communication|Written exams only', 2],
            ['What is implied about mistakes?', 'Always penalise|Opportunities for improvement|Lack of intelligence|Always ignore', 1],
            ['How evaluate training?', 'Attendance alone|Satisfaction alone|Exam results alone|Measurable workplace improvement', 3]
        ]
    ]
];

// =====================================================
// MODULE 3 — READING
// =====================================================

const reading = [
    [
        'Workplace notice',
        'The company cafeteria is open Monday to Friday from 7:00 a.m. to 2:00 p.m. Breakfast is available until 9:00 a.m. Lunch is served from 11:30 a.m. to 1:30 p.m. Employees must show their employee cards when purchasing meals. The cafeteria is closed on Saturdays and Sundays.',
        [
            ['Opening time?', '6:00|7:00|8:00|9:00', 1],
            ['Breakfast finishes?', '8:00|9:00|10:00|11:00', 1],
            ['Lunch begins?', '10:30|11:00|11:30|12:00', 2],
            ['What must employees show?', 'Passport|Employee card|Driving licence|Receipt', 1],
            ['Open Sunday?', 'All day|Morning|Afternoon|No', 3]
        ]
    ],
    [
        'Internal email',
        'Dear Team, Our monthly department meeting will take place on Thursday, 18 March, at 9:00 a.m. in Meeting Room B. Please prepare a short update about your current work and any problems you have experienced this month. Each employee will have approximately five minutes to speak. If you cannot attend, please inform me before Wednesday afternoon. Best regards, Michael.',
        [
            ['When is the meeting?', 'Wednesday morning|Wednesday afternoon|Thursday morning|Thursday afternoon', 2],
            ['Where?', 'Room A|Room B|Cafeteria|Training centre', 1],
            ['What should employees prepare?', 'Financial report|Work update|Training presentation|Customer survey', 1],
            ['Speaking time?', 'Three minutes|Five minutes|Ten minutes|Fifteen minutes', 1],
            ['When report absence?', 'Before Tuesday morning|Before Wednesday afternoon|After Thursday morning|Before Friday afternoon', 1]
        ]
    ],
    [
        'Professional development',
        'Many companies provide professional development opportunities to help employees improve their knowledge and skills. Although some employees initially find training difficult because of their busy schedules, regular participation can improve confidence and workplace performance. Managers can support employees by providing suitable learning resources and sufficient time. Effective training should include practical activities rather than focusing entirely on theory. Regular feedback helps learners identify strengths and areas for improvement. Employees and managers share responsibility for continuous learning.',
        [
            ['Main purpose?', 'Increase hours|Improve knowledge and skills|Replace staff|Reduce communication', 1],
            ['Why is training difficult?', 'Busy schedules|Too many resources|Excessive feedback|No responsibilities', 0],
            ['How can managers help?', 'Remove training|Provide resources and time|Increase duties|Limit communication', 1],
            ['Effective training includes?', 'Theory only|Exams only|Practical activities|Reading only', 2],
            ['Who shares responsibility?', 'Employees only|Managers only|Trainers only|Employees and managers', 3]
        ]
    ],
    [
        'International workplaces',
        'International organisations depend on employees who communicate across linguistic and cultural boundaries. Although English frequently serves as a common working language, successful communication requires more than grammatical accuracy. Employees must adapt their language according to their audience, clarify misunderstandings and present information logically. A technically accurate explanation may be ineffective if the listener cannot understand the terminology. Some employees prefer direct feedback, while others consider an indirect approach more respectful. Communication training aims to develop practical abilities through presentations, negotiations and collaborative problem-solving.',
        [
            ['Main argument?', 'Grammar alone matters|Linguistic and interpersonal abilities matter|Avoid cultural differences|Never use terminology', 1],
            ['Why might an accurate explanation fail?', 'Listener may not understand|Speaker too experienced|Information too short|English is used', 0],
            ['Example of cultural difference?', 'Hours|Salaries|Feedback preferences|Qualifications', 2],
            ['Adapt language means?', 'Translate every sentence|Adjust to audience|Avoid all professional vocabulary|Speak faster', 1],
            ['Training outcome?', 'Memorise rules|Practical communication|Eliminate cultural differences|Replace technical training', 1]
        ]
    ],
    [
        'Evaluating language programmes',
        'Organisations introduce language programmes in response to international collaboration. Effectiveness depends on whether objectives reflect actual communicative demands. A general proficiency assessment provides baseline information but is not a comprehensive indicator of professional communicative competence. An employee who performs well in a conventional examination may struggle to interpret complex instructions or communicate under pressure. Conversely, employees with modest grammatical knowledge may communicate effectively through strategic clarification and contextual awareness. Programme designers should distinguish general linguistic proficiency from context-specific performance. Successful programmes combine diagnostic assessment, differentiated instruction and ongoing evaluation of transfer into professional contexts.',
        [
            ['Primary argument?', 'Abolish general exams|Combine proficiency assessment and context-specific development|Technical knowledge matters more|Identical training for all', 1],
            ['Limitation of exams?', 'Cannot assess grammar|Unsuitable for adults|May not reflect professional communication|Always underestimate ability', 2],
            ['Conversely indicates?', 'Sequence|Contrast|Similar example|Conclusion', 1],
            ['Differentiated instruction should?', 'Reflect individual needs|Only serve advanced learners|Eliminate workplace activities|Replace diagnosis', 0],
            ['Author’s position?', 'Exam guarantees competence|Experience makes training unnecessary|General proficiency useful but insufficient|Grammar tests only', 2]
        ]
    ]
];

// =====================================================
// EXAMINATION CONFIGURATION
// =====================================================

const names = [
    'Listening',
    'Speaking',
    'Reading',
    'Writing'
];

const mins = [30, 15, 35, 40];

const scores = [null, null, null, null];

const done = [false, false, false, false];

const answers = [{}, {}, {}, {}];

const deadlines = [0, 0, 0, 0];

const plays = [0, 0, 0, 0, 0];

let current = 0;
let timer;
let identity;
let recording;
let stream;
let recorder;
let recordingUrl = null;
let recordingPending = false;

// =====================================================
// MODULE 2 — SPEAKING
// =====================================================

const prompts = [
    'Introduce yourself, describe your department, responsibilities and use of English.',

    'Describe a typical working day, a workplace problem and how you solved it.',

    'Role-play with the assessor: welcome an international visitor whose host is unavailable, clarify their needs and offer a solution.',

    'Discuss the importance of English at work, communication challenges and whether technology can replace language learning.'
];

// =====================================================
// MODULE 4 — WRITING
// =====================================================

const writing = [
    'Write an email to a training coordinator explaining why you cannot attend next Monday, apologising, asking for another session and requesting materials. 80–120 words.',

    'Discuss how English proficiency benefits employees and organisations, challenges of learning and your recommendations. 180–250 words.'
];

// =====================================================
// BUTTON AND NAVIGATION FUNCTIONS
// =====================================================

function button(text, fn, parent) {
    const b = el('button', text);

    b.type = 'button';
    b.onclick = fn;

    parent.append(b);

    return b;
}

function update() {
    $('nav').replaceChildren();

    names.forEach((n, i) => {
        const b = button(
            `${i + 1}. ${n}${done[i] ? ' ✓' : ''}`,
            () => open(i),
            $('nav')
        );

        b.classList.toggle('active', i === current);

        b.disabled =
            gradingInProgress ||
            (i > 0 && scores[i - 1] === null);
    });

    $('reportButton').disabled =
        !scores.every(x => x !== null);
}

// =====================================================
// CANDIDATE REGISTRATION
// =====================================================

$('start').onclick = () => {

    if (
        !$('name').value.trim() ||
        !$('cid').value.trim()
    ) {
        alert('Enter candidate name and assessment ID.');
        return;
    }

    identity = Object.fromEntries(
        ['name', 'cid', 'dept', 'assessor'].map(
            k => [k, $(k).value.trim()]
        )
    );

    $('identity').hidden = true;
    $('workspace').hidden = false;

    open(0);
};

// =====================================================
// OPEN EXAMINATION MODULE
// =====================================================

function open(i) {

    if (gradingInProgress) {
        return;
    }


    if (recordingPending) {
        alert('Stop the recording and wait for audio processing.');
        return;
    }

    clearInterval(timer);

    speechSynthesis.cancel();

    current = i;

    update();

    const m = $('module');

    m.replaceChildren(
        el(
            'h2',
            `${i + 1}. ${names[i]} · ${mins[i]} minutes`
        )
    );

    $('marking').hidden = true;

    if (done[i]) {

        m.append(
            el('p', 'Module submitted.')
        );

        if (i === 1 || i === 3) {
            mark(i);
        }

        return;
    }

    // Countdown timer

    if (!deadlines[i]) {
        deadlines[i] =
            Date.now() + mins[i] * 60000;
    }

    const tick = () => {

        const t = Math.max(
            0,
            Math.ceil(
                (deadlines[i] - Date.now()) / 1000
            )
        );

        $('status').textContent =
            `Time remaining: ${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`;

        if (!t) {
            finish(i);
        }
    };

    timer = setInterval(tick, 500);

    // =================================================
    // LISTENING AND READING MODULES
    // =================================================

    if (i === 0 || i === 2) {

        (i === 0 ? listening : reading).forEach(
            ([title, passage, qs], p) => {

                const f = el('fieldset');

                f.append(
                    el('legend', title)
                );

                // Reading passage

                if (i === 2) {

                    f.append(
                        el('p', passage)
                    );

                } else {

                    // Listening audio playback

                    const b = button(
                        `Play recording (${2 - plays[p]} remaining)`,

                        () => {

                            if (
                                plays[p] >= 2 ||
                                speechSynthesis.speaking
                            ) {
                                return;
                            }

                            const u =
                                new SpeechSynthesisUtterance(
                                    passage
                                );

                            u.lang = 'en-GB';

                            u.rate = 0.85 + p * 0.035;

                            plays[p]++;

                            b.textContent =
                                `Play recording (${2 - plays[p]} remaining)`;

                            b.disabled = plays[p] >= 2;

                            speechSynthesis.speak(u);
                        },

                        f
                    );

                    b.disabled = plays[p] >= 2;
                }

                // Multiple-choice questions

                qs.forEach(([q, opts], j) => {

                    const k = p * 5 + j;

                    f.append(
                        el('h3', `${k + 1}. ${q}`)
                    );

                    opts.split('|').forEach((o, v) => {

                        const l = el('label');

                        const r = el('input');

                        r.type = 'radio';

                        r.name = `q${k}`;

                        r.checked =
                            answers[i][k] === v;

                        r.onchange = () => {
                            answers[i][k] = v;
                        };

                        l.append(
                            r,
                            document.createTextNode(' ' + o)
                        );

                        f.append(l);
                    });
                });

                m.append(f);
            }
        );

    // =================================================
    // SPEAKING MODULE
    // =================================================

    } else if (i === 1) {

        m.append(
            el(
                'p',
                'Record your spoken responses to all four prompts. Recording requires consent and is necessary for automated speaking evaluation.'
            )
        );

        prompts.forEach((p, j) => {

            m.append(
                el('p', `${j + 1}. ${p}`)
            );
        });


        const panel = el('div');
        panel.className = 'recording-panel';

        panel.append(el('h3', 'Interview recording'));

        const consent = el('input');
        consent.type = 'checkbox';
        consent.id = 'speaking-consent';
        consent.checked = Boolean(recording);

        const l = el('label');
        l.className = 'recording-consent';
        l.htmlFor = consent.id;

        l.append(
            consent,
            document.createTextNode(
                'Candidate consents to local recording'
            )
        );

        panel.append(l);

        const controls = el('div');
        controls.className = 'recording-controls';
        panel.append(controls);

        const status = el(
            'p',
            'Select the consent checkbox to enable recording.'
        );

        status.className = 'recording-status';
        status.setAttribute('role', 'status');
        status.setAttribute('aria-live', 'polite');

        panel.append(status);

        const preview = el('div');
        preview.className = 'recording-preview';
        panel.append(preview);

        let busy = false;

        const supported = Boolean(
            window.isSecureContext &&
            navigator.mediaDevices?.getUserMedia &&
            window.MediaRecorder
        );

        function setStatus(message, state = 'idle') {
            status.textContent = message;
            status.dataset.state = state;
        }

        function refreshControls() {
            const active = recorder?.state === 'recording';

            start.disabled =
                !supported ||
                !consent.checked ||
                busy ||
                active ||
                done[1];

            stop.disabled = !active || busy;

            consent.disabled = busy || active;

            start.textContent = recording
                ? 'Record again'
                : 'Start microphone recording';
        }

        function showRecording() {
            preview.replaceChildren();

            if (!recording || !recording.size) {
                return;
            }

            if (recordingUrl) {
                URL.revokeObjectURL(recordingUrl);
            }

            recordingUrl = URL.createObjectURL(recording);

            const audio = el('audio');
            audio.controls = true;
            audio.preload = 'metadata';
            audio.src = recordingUrl;

            const download = el('a', 'Download audio recording');

            download.className = 'recording-download';
            download.href = recordingUrl;

            const extension =
                recording.type.includes('ogg') ? 'ogg' :
                recording.type.includes('mp4') ? 'm4a' :
                'webm';

            download.download =
                `speaking-${Date.now()}.${extension}`;

            preview.append(
                el('h4', 'Recording preview'),
                audio,
                download
            );

            setStatus(
                'Recording completed. Listen to or download the audio.',
                'success'
            );
        }

        const start = button(
            'Start microphone recording',
            async () => {
                if (!consent.checked || busy || done[1]) {
                    return;
                }

                if (
                    recording &&
                    !confirm('Replace the existing recording?')
                ) {
                    return;
                }

                busy = true;
                refreshControls();

                setStatus('Requesting microphone permission...');

                let localStream;

                try {
                    localStream =
                        await navigator.mediaDevices.getUserMedia({
                            audio: true
                        });

                    if (
                        current !== 1 ||
                        done[1] ||
                        !panel.isConnected
                    ) {
                        localStream.getTracks().forEach(
                            t => t.stop()
                        );
                        return;
                    }

                    const formats = [
                        'audio/webm;codecs=opus',
                        'audio/ogg;codecs=opus',
                        'audio/mp4',
                        'audio/webm',
                        'audio/ogg'
                    ];

                    const mimeType = formats.find(
                        type => MediaRecorder.isTypeSupported(type)
                    );

                    const localRecorder = mimeType
                        ? new MediaRecorder(localStream, { mimeType })
                        : new MediaRecorder(localStream);

                    const localChunks = [];

                    recorder = localRecorder;
                    stream = localStream;

                    localRecorder.ondataavailable = event => {
                        if (event.data.size > 0) {
                            localChunks.push(event.data);
                        }
                    };

                    localRecorder.onstop = () => {
                        localStream.getTracks().forEach(
                            track => track.stop()
                        );

                        const result = new Blob(localChunks, {
                            type: localRecorder.mimeType ||
                                localChunks[0]?.type ||
                                'audio/webm'
                        });

                        if (result.size > 0) {
                            recording = result;
                        }

                        recorder = null;
                        stream = null;
                        recordingPending = false;
                        busy = false;

                        if (current === 1 && done[1]) {
                            open(1);
                        } else if (
                            current === 1 &&
                            panel.isConnected
                        ) {
                            if (result.size > 0) {
                                showRecording();
                            } else {
                                setStatus(
                                    'No audio was captured. Please try again.',
                                    'error'
                                );
                            }

                            refreshControls();
                        }
                    };

                    localRecorder.onerror = () => {
                        setStatus(
                            'Recording failed. Check your microphone.',
                            'error'
                        );

                        if (localRecorder.state !== 'inactive') {
                            localRecorder.stop();
                        } else {
                            localStream.getTracks().forEach(
                                t => t.stop()
                            );
                            recordingPending = false;
                            recorder = null;
                            stream = null;
                            busy = false;
                            refreshControls();
                        }
                    };

                    localRecorder.start(1000);
                    recordingPending = true;

                    preview.replaceChildren();

                    setStatus(
                        'Recording in progress — microphone active.',
                        'recording'
                    );

                } catch (error) {
                    localStream?.getTracks().forEach(
                        track => track.stop()
                    );

                    recorder = null;
                    stream = null;
                    recordingPending = false;

                    const messages = {
                        NotAllowedError:
                            'Microphone permission denied. Allow microphone access in your browser and macOS settings.',
                        NotFoundError:
                            'No microphone was detected.',
                        NotReadableError:
                            'Microphone unavailable or in use by another application.',
                        SecurityError:
                            'Microphone access is blocked by browser security settings.'
                    };

                    setStatus(
                        messages[error.name] ||
                        'Microphone error: ' + error.message,
                        'error'
                    );

                } finally {
                    busy = false;
                    refreshControls();
                }
            },
            controls
        );

        const stop = button(
            'Stop recording',
            () => {
                if (recorder?.state === 'recording') {
                    busy = true;
                    setStatus('Finalizing audio recording...');
                    recorder.stop();
                    refreshControls();
                }
            },
            controls
        );

        consent.onchange = () => {
            if (!consent.checked) {
                recording = null;

                if (recordingUrl) {
                    URL.revokeObjectURL(recordingUrl);
                    recordingUrl = null;
                }

                preview.replaceChildren();

                setStatus(
                    'Recording consent withdrawn. Local recording removed.'
                );
            } else {
                setStatus(
                    'Ready. Click Start microphone recording.'
                );
            }

            refreshControls();
        };

        if (!supported) {
            setStatus(
                'Audio recording is unavailable in this browser. Use a compatible browser with microphone access.',
                'error'
            );
        }

        m.append(panel);

        if (recording) {
            showRecording();
        }

        refreshControls();

    // =================================================
    // WRITING MODULE
    // =================================================

    } else {

        writing.forEach((p, j) => {

            const f = el('fieldset');

            f.append(
                el('legend', `Task ${j + 1}`),
                el('p', p)
            );

            const a = el('textarea');

            const c = el('p');

            a.value = answers[i][j] || '';

            const count = () => {

                answers[i][j] = a.value;

                c.textContent =
                    `Words: ${
                        a.value.trim()
                            ? a.value.trim().split(/\s+/).length
                            : 0
                    }`;
            };

            a.oninput = count;

            count();

            f.append(a, c);

            m.append(f);
        });
    }

    // Submit module

    button(

        'Submit module',

        () => {
            finish(i);
        },

        m
    );

    tick();
}

// =====================================================
// SUBMIT AND AUTOMATICALLY MARK MODULE
// =====================================================

function finish(i) {

    if (done[i]) {
        return;
    }

    clearInterval(timer);

    speechSynthesis.cancel();

    done[i] = true;

    if (i === 1 && recordingPending) {
        $('status').textContent = 'Finalizing speaking recording...';

        if (recorder?.state === 'recording') {
            recorder.stop();
        }

        return;
    }

    if (i === 0 || i === 2) {

        scores[i] = (
            i === 0 ? listening : reading
        )
            .flatMap(x => x[2])
            .reduce(
                (s, q, k) =>
                    s + (
                        answers[i][k] === q[2]
                            ? 1
                            : 0
                    ),
                0
            );
    }

    $('status').textContent = 'Submitted';

    if (i === 0 || i === 2) {
        open(i + 1);
    } else {
        open(i);
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// =====================================================
// ASSESSOR MARKING RUBRICS
// =====================================================

const criteriaS = [
    'Fluency and coherence',
    'Vocabulary',
    'Grammar',
    'Pronunciation and intelligibility',
    'Interaction'
];

const criteriaW = [
    'Task achievement',
    'Organisation',
    'Vocabulary',
    'Grammar',
    'Register'
];

// =====================================================
// SPEAKING AND WRITING ASSESSOR MARKING
// =====================================================


// AUTOMATED PLACEMENT ENGINE 2.0

const automatedResults = {};
let gradingInProgress = false;

async function mark(i) {

    const m = $('marking');

    m.hidden = false;

    m.replaceChildren(
        el('h2', 'Automated evaluation — ' + names[i]),
        el(
            'p',
            'Provisional diagnostic scoring using automated language indicators.'
        )
    );

    function displayResult(result) {

        scores[i] = result.score;

        automatedResults[i] = result;

        m.replaceChildren(
            el('h2', names[i] + ' — Evaluation completed'),
            el('p', 'Provisional automated score: ' + result.score + '/25')
        );

        function displayCriteria(criteria) {

            criteria.forEach(c => {

                m.append(
                    el('p', `${c.name}: ${c.score}/${c.max}`)
                );

                const bar = el('div');
                const fill = el('i');

                bar.className = 'bar';

                fill.style.width =
                    (c.score / c.max * 100) + '%';

                bar.append(fill);
                m.append(bar);
            });
        }

        if (i === 1) {

            displayCriteria(result.criteria);

            m.append(
                el('h3', 'Speech transcript'),
                el('p', result.transcript || '(No speech detected)'),
                el(
                    'p',
                    'Speaking indicators do not independently measure pronunciation, grammar accuracy or interaction.'
                )
            );

            if (recording) {

                const audio = el('audio');

                audio.controls = true;

                if (!recordingUrl) {
                    recordingUrl = URL.createObjectURL(recording);
                }

                audio.src = recordingUrl;
                m.append(audio);
            }

        } else {

            result.tasks.forEach((task, index) => {

                m.append(
                    el(
                        'h3',
                        `Writing task ${index + 1} — ${task.words} words`
                    )
                );

                displayCriteria(task.criteria);
            });
        }

        update();

        button(
            i === 1
                ? 'Continue to Reading'
                : 'View final assessment report',

            () => {

                if (i === 1) {

                    open(2);

                    window.scrollTo({
                        top: 0,
                        behavior: 'smooth'
                    });

                } else {

                    $('reportButton').click();
                }
            },

            m
        );
    }

    if (automatedResults[i]) {

        displayResult(automatedResults[i]);
        return;
    }

    if (gradingInProgress) {
        return;
    }

    const progress = el(
        'p',
        'Preparing automated evaluation...'
    );

    progress.className = 'recording-status';
    progress.setAttribute('role', 'status');

    m.append(progress);

    gradingInProgress = true;

    try {

        if (!window.BSRAutoGrader) {
            throw new Error('Automated grading engine failed to load.');
        }

        if (i === 1) {

            if (!recording || !recording.size) {
                throw new Error('No speaking recording was captured.');
            }

            const speech = await BSRAutoGrader.transcribe(
                recording,
                message => {
                    progress.textContent = message;
                }
            );

            if (!speech.transcript.trim()) {
                throw new Error('No intelligible speech was transcribed.');
            }

            const result = BSRAutoGrader.gradeSpeaking(
                speech.transcript,
                speech.duration
            );

            displayResult(result);

        } else {

            const result = BSRAutoGrader.gradeWriting(
                answers[3]
            );

            displayResult(result);
        }

    } catch (error) {

        progress.textContent =
            'Evaluation incomplete: ' + error.message;

        progress.dataset.state = 'error';

        button(
            'Retry automated evaluation',
            () => mark(i),
            m
        );

        if (i === 1) {

            button(
                'Return to Speaking and record again',
                () => {

                    done[1] = false;
                    scores[1] = null;

                    delete automatedResults[1];

                    deadlines[1] = 0;

                    open(1);
                },
                m
            );
        }

    } finally {

        gradingInProgress = false;
        update();
    }
}

// =====================================================
// FINAL PROFICIENCY REPORT
// =====================================================

$('reportButton').onclick = () => {

    // All four modules must be marked

    if (
        !scores.every(x => x !== null)
    ) {
        return;
    }

    const r = $('report');

    r.hidden = false;

    r.replaceChildren(

        el(
            'small',
            'INTERNATIONAL EDUCATORS CENTRE · INTERNAL PLACEMENT'
        ),

        el(
            'h1',
            'English Proficiency Report'
        ),

        el(
            'p',
            'BSR Petroleum English ESP · Automated placement 2.0'
        )
    );

    // Candidate information

    for (
        const [k, v] of Object.entries(identity)
    ) {

        r.append(
            el(
                'p',
                `${
                    ({
                        name: 'Candidate',
                        cid: 'Assessment ID',
                        dept: 'Department',
                        assessor: 'Assessor'
                    })[k]
                }: ${v || '—'}`
            )
        );
    }

    r.append(
        el(
            'p',
            'Date: ' + new Date().toLocaleDateString()
        )
    );

    // Calculate overall score

    const total = scores.reduce(
        (a, b) => a + b,
        0
    );

    // Provisional CEFR levels

    const levels = [
        'Pre-A1',
        'A1',
        'A2',
        'B1',
        'B2',
        'C1'
    ];

    // Recommended training pathways

    const courses = [
        'General English Foundation',
        'General English for Employees',
        'Pre-ESP Workplace English',
        'Petroleum English ESP – Standard',
        'Petroleum English ESP – Advanced',
        'Advanced Professional Communication'
    ];

    const k = [
        20,
        35,
        50,
        65,
        80
    ].filter(
        x => total >= x
    ).length;

    // Individual skill scores and progress bars

    names.forEach((n, i) => {

        r.append(
            el(
                'p',
                `${n}: ${scores[i]}/25`
            )
        );

        const b = el('div');

        const fill = el('i');

        b.className = 'bar';

        fill.style.width =
            scores[i] * 4 + '%';

        b.append(fill);

        r.append(b);
    });

    // Overall results

    r.append(

        el(
            'h2',
            `Overall: ${total}/100 · ${levels[k]} (provisional)`
        ),

        el(
            'p',
            'Recommended pathway: ' + courses[k]
        ),

        el(
            'p',
            total >= 50 &&
            Math.min(...scores) < 12

                ? 'Diagnostic warning: at least one skill is below 12/25.'

                : 'Automated provisional placement recommendation.'
        ),

        el(
            'p',
            'Internal diagnostic only. Speaking and Writing scores use unvalidated automated indicators. CEFR thresholds are unvalidated. This report is not a proficiency certificate.'
        ),

        el(
            'p',
            'Generated by BSR Automated Placement Engine 2.0'
        )
    );

    // Print final A4 report

    button(

        'Print one-page A4 report',

        () => window.print(),

        r
    );

    r.scrollIntoView();
};
