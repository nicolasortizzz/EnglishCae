// ============================================
// Block 3 — Advanced C1 Grammar
// ~120 exercises covering inversion, subjunctive,
// cleft sentences, participle clauses, advanced modals,
// and gerund/infinitive patterns
// ============================================

(function() {
  if (!window.BlocksData) window.BlocksData = {};

  window.BlocksData['3'] = {
    id: '3',
    title: 'Advanced C1 Grammar',
    subtitle: 'Months 4-7 · Your maximum priority',
    description: 'The most important block for you. Contains exactly the topics where you struggled in the test: inversions, subjunctive, cleft sentences, and participle clauses.',
    topics: [

      // ─────────────────────────────────────────────
      // TOPIC 3.1: Negative Inversion
      // ─────────────────────────────────────────────
      {
        id: 'negative-inversion',
        title: 'Negative Inversion',
        description: '"No sooner had I... than" — inverted word order.',
        theory: `
          <h4>What Is Negative Inversion?</h4>
          <p>When a <strong>negative or restrictive adverbial</strong> is placed at the beginning of a sentence for emphasis, the subject and auxiliary verb are <strong>inverted</strong> (like in a question). This is a hallmark of <strong>formal, written C1-level English</strong>.</p>

          <h4>Key Negative Inversion Patterns</h4>
          <table class="theory-table">
            <tr><th>Trigger Expression</th><th>Normal Order</th><th>Inverted Order</th></tr>
            <tr><td>Never</td><td>I have never seen such beauty.</td><td><em>Never have I seen</em> such beauty.</td></tr>
            <tr><td>Rarely</td><td>She rarely complains.</td><td><em>Rarely does she complain</em>.</td></tr>
            <tr><td>Seldom</td><td>We seldom eat out.</td><td><em>Seldom do we eat</em> out.</td></tr>
            <tr><td>Hardly / Scarcely... when</td><td>I had hardly arrived when it rained.</td><td><em>Hardly had I arrived</em> when it rained.</td></tr>
            <tr><td>No sooner... than</td><td>She had no sooner left than it started.</td><td><em>No sooner had she left</em> than it started.</td></tr>
            <tr><td>Not only... but also</td><td>He not only lied but also stole.</td><td><em>Not only did he lie</em>, but he also stole.</td></tr>
            <tr><td>Under no circumstances</td><td>You must not touch this.</td><td><em>Under no circumstances must you</em> touch this.</td></tr>
            <tr><td>At no time</td><td>I was never informed.</td><td><em>At no time was I</em> informed.</td></tr>
            <tr><td>On no account</td><td>You should not open this door.</td><td><em>On no account should you</em> open this door.</td></tr>
            <tr><td>In no way</td><td>This does not affect the result.</td><td><em>In no way does this affect</em> the result.</td></tr>
            <tr><td>Only when / Only after / Only by</td><td>I understood only when I read it again.</td><td><em>Only when I read it again did I</em> understand.</td></tr>
            <tr><td>Not until</td><td>He didn't realise until later.</td><td><em>Not until later did he</em> realise.</td></tr>
            <tr><td>Little</td><td>She little knew what would happen.</td><td><em>Little did she know</em> what would happen.</td></tr>
          </table>

          <h4>How Inversion Works</h4>
          <p>The structure follows <strong>question word order</strong>:</p>
          <ul>
            <li>If there's an auxiliary (have, had, will, can, etc.): <strong>Adverbial + Auxiliary + Subject + Main Verb</strong></li>
            <li>If there's no auxiliary: <strong>add do/does/did</strong>: <em>"Rarely <strong>does</strong> he speak."</em></li>
          </ul>

          <h4>⚠️ Common Mistakes</h4>
          <ul>
            <li>❌ "No sooner had I left <em>when</em>..." → ✅ "No sooner... <em>than</em>"</li>
            <li>❌ "Hardly had I left <em>than</em>..." → ✅ "Hardly... <em>when</em>"</li>
            <li>❌ "Not only he lied..." → ✅ "Not only <em>did he lie</em>..."</li>
          </ul>

          <h4>C1 Exam Tip</h4>
          <p>Negative inversion appears frequently in <strong>Part 4 (Key Word Transformations)</strong>. You'll be given a normal sentence and asked to rewrite it using "NO SOONER", "HARDLY", "NOT ONLY", etc. Know the trigger + word order by heart.</p>
        `,
        exercises: [
          // --- Multiple Choice ---
          {
            type: 'multiple-choice',
            question: 'No sooner _______ the station than the train departed.',
            options: ['I had reached', 'had I reached', 'I reached', 'did I reach'],
            correctIndex: 1,
            explanation: '"No sooner" triggers inversion: auxiliary (had) before subject (I). "No sooner had I reached... than..."'
          },
          {
            type: 'multiple-choice',
            question: 'Rarely _______ such a beautiful sunset.',
            options: ['I have seen', 'have I seen', 'I see', 'do I saw'],
            correctIndex: 1,
            explanation: '"Rarely" triggers inversion: "Rarely have I seen..." — auxiliary before subject.'
          },
          {
            type: 'multiple-choice',
            question: 'Not only _______ the exam, but she also got the highest score.',
            options: ['she passed', 'did she pass', 'she did pass', 'passed she'],
            correctIndex: 1,
            explanation: '"Not only" triggers inversion with do/does/did: "Not only did she pass..."'
          },
          {
            type: 'multiple-choice',
            question: '_______ had we sat down when the fire alarm went off.',
            options: ['Hardly', 'No sooner', 'Rarely', 'Seldom'],
            correctIndex: 0,
            explanation: '"Hardly... when" is the correct pairing. "No sooner" pairs with "than".'
          },
          {
            type: 'multiple-choice',
            question: 'Under no circumstances _______ this room without permission.',
            options: ['you may enter', 'may you enter', 'you enter', 'enter you may'],
            correctIndex: 1,
            explanation: '"Under no circumstances" triggers inversion: modal (may) before subject (you).'
          },
          {
            type: 'multiple-choice',
            question: 'Little _______ that her speech would change the course of the election.',
            options: ['she knew', 'did she know', 'she did know', 'knew she'],
            correctIndex: 1,
            explanation: '"Little" triggers inversion. No existing auxiliary → add "did": "Little did she know..."'
          },
          {
            type: 'multiple-choice',
            question: 'Only after reading the letter _______ the truth.',
            options: ['she understood', 'did she understand', 'she did understand', 'understood she'],
            correctIndex: 1,
            explanation: '"Only after..." triggers inversion in the MAIN clause: "Only after... did she understand."'
          },
          {
            type: 'multiple-choice',
            question: 'At no time _______ aware of the danger.',
            options: ['I was', 'was I', 'I am', 'am I'],
            correctIndex: 1,
            explanation: '"At no time" triggers inversion: "At no time was I aware..."'
          },

          // --- Fill in the blank ---
          {
            type: 'fill-in-the-blank',
            question: 'Seldom _______ (he / make) such a serious mistake.',
            answer: ['does he make', 'has he made'],
            hint: 'Inversion: auxiliary + subject + verb.',
            explanation: '"Seldom" triggers inversion. No auxiliary in the original → add "does": "Seldom does he make..."'
          },
          {
            type: 'fill-in-the-blank',
            question: 'Not until the results were announced _______ (they / realise) the gravity of the situation.',
            answer: ['did they realise', 'did they realize'],
            hint: '"Not until..." triggers inversion in the main clause.',
            explanation: '"Not until" triggers inversion in the main clause: "Not until... did they realise."'
          },
          {
            type: 'fill-in-the-blank',
            question: 'Hardly _______ (I / finish) speaking when the audience started clapping.',
            answer: ['had I finished'],
            hint: 'Past Perfect inversion: had + subject + V3... when.',
            explanation: '"Hardly... when" with Past Perfect: "Hardly had I finished... when..."'
          },
          {
            type: 'fill-in-the-blank',
            question: 'Never before _______ (the company / face) such a serious crisis.',
            answer: ['had the company faced', 'has the company faced'],
            hint: 'Past Perfect or Present Perfect inversion.',
            explanation: '"Never before" triggers inversion: "Never before had/has the company faced..."'
          },

          // --- Key Word Transformations ---
          {
            type: 'key-word-transformation',
            original: 'I had never experienced such hospitality before.',
            keyword: 'NEVER',
            promptBefore: '',
            promptAfter: 'such hospitality.',
            answer: ['Never before had I experienced', 'Never had I experienced'],
            explanation: '"Never" at the start triggers inversion: "Never (before) had I experienced..."'
          },
          {
            type: 'key-word-transformation',
            original: 'She had just left the building when the explosion happened.',
            keyword: 'SOONER',
            promptBefore: 'No',
            promptAfter: 'the building than the explosion happened.',
            answer: ['sooner had she left'],
            explanation: '"No sooner had she left... than" — Past Perfect inversion + "than".'
          },
          {
            type: 'key-word-transformation',
            original: 'He not only broke the window, but he also damaged the car.',
            keyword: 'ONLY',
            promptBefore: 'Not',
            promptAfter: 'the window, but he also damaged the car.',
            answer: ['only did he break'],
            explanation: '"Not only did he break" — inversion with "did" for Past Simple.'
          },
          {
            type: 'key-word-transformation',
            original: 'The teacher didn\'t discover the cheating until the end of the exam.',
            keyword: 'NOT',
            promptBefore: '',
            promptAfter: 'the cheating.',
            answer: ['Not until the end of the exam did the teacher discover'],
            explanation: '"Not until" moves to front; main clause inverts: "Not until... did the teacher discover."'
          },

          // --- Error Correction ---
          {
            type: 'error-correction',
            question: 'No sooner had I left when it started to rain.',
            answer: ['No sooner had I left than it started to rain.'],
            explanation: '"No sooner" pairs with "than", NOT "when". "Hardly/Scarcely" pairs with "when".'
          },
          {
            type: 'error-correction',
            question: 'Not only she passed the exam, but she also got the highest mark.',
            answer: ['Not only did she pass the exam, but she also got the highest mark.'],
            explanation: '"Not only" triggers inversion: "Not only did she pass..." — subject-auxiliary inversion is required.'
          },
          {
            type: 'error-correction',
            question: 'Hardly I had finished my lunch when the phone rang.',
            answer: ['Hardly had I finished my lunch when the phone rang.'],
            explanation: '"Hardly" triggers inversion: auxiliary "had" comes before subject "I".'
          },
        ]
      },

      // ─────────────────────────────────────────────
      // TOPIC 3.2: Inversion in Conditionals
      // ─────────────────────────────────────────────
      {
        id: 'conditional-inversion',
        title: 'Inversion in Conditionals',
        description: '"Had I known..." = "If I had known..."',
        theory: `
          <h4>Replacing "If" with Inversion</h4>
          <p>In <strong>formal English</strong>, you can remove "if" and invert the subject and auxiliary to create conditional sentences. This is common in C1 writing and in key word transformations.</p>

          <table class="theory-table">
            <tr><th>Conditional</th><th>Normal "If" Form</th><th>Inverted Form</th></tr>
            <tr>
              <td>2nd (Unreal present)</td>
              <td>If I <em>were</em> you...</td>
              <td><em>Were I</em> you...</td>
            </tr>
            <tr>
              <td>2nd (with "should")</td>
              <td>If you <em>should</em> need help...</td>
              <td><em>Should you</em> need help...</td>
            </tr>
            <tr>
              <td>3rd (Unreal past)</td>
              <td>If she <em>had known</em>...</td>
              <td><em>Had she known</em>...</td>
            </tr>
            <tr>
              <td>1st (formal/unlikely)</td>
              <td>If the company <em>should</em> fail...</td>
              <td><em>Should the company</em> fail...</td>
            </tr>
          </table>

          <h4>Rules</h4>
          <ul>
            <li>Only <strong>were</strong>, <strong>had</strong>, and <strong>should</strong> can be inverted in conditionals</li>
            <li>❌ "Did I know..." (WRONG — "did" is not used for conditional inversion)</li>
            <li>The inverted form is always <strong>more formal</strong> than the "if" version</li>
            <li>"Were" is used for ALL persons in formal conditionals: "Were he...", "Were I...", "Were they..."</li>
          </ul>

          <h4>Negative Conditional Inversion</h4>
          <p>Use "not" after the subject (not contracted):</p>
          <div class="example-sentence">"<em>Had</em> she <em>not</em> warned me, I would have been in trouble."</div>
          <div class="example-sentence">❌ "Hadn't she warned me..." → ✅ "Had she not warned me..."</div>

          <h4>C1 Exam Tip</h4>
          <p>Conditional inversion appears in Part 4 transformations. Watch for keywords like HAD, WERE, SHOULD in the keyword slot — they signal this structure.</p>
        `,
        exercises: [
          // --- Multiple Choice ---
          {
            type: 'multiple-choice',
            question: '_______ I known about the delay, I would have taken a different route.',
            options: ['If', 'Had', 'Were', 'Should'],
            correctIndex: 1,
            explanation: 'Third conditional inversion: "Had I known..." = "If I had known..."'
          },
          {
            type: 'multiple-choice',
            question: '_______ you need any further assistance, please do not hesitate to contact us.',
            options: ['If', 'Had', 'Were', 'Should'],
            correctIndex: 3,
            explanation: '"Should you need..." = "If you should need..." — formal first conditional for unlikely events.'
          },
          {
            type: 'multiple-choice',
            question: '_______ it not for your support, I would never have succeeded.',
            options: ['Had', 'Were', 'Should', 'If'],
            correctIndex: 1,
            explanation: '"Were it not for..." = "If it were not for..." — second conditional inversion.'
          },
          {
            type: 'multiple-choice',
            question: 'Had she _______ the consequences, she would never have accepted the offer.',
            options: ['known', 'knew', 'know', 'knowing'],
            correctIndex: 0,
            explanation: 'Third conditional: Had + subject + past participle: "Had she known..."'
          },
          {
            type: 'multiple-choice',
            question: 'Which sentence is grammatically CORRECT?',
            options: [
              'Did I know the answer, I would tell you.',
              'Were I to know the answer, I would tell you.',
              'Was I knowing the answer, I would tell you.',
              'Have I known the answer, I would tell you.'
            ],
            correctIndex: 1,
            explanation: '"Were I to know..." is correct. Only were, had, and should can be inverted in conditionals — never "did", "was", or "have".'
          },
          {
            type: 'multiple-choice',
            question: '_______ the government to increase taxes, there would be widespread protests.',
            options: ['Were', 'Had', 'Should', 'Did'],
            correctIndex: 0,
            explanation: '"Were the government to increase..." = "If the government were to increase..." — second conditional inversion with "to" infinitive.'
          },

          // --- Fill in the blank ---
          {
            type: 'fill-in-the-blank',
            question: '_______ I in your position, I would accept the job offer. (formal)',
            answer: ['Were'],
            hint: 'Second conditional inversion. "If I were..." becomes...?',
            explanation: '"Were I in your position..." = formal inversion of "If I were in your position..."'
          },
          {
            type: 'fill-in-the-blank',
            question: '_______ the weather been better, we would have gone to the beach.',
            answer: ['Had'],
            hint: 'Third conditional inversion.',
            explanation: '"Had the weather been better..." = "If the weather had been better..."'
          },
          {
            type: 'fill-in-the-blank',
            question: '_______ any problems arise during the installation, call our helpline.',
            answer: ['Should'],
            hint: 'Formal first conditional for unlikely/possible events.',
            explanation: '"Should any problems arise..." = "If any problems should arise..." — formal first conditional.'
          },
          {
            type: 'fill-in-the-blank',
            question: 'Had it not _______ for the firefighters, the building would have been completely destroyed.',
            answer: ['been'],
            hint: '"If it had not been for..." inverted.',
            explanation: '"Had it not been for..." = "If it had not been for..." — third conditional with "but for" meaning.'
          },

          // --- Key Word Transformations ---
          {
            type: 'key-word-transformation',
            original: 'If I had studied harder, I would have passed the exam.',
            keyword: 'HAD',
            promptBefore: '',
            promptAfter: 'harder, I would have passed the exam.',
            answer: ['Had I studied'],
            explanation: 'Remove "If" and invert: "Had I studied harder..."'
          },
          {
            type: 'key-word-transformation',
            original: 'If you should have any questions, feel free to ask.',
            keyword: 'SHOULD',
            promptBefore: '',
            promptAfter: 'any questions, feel free to ask.',
            answer: ['Should you have'],
            explanation: '"Should you have..." = "If you should have..." — formal conditional inversion.'
          },
          {
            type: 'key-word-transformation',
            original: 'If it were not for his dedication, the project would fail.',
            keyword: 'WERE',
            promptBefore: '',
            promptAfter: 'for his dedication, the project would fail.',
            answer: ['Were it not'],
            explanation: '"Were it not for..." = "If it were not for..."'
          },
          {
            type: 'key-word-transformation',
            original: 'If I had not seen it with my own eyes, I would never have believed it.',
            keyword: 'HAD',
            promptBefore: '',
            promptAfter: 'it with my own eyes, I would never have believed it.',
            answer: ['Had I not seen'],
            explanation: 'Negative inversion: "Had I not seen..." — "not" goes after the subject.'
          },

          // --- Error Correction ---
          {
            type: 'error-correction',
            question: 'Did I know the answer, I would tell you.',
            answer: ['Were I to know the answer, I would tell you.', 'If I knew the answer, I would tell you.'],
            explanation: '"Did" cannot be used for conditional inversion. Only "were", "had", and "should" can be inverted.'
          },
          {
            type: 'error-correction',
            question: "Hadn't she told me, I would have missed the meeting.",
            answer: ['Had she not told me, I would have missed the meeting.'],
            explanation: 'In formal inverted conditionals, contractions are NOT used. "Had she not..." is correct, not "Hadn\'t she...".'
          },
        ]
      },

      // ─────────────────────────────────────────────
      // TOPIC 3.3: Subjunctive & Influence Verbs
      // ─────────────────────────────────────────────
      {
        id: 'subjunctive',
        title: 'Subjunctive & Influence Verbs',
        description: '"Recommend that he take" — formal subjunctive.',
        theory: `
          <h4>The Subjunctive in English</h4>
          <p>The subjunctive uses the <strong>base form of the verb</strong> (infinitive without "to") regardless of the subject. It's used after certain verbs and adjectives that express <strong>demand, suggestion, recommendation, or necessity</strong>.</p>

          <h4>Subjunctive Triggers</h4>
          <table class="theory-table">
            <tr><th>Category</th><th>Triggers</th><th>Example</th></tr>
            <tr>
              <td>Verbs</td>
              <td>recommend, suggest, insist, demand, propose, request, require, urge, advise, ask</td>
              <td>I <em>recommend</em> that he <strong>take</strong> the exam.</td>
            </tr>
            <tr>
              <td>Adjectives</td>
              <td>essential, vital, important, necessary, crucial, imperative, desirable</td>
              <td>It is <em>essential</em> that she <strong>be</strong> present.</td>
            </tr>
            <tr>
              <td>Nouns</td>
              <td>recommendation, suggestion, requirement, demand, proposal, insistence</td>
              <td>The <em>recommendation</em> that he <strong>resign</strong> was rejected.</td>
            </tr>
          </table>

          <h4>Key Points</h4>
          <ul>
            <li>The subjunctive form is <strong>always the base form</strong>: he <em>take</em> (not "takes"), she <em>be</em> (not "is"), it <em>have</em> (not "has")</li>
            <li>Negative: that he <em>not take</em> (NOT "that he doesn't take")</li>
            <li>Passive subjunctive: that it <em>be done</em> (NOT "that it is done")</li>
            <li>British English sometimes uses "should + base form" as an alternative: "I suggest that he <em>should take</em>..."</li>
          </ul>

          <h4>⚠️ Common Mistakes</h4>
          <div class="example-sentence">❌ "The doctor recommended that she <em>takes</em> more rest."</div>
          <div class="example-sentence">✅ "The doctor recommended that she <em>take</em> more rest."</div>
          <div class="example-sentence">❌ "It is essential that the report <em>is submitted</em> on time."</div>
          <div class="example-sentence">✅ "It is essential that the report <em>be submitted</em> on time."</div>

          <h4>Fixed Subjunctive Expressions</h4>
          <ul>
            <li><em>If need be</em> (= if necessary)</li>
            <li><em>Be that as it may</em> (= nevertheless)</li>
            <li><em>Far be it from me to...</em> (= I wouldn't dare to...)</li>
            <li><em>Come what may</em> (= whatever happens)</li>
            <li><em>God save the King/Queen</em></li>
          </ul>
        `,
        exercises: [
          // --- Multiple Choice ---
          {
            type: 'multiple-choice',
            question: 'The committee recommended that the proposal _______.',
            options: ['is accepted', 'be accepted', 'was accepted', 'would be accepted'],
            correctIndex: 1,
            explanation: 'Subjunctive after "recommend": base form "be" (passive subjunctive: "be accepted").'
          },
          {
            type: 'multiple-choice',
            question: 'It is essential that every employee _______ the training session.',
            options: ['attends', 'attend', 'is attending', 'will attend'],
            correctIndex: 1,
            explanation: 'Subjunctive after "essential": base form "attend" regardless of subject.'
          },
          {
            type: 'multiple-choice',
            question: 'The doctor insisted that she _______ in bed for a week.',
            options: ['stays', 'stay', 'stayed', 'is staying'],
            correctIndex: 1,
            explanation: '"Insist" triggers the subjunctive: base form "stay" (not "stays").'
          },
          {
            type: 'multiple-choice',
            question: 'She demanded that he _______ her the truth.',
            options: ['tells', 'tell', 'told', 'would tell'],
            correctIndex: 1,
            explanation: '"Demand" triggers the subjunctive: base form "tell".'
          },
          {
            type: 'multiple-choice',
            question: 'It is vital that the information _______ confidential.',
            options: ['remains', 'remain', 'is remaining', 'will remain'],
            correctIndex: 1,
            explanation: 'Subjunctive after "vital": "that the information remain" (base form).'
          },
          {
            type: 'multiple-choice',
            question: 'The manager proposed that a new system _______.',
            options: ['is implemented', 'be implemented', 'was implemented', 'implements'],
            correctIndex: 1,
            explanation: '"Propose" triggers subjunctive. Passive subjunctive: "be implemented".'
          },
          {
            type: 'multiple-choice',
            question: 'The regulation requires that all passengers _______ their seatbelts.',
            options: ['fasten', 'fastens', 'are fastening', 'will fasten'],
            correctIndex: 0,
            explanation: '"Require" triggers the subjunctive: base form "fasten".'
          },
          {
            type: 'multiple-choice',
            question: 'It is imperative that the suspect _______ released before the trial.',
            options: ['is not', 'not be', 'does not get', 'will not be'],
            correctIndex: 1,
            explanation: 'Negative subjunctive: "not" + base form. "that the suspect not be released" (no "does not").'
          },

          // --- Fill in the blank ---
          {
            type: 'fill-in-the-blank',
            question: 'The board suggested that the CEO _______ (resign).',
            answer: ['resign'],
            hint: 'Subjunctive = base form, regardless of subject.',
            explanation: 'After "suggest" the subjunctive requires the base form: "resign" (not "resigns").'
          },
          {
            type: 'fill-in-the-blank',
            question: 'It is crucial that this problem _______ (resolve) immediately.',
            answer: ['be resolved'],
            hint: 'Passive subjunctive: be + past participle.',
            explanation: 'Passive subjunctive: "be resolved" (not "is resolved").'
          },
          {
            type: 'fill-in-the-blank',
            question: 'The teacher requested that each student _______ (submit) the assignment by Friday.',
            answer: ['submit'],
            hint: 'Subjunctive base form after "request".',
            explanation: '"Request" triggers subjunctive: base form "submit" (not "submits").'
          },
          {
            type: 'fill-in-the-blank',
            question: 'They insisted that she _______ (not / leave) the country.',
            answer: ['not leave'],
            hint: 'Negative subjunctive: not + base form.',
            explanation: 'Negative subjunctive: "not leave" (NOT "doesn\'t leave" or "not leaves").'
          },

          // --- Key Word Transformations ---
          {
            type: 'key-word-transformation',
            original: 'The doctor said it was very important for her to rest.',
            keyword: 'ESSENTIAL',
            promptBefore: 'The doctor said it was',
            promptAfter: 'rest.',
            answer: ['essential that she'],
            explanation: '"It was essential that she rest" — subjunctive after "essential".'
          },
          {
            type: 'key-word-transformation',
            original: 'They said the report must be submitted by Monday.',
            keyword: 'INSISTED',
            promptBefore: 'They',
            promptAfter: 'submitted by Monday.',
            answer: ['insisted that the report be'],
            explanation: '"Insisted that the report be submitted" — subjunctive after "insist".'
          },

          // --- Error Correction ---
          {
            type: 'error-correction',
            question: 'The manager recommended that she takes a day off.',
            answer: ['The manager recommended that she take a day off.'],
            explanation: 'Subjunctive after "recommend": base form "take" not "takes".'
          },
          {
            type: 'error-correction',
            question: 'It is essential that every participant is registered before the event.',
            answer: ['It is essential that every participant be registered before the event.'],
            explanation: 'Subjunctive after "essential": "be registered" not "is registered".'
          },
        ]
      },

      // ─────────────────────────────────────────────
      // TOPIC 3.4: Cleft Sentences (It / What)
      // ─────────────────────────────────────────────
      {
        id: 'cleft-sentences',
        title: 'Cleft Sentences (It/What)',
        description: '"It was only when... that" — emphasis structures.',
        theory: `
          <h4>What Are Cleft Sentences?</h4>
          <p>Cleft sentences <strong>"split" a simple sentence</strong> into two parts to <strong>emphasise</strong> one element. They are very common in C1 writing and speaking, and heavily tested in Part 4 transformations.</p>

          <h4>Types of Cleft Sentences</h4>
          <table class="theory-table">
            <tr><th>Type</th><th>Structure</th><th>Example</th></tr>
            <tr>
              <td><strong>It-cleft</strong></td>
              <td>It + be + focused element + that/who</td>
              <td><em>It was John who/that</em> broke the window.</td>
            </tr>
            <tr>
              <td><strong>What-cleft</strong></td>
              <td>What + clause + be + focused element</td>
              <td><em>What I need is</em> a holiday.</td>
            </tr>
            <tr>
              <td><strong>All-cleft</strong></td>
              <td>All + clause + be + focused element</td>
              <td><em>All I want is</em> peace and quiet.</td>
            </tr>
            <tr>
              <td><strong>The thing/reason/place</strong></td>
              <td>The thing/reason/place + that/why/where + clause + be</td>
              <td><em>The reason why I called was</em> to apologise.</td>
            </tr>
          </table>

          <h4>It-Cleft in Detail</h4>
          <p>Emphasises <strong>who, what, when, where, or why</strong> something happened:</p>
          <div class="example-sentence">Normal: "She told me the news." → <em>It was she who told me the news.</em> (who did it)</div>
          <div class="example-sentence">Normal: "He left on Monday." → <em>It was on Monday that he left.</em> (when)</div>
          <div class="example-sentence">Normal: "I only realised later." → <em>It was only later that I realised.</em> (when)</div>

          <h4>What-Cleft in Detail</h4>
          <p>Emphasises the <strong>action or thing</strong>:</p>
          <div class="example-sentence">Normal: "I need more time." → <em>What I need is more time.</em></div>
          <div class="example-sentence">Normal: "She said something surprising." → <em>What she said was surprising.</em></div>
          <div class="example-sentence">Normal: "He did something remarkable." → <em>What he did was remarkable.</em></div>

          <h4>⚠️ Common Mistakes</h4>
          <ul>
            <li>❌ "It was only when I read the letter <em>when</em> I understood." → ✅ "...that I understood."</li>
            <li>❌ "What I need <em>it is</em> more time." → ✅ "What I need <em>is</em> more time."</li>
          </ul>
        `,
        exercises: [
          // --- Multiple Choice ---
          {
            type: 'multiple-choice',
            question: '_______ I really need is a good night\'s sleep.',
            options: ['What', 'It', 'That', 'Which'],
            correctIndex: 0,
            explanation: 'What-cleft: "What I really need is..." emphasises the thing needed.'
          },
          {
            type: 'multiple-choice',
            question: 'It was only when she read the report _______ she understood the problem.',
            options: ['when', 'that', 'which', 'what'],
            correctIndex: 1,
            explanation: 'It-cleft: "It was only when... that..." — always "that", never "when" after the emphasised element.'
          },
          {
            type: 'multiple-choice',
            question: 'It _______ in Paris that they first met.',
            options: ['is', 'was', 'has been', 'were'],
            correctIndex: 1,
            explanation: 'It-cleft with past reference: "It was in Paris that they first met."'
          },
          {
            type: 'multiple-choice',
            question: '_______ really annoys me is his constant complaining.',
            options: ['What', 'It', 'The fact', 'Which'],
            correctIndex: 0,
            explanation: 'What-cleft: "What really annoys me is..." — "What" = "The thing that".'
          },
          {
            type: 'multiple-choice',
            question: 'It was the manager _______ made the final decision.',
            options: ['who', 'which', 'what', 'when'],
            correctIndex: 0,
            explanation: 'It-cleft emphasising a person: "It was the manager who..." (use "who" for people).'
          },
          {
            type: 'multiple-choice',
            question: '_______ she did was resign from the committee.',
            options: ['What', 'It', 'All', 'That'],
            correctIndex: 0,
            explanation: 'What-cleft emphasising an action: "What she did was resign..."'
          },
          {
            type: 'multiple-choice',
            question: 'All I _______ is an explanation.',
            options: ['need', 'want is', 'want', 'am wanting'],
            correctIndex: 2,
            explanation: 'All-cleft: "All I want is an explanation." — "All" replaces "What" for emphasis.'
          },

          // --- Fill in the blank ---
          {
            type: 'fill-in-the-blank',
            question: 'It _______ her attitude that I found most difficult to deal with.',
            answer: ['was'],
            hint: 'It-cleft: It + be + focused element + that.',
            explanation: 'It-cleft: "It was her attitude that..." — "was" matches past context.'
          },
          {
            type: 'fill-in-the-blank',
            question: 'What I _______ (find) most interesting was the final chapter.',
            answer: ['found'],
            hint: 'What-cleft with past reference.',
            explanation: 'What-cleft: "What I found most interesting was..." — past tense in both clauses.'
          },
          {
            type: 'fill-in-the-blank',
            question: 'The reason _______ I called was to apologise.',
            answer: ['why'],
            hint: 'The reason + ??? + clause.',
            explanation: '"The reason why I called was..." — "why" connects reason to explanation.'
          },
          {
            type: 'fill-in-the-blank',
            question: 'It was not until midnight _______ the guests finally left.',
            answer: ['that'],
            hint: 'It-cleft with "not until": always followed by...?',
            explanation: '"It was not until... that..." — always "that", never "when" or "which".'
          },

          // --- Key Word Transformations ---
          {
            type: 'key-word-transformation',
            original: 'I need more practice, not more theory.',
            keyword: 'WHAT',
            promptBefore: '',
            promptAfter: 'more practice, not more theory.',
            answer: ['What I need is'],
            explanation: 'What-cleft: "What I need is more practice..."'
          },
          {
            type: 'key-word-transformation',
            original: 'She didn\'t realise the truth until she read the letter.',
            keyword: 'ONLY',
            promptBefore: 'It was',
            promptAfter: 'she realised the truth.',
            answer: ['only when she read the letter that'],
            explanation: 'It-cleft: "It was only when she read the letter that she realised..."'
          },
          {
            type: 'key-word-transformation',
            original: 'His laziness caused the problem.',
            keyword: 'WAS',
            promptBefore: 'It',
            promptAfter: 'that caused the problem.',
            answer: ['was his laziness'],
            explanation: 'It-cleft: "It was his laziness that caused the problem."'
          },
          {
            type: 'key-word-transformation',
            original: 'I really hate his arrogance.',
            keyword: 'WHAT',
            promptBefore: '',
            promptAfter: 'his arrogance.',
            answer: ['What I really hate is'],
            explanation: 'What-cleft: "What I really hate is his arrogance."'
          },

          // --- Error Correction ---
          {
            type: 'error-correction',
            question: 'It was only when I arrived when I realised the door was locked.',
            answer: ['It was only when I arrived that I realised the door was locked.'],
            explanation: 'It-cleft: always "that" after the emphasised element, never double "when".'
          },
          {
            type: 'error-correction',
            question: 'What I need it is a holiday.',
            answer: ['What I need is a holiday.'],
            explanation: 'What-cleft: no extra "it" — "What I need is..." not "What I need it is...".'
          },
        ]
      },

      // ─────────────────────────────────────────────
      // TOPIC 3.5: Participle Clauses
      // ─────────────────────────────────────────────
      {
        id: 'participle-clauses',
        title: 'Participle Clauses',
        description: '"Startled by the noise, the cat..." — reduced clauses.',
        theory: `
          <h4>What Are Participle Clauses?</h4>
          <p>Participle clauses are <strong>reduced versions of full clauses</strong>. They remove the subject and conjunction, making sentences more concise and formal. They are very common in <strong>C1-level writing</strong>.</p>

          <h4>Types of Participle Clauses</h4>
          <table class="theory-table">
            <tr><th>Type</th><th>Structure</th><th>Replaces</th><th>Example</th></tr>
            <tr>
              <td><strong>Present (-ing)</strong></td>
              <td>V-ing, main clause</td>
              <td>Because / While / As clause</td>
              <td><em>Feeling tired</em>, she went to bed. (= Because she felt tired...)</td>
            </tr>
            <tr>
              <td><strong>Past (-ed / V3)</strong></td>
              <td>V3/ed, main clause</td>
              <td>Because + passive clause</td>
              <td><em>Shocked by the news</em>, he sat down. (= Because he was shocked...)</td>
            </tr>
            <tr>
              <td><strong>Perfect (having + V3)</strong></td>
              <td>Having + V3, main clause</td>
              <td>After / Because + past action</td>
              <td><em>Having finished</em> the report, she left. (= After she had finished...)</td>
            </tr>
            <tr>
              <td><strong>Perfect passive</strong></td>
              <td>Having been + V3, main clause</td>
              <td>After + passive past action</td>
              <td><em>Having been warned</em>, they left early. (= After they had been warned...)</td>
            </tr>
          </table>

          <h4>Key Rule: Same Subject</h4>
          <p>⚠️ The subject of the participle clause MUST be the same as the main clause subject:</p>
          <div class="example-sentence">✅ "<em>Walking home</em>, <strong>I</strong> noticed a strange car." (I was walking, I noticed)</div>
          <div class="example-sentence">❌ "<em>Walking home</em>, <strong>the rain</strong> started." (the rain wasn't walking!)</div>

          <h4>Functions</h4>
          <ul>
            <li><strong>Reason:</strong> "<em>Not knowing</em> what to do, she called her mother." (= Because she didn't know...)</li>
            <li><strong>Time:</strong> "<em>Arriving</em> at the station, I bought a ticket." (= When I arrived...)</li>
            <li><strong>Result:</strong> "The storm destroyed the bridge, <em>causing</em> major delays." (= which caused...)</li>
            <li><strong>Condition:</strong> "<em>Used correctly</em>, this tool can save you hours." (= If it is used correctly...)</li>
          </ul>

          <h4>C1 Exam Tip</h4>
          <p>Participle clauses appear in <strong>all parts of the C1 exam</strong>. In writing, using them demonstrates advanced grammar. In transformations, you may need to reduce a full clause into a participle clause.</p>
        `,
        exercises: [
          // --- Multiple Choice ---
          {
            type: 'multiple-choice',
            question: '_______ the email, she immediately called her boss.',
            options: ['Having read', 'Have read', 'Being read', 'To reading'],
            correctIndex: 0,
            explanation: 'Perfect participle: "Having read..." = "After she had read..." — the reading happened first.'
          },
          {
            type: 'multiple-choice',
            question: '_______ by the critics, the film was withdrawn from cinemas.',
            options: ['Harshly criticising', 'Harshly criticised', 'Having harshly criticising', 'Being harshly criticise'],
            correctIndex: 1,
            explanation: 'Past participle (passive meaning): "Harshly criticised" = "Because it was harshly criticised..."'
          },
          {
            type: 'multiple-choice',
            question: '_______ what to say, he remained silent.',
            options: ['Not knowing', 'Not known', 'Having not know', 'Not to know'],
            correctIndex: 0,
            explanation: 'Present participle (negative): "Not knowing..." = "Because he didn\'t know..."'
          },
          {
            type: 'multiple-choice',
            question: 'The volcano erupted violently, _______ widespread panic.',
            options: ['caused', 'causing', 'having caused', 'to cause'],
            correctIndex: 1,
            explanation: 'Present participle for result: "...causing widespread panic" = "which caused..."'
          },
          {
            type: 'multiple-choice',
            question: '_______ in the rain for two hours, we were completely soaked.',
            options: ['Standing', 'Having stood', 'Having been standing', 'Stood'],
            correctIndex: 1,
            explanation: 'Perfect participle for an action before the main clause: "Having stood..." = "After we had stood..."'
          },
          {
            type: 'multiple-choice',
            question: '_______ carefully, the instructions are quite easy to follow.',
            options: ['Read', 'Having read', 'Reading', 'Being read'],
            correctIndex: 0,
            explanation: 'Past participle (passive/conditional): "Read carefully" = "If they are read carefully..."'
          },
          {
            type: 'multiple-choice',
            question: 'Which sentence is INCORRECT?',
            options: [
              'Walking to work, I saw a deer.',
              'Walking to work, the rain started.',
              'Exhausted by the journey, she fell asleep.',
              'Having finished the exam, he left the room.'
            ],
            correctIndex: 1,
            explanation: '"Walking to work, the rain started" — the rain wasn\'t walking! The subjects must match (dangling participle error).'
          },

          // --- Fill in the blank ---
          {
            type: 'fill-in-the-blank',
            question: '_______ (warn) about the danger, they decided to take a different route.',
            answer: ['Having been warned'],
            hint: 'Perfect passive participle: Having been + V3.',
            explanation: '"Having been warned" = "After they had been warned..." — perfect passive participle.'
          },
          {
            type: 'fill-in-the-blank',
            question: '_______ (not / want) to cause trouble, I kept quiet.',
            answer: ['Not wanting'],
            hint: 'Negative present participle.',
            explanation: '"Not wanting to cause trouble" = "Because I didn\'t want to cause trouble..."'
          },
          {
            type: 'fill-in-the-blank',
            question: 'The letter, _______ (write) in French, was difficult for me to understand.',
            answer: ['written'],
            hint: 'Past participle (passive): the letter was written in French.',
            explanation: 'Past participle as reduced relative clause: "written in French" = "which was written in French".'
          },
          {
            type: 'fill-in-the-blank',
            question: '_______ (complete) all the tasks, she handed in her assignment.',
            answer: ['Having completed'],
            hint: 'Perfect participle for a completed action before the main event.',
            explanation: '"Having completed..." = "After she had completed..." — perfect participle.'
          },

          // --- Key Word Transformations ---
          {
            type: 'key-word-transformation',
            original: 'Because she didn\'t know anyone at the party, she felt lonely.',
            keyword: 'KNOWING',
            promptBefore: 'Not',
            promptAfter: 'at the party, she felt lonely.',
            answer: ['knowing anyone'],
            explanation: 'Reduce "Because she didn\'t know" → "Not knowing" (negative present participle).'
          },
          {
            type: 'key-word-transformation',
            original: 'After the team had won the championship, they celebrated all night.',
            keyword: 'HAVING',
            promptBefore: '',
            promptAfter: 'the championship, the team celebrated all night.',
            answer: ['Having won'],
            explanation: '"Having won" = "After they had won..." — perfect participle replaces the time clause.'
          },

          // --- Error Correction ---
          {
            type: 'error-correction',
            question: 'Driving to work, the engine suddenly stopped.',
            answer: ['While I was driving to work, the engine suddenly stopped.', 'While she was driving to work, the engine suddenly stopped.'],
            explanation: 'Dangling participle: the engine wasn\'t driving. The sentence needs a clear subject for the participle clause.'
          },
          {
            type: 'error-correction',
            question: 'Having not finished the report, she asked for an extension.',
            answer: ['Not having finished the report, she asked for an extension.'],
            explanation: '"Not" goes BEFORE "having": "Not having finished..." (NOT "Having not finished...").'
          },
        ]
      },

      // ─────────────────────────────────────────────
      // TOPIC 3.6: Advanced Modals of Speculation
      // ─────────────────────────────────────────────
      {
        id: 'advanced-modals',
        title: 'Advanced Modals of Speculation',
        description: '"needn\'t have", "might well have" — fine distinctions.',
        theory: `
          <h4>Beyond Basic Modals</h4>
          <p>At C1, you need to master subtle distinctions between modal combinations that are frequently confused:</p>

          <table class="theory-table">
            <tr><th>Structure</th><th>Meaning</th><th>Example</th></tr>
            <tr>
              <td><em>needn't have + V3</em></td>
              <td>It wasn't necessary, but you DID it</td>
              <td>"You <em>needn't have bought</em> so much food." (= you bought it, but it wasn't needed)</td>
            </tr>
            <tr>
              <td><em>didn't need to + V</em></td>
              <td>It wasn't necessary (may or may not have done it)</td>
              <td>"I <em>didn't need to take</em> an umbrella." (= maybe I took one, maybe not)</td>
            </tr>
            <tr>
              <td><em>might/may well + V</em></td>
              <td>Quite likely (stronger than "might")</td>
              <td>"He <em>might well be</em> the best candidate."</td>
            </tr>
            <tr>
              <td><em>could well have + V3</em></td>
              <td>It's quite possible it happened</td>
              <td>"She <em>could well have left</em> already."</td>
            </tr>
            <tr>
              <td><em>would have + V3</em></td>
              <td>Hypothetical past (unrealised)</td>
              <td>"I <em>would have helped</em> if I'd known." (= but I didn't know)</td>
            </tr>
            <tr>
              <td><em>was/were to have + V3</em></td>
              <td>Planned but didn't happen</td>
              <td>"The meeting <em>was to have taken</em> place yesterday." (= but it didn't)</td>
            </tr>
            <tr>
              <td><em>can't/couldn't have + V3</em></td>
              <td>Impossible (strong negative deduction)</td>
              <td>"She <em>can't have known</em>." (= it's impossible she knew)</td>
            </tr>
          </table>

          <h4>needn't have vs didn't need to</h4>
          <div class="example-sentence">"I <em>needn't have cooked</em> dinner." → I DID cook, but it wasn't necessary (maybe everyone had already eaten).</div>
          <div class="example-sentence">"I <em>didn't need to cook</em> dinner." → It wasn't necessary. Maybe I cooked, maybe I didn't — we don't know.</div>

          <h4>C1 Exam Tip</h4>
          <p>The "needn't have" vs "didn't need to" distinction is a classic C1 exam question. Also watch for "might well" vs "might" — "well" intensifies the possibility.</p>
        `,
        exercises: [
          // --- Multiple Choice ---
          {
            type: 'multiple-choice',
            question: 'You _______ so much food. Half of it went to waste.',
            options: ["didn't need to buy", "needn't have bought", "mustn't have bought", "couldn't have bought"],
            correctIndex: 1,
            explanation: '"needn\'t have bought" = you DID buy it, but it was unnecessary (evidence: half went to waste).'
          },
          {
            type: 'multiple-choice',
            question: 'She _______ the right answer. She\'s extremely knowledgeable about this topic.',
            options: ['might well know', 'must well know', 'should well know', 'can well know'],
            correctIndex: 0,
            explanation: '"might well know" = it\'s quite likely she knows. "Well" intensifies "might".'
          },
          {
            type: 'multiple-choice',
            question: 'I _______ to drive to work yesterday — my car was in the garage.',
            options: ["didn't need", "needn't have", "mustn't have", "couldn't have"],
            correctIndex: 0,
            explanation: '"didn\'t need to" = it wasn\'t necessary AND we don\'t know if they did it or not. Context suggests they couldn\'t anyway.'
          },
          {
            type: 'multiple-choice',
            question: 'He _______ the meeting. He was in a different country that day.',
            options: ["can't have attended", "needn't have attended", "shouldn't have attended", "mustn't have attended"],
            correctIndex: 0,
            explanation: '"can\'t have attended" = it\'s impossible he attended (he was in another country).'
          },
          {
            type: 'multiple-choice',
            question: 'The concert was supposed to start at 8, but it _______ delayed by the storm.',
            options: ['might well have been', 'must well have been', 'should well have been', 'can well have been'],
            correctIndex: 0,
            explanation: '"might well have been" = it\'s quite possible it was delayed. "Well" strengthens the possibility.'
          },
          {
            type: 'multiple-choice',
            question: 'You _______ me earlier! I could have helped.',
            options: ['should have told', 'must have told', 'needn\'t have told', 'might have told'],
            correctIndex: 0,
            explanation: '"should have told" = criticism/regret about the past — you DIDN\'T tell me, but you should have.'
          },
          {
            type: 'multiple-choice',
            question: 'The project was to have _______ by June, but there were major delays.',
            options: ['been completed', 'complete', 'completing', 'been completing'],
            correctIndex: 0,
            explanation: '"was to have been completed" = it was planned/scheduled but didn\'t happen.'
          },
          {
            type: 'multiple-choice',
            question: 'You _______ the alarm. I was already awake.',
            options: ["needn't have set", "didn't need to set", "mustn't have set", "couldn't have set"],
            correctIndex: 0,
            explanation: '"needn\'t have set" = you DID set it, but it wasn\'t necessary (I was already awake).'
          },

          // --- Fill in the blank ---
          {
            type: 'fill-in-the-blank',
            question: 'She _______ (might / well / forget) about our appointment. She has a lot on her mind.',
            answer: ['might well have forgotten'],
            hint: 'might well + have + V3 for past possibility.',
            explanation: '"might well have forgotten" = it\'s quite likely she forgot (past possibility + "well" for emphasis).'
          },
          {
            type: 'fill-in-the-blank',
            question: 'We _______ (not / need / hurry). The meeting was cancelled.',
            answer: ["needn't have hurried", "need not have hurried"],
            hint: 'You DID hurry, but it turned out to be unnecessary.',
            explanation: '"needn\'t have hurried" = you hurried, but it was pointless (meeting cancelled).'
          },
          {
            type: 'fill-in-the-blank',
            question: 'The new stadium _______ (be / to / open) last month, but construction delays pushed it to next year.',
            answer: ['was to have opened', 'was to have been opened'],
            hint: 'A plan that didn\'t materialise: was to have + V3.',
            explanation: '"was to have opened" = it was planned to open last month but didn\'t happen.'
          },

          // --- Key Word Transformations ---
          {
            type: 'key-word-transformation',
            original: 'It wasn\'t necessary for you to wait, but you did.',
            keyword: 'NEEDN\'T',
            promptBefore: 'You',
            promptAfter: '.',
            answer: ["needn't have waited"],
            explanation: '"needn\'t have waited" = it wasn\'t necessary AND you did wait.'
          },
          {
            type: 'key-word-transformation',
            original: 'I think it is quite likely that she has already left.',
            keyword: 'WELL',
            promptBefore: 'She',
            promptAfter: 'already.',
            answer: ['may well have left', 'might well have left'],
            explanation: '"may/might well have left" = quite likely she has left. "Well" intensifies the possibility.'
          },
          {
            type: 'key-word-transformation',
            original: 'It\'s impossible that he did the work by himself.',
            keyword: 'HAVE',
            promptBefore: 'He',
            promptAfter: 'the work by himself.',
            answer: ["can't have done", "couldn't have done"],
            explanation: '"can\'t/couldn\'t have done" = strong impossibility deduction about the past.'
          },

          // --- Error Correction ---
          {
            type: 'error-correction',
            question: 'You needn\'t had worried. Everything turned out fine.',
            answer: ["You needn't have worried. Everything turned out fine."],
            explanation: '"needn\'t have + V3" (past participle): "needn\'t have worried" not "needn\'t had worried".'
          },
          {
            type: 'error-correction',
            question: 'She must well have been tired after the long journey.',
            answer: ['She might well have been tired after the long journey.', 'She may well have been tired after the long journey.'],
            explanation: '"must well" doesn\'t exist. Use "might/may well" for intensified possibility. "Must" already expresses certainty.'
          },
        ]
      },

      // ─────────────────────────────────────────────
      // TOPIC 3.7: Gerunds & Infinitives (Patterns)
      // ─────────────────────────────────────────────
      {
        id: 'gerunds-infinitives',
        title: 'Gerunds & Infinitives (Patterns)',
        description: '"stop to do" vs "stop doing" — C1 precision.',
        theory: `
          <h4>Verbs with Meaning Change</h4>
          <p>Some verbs change meaning depending on whether they are followed by <strong>gerund (-ing)</strong> or <strong>infinitive (to + V)</strong>. These are crucial at C1 level.</p>

          <table class="theory-table">
            <tr><th>Verb</th><th>+ Gerund (-ing)</th><th>+ Infinitive (to + V)</th></tr>
            <tr>
              <td><strong>stop</strong></td>
              <td>"He <em>stopped smoking</em>." (= quit the habit)</td>
              <td>"He <em>stopped to smoke</em>." (= paused in order to smoke)</td>
            </tr>
            <tr>
              <td><strong>remember</strong></td>
              <td>"I <em>remember locking</em> the door." (= I have a memory of doing it)</td>
              <td>"I <em>remembered to lock</em> the door." (= I didn't forget to do it)</td>
            </tr>
            <tr>
              <td><strong>forget</strong></td>
              <td>"I'll never <em>forget meeting</em> her." (= memory of a past event)</td>
              <td>"I <em>forgot to meet</em> her." (= I didn't do it)</td>
            </tr>
            <tr>
              <td><strong>try</strong></td>
              <td>"<em>Try pressing</em> this button." (= experiment/see what happens)</td>
              <td>"I <em>tried to open</em> the door." (= attempted but maybe couldn't)</td>
            </tr>
            <tr>
              <td><strong>regret</strong></td>
              <td>"I <em>regret telling</em> him." (= I wish I hadn't told him)</td>
              <td>"I <em>regret to inform</em> you..." (= formal: I'm sorry to say...)</td>
            </tr>
            <tr>
              <td><strong>go on</strong></td>
              <td>"She <em>went on talking</em>." (= continued the same activity)</td>
              <td>"She <em>went on to become</em> a lawyer." (= next step in life)</td>
            </tr>
            <tr>
              <td><strong>mean</strong></td>
              <td>"Success <em>means working</em> hard." (= involves)</td>
              <td>"I <em>meant to call</em> you." (= intended)</td>
            </tr>
          </table>

          <h4>Verbs + Gerund Only</h4>
          <p><em>admit, avoid, consider, delay, deny, dislike, enjoy, fancy, finish, imagine, involve, keep, mind, miss, postpone, practise, resist, risk, suggest, tolerate</em></p>

          <h4>Verbs + Infinitive Only</h4>
          <p><em>afford, agree, appear, arrange, choose, decide, demand, expect, fail, hope, learn, manage, offer, plan, prepare, pretend, promise, refuse, seem, tend, threaten, want, wish</em></p>

          <h4>Verbs + Both (No Meaning Change)</h4>
          <p><em>begin, start, continue, hate, like, love, prefer</em> — usually no significant difference.</p>

          <h4>Special Patterns</h4>
          <ul>
            <li><strong>verb + object + infinitive:</strong> "I <em>want you to come</em>." / "She <em>advised me to wait</em>."</li>
            <li><strong>verb + object + bare infinitive:</strong> "I <em>made him apologise</em>." / "She <em>let me go</em>."</li>
            <li><strong>preposition + gerund:</strong> "interested <em>in learning</em>", "good <em>at cooking</em>", "instead <em>of waiting</em>"</li>
          </ul>
        `,
        exercises: [
          // --- Multiple Choice ---
          {
            type: 'multiple-choice',
            question: 'I clearly remember _______ the door before I left.',
            options: ['to lock', 'locking', 'lock', 'locked'],
            correctIndex: 1,
            explanation: '"Remember + -ing" = I have a memory of doing it. I remember the act of locking the door.'
          },
          {
            type: 'multiple-choice',
            question: 'She stopped _______ some water because she was thirsty.',
            options: ['drinking', 'to drink', 'drink', 'for drinking'],
            correctIndex: 1,
            explanation: '"Stop + to-infinitive" = pause an activity in order to do something else. She stopped (what she was doing) to drink water.'
          },
          {
            type: 'multiple-choice',
            question: 'I regret _______ you that your application has been rejected.',
            options: ['informing', 'to inform', 'inform', 'having informed'],
            correctIndex: 1,
            explanation: '"Regret + to-infinitive" = formal way of saying "I\'m sorry to tell you..." (present regret about giving bad news).'
          },
          {
            type: 'multiple-choice',
            question: 'He went on _______ about his holiday for over an hour.',
            options: ['to talk', 'talking', 'talk', 'having talked'],
            correctIndex: 1,
            explanation: '"Go on + -ing" = continue the same activity. He continued talking (about the same topic).'
          },
          {
            type: 'multiple-choice',
            question: 'After graduating, she went on _______ a successful business.',
            options: ['to start', 'starting', 'start', 'having started'],
            correctIndex: 0,
            explanation: '"Go on + to-infinitive" = move to the next thing. She moved on to the next stage: starting a business.'
          },
          {
            type: 'multiple-choice',
            question: 'I\'ll never forget _______ the Northern Lights for the first time.',
            options: ['to see', 'seeing', 'see', 'having seen'],
            correctIndex: 1,
            explanation: '"Forget + -ing" = memory of a past experience. The experience of seeing the Northern Lights is unforgettable.'
          },
          {
            type: 'multiple-choice',
            question: 'He tried _______ the window, but it was stuck.',
            options: ['opening', 'to open', 'open', 'having opened'],
            correctIndex: 1,
            explanation: '"Try + to-infinitive" = attempt (but perhaps fail). He attempted to open it but couldn\'t.'
          },
          {
            type: 'multiple-choice',
            question: 'The printer isn\'t working. Try _______ it off and on again.',
            options: ['to turn', 'turning', 'turn', 'to turning'],
            correctIndex: 1,
            explanation: '"Try + -ing" = experiment, see if this works. Try the experiment of turning it off and on.'
          },
          {
            type: 'multiple-choice',
            question: 'Taking this job _______ relocating to another city.',
            options: ['means', 'means to', 'is meaning'],
            correctIndex: 0,
            explanation: '"Mean + -ing" = involve/require. Taking the job involves relocating. (NOT "means to relocate" which = intend)'
          },
          {
            type: 'multiple-choice',
            question: 'I can\'t afford _______ any more mistakes.',
            options: ['making', 'to make', 'make', 'having made'],
            correctIndex: 1,
            explanation: '"Afford" always takes the infinitive: "can\'t afford to make".'
          },

          // --- Fill in the blank ---
          {
            type: 'fill-in-the-blank',
            question: 'She avoided _______ (answer) any questions about the incident.',
            answer: ['answering'],
            hint: '"Avoid" always takes the gerund.',
            explanation: '"Avoid + -ing": "She avoided answering..." — "avoid" only takes the gerund.'
          },
          {
            type: 'fill-in-the-blank',
            question: 'He denied _______ (steal) the money.',
            answer: ['stealing', 'having stolen'],
            hint: '"Deny" takes the gerund.',
            explanation: '"Deny + -ing": "He denied stealing..." — or "denied having stolen" for emphasis on past completion.'
          },
          {
            type: 'fill-in-the-blank',
            question: 'I didn\'t mean _______ (hurt) your feelings.',
            answer: ['to hurt'],
            hint: '"Mean + to-infinitive" = intend.',
            explanation: '"Mean + to-infinitive" = intend. "I didn\'t intend to hurt your feelings."'
          },
          {
            type: 'fill-in-the-blank',
            question: 'Being a doctor means _______ (work) long hours.',
            answer: ['working'],
            hint: '"Mean + -ing" = involve.',
            explanation: '"Mean + -ing" = involve/require. Being a doctor involves working long hours.'
          },
          {
            type: 'fill-in-the-blank',
            question: 'Don\'t forget _______ (call) me when you arrive.',
            answer: ['to call'],
            hint: '"Forget + to-infinitive" = fail to do something.',
            explanation: '"Forget + to-infinitive" = don\'t fail to do it. "Don\'t forget to call me."'
          },

          // --- Key Word Transformations ---
          {
            type: 'key-word-transformation',
            original: 'I have a clear memory of meeting her at the conference.',
            keyword: 'REMEMBER',
            promptBefore: 'I clearly',
            promptAfter: 'her at the conference.',
            answer: ['remember meeting'],
            explanation: '"Remember + -ing" = have a memory of doing it. "I remember meeting her."'
          },
          {
            type: 'key-word-transformation',
            original: 'She continued to describe her experience in detail.',
            keyword: 'WENT',
            promptBefore: 'She',
            promptAfter: 'her experience in detail.',
            answer: ['went on describing', 'went on to describe'],
            explanation: '"Go on + -ing" = continue same activity. "Go on + to-infinitive" = move to next thing. Both possible here.'
          },

          // --- Error Correction ---
          {
            type: 'error-correction',
            question: 'She suggested to go to the cinema.',
            answer: ['She suggested going to the cinema.'],
            explanation: '"Suggest" takes the gerund, NOT the infinitive. "She suggested going..." or "She suggested that we go..."'
          },
          {
            type: 'error-correction',
            question: 'I can\'t imagine to live without my phone.',
            answer: ['I can\'t imagine living without my phone.'],
            explanation: '"Imagine" takes the gerund: "imagine living", not "imagine to live".'
          },
          {
            type: 'error-correction',
            question: 'He admitted to have cheated on the test.',
            answer: ['He admitted cheating on the test.', 'He admitted having cheated on the test.', 'He admitted to having cheated on the test.'],
            explanation: '"Admit" takes the gerund (or "admit to + -ing" in formal). NOT "admit to have + V3".'
          },
        ]
      },

    ]
  };
})();
