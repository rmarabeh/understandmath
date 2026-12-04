addBlocks('probability', [{ at: 'example', blocks: [
  { t: 'h', text: T('When does the first draw change the second?', 'متى يغيّر السحب الأول احتمال السحب الثاني؟') },
  { t: 'def', text: T('Two events are **independent** if knowing that one occurred leaves the probability of the other unchanged. A **conditional probability** is the chance of an event after we learn that a given condition holds.',
    'حدثان **مستقلان** إذا بقي احتمال أحدهما كما هو عند معرفة أن الآخر وقع. و**الاحتمال الشرطي** هو احتمال وقوع حدث بعد أن نعرف أن شرطاً معيّناً تحقّق.') },
  { t: 'p', text: T('A bag contains 2 red and 2 blue counters. Draw one at random. Suppose it is red. Compare the chance of red on the next draw when you put the first counter back and when you keep it out.',
    'في كيس قطعتان حمراوان وقطعتان زرقاوان. اسحب قطعة عشوائياً، وافترض أنها حمراء. قارن احتمال ظهور الأحمر في السحب التالي إذا أعدت القطعة إلى الكيس وإذا أبقيتها خارجه.') },
  { t: 'widget', w: 'drawDependence' },
  { t: 'p', text: T('To find the chance of **two reds**, follow one path. Multiply the chance of the first red by the updated chance of the second red. With replacement this is $[[2|4]] × [[2|4]] = [[1|4]]$. Without replacement it is $[[2|4]] × [[1|3]] = [[1|6]]$.',
    'لإيجاد احتمال **قطعتين حمراوين**، تتبّع مساراً واحداً. اضرب احتمال الأحمر في السحب الأول في احتمال الأحمر في السحب الثاني بعد معرفة نتيجة الأول. مع الإرجاع نحصل على $[[2|4]] × [[2|4]] = [[1|4]]$، وبدون الإرجاع نحصل على $[[2|4]] × [[1|3]] = [[1|6]]$.') }
] }, { at: 'mcq', blocks: [
  { t: 'mcq', q: T('The first counter was red and you kept it out. Why did the chance of red on the second draw fall?', 'كانت القطعة الأولى حمراء وأبقيتها خارج الكيس. لماذا انخفض احتمال الأحمر في السحب الثاني؟'),
    options: [T('One of the remaining three counters is red.', 'واحدة فقط من القطع الثلاث الباقية حمراء.'),
      T('The number of red counters stayed the same.', 'بقي عدد القطع الحمراء كما هو.'), T('Drawing twice always halves the chance.', 'السحب مرتين ينصّف الاحتمال دائماً.')], answer: 0,
    explain: T('The fraction goes from 2 out of 4 to 1 out of 3 because the removed counter was red.', 'تنخفض النسبة من ٢ من أصل ٤ إلى ١ من أصل ٣ لأن القطعة التي أُخرجت كانت حمراء.') }
] }]);

const DRAW_COPY = {
  title: T('Draw with or without replacement', 'السحب مع الإرجاع وبدونه'),
  predict: T('Which counters can you draw next after seeing a red counter first?', 'ما القطع التي يمكنك سحبها بعد ظهور قطعة حمراء أولاً؟')
};
for (const [key, copy] of Object.entries(DRAW_COPY)) {
  I18N.en['wdraw.' + key] = copy.en;
  I18N.ar['wdraw.' + key] = copy.ar;
}

