// ============================================
// Block 1 — Cimientos Gramaticales
// ~100 exercises covering tenses, perfect/continuous,
// modals, passive voice, and reported speech
// ============================================

(function() {
  if (!window.BlocksData) window.BlocksData = {};

  window.BlocksData['1'] = {
    id: '1',
    title: 'Grammatical Foundations',
    subtitle: 'First 6 weeks · The base of everything',
    description: 'Master all verb tenses and their precise usage. Without this foundation, advanced structures like inversions and subjunctive become impossible.',
    topics: [

      // ─────────────────────────────────────────────
      // TOPIC 1.1: Tense Review
      // ─────────────────────────────────────────────
      {
        id: 'tense-review',
        title: 'Complete Tense Review',
        description: 'Present, past, future, perfect and continuous in all their forms.',
        theory: `
          <h4>The 12 English Tenses — Overview</h4>
          <table class="theory-table">
            <tr><th>Tense</th><th>Structure</th><th>Example</th><th>Use</th></tr>
            <tr><td>Present Simple</td><td>V / V+s</td><td>She <em>works</em> here.</td><td>Habits, facts, schedules</td></tr>
            <tr><td>Present Continuous</td><td>am/is/are + V-ing</td><td>She <em>is working</em> now.</td><td>Actions happening now, temp situations</td></tr>
            <tr><td>Present Perfect</td><td>have/has + V3</td><td>She <em>has worked</em> here for years.</td><td>Past → present connection, experience</td></tr>
            <tr><td>Present Perfect Cont.</td><td>have/has been + V-ing</td><td>She <em>has been working</em> all day.</td><td>Duration up to now, recent activity</td></tr>
            <tr><td>Past Simple</td><td>V-ed / V2</td><td>She <em>worked</em> yesterday.</td><td>Completed past actions</td></tr>
            <tr><td>Past Continuous</td><td>was/were + V-ing</td><td>She <em>was working</em> when I called.</td><td>Background action, interrupted action</td></tr>
            <tr><td>Past Perfect</td><td>had + V3</td><td>She <em>had worked</em> there before.</td><td>Action before another past action</td></tr>
            <tr><td>Past Perfect Cont.</td><td>had been + V-ing</td><td>She <em>had been working</em> for hours.</td><td>Duration before a past point</td></tr>
            <tr><td>Future Simple</td><td>will + V</td><td>She <em>will work</em> tomorrow.</td><td>Predictions, spontaneous decisions</td></tr>
            <tr><td>Future Continuous</td><td>will be + V-ing</td><td>She <em>will be working</em> at 9.</td><td>Action in progress at future point</td></tr>
            <tr><td>Future Perfect</td><td>will have + V3</td><td>She <em>will have worked</em> 10 years by then.</td><td>Completed before future point</td></tr>
            <tr><td>Future Perfect Cont.</td><td>will have been + V-ing</td><td>She <em>will have been working</em> for 3 hours.</td><td>Duration up to a future point</td></tr>
          </table>

          <h4>Key distinctions for C1</h4>
          <ul>
            <li><strong>Present Simple vs Continuous:</strong> "I <em>think</em> (= believe)" vs "I <em>am thinking</em> (= considering)"</li>
            <li><strong>Past Simple vs Present Perfect:</strong> Past Simple = finished time ("yesterday"). Present Perfect = unfinished time or relevance to now.</li>
            <li><strong>State verbs</strong> (know, believe, belong, own, etc.) are NOT normally used in continuous forms.</li>
            <li><strong>Future forms:</strong> will (prediction/spontaneous), going to (plan/evidence), present continuous (arrangement), present simple (timetable).</li>
          </ul>
        `,
        exercises: [
          // --- Multiple Choice: Choose the correct tense ---
          {
            type: 'multiple-choice',
            question: 'By the time we arrive, the film _______ already.',
            options: ['will start', 'will have started', 'starts', 'has started'],
            correctIndex: 1,
            explanation: 'Future Perfect is used for an action that will be completed BEFORE another future point. "By the time" signals this.'
          },
          {
            type: 'multiple-choice',
            question: 'I _______ about this problem all morning and I still can\'t find a solution.',
            options: ['think', 'am thinking', 'have been thinking', 'thought'],
            correctIndex: 2,
            explanation: 'Present Perfect Continuous for an action that started in the past and continues to now, emphasising duration ("all morning").'
          },
          {
            type: 'multiple-choice',
            question: 'She _______ three novels so far this year.',
            options: ['wrote', 'has written', 'writes', 'is writing'],
            correctIndex: 1,
            explanation: '"So far this year" = unfinished time period → Present Perfect.'
          },
          {
            type: 'multiple-choice',
            question: 'When I walked in, they _______ about the project.',
            options: ['were discussing', 'discussed', 'have discussed', 'had been discussing'],
            correctIndex: 0,
            explanation: 'Past Continuous for an action in progress when another action interrupted it ("when I walked in").'
          },
          {
            type: 'multiple-choice',
            question: 'The train _______ at 7:45 tomorrow morning.',
            options: ['will leave', 'leaves', 'is leaving', 'will be leaving'],
            correctIndex: 1,
            explanation: 'Present Simple is used for scheduled/timetabled events in the future (trains, flights, etc.).'
          },
          {
            type: 'multiple-choice',
            question: 'I _______ to her twice this week but she hasn\'t replied.',
            options: ['write', 'am writing', 'have written', 'wrote'],
            correctIndex: 2,
            explanation: '"This week" is an unfinished time period → Present Perfect. The result (no reply) is relevant to now.'
          },
          {
            type: 'multiple-choice',
            question: 'He realised he _______ his wallet at home.',
            options: ['left', 'had left', 'has left', 'was leaving'],
            correctIndex: 1,
            explanation: 'Past Perfect for an action that happened BEFORE another past action. He left the wallet (earlier) → he realised (later).'
          },
          {
            type: 'multiple-choice',
            question: 'This time next week, I _______ on the beach in Greece.',
            options: ['lie', 'will lie', 'will be lying', 'am lying'],
            correctIndex: 2,
            explanation: 'Future Continuous for an action in progress at a specific future time ("this time next week").'
          },
          {
            type: 'multiple-choice',
            question: 'She says she _______ that book. She knows the ending.',
            options: ['reads', 'is reading', 'has read', 'had read'],
            correctIndex: 2,
            explanation: 'Present Perfect for experience/completed action with present relevance (she knows the ending NOW because she has read it).'
          },
          {
            type: 'multiple-choice',
            question: 'Water _______ at 100 degrees Celsius.',
            options: ['is boiling', 'boils', 'has boiled', 'will boil'],
            correctIndex: 1,
            explanation: 'Present Simple for scientific facts and general truths.'
          },

          // --- Fill in the blank: Conjugate correctly ---
          {
            type: 'fill-in-the-blank',
            question: 'By next December, they _______ (work) on this project for two years.',
            answer: ['will have been working'],
            hint: 'Think about duration up to a future point.',
            explanation: 'Future Perfect Continuous for duration of an activity leading up to a future time.'
          },
          {
            type: 'fill-in-the-blank',
            question: 'She _______ (study) English since she was six years old.',
            answer: ['has been studying', 'has studied'],
            hint: 'An action from the past that continues to now.',
            explanation: 'Present Perfect Continuous (emphasising duration) or Present Perfect (emphasising the fact) are both acceptable with "since".'
          },
          {
            type: 'fill-in-the-blank',
            question: 'When the police arrived, the thief _______ (already / escape).',
            answer: ['had already escaped'],
            hint: 'An action completed before another past action.',
            explanation: 'Past Perfect: the escape happened BEFORE the police arrived.'
          },
          {
            type: 'fill-in-the-blank',
            question: 'I _______ (not / see) this film before. Let\'s watch it.',
            answer: ["haven't seen", "have not seen"],
            hint: 'Experience up to now.',
            explanation: 'Present Perfect for experience (or lack of). "Before" signals a life-experience context.'
          },
          {
            type: 'fill-in-the-blank',
            question: 'Don\'t call me at 8 PM. I _______ (have) dinner then.',
            answer: ["will be having", "'ll be having"],
            hint: 'An action in progress at a specific future time.',
            explanation: 'Future Continuous for an action that will be in progress at a specific time in the future.'
          },
          {
            type: 'fill-in-the-blank',
            question: 'He _______ (read) for two hours when the lights went out.',
            answer: ['had been reading'],
            hint: 'Duration before a past event.',
            explanation: 'Past Perfect Continuous for duration of an activity up to a point in the past.'
          },
          {
            type: 'fill-in-the-blank',
            question: 'Look! It _______ (snow)! The garden is all white.',
            answer: ["is snowing", "'s snowing"],
            hint: 'Something happening right now that you can see.',
            explanation: 'Present Continuous for actions happening at the moment of speaking, especially with "Look!".'
          },
          {
            type: 'fill-in-the-blank',
            question: 'The concert _______ (start) at 8 PM tonight. We should hurry.',
            answer: ['starts'],
            hint: 'A scheduled/timetabled event.',
            explanation: 'Present Simple for fixed schedules and timetables.'
          },
          {
            type: 'fill-in-the-blank',
            question: 'By the time you finish reading this book, you _______ (learn) 500 new words.',
            answer: ['will have learned', 'will have learnt'],
            hint: 'Action completed before a future point.',
            explanation: 'Future Perfect for an action that will be completed before a specific future moment.'
          },
          {
            type: 'fill-in-the-blank',
            question: 'She _______ (always / complain) about the food here. It\'s really annoying.',
            answer: ['is always complaining', "'s always complaining"],
            hint: 'Present Continuous + always = annoying habit.',
            explanation: 'Present Continuous with "always" expresses an annoying or surprising habit.'
          },

          // --- Error Correction ---
          {
            type: 'error-correction',
            question: 'I am knowing the answer to that question.',
            answer: ['I know the answer to that question.'],
            explanation: '"Know" is a state verb and is not normally used in continuous forms. Use Present Simple: "I know".'
          },
          {
            type: 'error-correction',
            question: 'She has been to Paris last summer.',
            answer: ['She went to Paris last summer.', 'She has been to Paris.'],
            explanation: '"Last summer" is a finished time → Past Simple. Present Perfect cannot be used with finished time expressions.'
          },
          {
            type: 'error-correction',
            question: 'I have finished my homework before the teacher arrived.',
            answer: ['I had finished my homework before the teacher arrived.'],
            explanation: 'When one past action happened BEFORE another, use Past Perfect for the earlier one.'
          },
          {
            type: 'error-correction',
            question: 'When I will arrive, I will call you.',
            answer: ['When I arrive, I will call you.'],
            explanation: 'In time clauses (when, after, before, until, as soon as), use Present Simple, NOT future tenses.'
          },
          {
            type: 'error-correction',
            question: 'He is owning three houses in London.',
            answer: ['He owns three houses in London.'],
            explanation: '"Own" is a state verb → Present Simple, not continuous.'
          },
        ]
      },

      // ─────────────────────────────────────────────
      // TOPIC 1.2: Perfect & Continuous Aspect
      // ─────────────────────────────────────────────
      {
        id: 'perfect-continuous',
        title: 'Perfect & Continuous Aspect',
        description: "Distinguishing 'I've done' from 'I've been doing' — the C1 nuance.",
        theory: `
          <h4>Present Perfect vs Present Perfect Continuous</h4>
          <table class="theory-table">
            <tr><th>Present Perfect</th><th>Present Perfect Continuous</th></tr>
            <tr>
              <td>Focus on <strong>result/completion</strong></td>
              <td>Focus on <strong>activity/duration</strong></td>
            </tr>
            <tr>
              <td>"I<em>'ve read</em> the report." (= finished it)</td>
              <td>"I<em>'ve been reading</em> the report." (= still in progress or just stopped)</td>
            </tr>
            <tr>
              <td>"She<em>'s painted</em> three rooms." (= 3 completed)</td>
              <td>"She<em>'s been painting</em>." (= evidence: paint on hands)</td>
            </tr>
          </table>

          <h4>Past Perfect vs Past Perfect Continuous</h4>
          <table class="theory-table">
            <tr><th>Past Perfect</th><th>Past Perfect Continuous</th></tr>
            <tr>
              <td>Completed action before past point</td>
              <td>Duration/ongoing activity before past point</td>
            </tr>
            <tr>
              <td>"She <em>had finished</em> the work." (= done)</td>
              <td>"She <em>had been working</em> for hours." (= duration)</td>
            </tr>
          </table>

          <h4>Key C1 Tip</h4>
          <p>At C1 level, you need to choose the right aspect instinctively. The difference is often subtle:</p>
          <div class="example-sentence">"I<em>'ve cut</em> my finger." → Focus on the result (the cut).</div>
          <div class="example-sentence">"I<em>'ve been cutting</em> onions." → Focus on the activity (explains why I'm crying).</div>
          <p><strong>Remember:</strong> Some verbs don't have continuous forms (know, want, belong, etc.). With these, always use the simple perfect.</p>
        `,
        exercises: [
          {
            type: 'multiple-choice',
            question: '"You look exhausted!" — "Yes, I _______ all afternoon."',
            options: ['have run', 'have been running', 'ran', 'was running'],
            correctIndex: 1,
            explanation: 'The visible result (exhaustion) + duration ("all afternoon") → Present Perfect Continuous.'
          },
          {
            type: 'multiple-choice',
            question: 'She _______ five emails so far today.',
            options: ['has been writing', 'has written', 'wrote', 'writes'],
            correctIndex: 1,
            explanation: '"Five emails" = countable completed result → Present Perfect Simple. Continuous would focus on the activity, not the number.'
          },
          {
            type: 'multiple-choice',
            question: 'How long _______ for this company?',
            options: ['have you worked', 'have you been working', 'do you work', 'are you working'],
            correctIndex: 1,
            explanation: '"How long" + ongoing situation → Present Perfect Continuous emphasises the duration of the activity.'
          },
          {
            type: 'multiple-choice',
            question: 'I _______ this book. You can have it back.',
            options: ['have been finishing', 'have finished', 'finished', 'am finishing'],
            correctIndex: 1,
            explanation: 'The action is complete (you can have it back) → Present Perfect Simple for completed action with present result.'
          },
          {
            type: 'multiple-choice',
            question: 'They _______ for two hours before the doctor finally saw them.',
            options: ['waited', 'had waited', 'had been waiting', 'have been waiting'],
            correctIndex: 2,
            explanation: 'Duration (two hours) before a past event (the doctor saw them) → Past Perfect Continuous.'
          },
          {
            type: 'multiple-choice',
            question: 'Someone _______ my sandwich! It\'s gone!',
            options: ['has been eating', 'has eaten', 'ate', 'eats'],
            correctIndex: 1,
            explanation: 'The sandwich is gone (completed action, present result) → Present Perfect Simple.'
          },
          {
            type: 'multiple-choice',
            question: 'Your eyes are red. _______ ?',
            options: ['Did you cry', 'Have you cried', 'Have you been crying', 'Do you cry'],
            correctIndex: 2,
            explanation: 'Visible evidence (red eyes) of recent activity → Present Perfect Continuous.'
          },
          {
            type: 'multiple-choice',
            question: 'He _______ in London for three years when he decided to move.',
            options: ['lived', 'had lived', 'had been living', 'has lived'],
            correctIndex: 2,
            explanation: 'Duration (3 years) leading up to a past decision → Past Perfect Continuous.'
          },
          {
            type: 'multiple-choice',
            question: 'I _______ the report, so you can read it now.',
            options: ['have been writing', 'have written', 'wrote', 'had written'],
            correctIndex: 1,
            explanation: 'Completed action with present result (you can read it) → Present Perfect Simple.'
          },
          {
            type: 'multiple-choice',
            question: 'It _______ all day. The streets are completely flooded.',
            options: ['rained', 'has rained', 'has been raining', 'rains'],
            correctIndex: 2,
            explanation: 'Duration ("all day") + visible result (flooded streets) → Present Perfect Continuous.'
          },

          // Fill in the blank
          {
            type: 'fill-in-the-blank',
            question: 'She _______ (paint) the living room. There\'s paint all over her clothes.',
            answer: ['has been painting', "'s been painting"],
            explanation: 'Evidence of recent activity (paint on clothes) + activity focus → Present Perfect Continuous.'
          },
          {
            type: 'fill-in-the-blank',
            question: 'We _______ (visit) that museum three times already.',
            answer: ['have visited', "'ve visited"],
            explanation: 'Countable number of times (three) → Present Perfect Simple.'
          },
          {
            type: 'fill-in-the-blank',
            question: 'He _______ (try) to fix the car for hours, but it still won\'t start.',
            answer: ['has been trying', "'s been trying"],
            explanation: 'Duration (for hours) + ongoing/unfinished → Present Perfect Continuous.'
          },
          {
            type: 'fill-in-the-blank',
            question: 'By the time the ambulance arrived, the patient _______ (already / lose) a lot of blood.',
            answer: ['had already lost'],
            explanation: 'Completed action before a past point → Past Perfect Simple.'
          },
          {
            type: 'fill-in-the-blank',
            question: 'She was tired because she _______ (work) since 6 AM.',
            answer: ['had been working'],
            explanation: 'Duration leading up to a past point + reason for tiredness → Past Perfect Continuous.'
          },
        ]
      },

      // ─────────────────────────────────────────────
      // TOPIC 1.3: Modal Verbs
      // ─────────────────────────────────────────────
      {
        id: 'modal-verbs',
        title: 'Modal Verbs (Basic & Deduction)',
        description: 'must, might, could, should + have for past deduction.',
        theory: `
          <h4>Modals for Present/Future</h4>
          <table class="theory-table">
            <tr><th>Modal</th><th>Function</th><th>Example</th></tr>
            <tr><td><em>must</em></td><td>Strong obligation / deduction (certain)</td><td>"You <em>must</em> be tired." (I'm sure)</td></tr>
            <tr><td><em>can't</em></td><td>Impossibility / negative deduction</td><td>"She <em>can't</em> be at home." (I'm sure she isn't)</td></tr>
            <tr><td><em>might / may</em></td><td>Possibility (uncertain)</td><td>"He <em>might</em> come later." (maybe)</td></tr>
            <tr><td><em>could</em></td><td>Possibility / ability</td><td>"It <em>could</em> rain." (it's possible)</td></tr>
            <tr><td><em>should / ought to</em></td><td>Advice / expectation</td><td>"You <em>should</em> rest." / "She <em>should</em> be here by now."</td></tr>
          </table>

          <h4>Modals + Have + Past Participle (Past Deduction)</h4>
          <table class="theory-table">
            <tr><th>Structure</th><th>Meaning</th><th>Example</th></tr>
            <tr><td><em>must have + V3</em></td><td>Certain deduction about the past</td><td>"She <em>must have forgotten</em>." (I'm sure she forgot)</td></tr>
            <tr><td><em>can't/couldn't have + V3</em></td><td>Impossible in the past</td><td>"He <em>can't have known</em>." (impossible that he knew)</td></tr>
            <tr><td><em>might/may have + V3</em></td><td>Possible in the past</td><td>"They <em>might have left</em>." (it's possible they left)</td></tr>
            <tr><td><em>could have + V3</em></td><td>Was possible but didn't happen</td><td>"You <em>could have been</em> hurt!" (it was possible)</td></tr>
            <tr><td><em>should have + V3</em></td><td>Expected but didn't happen (regret/criticism)</td><td>"I <em>should have studied</em> harder." (but I didn't)</td></tr>
          </table>

          <h4>C1 Tip</h4>
          <p>In the Use of English, modal + have + V3 structures appear frequently in key word transformations. Master the nuances between <em>must have</em> (certainty), <em>might have</em> (possibility), and <em>should have</em> (criticism/regret).</p>
        `,
        exercises: [
          {
            type: 'multiple-choice',
            question: 'She isn\'t answering her phone. She _______ asleep.',
            options: ['must be', 'should be', 'can be', 'will be'],
            correctIndex: 0,
            explanation: '"Must be" for a strong deduction based on evidence (not answering = probably asleep).'
          },
          {
            type: 'multiple-choice',
            question: 'He _______ the email. He doesn\'t know anything about the meeting.',
            options: ['might not have received', 'mustn\'t have received', 'can\'t have received', 'shouldn\'t have received'],
            correctIndex: 2,
            explanation: '"Can\'t have received" = it\'s impossible he received it (strong negative deduction — evidence: he knows nothing).'
          },
          {
            type: 'multiple-choice',
            question: 'You _______ me! I\'ve been waiting for an hour.',
            options: ['must have told', 'should have told', 'could have told', 'might have told'],
            correctIndex: 1,
            explanation: '"Should have told" = criticism/regret about something that didn\'t happen.'
          },
          {
            type: 'multiple-choice',
            question: 'The ground is wet. It _______ during the night.',
            options: ['must have rained', 'should have rained', 'could rain', 'might rain'],
            correctIndex: 0,
            explanation: 'Evidence (wet ground) → strong deduction about the past → "must have rained".'
          },
          {
            type: 'multiple-choice',
            question: '"Where\'s Tom?" — "I\'m not sure. He _______ to the gym."',
            options: ['must have gone', 'might have gone', 'should have gone', 'can\'t have gone'],
            correctIndex: 1,
            explanation: '"I\'m not sure" signals uncertainty → "might have gone" (possibility).'
          },
          {
            type: 'multiple-choice',
            question: 'You _______ harder for the exam. You barely passed.',
            options: ['must have studied', 'could have studied', 'should have studied', 'might have studied'],
            correctIndex: 2,
            explanation: '"Should have studied" = advice about the past / criticism about what didn\'t happen.'
          },
          {
            type: 'multiple-choice',
            question: 'That _______ be Sarah at the door. She\'s in Australia.',
            options: ['can\'t', 'mustn\'t', 'shouldn\'t', 'wouldn\'t'],
            correctIndex: 0,
            explanation: '"Can\'t be" = impossibility deduction. "Mustn\'t" is NOT used for deduction (it means "prohibition").'
          },
          {
            type: 'multiple-choice',
            question: 'He _______ the job because he had no experience.',
            options: ['shouldn\'t have got', 'can\'t have got', 'might not have got', 'needn\'t have got'],
            correctIndex: 2,
            explanation: '"Might not have got" = it\'s possible he didn\'t get it (we\'re uncertain).'
          },
          {
            type: 'multiple-choice',
            question: 'I _______ so rude to her. I feel terrible now.',
            options: ['couldn\'t have been', 'shouldn\'t have been', 'mustn\'t have been', 'might not have been'],
            correctIndex: 1,
            explanation: '"Shouldn\'t have been" = regret about a past action. I was rude but I wish I hadn\'t been.'
          },
          {
            type: 'multiple-choice',
            question: 'She got a perfect score! She _______ incredibly hard.',
            options: ['could have studied', 'should have studied', 'must have studied', 'might have studied'],
            correctIndex: 2,
            explanation: 'Perfect score = strong evidence → "must have studied" (almost certain deduction).'
          },

          // Key Word Transformations
          {
            type: 'key-word-transformation',
            original: "I'm sure she didn't take the money.",
            keyword: 'CAN\'T',
            promptBefore: 'She',
            promptAfter: 'the money.',
            answer: ["can't have taken"],
            explanation: '"I\'m sure she didn\'t" = strong negative deduction about the past → "can\'t have taken".'
          },
          {
            type: 'key-word-transformation',
            original: 'Perhaps they got lost on the way.',
            keyword: 'MIGHT',
            promptBefore: 'They',
            promptAfter: 'on the way.',
            answer: ['might have got lost', 'might have gotten lost'],
            explanation: '"Perhaps" signals possibility → "might have got/gotten lost".'
          },
          {
            type: 'key-word-transformation',
            original: 'It was wrong of you not to tell me about the party.',
            keyword: 'SHOULD',
            promptBefore: 'You',
            promptAfter: 'about the party.',
            answer: ['should have told me'],
            explanation: '"It was wrong of you not to" = you should have done it → "should have told me".'
          },
          {
            type: 'key-word-transformation',
            original: "I'm sure he passed the exam. He studied so hard.",
            keyword: 'MUST',
            promptBefore: 'He',
            promptAfter: 'the exam.',
            answer: ['must have passed'],
            explanation: '"I\'m sure he passed" = strong positive deduction → "must have passed".'
          },
          {
            type: 'key-word-transformation',
            original: 'It was possible for us to get hurt in the accident.',
            keyword: 'COULD',
            promptBefore: 'We',
            promptAfter: 'hurt in the accident.',
            answer: ['could have got', 'could have gotten', 'could have been'],
            explanation: '"It was possible for us to get hurt" = unrealised possibility → "could have got/been hurt".'
          },
        ]
      },

      // ─────────────────────────────────────────────
      // TOPIC 1.4: Passive Voice
      // ─────────────────────────────────────────────
      {
        id: 'passive-voice',
        title: 'Passive Voice (All Forms)',
        description: 'Including passive with modals and personal/impersonal passive.',
        theory: `
          <h4>Basic Passive: be + past participle</h4>
          <table class="theory-table">
            <tr><th>Tense</th><th>Active</th><th>Passive</th></tr>
            <tr><td>Present Simple</td><td>They <em>make</em> cars here.</td><td>Cars <em>are made</em> here.</td></tr>
            <tr><td>Past Simple</td><td>They <em>built</em> this bridge in 1990.</td><td>This bridge <em>was built</em> in 1990.</td></tr>
            <tr><td>Present Perfect</td><td>They <em>have arrested</em> the suspect.</td><td>The suspect <em>has been arrested</em>.</td></tr>
            <tr><td>Future Simple</td><td>They <em>will announce</em> the results.</td><td>The results <em>will be announced</em>.</td></tr>
            <tr><td>Present Continuous</td><td>They <em>are building</em> a new school.</td><td>A new school <em>is being built</em>.</td></tr>
            <tr><td>Past Continuous</td><td>They <em>were repairing</em> the road.</td><td>The road <em>was being repaired</em>.</td></tr>
          </table>

          <h4>Passive with Modals</h4>
          <div class="example-sentence">The report <em>must be finished</em> by Friday.</div>
          <div class="example-sentence">The project <em>should have been completed</em> last month.</div>
          <div class="example-sentence">The letter <em>might have been sent</em> to the wrong address.</div>

          <h4>Personal & Impersonal Passive (C1 Key Structure)</h4>
          <p>These are extremely common in formal/academic English and tested in the C1 exam:</p>
          <div class="example-sentence"><strong>Impersonal:</strong> <em>It is believed that</em> the company is in financial trouble.</div>
          <div class="example-sentence"><strong>Personal:</strong> The company <em>is believed to be</em> in financial trouble.</div>
          <div class="example-sentence"><strong>Past reference:</strong> He <em>is thought to have stolen</em> the documents. (= People think he stole...)</div>

          <h4>Common reporting verbs for personal/impersonal passive</h4>
          <ul>
            <li>believe, think, say, know, report, consider, expect, understand, allege, claim, suppose</li>
          </ul>
        `,
        exercises: [
          {
            type: 'fill-in-the-blank',
            question: 'The new hospital _______ (build) next year.',
            answer: ['will be built'],
            explanation: 'Future passive: will + be + past participle.'
          },
          {
            type: 'fill-in-the-blank',
            question: 'The suspect _______ (question) by the police at the moment.',
            answer: ['is being questioned'],
            explanation: 'Present continuous passive: is/are + being + past participle.'
          },
          {
            type: 'fill-in-the-blank',
            question: 'The report _______ (should / submit) last Friday, but it wasn\'t.',
            answer: ['should have been submitted'],
            explanation: 'Modal + have + been + V3 for past passive obligation that wasn\'t fulfilled.'
          },
          {
            type: 'fill-in-the-blank',
            question: 'It _______ (believe) that the painting is a forgery.',
            answer: ['is believed'],
            explanation: 'Impersonal passive: "It is believed that..." — formal reporting structure.'
          },
          {
            type: 'fill-in-the-blank',
            question: 'The painting _______ (believe / be) a forgery.',
            answer: ['is believed to be'],
            explanation: 'Personal passive: Subject + is believed + to + infinitive.'
          },

          // Multiple choice
          {
            type: 'multiple-choice',
            question: 'The politician _______ to have accepted bribes.',
            options: ['is alleged', 'is being alleged', 'has alleged', 'was alleging'],
            correctIndex: 0,
            explanation: 'Personal passive with "allege": Subject + is alleged + to have + V3.'
          },
          {
            type: 'multiple-choice',
            question: 'The window _______ during the storm last night.',
            options: ['broke', 'was broken', 'has been broken', 'had broken'],
            correctIndex: 1,
            explanation: 'Past simple passive. The window didn\'t break itself — something broke it.'
          },
          {
            type: 'multiple-choice',
            question: 'This issue _______ at the next meeting.',
            options: ['will discuss', 'will be discussed', 'is discussing', 'has discussed'],
            correctIndex: 1,
            explanation: 'Future passive: the issue is the object of discussion (people will discuss it).'
          },
          {
            type: 'multiple-choice',
            question: 'He _______ to have left the country.',
            options: ['is thought', 'thinks', 'was thinking', 'has thought'],
            correctIndex: 0,
            explanation: 'Personal passive: "He is thought to have left" = People think he has left.'
          },
          {
            type: 'multiple-choice',
            question: 'The documents _______ before I arrived.',
            options: ['have been destroyed', 'had been destroyed', 'were destroying', 'have destroyed'],
            correctIndex: 1,
            explanation: 'Past perfect passive: an action completed before another past event.'
          },

          // KWT
          {
            type: 'key-word-transformation',
            original: 'People say that she is the best surgeon in the country.',
            keyword: 'SAID',
            promptBefore: 'She',
            promptAfter: 'the best surgeon in the country.',
            answer: ['is said to be'],
            explanation: 'Personal passive: "People say she is..." → "She is said to be..."'
          },
          {
            type: 'key-word-transformation',
            original: 'People believe that the thieves entered through the window.',
            keyword: 'BELIEVED',
            promptBefore: 'It',
            promptAfter: 'through the window.',
            answer: ['is believed that the thieves entered'],
            explanation: 'Impersonal passive: "People believe that..." → "It is believed that..."'
          },
          {
            type: 'key-word-transformation',
            original: 'They expect that the economy will improve next year.',
            keyword: 'EXPECTED',
            promptBefore: 'The economy',
            promptAfter: 'next year.',
            answer: ['is expected to improve'],
            explanation: 'Personal passive: "They expect the economy will improve" → "The economy is expected to improve".'
          },
          {
            type: 'key-word-transformation',
            original: 'Someone should have warned us about the danger.',
            keyword: 'BEEN',
            promptBefore: 'We',
            promptAfter: 'about the danger.',
            answer: ['should have been warned'],
            explanation: 'Passive modal perfect: "Someone should have warned us" → "We should have been warned".'
          },
          {
            type: 'key-word-transformation',
            original: 'People think he stole the money.',
            keyword: 'THOUGHT',
            promptBefore: 'He',
            promptAfter: 'the money.',
            answer: ['is thought to have stolen'],
            explanation: 'Personal passive with past reference: "is thought to have stolen" (to have + V3 for past meaning).'
          },
        ]
      },

      // ─────────────────────────────────────────────
      // TOPIC 1.5: Reported Speech
      // ─────────────────────────────────────────────
      {
        id: 'reported-speech',
        title: 'Reported Speech',
        description: 'Backshift rules, reporting verbs, and patterns.',
        theory: `
          <h4>Backshift Rules</h4>
          <table class="theory-table">
            <tr><th>Direct Speech</th><th>Reported Speech</th></tr>
            <tr><td>Present Simple → </td><td>Past Simple</td></tr>
            <tr><td>Present Continuous → </td><td>Past Continuous</td></tr>
            <tr><td>Past Simple → </td><td>Past Perfect</td></tr>
            <tr><td>Present Perfect → </td><td>Past Perfect</td></tr>
            <tr><td>will → </td><td>would</td></tr>
            <tr><td>can → </td><td>could</td></tr>
            <tr><td>may → </td><td>might</td></tr>
            <tr><td>must → </td><td>had to</td></tr>
          </table>

          <h4>Other changes</h4>
          <ul>
            <li><strong>Time:</strong> today → that day, yesterday → the day before, tomorrow → the following day, now → then, ago → before</li>
            <li><strong>Place:</strong> here → there</li>
            <li><strong>Pronouns:</strong> I → he/she, we → they, my → his/her, etc.</li>
          </ul>

          <h4>Reporting Verb Patterns (C1 Level)</h4>
          <table class="theory-table">
            <tr><th>Pattern</th><th>Verbs</th><th>Example</th></tr>
            <tr><td>verb + to-infinitive</td><td>agree, offer, promise, refuse, threaten, claim</td><td>She <em>agreed to help</em>.</td></tr>
            <tr><td>verb + object + to-infinitive</td><td>advise, encourage, invite, warn, remind, persuade, order, tell</td><td>He <em>warned me not to go</em>.</td></tr>
            <tr><td>verb + -ing</td><td>admit, deny, suggest, recommend</td><td>She <em>denied stealing</em> the money.</td></tr>
            <tr><td>verb + preposition + -ing</td><td>apologise for, insist on, accuse of, congratulate on</td><td>He <em>apologised for being</em> late.</td></tr>
            <tr><td>verb + that-clause</td><td>explain, complain, state, mention, point out, suggest</td><td>She <em>explained that she had</em> been ill.</td></tr>
          </table>

          <h4>C1 Tip</h4>
          <p>In key word transformations, you often need to convert direct speech to reported speech using a specific reporting verb pattern. Know these patterns cold!</p>
        `,
        exercises: [
          // Fill in the blank - backshift
          {
            type: 'fill-in-the-blank',
            question: '"I am working on the report," she said. → She said she _______ on the report.',
            answer: ['was working'],
            explanation: 'Present Continuous → Past Continuous in reported speech.'
          },
          {
            type: 'fill-in-the-blank',
            question: '"We have finished the project," they told us. → They told us they _______ the project.',
            answer: ['had finished'],
            explanation: 'Present Perfect → Past Perfect in reported speech.'
          },
          {
            type: 'fill-in-the-blank',
            question: '"I will call you tomorrow," he promised. → He promised he _______ me the following day.',
            answer: ['would call'],
            explanation: 'will → would, tomorrow → the following day.'
          },
          {
            type: 'fill-in-the-blank',
            question: '"I didn\'t take the money," she said. → She _______ taking the money.',
            answer: ['denied'],
            explanation: 'Deny + -ing form: "She denied taking/stealing..."'
          },
          {
            type: 'fill-in-the-blank',
            question: '"I\'m sorry I\'m late," he said. → He _______ for being late.',
            answer: ['apologised', 'apologized'],
            explanation: 'Apologise + for + -ing: "He apologised for being late."'
          },

          // Multiple choice
          {
            type: 'multiple-choice',
            question: '"Don\'t touch that wire!" he said to me. → He _______ touch the wire.',
            options: ['told me not to', 'said me not to', 'warned me don\'t', 'told to me not to'],
            correctIndex: 0,
            explanation: 'Tell + object + (not) to-infinitive. "He told me not to touch..."'
          },
          {
            type: 'multiple-choice',
            question: '"Let\'s go to the cinema," she said. → She _______ to the cinema.',
            options: ['suggested going', 'suggested to go', 'said to go', 'told going'],
            correctIndex: 0,
            explanation: 'Suggest + -ing form. NOT suggest to + infinitive.'
          },
          {
            type: 'multiple-choice',
            question: '"I\'ll help you with your homework," he said. → He _______ me with my homework.',
            options: ['offered to help', 'offered helping', 'suggested to help', 'agreed helping'],
            correctIndex: 0,
            explanation: 'Offer + to-infinitive: "He offered to help."'
          },
          {
            type: 'multiple-choice',
            question: '"You stole the documents!" she said to him. → She _______ the documents.',
            options: ['accused him of stealing', 'accused him to steal', 'blamed him of stealing', 'charged him of stealing'],
            correctIndex: 0,
            explanation: 'Accuse + object + of + -ing: "She accused him of stealing."'
          },
          {
            type: 'multiple-choice',
            question: '"I\'ll leave if you don\'t pay me," he said. → He _______ to leave unless he was paid.',
            options: ['promised', 'threatened', 'offered', 'agreed'],
            correctIndex: 1,
            explanation: 'Threaten + to-infinitive: used for negative consequences.'
          },

          // Key Word Transformations
          {
            type: 'key-word-transformation',
            original: '"I\'m sorry I broke the vase," he said.',
            keyword: 'APOLOGISED',
            promptBefore: 'He',
            promptAfter: 'the vase.',
            answer: ['apologised for breaking', 'apologized for breaking'],
            explanation: 'Apologise + for + -ing: "He apologised for breaking the vase."'
          },
          {
            type: 'key-word-transformation',
            original: '"You should see a doctor," she said to me.',
            keyword: 'ADVISED',
            promptBefore: 'She',
            promptAfter: 'a doctor.',
            answer: ['advised me to see'],
            explanation: 'Advise + object + to-infinitive: "She advised me to see a doctor."'
          },
          {
            type: 'key-word-transformation',
            original: '"I didn\'t cheat in the exam," he said.',
            keyword: 'DENIED',
            promptBefore: 'He',
            promptAfter: 'in the exam.',
            answer: ['denied cheating', 'denied having cheated'],
            explanation: 'Deny + -ing or deny + having + V3.'
          },
          {
            type: 'key-word-transformation',
            original: '"Yes, I\'ll drive you to the airport," she said.',
            keyword: 'AGREED',
            promptBefore: 'She',
            promptAfter: 'to the airport.',
            answer: ['agreed to drive me', 'agreed to drive him', 'agreed to drive us'],
            explanation: 'Agree + to-infinitive.'
          },
          {
            type: 'key-word-transformation',
            original: '"You really must try the chocolate cake," she said to us.',
            keyword: 'RECOMMENDED',
            promptBefore: 'She',
            promptAfter: 'the chocolate cake.',
            answer: ['recommended trying', 'recommended that we try', 'recommended we try'],
            explanation: 'Recommend + -ing or recommend + that + subject + infinitive (subjunctive!).'
          },
        ]
      },

    ] // end topics
  };
})();
