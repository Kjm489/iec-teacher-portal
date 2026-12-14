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

const names = ['Listening', 'Reading', 'Writing'];

const mins = [30, 35, 40];

const scores = [null, null, null];

const done = [false, false, false];

const answers = [{}, {}, {}];

const deadlines = [0, 0, 0];

const plays = [0, 0, 0, 0, 0];

let current = 0;
let timer;
let identity;

// =====================================================
// MODULE 2 — SPEAKING
// =====================================================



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

        if (i === 2) {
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

    if (i === 0 || i === 1) {

        (i === 0 ? listening : reading).forEach(
            ([title, passage, qs], p) => {

                const f = el('fieldset');

                f.append(
                    el('legend', title)
                );

                // Reading passage

                if (i === 1) {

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


    if (i === 0 || i === 1) {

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

    if (i === 0 || i === 1) {
        open(i + 1);
    } else {
        open(i);
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// =====================================================
// ASSESSOR MARKING RUBRICS
// =====================================================





// =====================================================
// SPEAKING AND WRITING ASSESSOR MARKING
// =====================================================


// AUTOMATED PLACEMENT ENGINE 2.0

const automatedResults = {};



function mark(i) {

    const m = $('marking');

    m.hidden = false;

    m.replaceChildren(
        el('h2', 'Automated Writing Evaluation')
    );

    try {

        const result = BSRAutoGrader.gradeWriting(
            answers[2]
        );

        scores[2] = result.score;
        automatedResults[2] = result;

        m.append(
            el(
                'p',
                `Provisional Writing score: ${result.score}/25`
            )
        );

        result.tasks.forEach((task, index) => {

            m.append(
                el(
                    'h3',
                    `Writing Task ${index + 1} — ${task.words} words`
                )
            );

            task.criteria.forEach(c => {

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
        });

        m.append(
            el(
                'p',
                'Speaking will be assessed separately through a one-to-one interview.'
            )
        );

        update();

        button(
            'View online assessment report',
            () => $('reportButton').click(),
            m
        );

    } catch (error) {

        m.append(
            el('p', 'Evaluation error: ' + error.message)
        );

        button(
            'Retry Writing evaluation',
            () => mark(2),
            m
        );
    }
}

// =====================================================
// FINAL PROFICIENCY REPORT
// =====================================================

$('reportButton').onclick = () => {

    // All three online modules must be marked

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
            'Online English Assessment Report'
        ),

        el(
            'p',
            'BSR Petroleum English ESP · Online assessment 2.1'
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


    r.append(

        el(
            'h2',
            `Online assessment score: ${total}/75`
        ),

        el(
            'p',
            `Online percentage: ${(total / 75 * 100).toFixed(1)}%`
        ),

        el(
            'h3',
            'Separate Speaking Assessment'
        ),

        el(
            'p',
            'Speaking: Pending one-to-one interview /25'
        ),

        el(
            'p',
            'Combined assessment score: Pending /100'
        ),

        el(
            'p',
            'Final placement will be determined after the Speaking interview.'
        ),

        el(
            'p',
            'Writing scores use unvalidated automated indicators. Internal diagnostic only; not a proficiency certificate.'
        ),

        el(
            'p',
            'Generated by BSR Placement Engine 2.1'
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