WIDGETS.drawDependence = {
  title: 'wdraw.title', predict: 'wdraw.predict', defaults: { replacement: 'yes' },
  build: st => `
    <div class="wctl">${seg('replacement', [
      ['yes', L(T('Put it back', 'أعِد القطعة'))],
      ['no', L(T('Keep it out', 'أبقِ القطعة خارجاً'))]
    ], st.replacement)}</div>
    <svg viewBox="0 0 400 142" role="img" data-svg></svg>
    <div class="steps" data-result aria-live="polite"></div>`,
  act(action, value, st) {
    if (action === 'replacement') st.replacement = value;
  },
  draw(el, st) {
    const returned = st.replacement === 'yes';
    const available = returned ? [true, true, false, false] : [true, false, false];
    const red = available.filter(Boolean).length;
    const svg = el.querySelector('[data-svg]');
    const label = L(T('Counters available for the second draw', 'القطع المتاحة للسحب الثاني'));
    setSeg(el, 'replacement', st.replacement);
    svg.setAttribute('aria-label', label);
    svg.innerHTML = vText(200, 27, label, 'var(--ink)', 17) +
      available.map((isRed, index) => {
        const x = 200 + (index - (available.length - 1) / 2) * 67;
        const color = isRed ? '#be123c' : '#1d4ed8';
        const word = isRed ? T('Red', 'حمراء') : T('Blue', 'زرقاء');
        return `<circle cx="${x}" cy="77" r="24" fill="${color}" stroke="var(--ink)" stroke-width="1"/>` +
          vText(x, 122, word, 'var(--ink)', 15);
      }).join('');
    el.querySelector('[data-result]').innerHTML =
      esc(L(T('Chance of red on the second draw', 'احتمال الأحمر في السحب الثاني'))) +
      ' ' + renderMath(`[[${red}|${available.length}]]`);
  }
};

addBlocks('distributions', [{ at: 'mistake', blocks: [
  { t: 'h', text: T('Expected value is a long-run average', 'القيمة المتوقّعة متوسط على المدى الطويل') },
  { t: 'def', text: T('The **expected value** of a discrete outcome is the average predicted over many repeats. Multiply each possible value by its probability, then add the products.',
    '**القيمة المتوقّعة** لمتغيّر عشوائي متقطّع هي المتوسط الذي نتوقّعه بعد تكرار التجربة مرات كثيرة. نضرب كل قيمة ممكنة في احتمالها ثم نجمع النواتج.') },
  { t: 'p', text: T('A fair spinner has four equal sectors. Three award 0 points and one awards 6 points. How many points would you average per spin if you played many times?',
    'قرص دوّار منتظم مقسّم إلى أربعة قطاعات متساوية. ثلاثة تعطي صفر نقطة وقطاع واحد يعطي ٦ نقاط. كم نقطة ستحصل عليها في المتوسط لكل دورة بعد اللعب مرات كثيرة؟') },
  { t: 'visual', kind: 'chart', max: 100, items: [
    { label: T('0 points', '٠ نقطة'), value: 75, text: '75%', color: '#4338ca' },
    { label: T('6 points', '٦ نقاط'), value: 25, text: '25%', color: '#0f766e' }
  ], caption: T('Each bar shows the probability of a score. The less frequent score of 6 still contributes to the average.',
    'يمثّل كل عمود احتمال نتيجة. وتساهم نتيجة ٦ نقاط في المتوسط رغم أنها الأقل تكراراً.') },
  { t: 'p', text: T('The expected value is $0 × [[3|4]] + 6 × [[1|4]] = 1.5$ points per spin. Every spin gives 0 or 6. The 1.5 describes the average across many spins.',
    'القيمة المتوقّعة هي $0 × [[3|4]] + 6 × [[1|4]] = 1.5$ نقطة لكل دورة. تعطي الدورة الواحدة ٠ أو ٦، ويمثّل العدد ١٫٥ متوسط عدد النقاط عبر دورات كثيرة.') }
] }, { at: 'mcq', blocks: [
  { t: 'mcq', q: T('Why can the expected score of 1.5 be useful even though a spin gives 0 or 6?', 'لماذا تفيدنا القيمة المتوقّعة ١٫٥ مع أن الدورة الواحدة تعطي ٠ أو ٦؟'),
    options: [T('It describes the score per spin averaged over many spins.', 'تصف عدد النقاط لكل دورة في المتوسط عبر دورات كثيرة.'),
      T('It is the most likely single score.', 'إنها النتيجة الأرجح في دورة واحدة.'), T('It guarantees the score of the next spin.', 'تضمن نتيجة الدورة التالية.')], answer: 0,
    explain: T('Expected value weights each possible score by its probability. An average can lie between possible outcomes.', 'تَزِن القيمة المتوقّعة كل نتيجة باحتمالها. ويمكن للمتوسط أن يقع بين النتائج الممكنة.') }
] }]);

