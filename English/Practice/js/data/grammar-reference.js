// ============================================
// Grammar Reference — Glossary of concepts
// Each entry can be linked from exercise explanations
// ============================================

(function () {
  window.GrammarReference = {

    // ─────────────────────────────────────────────
    // VERB TENSES
    // ─────────────────────────────────────────────

    'present-simple': {
      title: 'Present Simple',
      category: 'Verb Tenses',
      content: `
        <h4>Form</h4>
        <p><strong>Affirmative:</strong> Subject + base verb (+ <em>-s/-es</em> for he/she/it)</p>
        <p><strong>Negative:</strong> Subject + <em>do/does not</em> + base verb</p>
        <p><strong>Question:</strong> <em>Do/Does</em> + subject + base verb?</p>

        <h4>Uses</h4>
        <ul>
          <li><strong>Habits and routines:</strong> "She <em>drinks</em> coffee every morning."</li>
          <li><strong>General truths and facts:</strong> "Water <em>boils</em> at 100°C."</li>
          <li><strong>Scheduled events:</strong> "The train <em>leaves</em> at 8:00."</li>
          <li><strong>State verbs:</strong> "I <em>know</em> the answer." (know, believe, want, own, etc.)</li>
          <li><strong>Narratives / commentaries:</strong> "He <em>passes</em> the ball and <em>scores</em>!"</li>
        </ul>

        <h4>Key C1 Distinctions</h4>
        <div class="example-sentence">"I <em>think</em> you're right." (= believe — state verb → simple)</div>
        <div class="example-sentence">"I <em>am thinking</em> about moving." (= considering — action → continuous)</div>
        <p>Some verbs change meaning between simple and continuous: <em>think, have, see, taste, feel, smell, weigh, look</em>.</p>

        <h4>Time Expressions</h4>
        <p>always, usually, often, sometimes, rarely, never, every day/week/year, on Mondays</p>
      `
    },

    'present-continuous': {
      title: 'Present Continuous',
      category: 'Verb Tenses',
      content: `
        <h4>Form</h4>
        <p><strong>Affirmative:</strong> Subject + <em>am/is/are</em> + verb-<em>ing</em></p>
        <p><strong>Negative:</strong> Subject + <em>am/is/are not</em> + verb-<em>ing</em></p>

        <h4>Uses</h4>
        <ul>
          <li><strong>Actions happening now:</strong> "Look! It <em>is snowing</em>!"</li>
          <li><strong>Temporary situations:</strong> "She <em>is staying</em> with friends this week."</li>
          <li><strong>Future arrangements:</strong> "We <em>are meeting</em> them at 7." (= it's been arranged)</li>
          <li><strong>Annoying habits (+ always):</strong> "He <em>is always losing</em> his keys!"</li>
          <li><strong>Changing situations:</strong> "The climate <em>is getting</em> warmer."</li>
        </ul>

        <h4>⚠️ State Verbs — NOT used in continuous</h4>
        <p>These verbs describe states, not actions, and are NOT normally used in continuous form:</p>
        <p><em>know, believe, understand, want, need, prefer, love, hate, like, own, belong, seem, appear, mean, remember, forget, suppose, realize</em></p>
        <div class="example-sentence">❌ "I <em>am knowing</em> the answer." → ✅ "I <em>know</em> the answer."</div>
      `
    },

    'present-perfect': {
      title: 'Present Perfect',
      category: 'Verb Tenses',
      content: `
        <h4>Form</h4>
        <p><strong>Affirmative:</strong> Subject + <em>have/has</em> + past participle (V3)</p>
        <p><strong>Negative:</strong> Subject + <em>have/has not</em> + past participle</p>

        <h4>Uses</h4>
        <ul>
          <li><strong>Experience (ever/never):</strong> "I <em>have been</em> to Japan twice."</li>
          <li><strong>Unfinished time (today, this week, so far):</strong> "She <em>has written</em> five emails today."</li>
          <li><strong>Recent events with present result:</strong> "I <em>have lost</em> my keys." (= I don't have them NOW)</li>
          <li><strong>With just, already, yet:</strong> "They <em>have just arrived</em>."</li>
          <li><strong>With for/since (duration):</strong> "We <em>have known</em> each other for years."</li>
        </ul>

        <h4>Key C1 Rule</h4>
        <p><strong>NEVER</strong> use Present Perfect with finished time expressions:</p>
        <div class="example-sentence">❌ "I <em>have seen</em> her yesterday." → ✅ "I <em>saw</em> her yesterday."</div>
        <div class="example-sentence">✅ "I <em>have seen</em> her this morning." (if it's still morning)</div>

        <h4>Present Perfect vs Past Simple</h4>
        <p><strong>Present Perfect:</strong> Connection to NOW — unfinished time, result matters now.</p>
        <p><strong>Past Simple:</strong> Finished time — happened and it's over.</p>
      `
    },

    'present-perfect-continuous': {
      title: 'Present Perfect Continuous',
      category: 'Verb Tenses',
      content: `
        <h4>Form</h4>
        <p><strong>Affirmative:</strong> Subject + <em>have/has been</em> + verb-<em>ing</em></p>

        <h4>Uses</h4>
        <ul>
          <li><strong>Duration of activity up to now:</strong> "I <em>have been studying</em> for three hours."</li>
          <li><strong>Recent activity with visible evidence:</strong> "Your eyes are red. <em>Have you been crying</em>?"</li>
          <li><strong>Repeated recent activity:</strong> "She <em>has been calling</em> all morning."</li>
        </ul>

        <h4>Present Perfect Simple vs Continuous</h4>
        <table class="theory-table">
          <tr><th>Simple (result/completion)</th><th>Continuous (activity/duration)</th></tr>
          <tr><td>"I<em>'ve read</em> the book." (= finished)</td><td>"I<em>'ve been reading</em> the book." (= in progress)</td></tr>
          <tr><td>"She<em>'s painted</em> three rooms." (= 3 done)</td><td>"She<em>'s been painting</em>." (= evidence of activity)</td></tr>
          <tr><td>Focus: HOW MANY / COMPLETED</td><td>Focus: HOW LONG / ONGOING</td></tr>
        </table>
      `
    },

    'past-simple': {
      title: 'Past Simple',
      category: 'Verb Tenses',
      content: `
        <h4>Form</h4>
        <p><strong>Regular:</strong> verb + <em>-ed</em> (worked, played)</p>
        <p><strong>Irregular:</strong> memorise V2 forms (went, saw, took, wrote...)</p>

        <h4>Uses</h4>
        <ul>
          <li><strong>Completed actions at a specific past time:</strong> "I <em>visited</em> London <em>last year</em>."</li>
          <li><strong>Sequences of past events:</strong> "She <em>opened</em> the door and <em>walked</em> in."</li>
          <li><strong>Past habits (also: used to):</strong> "When I was young, I <em>played</em> football every day."</li>
        </ul>

        <h4>Time Expressions</h4>
        <p>yesterday, last week/month/year, in 2020, ago, when I was..., at that time</p>
      `
    },

    'past-continuous': {
      title: 'Past Continuous',
      category: 'Verb Tenses',
      content: `
        <h4>Form</h4>
        <p>Subject + <em>was/were</em> + verb-<em>ing</em></p>

        <h4>Uses</h4>
        <ul>
          <li><strong>Background action (interrupted):</strong> "I <em>was watching</em> TV when the phone <em>rang</em>."</li>
          <li><strong>Two parallel actions:</strong> "While she <em>was cooking</em>, he <em>was cleaning</em>."</li>
          <li><strong>Setting the scene:</strong> "The sun <em>was shining</em> and birds <em>were singing</em>."</li>
          <li><strong>Temporary past situations:</strong> "She <em>was living</em> in Paris at the time."</li>
        </ul>

        <h4>Past Simple vs Past Continuous</h4>
        <div class="example-sentence">"When he <em>arrived</em> (completed action), she <em>was cooking</em> (in progress)."</div>
        <p>The Past Simple is the main event; the Past Continuous is the background or interrupted action.</p>
      `
    },

    'past-perfect': {
      title: 'Past Perfect',
      category: 'Verb Tenses',
      content: `
        <h4>Form</h4>
        <p>Subject + <em>had</em> + past participle (V3)</p>

        <h4>Uses</h4>
        <ul>
          <li><strong>Action before another past action:</strong> "When I arrived, she <em>had already left</em>."</li>
          <li><strong>Reported speech (backshift):</strong> "I have finished" → She said she <em>had finished</em>.</li>
          <li><strong>Third conditional:</strong> "If I <em>had known</em>, I would have helped."</li>
        </ul>

        <h4>Key Concept: "The past of the past"</h4>
        <div class="example-sentence">Timeline: She LEFT (earlier) ←── I ARRIVED (later) ←── NOW</div>
        <div class="example-sentence">"She <em>had left</em> before I arrived."</div>
        <p>Use Past Perfect when you need to make it clear which past event happened FIRST.</p>
      `
    },

    'past-perfect-continuous': {
      title: 'Past Perfect Continuous',
      category: 'Verb Tenses',
      content: `
        <h4>Form</h4>
        <p>Subject + <em>had been</em> + verb-<em>ing</em></p>

        <h4>Uses</h4>
        <ul>
          <li><strong>Duration before a past event:</strong> "They <em>had been waiting</em> for two hours when the doctor arrived."</li>
          <li><strong>Cause of a past result:</strong> "She was tired because she <em>had been working</em> all day."</li>
        </ul>

        <h4>Past Perfect Simple vs Continuous</h4>
        <table class="theory-table">
          <tr><th>Simple (completed)</th><th>Continuous (duration)</th></tr>
          <tr><td>"She <em>had finished</em> the work." (= done)</td><td>"She <em>had been working</em> for hours." (= how long)</td></tr>
        </table>
      `
    },

    'future-simple': {
      title: 'Future Simple (will)',
      category: 'Verb Tenses',
      content: `
        <h4>Form</h4>
        <p>Subject + <em>will</em> + base verb</p>

        <h4>Uses</h4>
        <ul>
          <li><strong>Predictions:</strong> "I think it <em>will rain</em> tomorrow."</li>
          <li><strong>Spontaneous decisions:</strong> "I know! I<em>'ll call</em> her right now."</li>
          <li><strong>Promises:</strong> "I <em>will help</em> you, I promise."</li>
          <li><strong>Offers:</strong> "<em>I'll carry</em> that for you."</li>
          <li><strong>Facts about the future:</strong> "She <em>will be</em> 30 next year."</li>
        </ul>

        <h4>Other Future Forms</h4>
        <table class="theory-table">
          <tr><th>Form</th><th>Use</th><th>Example</th></tr>
          <tr><td><em>going to</em></td><td>Plans / evidence-based predictions</td><td>"Look at those clouds — it<em>'s going to rain</em>."</td></tr>
          <tr><td><em>Present Continuous</em></td><td>Arrangements</td><td>"We<em>'re meeting</em> them at 7."</td></tr>
          <tr><td><em>Present Simple</em></td><td>Timetables/schedules</td><td>"The train <em>leaves</em> at 8."</td></tr>
        </table>

        <h4>⚠️ Time clauses</h4>
        <p>After <em>when, after, before, until, as soon as, by the time</em> → use <strong>Present Simple</strong>, NOT will:</p>
        <div class="example-sentence">❌ "When I <em>will arrive</em>..." → ✅ "When I <em>arrive</em>..."</div>
      `
    },

    'future-continuous': {
      title: 'Future Continuous',
      category: 'Verb Tenses',
      content: `
        <h4>Form</h4>
        <p>Subject + <em>will be</em> + verb-<em>ing</em></p>

        <h4>Uses</h4>
        <ul>
          <li><strong>Action in progress at a future time:</strong> "This time tomorrow, I <em>will be flying</em> to London."</li>
          <li><strong>Polite questions about plans:</strong> "<em>Will you be using</em> the car tonight?"</li>
          <li><strong>Assumed ongoing events:</strong> "Don't call at 8 — she <em>will be sleeping</em>."</li>
        </ul>
      `
    },

    'future-perfect': {
      title: 'Future Perfect',
      category: 'Verb Tenses',
      content: `
        <h4>Form</h4>
        <p>Subject + <em>will have</em> + past participle (V3)</p>

        <h4>Uses</h4>
        <ul>
          <li><strong>Completed before a future point:</strong> "By next June, I <em>will have graduated</em>."</li>
          <li><strong>With by, by the time, before:</strong> "She <em>will have left</em> by the time you arrive."</li>
        </ul>

        <div class="example-sentence">Timeline: NOW → action COMPLETED → future point (by June, by then, by the time...)</div>
      `
    },

    'future-perfect-continuous': {
      title: 'Future Perfect Continuous',
      category: 'Verb Tenses',
      content: `
        <h4>Form</h4>
        <p>Subject + <em>will have been</em> + verb-<em>ing</em></p>

        <h4>Uses</h4>
        <ul>
          <li><strong>Duration up to a future point:</strong> "By December, they <em>will have been working</em> on this project for two years."</li>
        </ul>

        <p>This tense is rare but appears at C1 level. It emphasises the <em>duration</em> of an activity leading up to a future moment.</p>
      `
    },

    // ─────────────────────────────────────────────
    // MODALS
    // ─────────────────────────────────────────────

    'modal-verbs': {
      title: 'Modal Verbs',
      category: 'Modals',
      content: `
        <h4>What are Modal Verbs?</h4>
        <p>Modal verbs are auxiliary verbs that express ability, possibility, permission, obligation, advice, or deduction. They are followed by a <strong>bare infinitive</strong> (without "to").</p>

        <table class="theory-table">
          <tr><th>Modal</th><th>Main Uses</th></tr>
          <tr><td><em>can</em></td><td>Ability, permission, possibility</td></tr>
          <tr><td><em>could</em></td><td>Past ability, polite requests, possibility</td></tr>
          <tr><td><em>may</em></td><td>Permission (formal), possibility</td></tr>
          <tr><td><em>might</em></td><td>Possibility (weaker than may)</td></tr>
          <tr><td><em>must</em></td><td>Strong obligation, strong deduction</td></tr>
          <tr><td><em>should / ought to</em></td><td>Advice, expectation</td></tr>
          <tr><td><em>will</em></td><td>Future, willingness, predictions</td></tr>
          <tr><td><em>would</em></td><td>Hypothetical, polite requests, past habits</td></tr>
          <tr><td><em>shall</em></td><td>Suggestions (British), formal future</td></tr>
          <tr><td><em>need</em></td><td>Necessity (semi-modal)</td></tr>
        </table>
      `
    },

    'modals-deduction': {
      title: 'Modals for Deduction',
      category: 'Modals',
      content: `
        <h4>Present Deduction</h4>
        <table class="theory-table">
          <tr><th>Certainty</th><th>Positive</th><th>Negative</th></tr>
          <tr><td>100% sure</td><td><em>must</em> be</td><td><em>can't</em> be</td></tr>
          <tr><td>Possible</td><td><em>might/may/could</em> be</td><td><em>might not/may not</em> be</td></tr>
        </table>

        <h4>Past Deduction (modal + have + V3)</h4>
        <table class="theory-table">
          <tr><th>Certainty</th><th>Positive</th><th>Negative</th></tr>
          <tr><td>Almost certain</td><td><em>must have</em> done</td><td><em>can't/couldn't have</em> done</td></tr>
          <tr><td>Possible</td><td><em>might/may/could have</em> done</td><td><em>might not/may not have</em> done</td></tr>
          <tr><td>Criticism/regret</td><td colspan="2"><em>should have</em> done / <em>shouldn't have</em> done</td></tr>
        </table>

        <h4>⚠️ Common Mistake</h4>
        <div class="example-sentence">❌ "<em>Mustn't have</em>" for deduction → ✅ Use "<em>can't have</em>"</div>
        <p>"Mustn't" means PROHIBITION, not negative deduction. For "I'm sure he didn't...", use <em>can't have</em>.</p>
      `
    },

    // ─────────────────────────────────────────────
    // VOICE
    // ─────────────────────────────────────────────

    'passive-voice': {
      title: 'Passive Voice',
      category: 'Voice & Structure',
      content: `
        <h4>Form</h4>
        <p>Subject + <em>be</em> (in appropriate tense) + <em>past participle</em> (+ by agent)</p>

        <table class="theory-table">
          <tr><th>Tense</th><th>Active</th><th>Passive</th></tr>
          <tr><td>Present Simple</td><td>They <em>make</em> cars.</td><td>Cars <em>are made</em>.</td></tr>
          <tr><td>Past Simple</td><td>They <em>built</em> it.</td><td>It <em>was built</em>.</td></tr>
          <tr><td>Present Perfect</td><td>They <em>have arrested</em> him.</td><td>He <em>has been arrested</em>.</td></tr>
          <tr><td>Future</td><td>They <em>will announce</em> it.</td><td>It <em>will be announced</em>.</td></tr>
          <tr><td>Modal</td><td>They <em>must finish</em> it.</td><td>It <em>must be finished</em>.</td></tr>
          <tr><td>Modal Perfect</td><td>They <em>should have done</em> it.</td><td>It <em>should have been done</em>.</td></tr>
        </table>

        <h4>When to use passive</h4>
        <ul>
          <li>When the agent is unknown, obvious, or unimportant</li>
          <li>In formal/academic writing</li>
          <li>To emphasise the action or object rather than the doer</li>
        </ul>
      `
    },

    'personal-impersonal-passive': {
      title: 'Personal & Impersonal Passive',
      category: 'Voice & Structure',
      content: `
        <h4>Impersonal Passive</h4>
        <p>Structure: <em>It + is/was + past participle + that...</em></p>
        <div class="example-sentence">"<em>It is believed that</em> the company is in financial trouble."</div>
        <div class="example-sentence">"<em>It was reported that</em> several people were injured."</div>

        <h4>Personal Passive</h4>
        <p>Structure: <em>Subject + is/was + past participle + to + infinitive</em></p>
        <div class="example-sentence">"The company <em>is believed to be</em> in financial trouble."</div>
        <div class="example-sentence">"He <em>is thought to have stolen</em> the documents." (past reference: to have + V3)</div>

        <h4>Common Reporting Verbs</h4>
        <p><em>believe, think, say, know, report, consider, expect, understand, allege, claim, suppose, assume</em></p>

        <h4>Transformation Pattern</h4>
        <div class="example-sentence">"People say he is rich." → "He <em>is said to be</em> rich." / "<em>It is said that</em> he is rich."</div>
        <div class="example-sentence">"People think he left." → "He <em>is thought to have left</em>." (past → to have + V3)</div>
      `
    },

    // ─────────────────────────────────────────────
    // REPORTED SPEECH
    // ─────────────────────────────────────────────

    'reported-speech': {
      title: 'Reported Speech',
      category: 'Reporting',
      content: `
        <h4>Backshift Rules</h4>
        <table class="theory-table">
          <tr><th>Direct Speech</th><th>→ Reported Speech</th></tr>
          <tr><td>Present Simple</td><td>→ Past Simple</td></tr>
          <tr><td>Present Continuous</td><td>→ Past Continuous</td></tr>
          <tr><td>Past Simple</td><td>→ Past Perfect</td></tr>
          <tr><td>Present Perfect</td><td>→ Past Perfect</td></tr>
          <tr><td>will</td><td>→ would</td></tr>
          <tr><td>can</td><td>→ could</td></tr>
          <tr><td>may</td><td>→ might</td></tr>
          <tr><td>must</td><td>→ had to</td></tr>
        </table>

        <h4>Time & Place Changes</h4>
        <p>today → that day | yesterday → the day before | tomorrow → the following day | now → then | here → there | ago → before</p>
      `
    },

    'reporting-verb-patterns': {
      title: 'Reporting Verb Patterns',
      category: 'Reporting',
      content: `
        <h4>Verb + to-infinitive</h4>
        <p><em>agree, offer, promise, refuse, threaten, claim, decide, hope, manage</em></p>
        <div class="example-sentence">"She <em>agreed to help</em>." / "He <em>refused to pay</em>."</div>

        <h4>Verb + object + to-infinitive</h4>
        <p><em>advise, encourage, invite, warn, remind, persuade, order, tell, ask, beg, convince, force</em></p>
        <div class="example-sentence">"He <em>warned me not to go</em>." / "She <em>told him to wait</em>."</div>

        <h4>Verb + -ing</h4>
        <p><em>admit, deny, suggest, recommend, consider, avoid, risk</em></p>
        <div class="example-sentence">"She <em>denied stealing</em> the money." / "He <em>suggested going</em> out."</div>

        <h4>Verb + preposition + -ing</h4>
        <p><em>apologise for, insist on, accuse (sb) of, congratulate (sb) on, blame (sb) for, object to</em></p>
        <div class="example-sentence">"He <em>apologised for being</em> late." / "She <em>accused him of lying</em>."</div>

        <h4>⚠️ Common Mistakes</h4>
        <div class="example-sentence">❌ "suggest to go" → ✅ "suggest <em>going</em>" or "suggest <em>that we go</em>"</div>
        <div class="example-sentence">❌ "said me to" → ✅ "<em>told</em> me to" (say doesn't take an object + to-inf)</div>
      `
    },

    // ─────────────────────────────────────────────
    // CONDITIONALS (for future blocks)
    // ─────────────────────────────────────────────

    'zero-conditional': {
      title: 'Zero Conditional',
      category: 'Conditionals',
      content: `
        <h4>Form</h4>
        <p><em>If</em> + Present Simple, Present Simple</p>

        <h4>Use</h4>
        <p>General truths, facts, and things that are always true.</p>
        <div class="example-sentence">"If you <em>heat</em> water to 100°C, it <em>boils</em>."</div>
        <div class="example-sentence">"If I <em>eat</em> chocolate, I <em>get</em> a headache."</div>
      `
    },

    'first-conditional': {
      title: 'First Conditional',
      category: 'Conditionals',
      content: `
        <h4>Form</h4>
        <p><em>If</em> + Present Simple, <em>will</em> + base verb</p>

        <h4>Use</h4>
        <p>Real, likely future situations and their consequences.</p>
        <div class="example-sentence">"If it <em>rains</em>, we <em>will stay</em> at home."</div>
        <div class="example-sentence">"If you <em>study</em> hard, you<em>'ll pass</em> the exam."</div>
      `
    },

    'second-conditional': {
      title: 'Second Conditional',
      category: 'Conditionals',
      content: `
        <h4>Form</h4>
        <p><em>If</em> + Past Simple, <em>would</em> + base verb</p>

        <h4>Use</h4>
        <p>Hypothetical/unreal present or unlikely future situations.</p>
        <div class="example-sentence">"If I <em>had</em> more time, I <em>would travel</em> the world."</div>
        <div class="example-sentence">"If she <em>were</em> here, she <em>would know</em> what to do." (were for all persons in formal English)</div>
      `
    },

    'third-conditional': {
      title: 'Third Conditional',
      category: 'Conditionals',
      content: `
        <h4>Form</h4>
        <p><em>If</em> + Past Perfect, <em>would have</em> + past participle</p>

        <h4>Use</h4>
        <p>Hypothetical past situations — things that didn't happen and their imagined consequences.</p>
        <div class="example-sentence">"If I <em>had studied</em> harder, I <em>would have passed</em>."</div>
        <div class="example-sentence">"If she <em>hadn't missed</em> the bus, she <em>wouldn't have been</em> late."</div>
      `
    },

    'mixed-conditionals': {
      title: 'Mixed Conditionals',
      category: 'Conditionals',
      content: `
        <h4>Type 1: Past condition → Present result</h4>
        <p><em>If</em> + Past Perfect, <em>would</em> + base verb</p>
        <div class="example-sentence">"If I <em>had accepted</em> that job, I <em>would be</em> living in London now."</div>

        <h4>Type 2: Present condition → Past result</h4>
        <p><em>If</em> + Past Simple, <em>would have</em> + past participle</p>
        <div class="example-sentence">"If she <em>spoke</em> French, she <em>would have got</em> that job." (she still doesn't speak French)</div>
      `
    },

    // ─────────────────────────────────────────────
    // ADVANCED C1
    // ─────────────────────────────────────────────

    'inversion': {
      title: 'Inversion',
      category: 'Advanced C1',
      content: `
        <h4>What is Inversion?</h4>
        <p>Reversing the normal subject-verb order for emphasis or in formal register.</p>

        <h4>Negative Inversion</h4>
        <p>When a negative/restrictive adverb starts a sentence → auxiliary comes before subject:</p>
        <div class="example-sentence">"<em>Never have</em> I seen such a beautiful sunset."</div>
        <div class="example-sentence">"<em>No sooner had</em> I arrived <em>than</em> it started raining."</div>
        <div class="example-sentence">"<em>Not only did</em> he apologise, <em>but</em> he also paid for the damage."</div>

        <h4>Common triggers</h4>
        <p><em>never, rarely, seldom, hardly, scarcely, no sooner...than, not only...but also, only when, only if, not until, in no way, at no time, under no circumstances, little</em></p>
      `
    },

    'cleft-sentences': {
      title: 'Cleft Sentences',
      category: 'Advanced C1',
      content: `
        <h4>It-cleft</h4>
        <p><em>It + be + focus + that/who...</em></p>
        <div class="example-sentence">"<em>It was John who</em> broke the window." (emphasises John)</div>
        <div class="example-sentence">"<em>It was only when</em> she left <em>that</em> I realised my mistake."</div>

        <h4>What-cleft</h4>
        <p><em>What + subject + verb + be + focus</em></p>
        <div class="example-sentence">"<em>What I need is</em> a holiday."</div>
        <div class="example-sentence">"<em>What she did was</em> (to) resign."</div>
      `
    },

    'subjunctive': {
      title: 'Subjunctive',
      category: 'Advanced C1',
      content: `
        <h4>Form</h4>
        <p>Subject + base verb (no -s, no past form). Often with <em>that</em> clause.</p>

        <h4>Used after verbs of influence</h4>
        <p><em>recommend, suggest, insist, demand, require, propose, request, advise</em></p>
        <div class="example-sentence">"I recommend <em>that he take</em> the earlier flight." (NOT "takes")</div>
        <div class="example-sentence">"They insisted <em>that she be</em> present." (NOT "was")</div>

        <h4>Used after adjectives</h4>
        <p><em>essential, important, vital, necessary, crucial</em></p>
        <div class="example-sentence">"It is essential <em>that he be</em> informed immediately."</div>
      `
    },

    'participle-clauses': {
      title: 'Participle Clauses',
      category: 'Advanced C1',
      content: `
        <h4>Present Participle (-ing) Clause</h4>
        <div class="example-sentence">"<em>Feeling tired</em>, she went to bed early." (= Because she felt tired...)</div>

        <h4>Past Participle (-ed / V3) Clause</h4>
        <div class="example-sentence">"<em>Startled by the noise</em>, the cat ran away." (= Because it was startled...)</div>

        <h4>Perfect Participle (having + V3)</h4>
        <div class="example-sentence">"<em>Having finished</em> the report, she left the office." (= After she had finished...)</div>

        <p>Participle clauses are more common in written/formal English. The subject of the participle must be the same as the main clause subject.</p>
      `
    },

    // ─────────────────────────────────────────────
    // WISH / IF ONLY / WOULD RATHER
    // ─────────────────────────────────────────────

    'wish-if-only': {
      title: 'Wish / If Only',
      category: 'Conditionals',
      content: `
        <h4>Wish + Past Simple — Present Wishes</h4>
        <p>Express dissatisfaction with the <strong>present</strong> situation.</p>
        <div class="example-sentence">"I <em>wish</em> I <em>had</em> more free time." (= I don't have enough)</div>
        <div class="example-sentence">"I <em>wish</em> I <em>were</em> taller." (formal: "were" for all persons)</div>

        <h4>Wish + Past Perfect — Past Regrets</h4>
        <p>Express regret about the <strong>past</strong>.</p>
        <div class="example-sentence">"I <em>wish</em> I <em>had studied</em> harder." (= I didn't study enough)</div>
        <div class="example-sentence">"She <em>wishes</em> she <em>hadn't said</em> that." (= she said it, regrets it)</div>

        <h4>Wish + Would — Annoying Habits</h4>
        <p>Express annoyance or desire for change. NOT used about yourself.</p>
        <div class="example-sentence">"I <em>wish</em> you <em>would stop</em> making noise!"</div>
        <div class="example-sentence">❌ "I wish I would..." → ✅ "I wish I <em>could</em>..."</div>

        <h4>If Only</h4>
        <p>Same rules as "wish" but more emphatic and emotional.</p>
        <div class="example-sentence">"<em>If only</em> I <em>had known</em>!" (= stronger version of "I wish I had known")</div>
      `
    },

    'would-rather': {
      title: 'Would Rather',
      category: 'Conditionals',
      content: `
        <h4>Same Subject: Would rather + base verb</h4>
        <div class="example-sentence">"I'd <em>rather stay</em> at home tonight." (= I prefer to stay)</div>
        <div class="example-sentence">"She'd <em>rather not go</em>." (negative: rather + not + base verb)</div>

        <h4>Different Subject: Would rather + Past Simple</h4>
        <div class="example-sentence">"I'd rather you <em>didn't tell</em> anyone." (= I prefer you don't tell)</div>
        <div class="example-sentence">"I'd rather she <em>came</em> tomorrow." (= I prefer she comes tomorrow)</div>

        <h4>⚠️ Common Mistake</h4>
        <div class="example-sentence">❌ "I'd rather you <em>don't</em> smoke." → ✅ "I'd rather you <em>didn't</em> smoke."</div>
        <p>With a different subject, always use <strong>Past Simple</strong>, not Present Simple.</p>
      `
    },

    // ─────────────────────────────────────────────
    // RELATIVE CLAUSES
    // ─────────────────────────────────────────────

    'defining-relative-clause': {
      title: 'Defining Relative Clauses',
      category: 'Relative Clauses',
      content: `
        <h4>What Are They?</h4>
        <p><strong>Essential information</strong> that tells us WHICH person or thing we're talking about.</p>

        <h4>Rules</h4>
        <ul>
          <li><strong>No commas</strong></li>
          <li>Can use <em>that</em> instead of who/which</li>
          <li>Can <strong>omit</strong> the pronoun when it's the object</li>
        </ul>

        <div class="example-sentence">"The woman <em>who/that</em> lives next door is a doctor."</div>
        <div class="example-sentence">"The book <em>(which/that)</em> I read was excellent." (pronoun omitted — object)</div>

        <h4>When Can You Omit the Pronoun?</h4>
        <p>Only when it's the <strong>object</strong> of the relative clause:</p>
        <div class="example-sentence">✅ "The film <em>(that)</em> we watched..." (we = subject, that = object → omit OK)</div>
        <div class="example-sentence">❌ "The man <em>who</em> called..." (who = subject → CANNOT omit)</div>
      `
    },

    'non-defining-relative-clause': {
      title: 'Non-defining Relative Clauses',
      category: 'Relative Clauses',
      content: `
        <h4>What Are They?</h4>
        <p><strong>Extra information</strong> — adds detail but isn't needed to identify the person/thing.</p>

        <h4>Rules</h4>
        <ul>
          <li><strong>Always use commas</strong></li>
          <li><strong>Cannot</strong> use "that"</li>
          <li><strong>Cannot</strong> omit the pronoun</li>
        </ul>

        <div class="example-sentence">"My brother<em>, who</em> lives in London<em>,</em> is visiting us."</div>
        <div class="example-sentence">"The Eiffel Tower<em>, which</em> was built in 1889<em>,</em> is iconic."</div>

        <h4>Quantifiers + of whom/which</h4>
        <p>Used in non-defining clauses for partial reference:</p>
        <div class="example-sentence">"She has three brothers, <em>all of whom</em> are doctors."</div>
        <div class="example-sentence">"He wrote ten books, <em>none of which</em> were bestsellers."</div>
      `
    },

    'relative-prepositions': {
      title: 'Relative Clauses with Prepositions',
      category: 'Relative Clauses',
      content: `
        <h4>Informal vs Formal Placement</h4>
        <table class="theory-table">
          <tr><th>Style</th><th>Structure</th><th>Example</th></tr>
          <tr><td>Informal</td><td>...pronoun... prep</td><td>"The person <em>who</em> I spoke <em>to</em>..."</td></tr>
          <tr><td>Formal</td><td>prep + whom/which</td><td>"The person <em>to whom</em> I spoke..."</td></tr>
        </table>

        <h4>Rules</h4>
        <ul>
          <li>After a preposition: <em>whom</em> (people), <em>which</em> (things)</li>
          <li>❌ "to <em>who</em>" → ✅ "to <em>whom</em>"</li>
          <li>❌ "about <em>that</em>" → ✅ "about <em>which</em>"</li>
        </ul>

        <h4>Common Combinations</h4>
        <p><em>to whom, with whom, for which, in which, about which, from which, on which, by whom</em></p>
      `
    },

    // ─────────────────────────────────────────────
    // BLOCK 3 ADDITIONS
    // ─────────────────────────────────────────────

    'conditional-inversion': {
      title: 'Inversion in Conditionals',
      category: 'Advanced C1',
      content: `
        <h4>Replacing "If" with Inversion</h4>
        <p>Remove "if" and invert subject + auxiliary. Only <strong>were, had, should</strong> can be inverted.</p>

        <table class="theory-table">
          <tr><th>Type</th><th>If form</th><th>Inverted form</th></tr>
          <tr><td>2nd</td><td>If I <em>were</em> you...</td><td><em>Were I</em> you...</td></tr>
          <tr><td>3rd</td><td>If she <em>had known</em>...</td><td><em>Had she known</em>...</td></tr>
          <tr><td>1st (formal)</td><td>If you <em>should</em> need help...</td><td><em>Should you</em> need help...</td></tr>
        </table>

        <h4>Negative: "not" after the subject</h4>
        <div class="example-sentence">✅ "<em>Had she not</em> warned me..." — ❌ "<em>Hadn't she</em> warned me..."</div>
      `
    },

    'gerunds-infinitives': {
      title: 'Gerunds & Infinitives',
      category: 'Advanced C1',
      content: `
        <h4>Verbs with Meaning Change</h4>
        <table class="theory-table">
          <tr><th>Verb</th><th>+ Gerund (-ing)</th><th>+ Infinitive (to)</th></tr>
          <tr><td>stop</td><td>quit: "stopped <em>smoking</em>"</td><td>pause to: "stopped <em>to smoke</em>"</td></tr>
          <tr><td>remember</td><td>memory: "remember <em>locking</em>"</td><td>don't forget: "remembered <em>to lock</em>"</td></tr>
          <tr><td>try</td><td>experiment: "try <em>pressing</em>"</td><td>attempt: "tried <em>to open</em>"</td></tr>
          <tr><td>regret</td><td>past regret: "regret <em>telling</em>"</td><td>formal: "regret <em>to inform</em>"</td></tr>
          <tr><td>go on</td><td>continue same: "went on <em>talking</em>"</td><td>next step: "went on <em>to become</em>"</td></tr>
          <tr><td>mean</td><td>involve: "means <em>working</em>"</td><td>intend: "meant <em>to call</em>"</td></tr>
        </table>

        <h4>Gerund Only</h4>
        <p><em>admit, avoid, consider, deny, enjoy, fancy, finish, imagine, keep, mind, miss, postpone, practise, risk, suggest</em></p>

        <h4>Infinitive Only</h4>
        <p><em>afford, agree, appear, choose, decide, expect, hope, learn, manage, offer, plan, pretend, promise, refuse, seem, want, wish</em></p>
      `
    },

    'neednt-have': {
      title: "Needn't Have vs Didn't Need To",
      category: 'Advanced C1',
      content: `
        <h4>The Key Distinction</h4>
        <table class="theory-table">
          <tr><th>Structure</th><th>Meaning</th><th>Did the action happen?</th></tr>
          <tr><td><em>needn't have + V3</em></td><td>Wasn't necessary</td><td><strong>YES</strong> (you did it, but it was pointless)</td></tr>
          <tr><td><em>didn't need to + V</em></td><td>Wasn't necessary</td><td><strong>Unknown</strong> (maybe yes, maybe no)</td></tr>
        </table>

        <div class="example-sentence">"You <em>needn't have bought</em> so much food." → You DID buy it, but it wasn't needed.</div>
        <div class="example-sentence">"I <em>didn't need to take</em> an umbrella." → It wasn't necessary (maybe I took one, maybe not).</div>
      `
    },

  };
})();
