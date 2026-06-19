// ============================================
// Block 2 — Conditionals & Relative Clauses
// ~100 exercises covering all conditionals,
// mixed conditionals, wish/if only, and
// defining/non-defining relative clauses
// ============================================

(function() {
  if (!window.BlocksData) window.BlocksData = {};

  window.BlocksData['2'] = {
    id: '2',
    title: 'Conditionals & Relative Clauses',
    subtitle: 'Months 2-4 · Connecting complex ideas',
    description: 'Now that verb tenses are solid, we combine them. Conditionals and relative clauses are the gateway to inversions — exactly what you struggled with in the test.',
    topics: [

      // ─────────────────────────────────────────────
      // TOPIC 2.1: Conditionals (0, 1, 2, 3)
      // ─────────────────────────────────────────────
      {
        id: 'conditionals-0123',
        title: 'Conditionals (0, 1, 2, 3)',
        description: 'All four conditional types with clear distinctions.',
        theory: `
          <h4>Why Conditionals Matter at C1</h4>
          <p>Conditionals are one of the most tested areas in the Cambridge C1 Advanced exam. They appear in the Use of English (Parts 2 and 4), in Writing (to express hypothetical arguments), and in Speaking (to speculate and evaluate). At C1 level, you need to use all four types <strong>instinctively</strong>, choose the right one for each context, and be ready to combine them (mixed conditionals — next topic).</p>
          <p>The key to mastering conditionals is understanding that each type represents a <strong>different degree of reality</strong>: from "always true" (Zero) to "impossible because it's in the past" (Third).</p>

          <h4>The Four Conditional Types</h4>
          <table class="theory-table">
            <tr><th>Type</th><th>If clause</th><th>Main clause</th><th>Time</th><th>Reality</th></tr>
            <tr><td><strong>Zero</strong></td><td>Present Simple</td><td>Present Simple</td><td>General / always</td><td>Always true (fact)</td></tr>
            <tr><td><strong>First</strong></td><td>Present Simple</td><td>will + base verb</td><td>Future</td><td>Real & likely</td></tr>
            <tr><td><strong>Second</strong></td><td>Past Simple</td><td>would + base verb</td><td>Present / Future</td><td>Unreal / unlikely</td></tr>
            <tr><td><strong>Third</strong></td><td>Past Perfect</td><td>would have + V3</td><td>Past</td><td>Impossible (didn't happen)</td></tr>
          </table>

          <h4>Zero Conditional — Facts & General Truths</h4>
          <p>Structure: <strong>If + Present Simple, Present Simple</strong></p>
          <p>Used for things that are always true — scientific facts, habits, or automatic results. You can replace "if" with "when" without changing the meaning.</p>
          <div class="example-sentence">"If you <em>heat</em> ice, it <em>melts</em>."</div>
          <div class="example-sentence">"If I <em>drink</em> coffee after 6 PM, I <em>can't sleep</em>."</div>

          <h4>First Conditional — Real Future Possibility</h4>
          <p>Structure: <strong>If + Present Simple, will + base verb</strong></p>
          <p>For situations that are <strong>likely or possible</strong> in the future. The speaker believes the condition is realistic.</p>
          <div class="example-sentence">"If it <em>rains</em> tomorrow, we <em>will cancel</em> the picnic."</div>
          <div class="example-sentence">"If you <em>don't hurry</em>, you <em>will miss</em> the train."</div>
          <p><strong>Variations at C1 level:</strong> You can use other modals instead of "will": <em>may, might, can, could, should</em>.</p>
          <div class="example-sentence">"If she <em>passes</em> the exam, she <em>might get</em> a scholarship." (= possible consequence)</div>

          <h4>Second Conditional — Unreal Present / Unlikely Future</h4>
          <p>Structure: <strong>If + Past Simple, would + base verb</strong></p>
          <p>For <strong>hypothetical or imaginary</strong> situations in the present, or future situations the speaker considers <strong>unlikely</strong>. The past tense doesn't refer to past time — it signals unreality.</p>
          <div class="example-sentence">"If I <em>had</em> more money, I <em>would travel</em> around the world." (= but I don't have enough)</div>
          <div class="example-sentence">"If she <em>were</em> here, she <em>would know</em> what to do." (= but she's not here)</div>
          <p><strong>C1 Note:</strong> In formal English, use <em>"were"</em> for all persons (not "was"): "If I <em>were</em> you...", "If he <em>were</em> taller..."</p>

          <h4>Third Conditional — Unreal Past (Regret & Speculation)</h4>
          <p>Structure: <strong>If + Past Perfect, would have + past participle</strong></p>
          <p>For <strong>imagining a different past</strong> — things that didn't happen and their imagined consequences. Often used to express regret or analyse past mistakes.</p>
          <div class="example-sentence">"If I <em>had studied</em> harder, I <em>would have passed</em> the exam." (= but I didn't study enough)</div>
          <div class="example-sentence">"If she <em>hadn't missed</em> the flight, she <em>would have arrived</em> on time." (= but she missed it)</div>

          <h4>Common Mistakes to Avoid</h4>
          <ul>
            <li><strong>Don't use "will" in the if-clause:</strong> ❌ "If it will rain..." → ✅ "If it rains..."</li>
            <li><strong>Don't use "would" in the if-clause of a 2nd conditional:</strong> ❌ "If I would have..." → ✅ "If I had..."</li>
            <li><strong>First vs Second:</strong> "If I win the lottery" (1st — I bought a ticket, it's possible) vs "If I won the lottery" (2nd — dreaming, unlikely)</li>
          </ul>

          <h4>Choosing the Right Conditional</h4>
          <table class="theory-table">
            <tr><th>Situation</th><th>Type</th><th>Example</th></tr>
            <tr><td>Scientific fact</td><td>Zero</td><td>"If you heat water, it boils."</td></tr>
            <tr><td>Likely future event</td><td>First</td><td>"If it rains, I'll take an umbrella."</td></tr>
            <tr><td>Hypothetical present</td><td>Second</td><td>"If I spoke Chinese, I'd move to Beijing."</td></tr>
            <tr><td>Regret about the past</td><td>Third</td><td>"If I had known, I would have helped."</td></tr>
          </table>
        `,
        exercises: [
          // --- Multiple Choice ---
          {
            type: 'multiple-choice',
            question: 'If I _______ the answer, I would tell you.',
            options: ['know', 'knew', 'had known', 'will know'],
            correctIndex: 1,
            explanation: 'Second conditional (unreal present): If + Past Simple, would + base verb. "I would tell you" signals this is hypothetical — I don\'t know the answer.'
          },
          {
            type: 'multiple-choice',
            question: 'If she _______ harder, she would have passed the exam.',
            options: ['studies', 'studied', 'had studied', 'would study'],
            correctIndex: 2,
            explanation: 'Third conditional (unreal past): If + Past Perfect, would have + V3. The exam is over — she didn\'t study hard enough.'
          },
          {
            type: 'multiple-choice',
            question: 'If you _______ water to 100°C, it boils.',
            options: ['will heat', 'heat', 'heated', 'had heated'],
            correctIndex: 1,
            explanation: 'Zero conditional (scientific fact): If + Present Simple, Present Simple.'
          },
          {
            type: 'multiple-choice',
            question: 'If it _______ tomorrow, we\'ll postpone the match.',
            options: ['rains', 'will rain', 'rained', 'had rained'],
            correctIndex: 0,
            explanation: 'First conditional (real future): If + Present Simple, will + verb. Remember: no "will" in the if-clause.'
          },
          {
            type: 'multiple-choice',
            question: 'I _______ you if I had had your phone number.',
            options: ['will call', 'would call', 'would have called', 'had called'],
            correctIndex: 2,
            explanation: 'Third conditional: "had had" (Past Perfect) in the if-clause → "would have called" in the main clause. This is about the past.'
          },
          {
            type: 'multiple-choice',
            question: 'If I _______ you, I\'d accept the job offer.',
            options: ['am', 'was', 'were', 'would be'],
            correctIndex: 2,
            explanation: 'Second conditional with "If I were you" — formal English uses "were" for all persons in hypothetical situations, not "was".'
          },
          {
            type: 'multiple-choice',
            question: 'If you don\'t water plants regularly, they _______.',
            options: ['will die', 'die', 'would die', 'died'],
            correctIndex: 1,
            explanation: 'Zero conditional (general truth): If + Present Simple, Present Simple. Plants always die without water — it\'s a fact.'
          },
          {
            type: 'multiple-choice',
            question: 'She wouldn\'t have been late if she _______ earlier.',
            options: ['leaves', 'left', 'had left', 'would leave'],
            correctIndex: 2,
            explanation: 'Third conditional (inverted clause order): would have + V3, if + Past Perfect. She didn\'t leave early → she was late.'
          },
          {
            type: 'multiple-choice',
            question: 'If I won the lottery, I _______ a house by the sea.',
            options: ['will buy', 'buy', 'would buy', 'would have bought'],
            correctIndex: 2,
            explanation: 'Second conditional (unlikely future): If + Past Simple, would + base verb. Winning the lottery is highly unlikely.'
          },
          {
            type: 'multiple-choice',
            question: 'If you _______ the bus, you might be late for work.',
            options: ['miss', 'missed', 'had missed', 'would miss'],
            correctIndex: 0,
            explanation: 'First conditional with "might" instead of "will": If + Present Simple, might + verb. A real possibility in the future.'
          },

          // --- Fill in the Blank ---
          {
            type: 'fill-in-the-blank',
            question: 'If I _______ (be) taller, I would play basketball professionally.',
            answer: ['were', 'was'],
            hint: 'Is this about a real or imaginary situation?',
            explanation: 'Second conditional: imaginary present situation. "Were" is preferred in formal English for all persons.'
          },
          {
            type: 'fill-in-the-blank',
            question: 'If they _______ (not / cancel) the concert, we would have had a great time.',
            answer: ["hadn't cancelled", "had not cancelled", "hadn't canceled", "had not canceled"],
            hint: 'The concert was cancelled — this is about the past.',
            explanation: 'Third conditional: If + Past Perfect (negative). The concert WAS cancelled, so this is imagining a different past.'
          },
          {
            type: 'fill-in-the-blank',
            question: 'You\'ll get a better grade if you _______ (revise) more carefully.',
            answer: ['revise'],
            hint: 'A real, likely future situation.',
            explanation: 'First conditional: If + Present Simple. This is genuine advice about a real possibility.'
          },
          {
            type: 'fill-in-the-blank',
            question: 'If you _______ (mix) blue and yellow, you get green.',
            answer: ['mix'],
            hint: 'Is this always true?',
            explanation: 'Zero conditional: a fact that is always true. If + Present Simple, Present Simple.'
          },
          {
            type: 'fill-in-the-blank',
            question: 'If he _______ (take) the earlier train, he wouldn\'t have missed the meeting.',
            answer: ['had taken'],
            hint: 'He didn\'t take the earlier train — imagine a different past.',
            explanation: 'Third conditional: If + Past Perfect. He missed the meeting because he took a later train.'
          },

          // --- Key Word Transformations ---
          {
            type: 'key-word-transformation',
            original: 'I don\'t have a car, so I can\'t drive to work.',
            keyword: 'HAD',
            promptBefore: 'If I',
            promptAfter: 'I would drive to work.',
            answer: ['had a car'],
            explanation: 'Second conditional: "I don\'t have a car" (present fact) → "If I had a car" (imaginary present).'
          },
          {
            type: 'key-word-transformation',
            original: 'She didn\'t see the warning sign, so she fell into the hole.',
            keyword: 'SEEN',
            promptBefore: 'If she',
            promptAfter: 'she wouldn\'t have fallen into the hole.',
            answer: ['had seen the warning sign'],
            explanation: 'Third conditional: a past event that didn\'t happen → If + Past Perfect.'
          },
          {
            type: 'key-word-transformation',
            original: 'You might get the job if you apply before Friday.',
            keyword: 'UNLESS',
            promptBefore: 'You won\'t get the job',
            promptAfter: 'before Friday.',
            answer: ['unless you apply'],
            explanation: '"Unless" = "if not". First conditional variation. "Unless you apply" = "if you don\'t apply".'
          },
          {
            type: 'key-word-transformation',
            original: 'He didn\'t prepare for the interview, so he didn\'t get the job.',
            keyword: 'WOULD',
            promptBefore: 'If he had prepared for the interview, he',
            promptAfter: 'the job.',
            answer: ['would have got', 'would have gotten'],
            explanation: 'Third conditional: If + Past Perfect, would have + V3.'
          },
          {
            type: 'key-word-transformation',
            original: 'I\'m not rich, so I can\'t buy a yacht.',
            keyword: 'COULD',
            promptBefore: 'If I were rich, I',
            promptAfter: 'a yacht.',
            answer: ['could buy'],
            explanation: 'Second conditional with "could" instead of "would": expressing ability in a hypothetical situation.'
          },

          // --- Error Correction ---
          {
            type: 'error-correction',
            question: 'If I would have more time, I would learn Japanese.',
            answer: ['If I had more time, I would learn Japanese.'],
            explanation: 'Never use "would" in the if-clause of a Second conditional. Use Past Simple: "If I had...".'
          },
          {
            type: 'error-correction',
            question: 'If it will rain tomorrow, we will stay home.',
            answer: ['If it rains tomorrow, we will stay home.'],
            explanation: 'First conditional: don\'t use "will" in the if-clause. Use Present Simple: "If it rains...".'
          },
          {
            type: 'error-correction',
            question: 'If I knew the answer yesterday, I would have told you.',
            answer: ['If I had known the answer yesterday, I would have told you.'],
            explanation: 'Third conditional (past): use Past Perfect in the if-clause, not Past Simple. "If I had known...".'
          },
        ]
      },

      // ─────────────────────────────────────────────
      // TOPIC 2.2: Mixed Conditionals
      // ─────────────────────────────────────────────
      {
        id: 'mixed-conditionals',
        title: 'Mixed Conditionals',
        description: 'Combining past and present in one sentence.',
        theory: `
          <h4>What Are Mixed Conditionals?</h4>
          <p>Mixed conditionals combine elements from <strong>different time frames</strong> in a single sentence. Unlike "pure" conditionals (where both clauses refer to the same time), mixed conditionals allow you to connect a past cause to a present result, or a present state to a past consequence. This is a key C1 structure that examiners look for — it shows sophisticated control of tense and aspect.</p>

          <p>There are two main types:</p>

          <h4>Type 1: Past Condition → Present Result</h4>
          <p>Structure: <strong>If + Past Perfect, would + base verb</strong></p>
          <p>The <em>condition</em> is in the past (something that didn't happen), but the <em>result</em> affects the present/now.</p>
          <div class="example-sentence">"If I <em>had accepted</em> that job offer, I <em>would be</em> living in New York now."</div>
          <p>→ I didn't accept the job (past) → so I'm NOT living in New York (present result).</p>
          <div class="example-sentence">"If she <em>hadn't missed</em> her flight, she <em>would be</em> here with us right now."</div>
          <p>→ She missed her flight (past) → so she's NOT here now (present result).</p>
          <div class="example-sentence">"If they <em>had invested</em> in Bitcoin in 2010, they <em>would be</em> millionaires today."</div>

          <h4>Type 2: Present Condition → Past Result</h4>
          <p>Structure: <strong>If + Past Simple, would have + past participle</strong></p>
          <p>The <em>condition</em> is about a permanent present state (still true now), but the <em>result</em> is about the past.</p>
          <div class="example-sentence">"If she <em>spoke</em> French, she <em>would have got</em> that job."</div>
          <p>→ She doesn't speak French (present, still true) → so she didn't get the job (past).</p>
          <div class="example-sentence">"If I <em>weren't</em> afraid of heights, I <em>would have gone</em> bungee jumping."</div>
          <p>→ I AM afraid of heights (present, permanent) → so I didn't go bungee jumping (past).</p>
          <div class="example-sentence">"If he <em>were</em> more careful, he <em>wouldn't have made</em> so many mistakes."</div>

          <h4>How to Tell Which Type to Use</h4>
          <table class="theory-table">
            <tr><th>Ask yourself...</th><th>If-clause time</th><th>Main clause time</th><th>Type</th></tr>
            <tr><td>"Something DIDN'T happen in the past, and it affects me NOW"</td><td>Past Perfect</td><td>would + base verb</td><td>Past → Present</td></tr>
            <tr><td>"Something IS true about me now, and it affected the PAST"</td><td>Past Simple</td><td>would have + V3</td><td>Present → Past</td></tr>
          </table>

          <h4>C1 Exam Tip</h4>
          <p>Mixed conditionals appear frequently in <strong>Part 4 (Key Word Transformations)</strong>. The clue is a sentence that connects two different time frames. For example: "I didn't study medicine, so I'm not a doctor now" → "If I <em>had studied</em> medicine, I <em>would be</em> a doctor now." (Past → Present mix)</p>
        `,
        exercises: [
          // --- Multiple Choice ---
          {
            type: 'multiple-choice',
            question: 'If I had studied medicine, I _______ a doctor now.',
            options: ['would have been', 'would be', 'will be', 'am'],
            correctIndex: 1,
            explanation: 'Mixed conditional (Past → Present): Past condition (had studied) + present result (would be). He didn\'t study medicine in the past, so he ISN\'T a doctor now.'
          },
          {
            type: 'multiple-choice',
            question: 'If she spoke better English, she _______ the job last year.',
            options: ['would get', 'would have got', 'will get', 'got'],
            correctIndex: 1,
            explanation: 'Mixed conditional (Present → Past): Present state (she doesn\'t speak good English, still true) + past result (she didn\'t get the job).'
          },
          {
            type: 'multiple-choice',
            question: 'If I _______ breakfast this morning, I wouldn\'t be so hungry now.',
            options: ['ate', 'eat', 'had eaten', 'would eat'],
            correctIndex: 2,
            explanation: 'Mixed conditional (Past → Present): Past Perfect (had eaten) + present result (wouldn\'t be hungry). I didn\'t eat breakfast (past) → I\'m hungry NOW.'
          },
          {
            type: 'multiple-choice',
            question: 'She wouldn\'t have failed the test if she _______ so lazy.',
            options: ['hadn\'t been', 'weren\'t', 'isn\'t', 'wouldn\'t be'],
            correctIndex: 1,
            explanation: 'Mixed conditional (Present → Past): "weren\'t so lazy" = present permanent trait → "wouldn\'t have failed" = past consequence. She IS lazy (now) → she failed (past).'
          },
          {
            type: 'multiple-choice',
            question: 'If they had saved more money, they _______ afford a bigger house now.',
            options: ['would', 'could', 'will', 'would have'],
            correctIndex: 1,
            explanation: 'Mixed conditional (Past → Present): Past condition + present result. "Could afford" = present ability. Both "would" and "could" work, but "could" emphasises ability.'
          },
          {
            type: 'multiple-choice',
            question: 'If he weren\'t so stubborn, he _______ your advice when you offered it.',
            options: ['would take', 'would have taken', 'will take', 'takes'],
            correctIndex: 1,
            explanation: 'Mixed conditional (Present → Past): Present state (he IS stubborn) → Past result (he didn\'t take your advice).'
          },
          {
            type: 'multiple-choice',
            question: 'If I _______ that car last year, I wouldn\'t have any savings now.',
            options: ['bought', 'had bought', 'buy', 'would buy'],
            correctIndex: 1,
            explanation: 'Mixed conditional (Past → Present): If + Past Perfect (had bought) → present result (wouldn\'t have savings now).'
          },
          {
            type: 'multiple-choice',
            question: 'I _______ better now if I hadn\'t stayed up so late last night.',
            options: ['will feel', 'would feel', 'would have felt', 'feel'],
            correctIndex: 1,
            explanation: 'Mixed conditional (Past → Present): Past action (stayed up late) → present consequence (I would feel better NOW).'
          },

          // --- Fill in the Blank ---
          {
            type: 'fill-in-the-blank',
            question: 'If she _______ (not / move) to London last year, she would still be living in Madrid now.',
            answer: ["hadn't moved", "had not moved"],
            hint: 'Past decision → present reality.',
            explanation: 'Mixed conditional (Past → Present): If + Past Perfect → present result with "would".'
          },
          {
            type: 'fill-in-the-blank',
            question: 'If he _______ (be) more patient, he wouldn\'t have lost his temper yesterday.',
            answer: ['were', 'was'],
            hint: 'A permanent personality trait affecting a past event.',
            explanation: 'Mixed conditional (Present → Past): Past Simple for a present state → would have + V3 for past result.'
          },
          {
            type: 'fill-in-the-blank',
            question: 'If I had taken that flight, I _______ (be) in Tokyo right now.',
            answer: ['would be'],
            hint: 'Past action → present result.',
            explanation: 'Mixed conditional (Past → Present): Past Perfect in if-clause → would + base verb for present.'
          },
          {
            type: 'fill-in-the-blank',
            question: 'If he weren\'t allergic to cats, he _______ (adopt) one when his friend offered.',
            answer: ['would have adopted'],
            hint: 'A permanent present condition affecting a past event.',
            explanation: 'Mixed conditional (Present → Past): present state → would have + V3.'
          },

          // --- Key Word Transformations ---
          {
            type: 'key-word-transformation',
            original: 'He didn\'t finish university, so he doesn\'t have a degree now.',
            keyword: 'FINISHED',
            promptBefore: 'If he',
            promptAfter: 'he would have a degree now.',
            answer: ['had finished university'],
            explanation: 'Mixed conditional (Past → Present): Past Perfect (had finished) → present result (would have a degree NOW).'
          },
          {
            type: 'key-word-transformation',
            original: 'I\'m not good at maths, so I didn\'t become an engineer.',
            keyword: 'WOULD',
            promptBefore: 'If I were good at maths, I',
            promptAfter: 'an engineer.',
            answer: ['would have become'],
            explanation: 'Mixed conditional (Present → Past): present state (were good) → past result (would have become).'
          },
          {
            type: 'key-word-transformation',
            original: 'She lost her passport, so she can\'t travel abroad now.',
            keyword: 'LOST',
            promptBefore: 'If she',
            promptAfter: 'she could travel abroad now.',
            answer: ["hadn't lost her passport", "had not lost her passport"],
            explanation: 'Mixed conditional (Past → Present): Past Perfect (hadn\'t lost) → present result (could travel).'
          },

          // --- Error Correction ---
          {
            type: 'error-correction',
            question: 'If I studied harder at school, I would have a better job now.',
            answer: ['If I had studied harder at school, I would have a better job now.'],
            explanation: 'Mixed conditional (Past → Present): the studying was IN THE PAST, so use Past Perfect "had studied", not Past Simple.'
          },
          {
            type: 'error-correction',
            question: 'If he hadn\'t been so rude, people would like him now.',
            answer: ["If he weren't so rude, people would like him now.", "If he wasn't so rude, people would like him now."],
            explanation: 'This should be Present → Present (Second conditional) if he\'s still rude now. "Weren\'t so rude" = present state. If you mean a past action affected the present, the sentence works as written — but context suggests he IS still rude.'
          },
        ]
      },

      // ─────────────────────────────────────────────
      // TOPIC 2.3: Wish / If Only / Would Rather
      // ─────────────────────────────────────────────
      {
        id: 'wish-if-only',
        title: 'Wish / If Only / Would Rather',
        description: 'Expressing regret, desire, and preference.',
        theory: `
          <h4>Why This Topic Matters</h4>
          <p>Your test showed errors in this area. These structures use the <strong>same tense logic as conditionals</strong> — which is why they come after them. Once you see that "wish + Past Simple" works just like a Second conditional, and "wish + Past Perfect" works like a Third conditional, everything clicks.</p>

          <h4>Wish + Past Simple — Wishing the Present Were Different</h4>
          <p>Use Past Simple after "wish" to express dissatisfaction with the <strong>present</strong> situation.</p>
          <div class="example-sentence">"I <em>wish</em> I <em>had</em> more free time." (= I don't have enough time now)</div>
          <div class="example-sentence">"She <em>wishes</em> she <em>lived</em> closer to the beach." (= she doesn't live close)</div>
          <div class="example-sentence">"I <em>wish</em> I <em>were</em> taller." (= I'm not tall — "were" for all persons in formal English)</div>
          <p><strong>Parallel to 2nd conditional:</strong> "I wish I had money" ↔ "If I had money, I would..."</p>

          <h4>Wish + Past Perfect — Regretting the Past</h4>
          <p>Use Past Perfect after "wish" to express regret about something that <strong>happened (or didn't happen) in the past</strong>.</p>
          <div class="example-sentence">"I <em>wish</em> I <em>had studied</em> harder." (= I didn't study hard enough — regret)</div>
          <div class="example-sentence">"She <em>wishes</em> she <em>hadn't said</em> that." (= she said it and regrets it)</div>
          <div class="example-sentence">"I <em>wish</em> I <em>had known</em> about the party." (= I didn't know)</div>
          <p><strong>Parallel to 3rd conditional:</strong> "I wish I had studied" ↔ "If I had studied, I would have..."</p>

          <h4>Wish + Would — Annoying Habits or Desired Changes</h4>
          <p>Use "would" after "wish" when you want someone (or something) to <strong>change their behaviour</strong> or when you're <strong>annoyed</strong>.</p>
          <div class="example-sentence">"I <em>wish</em> you <em>would stop</em> making so much noise!" (= you keep making noise, I'm annoyed)</div>
          <div class="example-sentence">"I <em>wish</em> it <em>would stop</em> raining." (= I'm frustrated with the rain)</div>
          <p><strong>⚠️ Rule:</strong> You <strong>cannot</strong> use "wish + would" about yourself: ❌ "I wish I would..." → ✅ "I wish I could..."</p>

          <h4>If Only</h4>
          <p>"If only" works exactly like "wish" but is <strong>more emphatic and emotional</strong>.</p>
          <div class="example-sentence">"<em>If only</em> I <em>had</em> more money!" (= wish + past simple — present regret)</div>
          <div class="example-sentence">"<em>If only</em> she <em>had told</em> me sooner!" (= wish + past perfect — past regret)</div>
          <div class="example-sentence">"<em>If only</em> you <em>would listen</em> to me!" (= wish + would — frustration)</div>

          <h4>Would Rather + Past Simple</h4>
          <p>Use "would rather" + <strong>Past Simple</strong> when you prefer someone else to do something (different subject). Use "would rather" + <strong>base verb</strong> when talking about yourself.</p>
          <div class="example-sentence">"I<em>'d rather</em> you <em>didn't tell</em> anyone." (= I prefer you don't tell — different subject → Past Simple)</div>
          <div class="example-sentence">"I<em>'d rather stay</em> home tonight." (= I prefer to stay — same subject → base verb)</div>
          <div class="example-sentence">"I<em>'d rather</em> she <em>came</em> tomorrow instead of today." (= I prefer she comes tomorrow)</div>

          <h4>Summary Table</h4>
          <table class="theory-table">
            <tr><th>Structure</th><th>Time Reference</th><th>Meaning</th></tr>
            <tr><td>wish/if only + <em>Past Simple</em></td><td>Present</td><td>I want the present to be different</td></tr>
            <tr><td>wish/if only + <em>Past Perfect</em></td><td>Past</td><td>I regret something in the past</td></tr>
            <tr><td>wish/if only + <em>would</em></td><td>Future / habit</td><td>I'm annoyed / want behaviour to change</td></tr>
            <tr><td>would rather + <em>base verb</em></td><td>Present/Future</td><td>Preference (same subject)</td></tr>
            <tr><td>would rather + <em>Past Simple</em></td><td>Present/Future</td><td>Preference (different subject)</td></tr>
          </table>
        `,
        exercises: [
          // --- Multiple Choice ---
          {
            type: 'multiple-choice',
            question: 'I wish I _______ how to play the piano.',
            options: ['know', 'knew', 'had known', 'would know'],
            correctIndex: 1,
            explanation: 'Wish + Past Simple for present situations you want to be different. "I don\'t know how to play" → "I wish I knew".'
          },
          {
            type: 'multiple-choice',
            question: 'She wishes she _______ so much money on that handbag.',
            options: ['didn\'t spend', 'doesn\'t spend', 'hadn\'t spent', 'wouldn\'t spend'],
            correctIndex: 2,
            explanation: 'Wish + Past Perfect for past regret. She DID spend the money and now regrets it.'
          },
          {
            type: 'multiple-choice',
            question: 'I wish you _______ interrupting me all the time!',
            options: ['stop', 'stopped', 'had stopped', 'would stop'],
            correctIndex: 3,
            explanation: 'Wish + would for annoying habits you want to change. "I wish you would stop" = I\'m frustrated with your behaviour.'
          },
          {
            type: 'multiple-choice',
            question: 'If only I _______ taller! I can\'t reach the top shelf.',
            options: ['am', 'were', 'had been', 'would be'],
            correctIndex: 1,
            explanation: 'If only + Past Simple (same as wish) for present situations. "Were" is preferred for all persons in formal English.'
          },
          {
            type: 'multiple-choice',
            question: 'I\'d rather you _______ smoke in the house.',
            options: ['don\'t', 'didn\'t', 'won\'t', 'hadn\'t'],
            correctIndex: 1,
            explanation: 'Would rather + Past Simple when talking about another person\'s actions. "I\'d rather you didn\'t" = I prefer you don\'t.'
          },
          {
            type: 'multiple-choice',
            question: 'He wishes he _______ to the party last night.',
            options: ['goes', 'went', 'had gone', 'would go'],
            correctIndex: 2,
            explanation: 'Wish + Past Perfect for past regret. He didn\'t go to the party and now regrets it.'
          },
          {
            type: 'multiple-choice',
            question: 'I wish it _______ raining. We can\'t go outside.',
            options: ['stops', 'stopped', 'had stopped', 'would stop'],
            correctIndex: 3,
            explanation: 'Wish + would for frustration about something you want to change. The rain is annoying and you want it to stop.'
          },
          {
            type: 'multiple-choice',
            question: 'I\'d rather _______ at home than go to that party.',
            options: ['stay', 'stayed', 'staying', 'to stay'],
            correctIndex: 0,
            explanation: 'Would rather + base verb (no "to") when talking about your own preference (same subject).'
          },
          {
            type: 'multiple-choice',
            question: 'If only we _______ the map! We wouldn\'t be lost now.',
            options: ['bring', 'brought', 'had brought', 'would bring'],
            correctIndex: 2,
            explanation: 'If only + Past Perfect for past regret with present consequence. They didn\'t bring the map (past) → they\'re lost now.'
          },
          {
            type: 'multiple-choice',
            question: 'I wish I _______ speak Japanese fluently.',
            options: ['can', 'could', 'would', 'was able to'],
            correctIndex: 1,
            explanation: 'Wish + could for present ability you don\'t have. NOT "wish + would" about yourself.'
          },

          // --- Fill in the Blank ---
          {
            type: 'fill-in-the-blank',
            question: 'I wish I _______ (not / eat) so much at dinner. I feel terrible now.',
            answer: ["hadn't eaten", "had not eaten"],
            hint: 'Regretting a past action.',
            explanation: 'Wish + Past Perfect for past regret. You ate too much and now you feel bad.'
          },
          {
            type: 'fill-in-the-blank',
            question: 'She wishes she _______ (live) in a bigger city.',
            answer: ['lived'],
            hint: 'She\'s unhappy about her current situation.',
            explanation: 'Wish + Past Simple for a present situation you want to be different.'
          },
          {
            type: 'fill-in-the-blank',
            question: 'I\'d rather you _______ (not / mention) this to anyone.',
            answer: ["didn't mention", "did not mention"],
            hint: 'Different subject: you.',
            explanation: 'Would rather + Past Simple (negative) with a different subject.'
          },
          {
            type: 'fill-in-the-blank',
            question: 'If only the bus _______ (come) on time! I\'m always late for work.',
            answer: ['would come', 'came'],
            hint: 'Frustration about something recurring.',
            explanation: 'If only + would for annoying situations, or if only + Past Simple for present wish.'
          },
          {
            type: 'fill-in-the-blank',
            question: 'He wishes he _______ (can) play a musical instrument.',
            answer: ['could'],
            hint: 'Ability he doesn\'t have.',
            explanation: 'Wish + could for a present ability you lack. "Can" becomes "could" after wish (backshift).'
          },

          // --- Key Word Transformations ---
          {
            type: 'key-word-transformation',
            original: 'I regret not learning to drive when I was younger.',
            keyword: 'WISH',
            promptBefore: 'I',
            promptAfter: 'to drive when I was younger.',
            answer: ['wish I had learned', 'wish I had learnt'],
            explanation: 'Wish + Past Perfect to express regret about the past.'
          },
          {
            type: 'key-word-transformation',
            original: 'I\'m sorry I can\'t speak French.',
            keyword: 'WISH',
            promptBefore: 'I',
            promptAfter: 'French.',
            answer: ['wish I could speak'],
            explanation: 'Wish + could for present ability you don\'t have. "I\'m sorry I can\'t" → "I wish I could".'
          },
          {
            type: 'key-word-transformation',
            original: 'Please don\'t make so much noise.',
            keyword: 'WISH',
            promptBefore: 'I',
            promptAfter: 'so much noise.',
            answer: ["wish you wouldn't make", "wish you would not make"],
            explanation: 'Wish + would for a behaviour you want to change. "Please don\'t" → "I wish you wouldn\'t".'
          },
          {
            type: 'key-word-transformation',
            original: 'I prefer you to come tomorrow, not today.',
            keyword: 'RATHER',
            promptBefore: "I'd",
            promptAfter: 'tomorrow, not today.',
            answer: ['rather you came'],
            explanation: 'Would rather + Past Simple with a different subject. "I prefer you to come" → "I\'d rather you came".'
          },

          // --- Error Correction ---
          {
            type: 'error-correction',
            question: 'I wish I can speak Chinese.',
            answer: ['I wish I could speak Chinese.'],
            explanation: 'After "wish", use "could" not "can". The tense shifts back: can → could.'
          },
          {
            type: 'error-correction',
            question: 'I wish I would be taller.',
            answer: ['I wish I were taller.', 'I wish I was taller.'],
            explanation: 'Don\'t use "wish + would" about yourself. Use wish + Past Simple: "I wish I were/was taller."'
          },
          {
            type: 'error-correction',
            question: 'She wishes she didn\'t say that to him yesterday.',
            answer: ["She wishes she hadn't said that to him yesterday."],
            explanation: '"Yesterday" = past event → use wish + Past Perfect (hadn\'t said), not wish + Past Simple.'
          },
        ]
      },

      // ─────────────────────────────────────────────
      // TOPIC 2.4: Defining vs Non-defining Relative Clauses
      // ─────────────────────────────────────────────
      {
        id: 'relative-clauses',
        title: 'Defining vs Non-defining Relative Clauses',
        description: 'Commas, pronouns, and omission rules.',
        theory: `
          <h4>Why Relative Clauses Matter at C1</h4>
          <p>Relative clauses are essential for writing complex sentences — something the C1 exam demands in Writing, and which appears constantly in Reading texts. At C1, you need to know not only <em>how</em> to use them, but also <em>when</em> to use commas, <em>when</em> you can omit the pronoun, and <em>how</em> to reduce relative clauses to participle clauses (Block 3). Getting these details right is the difference between B2 and C1.</p>

          <h4>Relative Pronouns</h4>
          <table class="theory-table">
            <tr><th>Pronoun</th><th>Use</th><th>Example</th></tr>
            <tr><td><em>who</em></td><td>People (subject)</td><td>"The woman <em>who</em> lives next door..."</td></tr>
            <tr><td><em>whom</em></td><td>People (object, formal)</td><td>"The man <em>whom</em> I met..."</td></tr>
            <tr><td><em>which</em></td><td>Things / animals</td><td>"The book <em>which</em> I bought..."</td></tr>
            <tr><td><em>that</em></td><td>People or things (defining only)</td><td>"The car <em>that</em> he drives..."</td></tr>
            <tr><td><em>whose</em></td><td>Possession (people/things)</td><td>"The man <em>whose</em> car was stolen..."</td></tr>
            <tr><td><em>where</em></td><td>Places</td><td>"The city <em>where</em> I grew up..."</td></tr>
            <tr><td><em>when</em></td><td>Times</td><td>"The day <em>when</em> we met..."</td></tr>
          </table>

          <h4>Defining Relative Clauses</h4>
          <p><strong>Essential information</strong> — tells us WHICH person/thing we're talking about. Without it, the sentence doesn't make sense.</p>
          <ul>
            <li>NO commas</li>
            <li>Can use <em>that</em> instead of who/which</li>
            <li>Can OMIT the pronoun when it's the object</li>
          </ul>
          <div class="example-sentence">"The woman <em>who/that</em> lives next door is a doctor." (defining — which woman? The one next door)</div>
          <div class="example-sentence">"The book <em>(which/that)</em> I read last week was excellent." (pronoun omitted — it's the object)</div>

          <h4>Non-defining Relative Clauses</h4>
          <p><strong>Extra information</strong> — adds detail but isn't necessary to identify the person/thing. Remove it and the sentence still makes complete sense.</p>
          <ul>
            <li>ALWAYS use commas</li>
            <li>CANNOT use "that"</li>
            <li>CANNOT omit the pronoun</li>
          </ul>
          <div class="example-sentence">"My brother<em>, who</em> lives in London<em>,</em> is visiting us this weekend." (non-defining — we already know which brother)</div>
          <div class="example-sentence">"The Eiffel Tower<em>, which</em> was built in 1889<em>,</em> is the most visited monument in Paris." (extra info about a specific, known tower)</div>

          <h4>When Can You Omit the Relative Pronoun?</h4>
          <p>You can omit it ONLY in <strong>defining</strong> relative clauses when the pronoun is the <strong>object</strong> of the clause:</p>
          <div class="example-sentence">✅ "The film <em>(that)</em> we watched was boring." (we = subject, that = object → can omit)</div>
          <div class="example-sentence">❌ "The man <em>who</em> called you is here." (who = subject → CANNOT omit)</div>

          <h4>Defining vs Non-defining — Quick Test</h4>
          <table class="theory-table">
            <tr><th>Feature</th><th>Defining</th><th>Non-defining</th></tr>
            <tr><td>Commas</td><td>❌ No</td><td>✅ Yes</td></tr>
            <tr><td>"that" allowed</td><td>✅ Yes</td><td>❌ No</td></tr>
            <tr><td>Omit pronoun</td><td>✅ If object</td><td>❌ Never</td></tr>
            <tr><td>Necessary?</td><td>Essential</td><td>Extra info</td></tr>
          </table>
        `,
        exercises: [
          // --- Multiple Choice ---
          {
            type: 'multiple-choice',
            question: 'The man _______ car was stolen reported it to the police.',
            options: ['who', 'which', 'whose', 'whom'],
            correctIndex: 2,
            explanation: '"Whose" for possession. The car belongs to the man → "whose car".'
          },
          {
            type: 'multiple-choice',
            question: 'My grandmother, _______ is 85, still goes swimming every day.',
            options: ['that', 'who', 'which', 'whose'],
            correctIndex: 1,
            explanation: 'Non-defining clause (commas!) about a person → "who". You CANNOT use "that" in non-defining clauses.'
          },
          {
            type: 'multiple-choice',
            question: 'Is that the restaurant _______ you had your birthday dinner?',
            options: ['which', 'that', 'where', 'when'],
            correctIndex: 2,
            explanation: '"Where" for places. "The restaurant where you had dinner" = at which you had dinner.'
          },
          {
            type: 'multiple-choice',
            question: 'The book _______ I lent you belongs to my sister.',
            options: ['who', 'whom', 'which', 'whose'],
            correctIndex: 2,
            explanation: '"Which" for things. This is a defining clause (no commas), and "which" is the object (I lent you the book).'
          },
          {
            type: 'multiple-choice',
            question: 'She married a man _______ she had known for only two weeks.',
            options: ['who', 'whom', 'whose', 'which'],
            correctIndex: 1,
            explanation: '"Whom" as object pronoun for people in formal English. She knew HIM → whom. "Who" is also acceptable in informal contexts.'
          },
          {
            type: 'multiple-choice',
            question: 'The film, _______ was directed by Scorsese, won three Oscars.',
            options: ['that', 'which', 'who', 'whose'],
            correctIndex: 1,
            explanation: 'Non-defining clause (commas!) about a thing → "which". NOT "that".'
          },
          {
            type: 'multiple-choice',
            question: 'The day _______ we first met is one I\'ll never forget.',
            options: ['which', 'where', 'when', 'that'],
            correctIndex: 2,
            explanation: '"When" for time references. "The day when we met" = on which we met.'
          },
          {
            type: 'multiple-choice',
            question: 'Do you remember the girl _______ father owns the bakery on Main Street?',
            options: ['who', 'whose', 'whom', 'which'],
            correctIndex: 1,
            explanation: '"Whose" for possession. The father belongs to/is related to the girl → "whose father".'
          },
          {
            type: 'multiple-choice',
            question: 'The reason _______ he quit his job was never explained.',
            options: ['which', 'why', 'that', 'when'],
            correctIndex: 1,
            explanation: '"Why" after "reason": "The reason why he quit" = for which he quit.'
          },
          {
            type: 'multiple-choice',
            question: 'In which sentence can the relative pronoun be omitted?',
            context: 'A) The woman who called you is waiting. B) The film that we saw was brilliant.',
            options: ['Only A', 'Only B', 'Both A and B', 'Neither'],
            correctIndex: 1,
            explanation: 'In B, "that" is the OBJECT (we saw the film) → can be omitted. In A, "who" is the SUBJECT (the woman called) → cannot be omitted.'
          },

          // --- Fill in the Blank ---
          {
            type: 'fill-in-the-blank',
            question: 'The hotel _______ we stayed was right on the beach.',
            answer: ['where', 'in which'],
            hint: 'A place reference.',
            explanation: '"Where" for places, or "in which" in more formal English.'
          },
          {
            type: 'fill-in-the-blank',
            question: 'The professor, _______ lectures I attended, has retired.',
            answer: ['whose'],
            hint: 'The lectures belong to the professor.',
            explanation: '"Whose" for possession in a non-defining clause.'
          },
          {
            type: 'fill-in-the-blank',
            question: 'This is the doctor _______ saved my mother\'s life.',
            answer: ['who', 'that'],
            hint: 'Subject pronoun for a person, defining clause.',
            explanation: '"Who" or "that" for people as subject in defining clauses.'
          },
          {
            type: 'fill-in-the-blank',
            question: 'The phone _______ I bought last week has already broken.',
            answer: ['which', 'that'],
            hint: 'Object pronoun for a thing in a defining clause.',
            explanation: '"Which" or "that" for things. The pronoun could also be omitted here since it\'s the object.'
          },
          {
            type: 'fill-in-the-blank',
            question: 'July 2019, _______ was the hottest month on record, broke all temperature records.',
            answer: ['which'],
            hint: 'Non-defining clause — can\'t use "that".',
            explanation: '"Which" in non-defining clauses (commas). NOT "that".'
          },

          // --- Key Word Transformations ---
          {
            type: 'key-word-transformation',
            original: 'The man lives next door. His dog barks all night.',
            keyword: 'WHOSE',
            promptBefore: 'The man',
            promptAfter: 'all night lives next door.',
            answer: ['whose dog barks'],
            explanation: 'Combine using "whose" for possession: "The man whose dog barks all night lives next door."'
          },
          {
            type: 'key-word-transformation',
            original: 'I met a woman at the conference. She works for Google.',
            keyword: 'WHO',
            promptBefore: 'The woman',
            promptAfter: 'at the conference works for Google.',
            answer: ['who I met', 'whom I met'],
            explanation: 'Defining relative clause: "The woman who/whom I met at the conference works for Google."'
          },

          // --- Error Correction ---
          {
            type: 'error-correction',
            question: 'My sister, that lives in Paris, is coming to visit.',
            answer: ['My sister, who lives in Paris, is coming to visit.'],
            explanation: 'Non-defining clause (commas!) → you CANNOT use "that". Use "who" for people.'
          },
          {
            type: 'error-correction',
            question: 'The hotel which we stayed was very expensive.',
            answer: ['The hotel where we stayed was very expensive.', 'The hotel in which we stayed was very expensive.', 'The hotel which we stayed in was very expensive.'],
            explanation: '"Stay" needs a preposition (stay AT/IN a hotel). Use "where" or "in which" or "which... in".'
          },
        ]
      },

      // ─────────────────────────────────────────────
      // TOPIC 2.5: Relative Clauses with Prepositions
      // ─────────────────────────────────────────────
      {
        id: 'relative-preposition',
        title: 'Relative Clauses with Prepositions',
        description: '"The man to whom I spoke" — formal register typical of C1.',
        theory: `
          <h4>Why This Matters at C1</h4>
          <p>At B2 level, you can get away with ending a relative clause with a preposition: "the person I spoke <em>to</em>". At C1, you're expected to know the <strong>formal alternative</strong>: "the person <em>to whom</em> I spoke". This distinction appears in the Use of English and is essential for formal Writing tasks (reports, proposals).</p>
          <p>This is also heavily tested in <strong>Part 4 Key Word Transformations</strong>, where you might need to restructure a sentence using a more formal relative clause.</p>

          <h4>Informal vs Formal Placement</h4>
          <table class="theory-table">
            <tr><th>Style</th><th>Structure</th><th>Example</th></tr>
            <tr><td>Informal</td><td>...pronoun... preposition</td><td>"The woman <em>who</em> I was talking <em>to</em>..."</td></tr>
            <tr><td>Formal</td><td>preposition + whom/which</td><td>"The woman <em>to whom</em> I was talking..."</td></tr>
            <tr><td>Informal</td><td>...pronoun... preposition</td><td>"The house <em>which</em> she lives <em>in</em>..."</td></tr>
            <tr><td>Formal</td><td>preposition + which</td><td>"The house <em>in which</em> she lives..."</td></tr>
          </table>

          <h4>Rules</h4>
          <ul>
            <li>In <strong>formal</strong> register: preposition comes BEFORE the pronoun (to whom, in which, for which, about which)</li>
            <li>After a preposition, always use <em>whom</em> (for people) and <em>which</em> (for things) — NEVER "who" or "that"</li>
            <li>❌ "The person to <em>who</em> I spoke" → ✅ "The person to <em>whom</em> I spoke"</li>
            <li>❌ "The topic about <em>that</em> we discussed" → ✅ "The topic about <em>which</em> we discussed"</li>
          </ul>

          <h4>Common Preposition + Pronoun Combinations</h4>
          <table class="theory-table">
            <tr><th>Combination</th><th>Example</th></tr>
            <tr><td><em>to whom</em></td><td>"The colleague <em>to whom</em> I sent the report..."</td></tr>
            <tr><td><em>with whom</em></td><td>"The people <em>with whom</em> I work..."</td></tr>
            <tr><td><em>for which</em></td><td>"The reason <em>for which</em> he resigned..."</td></tr>
            <tr><td><em>in which</em></td><td>"The circumstances <em>in which</em> the accident occurred..."</td></tr>
            <tr><td><em>about which</em></td><td>"The matter <em>about which</em> we spoke..."</td></tr>
            <tr><td><em>from which</em></td><td>"The country <em>from which</em> she originates..."</td></tr>
            <tr><td><em>on which</em></td><td>"The date <em>on which</em> the event takes place..."</td></tr>
            <tr><td><em>by whom</em></td><td>"The artist <em>by whom</em> the painting was created..."</td></tr>
          </table>

          <h4>"Of which" vs "Whose" for Things</h4>
          <p>For possession with things, you can use "of which" (formal) or "whose" (more natural):</p>
          <div class="example-sentence">"The company <em>whose</em> profits rose by 20%..." (natural)</div>
          <div class="example-sentence">"The company, the profits <em>of which</em> rose by 20%..." (very formal)</div>

          <h4>Quantifiers + of whom/which</h4>
          <p>At C1, you'll see combinations like <em>many of whom, some of which, none of whom, all of which, most of whom</em>:</p>
          <div class="example-sentence">"She has three brothers, <em>all of whom</em> are doctors."</div>
          <div class="example-sentence">"He wrote several novels, <em>none of which</em> were published."</div>
          <div class="example-sentence">"The students, <em>most of whom</em> passed the exam, were delighted."</div>
        `,
        exercises: [
          // --- Multiple Choice ---
          {
            type: 'multiple-choice',
            question: 'The colleague _______ I shared an office was very helpful.',
            options: ['with who', 'with whom', 'with that', 'whom with'],
            correctIndex: 1,
            explanation: 'Formal: preposition + whom for people. "With whom" not "with who" or "with that".'
          },
          {
            type: 'multiple-choice',
            question: 'The circumstances _______ the accident occurred remain unclear.',
            options: ['in that', 'in which', 'which in', 'in who'],
            correctIndex: 1,
            explanation: '"In which" = formal way to say "which... in". "In that" is grammatically incorrect for relative clauses.'
          },
          {
            type: 'multiple-choice',
            question: 'She has two daughters, _______ are studying abroad.',
            options: ['both of who', 'both of them', 'both of whom', 'who both of'],
            correctIndex: 2,
            explanation: 'Quantifier + of whom for people in a non-defining clause: "both of whom".'
          },
          {
            type: 'multiple-choice',
            question: 'This is the project _______ I\'ve been working for months.',
            options: ['on which', 'which on', 'on that', 'that on'],
            correctIndex: 0,
            explanation: '"Work on a project" → "on which" in formal register. "On that" is incorrect.'
          },
          {
            type: 'multiple-choice',
            question: 'The person _______ the letter was addressed never received it.',
            options: ['to who', 'to whom', 'whom to', 'to that'],
            correctIndex: 1,
            explanation: '"Address a letter TO someone" → "to whom" in formal register.'
          },
          {
            type: 'multiple-choice',
            question: 'He read several articles, _______ were relevant to his research.',
            options: ['few of which', 'few of that', 'which few of', 'that few of'],
            correctIndex: 0,
            explanation: 'Quantifier + of which for things: "few of which" in a non-defining clause.'
          },
          {
            type: 'multiple-choice',
            question: 'The meeting, the purpose _______ was never explained, lasted three hours.',
            options: ['of that', 'of which', 'whose', 'of whom'],
            correctIndex: 1,
            explanation: '"The purpose of which" = formal possessive for things in a non-defining clause. "Whose" also works but is less formal.'
          },
          {
            type: 'multiple-choice',
            question: 'The woman _______ I was introduced at the gala turned out to be the CEO.',
            options: ['to whom', 'whom to', 'to who', 'who to'],
            correctIndex: 0,
            explanation: '"Introduce someone TO someone" → "to whom I was introduced" in formal English.'
          },

          // --- Fill in the Blank ---
          {
            type: 'fill-in-the-blank',
            question: 'There were 50 applicants, only three _______ were selected for interviews.',
            answer: ['of whom'],
            hint: 'Quantifier in a non-defining clause about people.',
            explanation: '"Three of whom" — quantifier + of whom for people.'
          },
          {
            type: 'fill-in-the-blank',
            question: 'The topic _______ we were discussing is extremely sensitive.',
            answer: ['about which', 'which'],
            hint: '"Discuss a topic" or "talk ABOUT a topic".',
            explanation: '"About which" (formal) or just "which" (since "discuss" is transitive and doesn\'t need a preposition).'
          },
          {
            type: 'fill-in-the-blank',
            question: 'The house _______ she grew up has been demolished.',
            answer: ['in which', 'where'],
            hint: 'A place — needs a preposition.',
            explanation: '"In which" (formal) or "where" for places. "Grow up IN a house".'
          },
          {
            type: 'fill-in-the-blank',
            question: 'He invited 30 guests, _______ only 10 came.',
            answer: ['of whom'],
            hint: 'Quantifier with people.',
            explanation: '"Of whom" after a quantifier in a non-defining clause about people.'
          },
          {
            type: 'fill-in-the-blank',
            question: 'The date _______ the results will be published has not been announced.',
            answer: ['on which', 'when'],
            hint: 'A time reference.',
            explanation: '"On which" (formal) or "when" — "ON a date".'
          },

          // --- Key Word Transformations ---
          {
            type: 'key-word-transformation',
            original: 'The manager I reported to has been promoted.',
            keyword: 'WHOM',
            promptBefore: 'The manager',
            promptAfter: 'has been promoted.',
            answer: ['to whom I reported'],
            explanation: 'Formal restructuring: move the preposition before "whom".'
          },
          {
            type: 'key-word-transformation',
            original: 'She has five children and all of them are musicians.',
            keyword: 'WHOM',
            promptBefore: 'She has five children,',
            promptAfter: 'are musicians.',
            answer: ['all of whom'],
            explanation: 'Combine into one sentence using "all of whom" in a non-defining clause.'
          },
          {
            type: 'key-word-transformation',
            original: 'He wrote ten books but none of them were bestsellers.',
            keyword: 'WHICH',
            promptBefore: 'He wrote ten books,',
            promptAfter: 'were bestsellers.',
            answer: ['none of which'],
            explanation: 'Combine using "none of which" in a non-defining clause about things.'
          },
          {
            type: 'key-word-transformation',
            original: 'The company she works for is based in Switzerland.',
            keyword: 'WHICH',
            promptBefore: 'The company',
            promptAfter: 'is based in Switzerland.',
            answer: ['for which she works'],
            explanation: 'Formal: "work FOR a company" → "for which she works".'
          },

          // --- Error Correction ---
          {
            type: 'error-correction',
            question: 'The person to who I spoke was very rude.',
            answer: ['The person to whom I spoke was very rude.'],
            explanation: 'After a preposition, always use "whom" for people, never "who".'
          },
          {
            type: 'error-correction',
            question: 'The topic about that we discussed was interesting.',
            answer: ['The topic about which we discussed was interesting.', 'The topic that we discussed was interesting.'],
            explanation: 'After a preposition, use "which" not "that". Alternatively, drop the preposition since "discuss" is transitive.'
          },
          {
            type: 'error-correction',
            question: 'She has three cats, all of them are rescue animals.',
            answer: ['She has three cats, all of which are rescue animals.'],
            explanation: 'To combine into one sentence, use "all of which" (non-defining relative clause), not "all of them" (that creates a run-on sentence).'
          },
        ]
      },

    ] // end topics
  };
})();