addBlocks('statistical-inference', [{ at: 'def', before: true, blocks: [
  { t: 'h', text: T('Who is missing from the sample?', 'من غاب عن العيّنة؟') },
  { t: 'def', text: T('**Sampling bias** occurs when the way we select or reach people systematically favours some groups over others. Increasing the sample size can reduce chance variation while leaving that bias in place.',
    '**تحيّز العيّنة** يحدث عندما تجعل طريقة الاختيار أو التواصل مشاركة بعض الفئات أرجح من غيرها بصورة منتظمة. زيادة حجم العيّنة قد تقلّل التفاوت الناتج عن الصدفة بينما يبقى هذا التحيّز.') },
  { t: 'p', text: T('A school wants to know whether students want a new reading room. It first asks only current library users, then tries a random sample from the full student list. The percentages below are hypothetical.',
    'تريد مدرسة أن تعرف هل يرغب طلابها في قاعة قراءة جديدة. تسأل أولاً مرتادي المكتبة الحاليين وحدهم، ثم تختار عيّنة عشوائية من قائمة الطلاب كاملة. النسب التالية افتراضية.') },
  { t: 'table', head: [T('Who was asked?', 'مَن سُئل؟'), T('Responses', 'عدد الإجابات'), T('In favour', 'المؤيدون')],
    rows: [[T('Library users only', 'مرتادو المكتبة فقط'), '300', '85%'],
      [T('Random sample across the school', 'عيّنة عشوائية من المدرسة كلها'), '80', '55%']],
    caption: T('The first survey has more responses. The second gives students who never visit the library a chance to be included.',
      'في الاستطلاع الأول إجابات أكثر. ويتيح الاستطلاع الثاني فرصة المشاركة لطلاب لا يزورون المكتبة.') },
  { t: 'p', text: T('Start by naming the **population**, here all students. Then ask who had a chance to be selected, who actually responded, and whether the people left out might answer differently. Random selection from a complete list helps with coverage. Following up with selected students helps reduce nonresponse bias.',
    'ابدأ بتحديد **المجتمع الإحصائي**، وهو هنا جميع الطلاب. ثم اسأل مَن أُتيحت له فرصة الاختيار، ومَن أجاب فعلاً، وهل يُحتمل أن تختلف إجابات مَن غابوا. الاختيار العشوائي من قائمة كاملة يوسّع التغطية، ومتابعة الطلاب المختارين تساعد في تقليل تحيّز عدم الاستجابة.') }
] }, { at: 'mcq', blocks: [
  { t: 'mcq', q: T('What best addresses the missing students if the school keeps surveying only library users?', 'ما أفضل طريقة للوصول إلى الطلاب الغائبين عن استطلاع يقتصر على مرتادي المكتبة؟'),
    options: [T('Select students at random from the full school list.', 'اختر طلاباً عشوائياً من قائمة المدرسة كاملة.'),
      T('Collect twice as many answers in the library.', 'اجمع ضعف عدد الإجابات في المكتبة.'), T('Round the survey result to fewer digits.', 'قرّب النتيجة إلى عدد أقل من المنازل العشرية.')], answer: 0,
    explain: T('A list of all students gives nonusers a chance to be selected. More replies in the library still come from the same group.', 'تمنح قائمة جميع الطلاب فرصة الاختيار لمن لا يزورون المكتبة. أما زيادة الإجابات داخل المكتبة فتبقيها من المجموعة نفسها.') }
] }]);
