/* Original lessons based on gaps identified in public school-math skill catalogs. */
const ixlMathReference = (path, note) => ({
  title: 'IXL Math', url: 'https://www.ixl.com/math/' + path, note
});

LESSONS.push(
{
  slug: 'multiplication-division', difficulty: 'foundation', topic: 0,
  prereq: ['place-value'], related: ['order-of-operations', 'fractions'],
  title: T('Multiplication and division', 'الضرب والقسمة'),
  question: T('How can the same array tell three different stories?', 'كيف تروي المصفوفة نفسها ثلاث قصص حسابية؟'),
  objectives: [T('Use equal groups to explain multiplication and both meanings of division.',
    'استخدم مجموعات متساوية لتفسير الضرب ومعنيَي القسمة.')],
  blocks: [
    { t: 'model', title: T('Pack the counters', 'رتّب القطع'), text: T(
      'Put 5 counters in each of 4 rows. Predict the total, then watch the rows fill. You can count by fives: 5, 10, 15, 20.',
      'ضع ٥ قطع في كل صف من ٤ صفوف. توقّع المجموع ثم شاهد امتلاء الصفوف. يمكنك العدّ بالخمسات: ٥، ١٠، ١٥، ٢٠.') },
    { t: 'visual', kind: 'array', rows: 4, cols: 5,
      caption: T('Four rows of five make twenty. Turn the array and you get five rows of four.',
        'أربعة صفوف في كلٍّ منها خمس قطع تعطي عشرين قطعة. أدر المصفوفة فتحصل على خمسة صفوف في كلٍّ منها أربع قطع.') },
    { t: 'table', head: [T('Question', 'السؤال'), T('Calculation', 'الحساب')], rows: [
      [T('4 bags, 5 in each. How many altogether?', '٤ أكياس، في كلٍّ منها ٥ قطع. كم قطعة في المجموع؟'), '$4×5=20$'],
      [T('Share 20 among 4 bags. How many in each?', 'وزّع ٢٠ قطعة على ٤ أكياس بالتساوي. كم قطعة في كل كيس؟'), '$20÷4=5$'],
      [T('Pack 20 in bags of 5. How many bags?', 'ضع ٢٠ قطعة في أكياس، ٥ قطع في كل كيس. كم كيساً تحتاج؟'), '$20÷5=4$'] ] },
    { t: 'example', title: T('What does a remainder mean?', 'ماذا يعني باقي القسمة؟'), steps: [
      T('With 23 counters, fill four bags of 5. There are $23−20=3$ left.',
        'باستخدام ٢٣ قطعة تملأ أربعة أكياس، في كلٍّ منها ٥ قطع. يتبقى $23−20=3$.'),
      T('If every counter needs a bag, you use a fifth bag for the remaining 3.',
        'إذا كان لا بد من وضع كل القطع في أكياس، فاستخدم كيساً خامساً للقطع الثلاث المتبقية.') ] },
    { t: 'num', q: T('How many full boxes of 6 can you make with 29 items?', 'كم صندوقاً ممتلئاً يسع كلٌّ منه ٦ قطع يمكنك تكوينه من ٢٩ قطعة؟'),
      answer: 4, solution: T('$4×6=24$, with 5 items left. A fifth full box would need 30 altogether.',
        '$4×6=24$، وتتبقى ٥ قطع. ملء صندوق خامس يتطلّب ٣٠ قطعة في المجموع.') }
  ],
  refs: [ixlMathReference('grade-3', T('Multiplication arrays and division word problems', 'مصفوفات الضرب ومسائل القسمة'))]
},
{
  slug: 'order-of-operations', difficulty: 'foundation', topic: 0,
  prereq: ['multiplication-division'], related: ['powers-roots', 'expressions-identities'],
  title: T('Order of operations', 'ترتيب العمليات'),
  question: T('Why do parentheses change the answer?', 'لماذا تغيّر الأقواس الناتج؟'),
  objectives: [T('Compare a grouping of objects with the expression that describes it.',
    'قارن بين تجميع الأشياء والعبارة الحسابية التي تصفه.')],
  blocks: [
    { t: 'model', title: T('Two shelves, two arrangements', 'رفّان وترتيبان'), text: T(
      'Put 2 stacks of 6 notebooks on a shelf and add 6 loose notebooks. The arrangement is $6+2×6=18$. If each of 6 boxes contains a group of 6 and a group of 2, the total is $(6+2)×6=48$.',
      'ضع رزمتين من الدفاتر في كلٍّ منهما ٦ دفاتر على رف، وأضف ٦ دفاتر منفردة. المجموع $6+2×6=18$. وإذا احتوى كلٌّ من ٦ صناديق على مجموعة من ٦ دفاتر وأخرى من دفترين، فالمجموع $(6+2)×6=48$.') },
    { t: 'visual', kind: 'array', rows: 3, cols: 6, mark: 12,
      caption: T('The marked dots make two rows of six. The third row adds six loose dots: $6+2×6=18$.',
        'تشكّل النقاط المميّزة صفّين في كلٍّ منهما ست نقاط. ويضيف الصف الثالث ست نقاط منفردة: $6+2×6=18$.') },
    { t: 'def', text: T('Work inside parentheses first, then evaluate powers. Multiplication and division share a priority and run left to right, followed by addition and subtraction, also left to right.',
      'ابدأ بما داخل الأقواس، ثم احسب القوى. الضرب والقسمة لهما الأولوية نفسها ويُحسبان من اليسار إلى اليمين، ثم الجمع والطرح بالطريقة نفسها.') },
    { t: 'example', title: T('Read equal priorities from left to right', 'اقرأ العمليات المتساوية في الأولوية من اليسار إلى اليمين'), steps: [
      T('In $24÷6×2$, first find $24÷6=4$, then $4×2=8$.', 'في $24÷6×2$ احسب أولاً $24÷6=4$، ثم $4×2=8$.'),
      T('To divide by the whole product, write $24÷(6×2)=2$. The parentheses specify a different calculation.',
        'للقسمة على حاصل الضرب كله، اكتب $24÷(6×2)=2$. تعيّن الأقواس عملية حسابية مختلفة.') ] },
    { t: 'num', q: T('Evaluate $18−6÷3+2^2$.', 'احسب $18−6÷3+2^2$.'),
      answer: 20, solution: T('Compute $2^2=4$ and $6÷3=2$, then read $18−2+4=20$ from left to right.',
        'احسب $2^2=4$ و$6÷3=2$، ثم احسب $18−2+4=20$ من اليسار إلى اليمين.') }
  ],
  refs: [ixlMathReference('grade-5/identify-mistakes-involving-the-order-of-operations', T('Order of operations practice', 'التدرّب على ترتيب العمليات'))]
},
{
  slug: 'scientific-notation', difficulty: 'beginner', topic: 0,
  prereq: ['place-value', 'powers-roots'], related: ['estimation'],
  title: T('Scientific notation', 'الصيغة العلمية'),
  question: T('How can one short expression describe a huge distance or a tiny width?', 'كيف تصف عبارة قصيرة مسافة هائلة أو عرضاً بالغ الصغر؟'),
  objectives: [T('Use powers of ten as scale factors and compare quantities written in scientific notation.',
    'استخدم قوى العشرة معاملاتٍ للقياس وقارن كميات مكتوبة بالصيغة العلمية.')],
  blocks: [
    { t: 'def', text: T('Scientific notation writes a nonzero number as $a×10^n$, with $1≤|a|<10$ and integer exponent $n$. Each step up in the exponent multiplies the scale by 10.',
      'تكتب الصيغة العلمية عدداً غير صفري على الصورة $a×10^n$ حيث $1≤|a|<10$ و$n$ عدد صحيح. كل زيادة بمقدار واحد في الأس تضرب المقياس في ١٠.') },
    { t: 'table', head: [T('Scale factor', 'معامل القياس'), T('Value', 'القيمة'), T('Apply it to 4.8', 'طبّقه على ٤٫٨')], rows: [
      ['$10^3$', '1,000', '4,800'],
      ['$10^0$', '1', '4.8'],
      ['$10^{−3}$', '0.001', '0.0048'] ] },
    { t: 'example', title: T('Compare two sensor measurements', 'قارن قياسين من مستشعرين'), steps: [
      T('One reading is $9×10^{−4}$ m. Another is $2×10^{−3}$ m. Put them on the same scale: $2×10^{−3}=20×10^{−4}$.',
        'قراءة مقدارها $9×10^{−4}$ م، وأخرى $2×10^{−3}$ م. اكتب القراءتين بالمقياس نفسه: $2×10^{−3}=20×10^{−4}$.'),
      T('Now compare 9 and 20. The second reading is larger.', 'قارن الآن ٩ و٢٠. القراءة الثانية أكبر.') ] },
    { t: 'mcq', q: T('Which expression equals 0.00072 in scientific notation?', 'أي عبارة تساوي ٠٫٠٠٠٧٢ بالصيغة العلمية؟'),
      options: ['$7.2×10^{−4}$', '$7.2×10^4$', '$72×10^{−4}$', '$0.72×10^{−4}$'], answer: 0,
      explain: T('One ten-thousandth is 0.0001. Multiply it by 7.2 to get 0.00072.',
        'جزء من عشرة آلاف يساوي ٠٫٠٠٠١. اضربه في ٧٫٢ لتحصل على ٠٫٠٠٠٧٢.') }
  ],
  refs: [ixlMathReference('grade-8/convert-between-standard-and-scientific-notation', T('Convert between decimal and scientific notation', 'التحويل بين الصيغة العشرية والعلمية'))]
},
{
  slug: 'factoring-quadratics', difficulty: 'intermediate', topic: 1,
  prereq: ['expressions-identities', 'polynomials'], related: ['quadratic-functions'],
  title: T('Factoring quadratics', 'تحليل العبارات التربيعية'),
  question: T('How can the pieces of a rectangle tell you its side lengths?', 'كيف تكشف قطع المستطيل عن طولي ضلعيه؟'),
  objectives: [T('Reverse the distributive law and connect factors to roots.', 'اعكس قانون التوزيع واربط العوامل بالجذور.')],
  blocks: [
    { t: 'visual', kind: 'area', mode: 'prod', a: 4, b: 3, c: 2, la: 'x', lb: '3', lc: '2',
      caption: T('The pieces have areas $x^2$, $3x$, $2x$ and 6. Read the side lengths to see $(x+3)(x+2)$.',
        'مساحات القطع هي $x^2$ و$3x$ و$2x$ و٦. اقرأ طولي الضلعين لترى $(x+3)(x+2)$.') },
    { t: 'def', text: T('Factoring reverses expanding. For $x^2+bx+c$, look for two numbers whose sum is $b$ and whose product is $c$. The area model explains where each number goes.',
      'التحليل عكس فك الأقواس. في $x^2+bx+c$ ابحث عن عددين مجموعهما $b$ وحاصل ضربهما $c$. يوضح نموذج المساحة دور كل عدد.') },
    { t: 'example', title: T('Read roots from the factors', 'اقرأ الجذور من العوامل'), steps: [
      T('For $x^2+5x+6$, choose 2 and 3. Thus $x^2+5x+6=(x+2)(x+3)$.',
        'في $x^2+5x+6$ اختر ٢ و٣. إذن $x^2+5x+6=(x+2)(x+3)$.'),
      T('For the product to equal zero, at least one factor must be zero. So the roots are $x=−2$ and $x=−3$.',
        'لكي يكون حاصل الضرب صفراً، يجب أن يساوي أحد العاملين صفراً على الأقل. إذن الجذران $x=−2$ و$x=−3$.') ] },
    { t: 'mcq', q: T('Which is a factor of $x^2−x−12$?', 'أيٌّ مما يلي عامل للعبارة $x^2−x−12$؟'),
      options: ['$x−4$', '$x+4$', '$x−3$', '$x+6$'], answer: 0,
      explain: T('The two numbers are −4 and +3, so the factors are $(x−4)(x+3)$.',
        'العددان هما −٤ و+٣، لذا فالعاملان هما $(x−4)(x+3)$.') }
  ],
  refs: [ixlMathReference('algebra-1/factor-quadratics-with-leading-coefficient-1', T('Practice factoring monic quadratics', 'التدرّب على تحليل العبارات التربيعية ذات المعامل الرئيس ١'))]
},
{
  slug: 'graphing-inequalities', difficulty: 'intermediate', topic: 1,
  prereq: ['inequalities', 'linear-functions'], related: ['systems-of-equations', 'optimization'],
  title: T('Graphing inequalities in two variables', 'تمثيل المتباينات بمتغيرين'),
  question: T('How can a shaded region show all the choices that fit a budget?', 'كيف تبيّن منطقة مظلّلة كل الخيارات التي تناسب الميزانية؟'),
  objectives: [T('Test a point and tell whether the boundary belongs to the solution.', 'اختبر نقطة وحدّد ما إذا كان الحد جزءاً من الحل.')],
  blocks: [
    { t: 'model', title: T('A six-hour workshop', 'ورشة مدتها ست ساعات'), text: T(
      'A workshop can use up to six hours, split between building ($x$) and painting ($y$). Both times must be nonnegative, and the total must satisfy $x+y≤6$.',
      'يمكن أن تستغرق الورشة ست ساعات كحد أقصى، موزّعة بين البناء ($x$) والطلاء ($y$). الزمنان غير سالبين ويحقق مجموعهما $x+y≤6$.') },
    { t: 'visual', kind: 'fn', xr: [0, 7], yr: [0, 7], xstep: 1, ystep: 1,
      curves: [{ f: '6-x', label: 'x + y = 6', lx: 4 }],
      fill: { f: '6-x', from: 0, to: 6, color: '#0d9488' },
      points: [{ x: 2, y: 1, label: '(2, 1)', dy: -12, color: '#0d9488' }, { x: 4, y: 4, label: '(4, 4)', color: '#e11d48' }],
      caption: T('All feasible points are in the shaded triangle, including its edges. (2, 1) fits. (4, 4) takes eight hours.',
        'تقع كل النقاط الممكنة داخل المثلث المظلّل أو على حوافه. النقطة (2, 1) مناسبة، أما (4, 4) فتحتاج إلى ثماني ساعات.') },
    { t: 'def', text: T('Draw the equality line first. Keep it solid for $≤$ or $≥$ because equality is allowed. Use a dashed line for $<$ or $>$. Test a point away from the line to decide which side you shade.',
      'ارسم مستقيم المساواة أولاً. اجعله متصلاً مع $≤$ أو $≥$ لأن المساواة مسموحة، ومتقطعاً مع $<$ أو $>$. اختبر نقطة خارج المستقيم لاختيار الجهة التي تظلّلها.') },
    { t: 'mcq', q: T('Which pair is allowed by $x+y<6$?', 'أيّ زوج يحقق $x+y<6$؟'),
      options: ['$(2,3)$', '$(2,4)$', '$(4,4)$', '$(1,6)$'], answer: 0,
      explain: T('$2+3=5<6$. The point $(2,4)$ is on the boundary and is excluded by the strict inequality.',
        '$2+3=5<6$. تقع النقطة $(2,4)$ على الحد، والمتباينة الصارمة لا تشملها.') }
  ],
  refs: [ixlMathReference('algebra-1/graph-inequalities', T('Graph linear inequalities', 'تمثيل المتباينات الخطية'))]
},
{
  slug: 'piecewise-functions', difficulty: 'intermediate', topic: 3,
  prereq: ['domain-range', 'linear-functions'], related: ['limits-continuity'],
  title: T('Piecewise functions', 'الدوال المعرّفة على أجزاء'),
  question: T('What happens when a price rule changes at a boundary?', 'ماذا يحدث عندما تتغير قاعدة السعر عند حدّ معين؟'),
  objectives: [T('Choose the formula that belongs to the input and read open and filled endpoints.',
    'اختر الصيغة التي تنطبق على المدخل واقرأ النهايات المفتوحة والمغلقة.')],
  blocks: [
    { t: 'model', title: T('Two rental prices', 'سعران للاستئجار'), text: T(
      'A room costs 6 riyals for a booking of up to 2 hours. For a booking longer than 2 hours, the total is 10 riyals. The total depends on which condition the booking meets.',
      'استئجار قاعة لمدة لا تتجاوز ساعتين يكلف ٦ ريالات. وإذا تجاوز الحجز ساعتين فالتكلفة الإجمالية ١٠ ريالات. يتوقف السعر على الشرط الذي ينطبق على مدة الحجز.') },
    { t: 'table', head: [T('Time in hours', 'الزمن بالساعات'), T('Cost in riyals', 'التكلفة بالريال')], rows: [
      ['$0<x≤2$', '6'], ['$x>2$', '10'] ] },
    { t: 'visual', kind: 'fn', xr: [0, 4], yr: [0, 12], xstep: 1, ystep: 2,
      curves: [{ f: 'x>0 && x<=2 ? 6 : NaN' }, { f: 'x>2 ? 10 : NaN', color: '#0d9488' }],
      points: [{ x: 0, y: 6, open: true, color: '#6366f1' }, { x: 2, y: 6, color: '#6366f1' },
        { x: 2, y: 10, open: true, color: '#0d9488' }],
      caption: T('The filled point at (2, 6) includes bookings of exactly 2 hours. The open point at (2, 10) excludes them from that rule.',
        'تشمل النقطة المملوءة (2, 6) الحجز لساعتين بالضبط. وتستبعد النقطة المفتوحة (2, 10) هذا الحجز من القاعدة الثانية.') },
    { t: 'example', title: T('Check the boundary first', 'تحقّق من الحد أولاً'), steps: [
      T('At $x=2$, only the first condition holds, so the cost is 6. At $x=2.1$, the second condition holds, so the cost is 10.',
        'عند $x=2$ يتحقق الشرط الأول فقط، فالتكلفة ٦. وعند $x=2.1$ يتحقق الشرط الثاني، فالتكلفة ١٠.'),
      T('Each allowed input has one output, even at the point where the rule changes.',
        'لكل مدخل مسموح مخرج واحد، حتى عند النقطة التي تتغيّر عندها القاعدة.') ] },
    { t: 'num', q: T('A pass costs 8 for ages under 12 and 11 for ages 12 or older. What does a 12-year-old pay?',
      'سعر التذكرة ٨ لمن هم دون ١٢ عاماً، و١١ لمن بلغوا ١٢ عاماً فأكثر. كم يدفع طفل عمره ١٢ عاماً؟'),
      answer: 11, solution: T('The second rule includes age 12.', 'تشمل القاعدة الثانية عمر ١٢ عاماً.') }
  ],
  refs: [ixlMathReference('algebra-1/graph-piecewise-defined-functions', T('Graph piecewise functions', 'رسم الدوال المعرّفة على أجزاء'))]
},
{
  slug: 'rational-functions', difficulty: 'intermediate', topic: 3,
  prereq: ['polynomials', 'domain-range', 'factoring-quadratics'], related: ['limits-continuity'],
  title: T('Rational functions: holes and asymptotes', 'الدوال الكسرية: الثقوب وخطوط التقارب'),
  question: T('Why can an excluded input make a single missing point or an unbounded graph?', 'لماذا قد يؤدي استبعاد مدخل إلى ثقب واحد أو إلى رسم يتزايد بلا حد؟'),
  objectives: [T('Keep denominator restrictions and distinguish holes from vertical asymptotes.',
    'حافظ على قيود المقام وميّز بين الثقوب وخطوط التقارب الرأسية.')],
  blocks: [
    { t: 'def', text: T('A rational function is a quotient of polynomials. List the zeros of the original denominator before simplifying. These inputs are excluded.',
      'الدالة الكسرية هي حاصل قسمة كثيرتي حدود. حدّد أصفار المقام الأصلي قبل التبسيط. هذه المدخلات مستبعدة.') },
    { t: 'example', title: T('Same excluded input, different graphs', 'المدخل المستبعد نفسه ورسمان مختلفان'), steps: [
      T('$[[(x−2)(x+1)|x−2]]=x+1$ for $x≠2$. At $x=2$ the simplified line would have height 3, so draw a hole at $(2,3)$.',
        '$[[(x−2)(x+1)|x−2]]=x+1$ عندما $x≠2$. عند $x=2$ يكون ارتفاع المستقيم المبسّط ٣، فارسم ثقباً عند $(2,3)$.'),
      T('In $[[1|x−2]]$, values near 2 become very large in magnitude because the nonzero numerator is divided by a number close to zero. The line $x=2$ is a vertical asymptote.',
        'في $[[1|x−2]]$ تكبر القيمة المطلقة للناتج قرب ٢ لأننا نقسم بسطاً غير صفري على عدد قريب من الصفر. المستقيم $x=2$ خط تقارب رأسي.') ] },
    { t: 'visual', kind: 'fn', xr: [-1, 5], yr: [-6, 7], xstep: 1, ystep: 2,
      curves: [{ f: 'x+1', label: 'x + 1', lx: 4 }, { f: 'x<2 ? 1/(x-2) : NaN', color: '#0d9488' },
        { f: 'x>2 ? 1/(x-2) : NaN', color: '#0d9488', label: '1/(x − 2)', lx: 4.4 }],
      vlines: [{ x: 2, label: 'x = 2' }], points: [{ x: 2, y: 3, open: true, color: '#6366f1' }],
      caption: T('The line has an open circle at (2, 3). The reciprocal branches approach the dashed vertical line as their heights grow in magnitude.',
        'للمستقيم دائرة مفتوحة عند (2, 3). يقترب فرعا دالة المقلوب من الخط الرأسي المتقطع بينما تزداد القيمة المطلقة لارتفاعهما.') },
    { t: 'mcq', q: T('What does $[[x^2−9|x−3]]$ have at $x=3$?', 'ماذا يحدث للدالة $[[x^2−9|x−3]]$ عند $x=3$؟'),
      options: [T('A hole at (3, 6)', 'ثقب عند (3, 6)'), T('A vertical asymptote', 'خط تقارب رأسي'),
        T('A filled point at (3, 6)', 'نقطة مملوءة عند (3, 6)'), T('A hole at (3, 0)', 'ثقب عند (3, 0)')], answer: 0,
      explain: T('Cancel $x−3$ to get $x+3$ for $x≠3$. The original denominator still excludes 3.',
        'اختصر $x−3$ لتحصل على $x+3$ عندما $x≠3$. لا يزال المقام الأصلي يستبعد ٣.') }
  ],
  refs: [ixlMathReference('algebra-2/rational-functions-asymptotes-and-excluded-values', T('Asymptotes and excluded values', 'خطوط التقارب والقيم المستبعدة'))]
},
{
  slug: 'box-plots', difficulty: 'beginner', topic: 6,
  prereq: ['mean-spread'], related: ['data-visualization', 'distributions'],
  title: T('Quartiles and box plots', 'الربيعات ومخططات الصندوق'),
  question: T('What does the width of a box tell you about the middle of a dataset?', 'ماذا يخبرك عرض الصندوق عن وسط مجموعة البيانات؟'),
  objectives: [T('Find quartiles and separate typical spread from the full range.', 'أوجد الربيعات وميّز بين تشتت القيم الوسطى والمدى الكلي.')],
  blocks: [
    { t: 'example', title: T('Eight reading times', 'ثماني مدد للقراءة'), steps: [
      T('Sort the times: 2, 4, 6, 8, 10, 12, 14, 24 minutes. The median is $[[8+10|2]]=9$.',
        'رتّب المدد: ٢، ٤، ٦، ٨، ١٠، ١٢، ١٤، ٢٤ دقيقة. الوسيط $[[8+10|2]]=9$.'),
      T('Take the median of the lower four values to get $Q_1=5$, and of the upper four to get $Q_3=13$. Here the interquartile range is $13−5=8$ minutes.',
        'وسيط القيم الأربع الصغرى هو $Q_1=5$، ووسيط القيم الأربع الكبرى هو $Q_3=13$. المدى الربيعي هنا $13−5=8$ دقائق.') ] },
    { t: 'visual', kind: 'box-plot', values: [2, 5, 9, 13, 24],
      caption: T('The box spans Q₁ to Q₃, with a line at the median. In this five-number version, the whiskers reach the minimum and maximum.',
        'يمتد الصندوق من Q₁ إلى Q₃ وفيه خط عند الوسيط. في هذا المخطط ذي القيم الخمس، يصل الشاربان إلى أصغر قيمة وأكبر قيمة.') },
    { t: 'why', text: T('If 24 becomes 30, the upper whisker grows while the middle half keeps the same spread. Some box plots use a different whisker convention and show outliers as separate dots.',
      'إذا أصبحت ٢٤ تساوي ٣٠، يطول الشارب الأعلى بينما يبقى تشتت النصف الأوسط كما هو. تستخدم بعض مخططات الصندوق قاعدة مختلفة للشوارب وتمثّل القيم المتطرفة بنقاط منفصلة.') },
    { t: 'num', q: T('A box starts at 7 and ends at 19. Find the interquartile range.', 'يبدأ الصندوق عند ٧ وينتهي عند ١٩. أوجد المدى الربيعي.'),
      answer: 12, solution: T('Subtract the lower quartile from the upper: $19−7=12$.', 'اطرح الربيع الأدنى من الأعلى: $19−7=12$.') }
  ],
  refs: [ixlMathReference('grade-6/box-plots', T('Read and interpret box plots', 'قراءة مخططات الصندوق وتفسيرها'))]
},
{
  slug: 'two-way-tables', difficulty: 'beginner', topic: 6,
  prereq: ['data-visualization', 'probability'], related: ['box-plots'],
  title: T('Two-way tables and conditional probability', 'الجداول الثنائية والاحتمال الشرطي'),
  question: T('How does the answer change when you know which group to look at?', 'كيف تتغير الإجابة عندما تعرف المجموعة التي عليك النظر إليها؟'),
  objectives: [T('Read cell and group totals and choose the denominator that matches the question.',
    'اقرأ أعداد الخلايا ومجاميع المجموعات واختر المقام الذي يطابق السؤال.')],
  blocks: [
    { t: 'model', title: T('A museum survey', 'استطلاع في متحف'), text: T(
      'The museum asks 40 visitors when they came and which activity they chose. Each person goes in one cell.',
      'يسأل المتحف ٤٠ زائراً عن وقت حضورهم والنشاط الذي اختاروه. يوضع كل شخص في خلية واحدة.') },
    { t: 'table', head: [T('Visit time', 'وقت الزيارة'), T('Sketching', 'الرسم'), T('Puzzles', 'الألغاز'), T('Total', 'المجموع')], rows: [
      [T('Morning', 'صباحاً'), '12', '8', '20'],
      [T('Afternoon', 'بعد الظهر'), '6', '14', '20'],
      [T('Total', 'المجموع'), '18', '22', '40'] ] },
    { t: 'example', title: T('Same numerator, different groups', 'البسط نفسه ومجموعتان مختلفتان'),
      intro: T('Choose one of the 40 museum visitors at random. Compare the chance of a morning visitor who chose sketching with the chance of sketching given a morning visit.',
        'اختر زائراً عشوائياً من بين زوار المتحف الأربعين. قارن احتمال اختيار زائر حضر صباحاً واختار الرسم باحتمال اختيار الرسم بشرط الحضور صباحاً.'),
      figure: { kind: 'probability-tree', start: T('Visitor', 'زائر'), stages: [T('Visit time', 'وقت الزيارة'), T('Activity', 'النشاط')],
        children: [
          { label: T('Morning', 'صباحاً'), chance: [20, 40], next: [{ label: T('Sketching', 'الرسم'), chance: [12, 20], highlight: true }, { label: T('Puzzles', 'الألغاز'), chance: [8, 20] }] },
          { label: T('Afternoon', 'بعد الظهر'), chance: [20, 40], next: [{ label: T('Sketching', 'الرسم'), chance: [6, 20] }, { label: T('Puzzles', 'الألغاز'), chance: [14, 20] }] }
        ],
        caption: T('Start at the root for a joint probability. Given a morning visit, start at the morning node and read the sketching branch directly.',
          'لإيجاد احتمال تحقق الحدثين، ابدأ من أول الشجرة. إذا عرفت أن الزيارة صباحية، فابدأ من عقدة الصباح واقرأ احتمال الرسم على الفرع مباشرة.') },
      steps: [
      T('Choose from all 40 visitors. The chance of a morning visitor who chose sketching is $[[12|40]]=30%$.',
        'اختر من بين الزوار الأربعين. احتمال اختيار زائر حضر صباحاً واختار الرسم هو $[[12|40]]=30%$.'),
      T('Now choose from only the 20 morning visitors. The chance of sketching is $[[12|20]]=60%$. The condition sets the denominator.',
        'اختر الآن من بين زوار الصباح العشرين فقط. احتمال اختيار الرسم هو $[[12|20]]=60%$. الشرط هو الذي يحدّد المقام.') ] },
    { t: 'mcq', q: T('Given that a visitor chose puzzles, what fraction came in the afternoon?',
      'إذا عرفت أن زائراً اختار الألغاز، فما الكسر الذي يمثّل من حضر بعد الظهر؟'),
      options: ['$[[14|22]]$', '$[[14|40]]$', '$[[14|20]]$', '$[[8|22]]$'], answer: 0,
      explain: T('Use the puzzles column. There are 22 puzzle visitors, of whom 14 came in the afternoon.',
        'استخدم عمود الألغاز. هناك ٢٢ زائراً اختاروا الألغاز، منهم ١٤ حضروا بعد الظهر.') }
  ],
  refs: [ixlMathReference('grade-8/create-and-interpret-two-way-frequency-tables', T('Read and build two-way tables', 'قراءة الجداول الثنائية وبناؤها'))]
}
);

/* Original transfer questions, inserted before each lesson's existing practice. */
const schoolMathPractice = [
  ['fractions', 6, T('A full pitcher holds $1[[1|2]]$ litres. How many cups of $[[1|4]]$ litre can it fill?',
    'يسع إبريق ممتلئ $1[[1|2]]$ لتر. كم كوباً يسع كلٌّ منه $[[1|4]]$ لتر يمكن ملؤه؟'),
    T('Ask how many quarters fit. One litre fills 4 cups and a half fills 2, for 6 cups.',
      'اسأل كم ربعاً يتّسع له الإبريق. يملأ اللتر ٤ أكواب ويملأ نصف اللتر كوبين، فالمجموع ٦.')],
  ['negative-numbers', -7, T('A lift starts on floor −2, goes up 4 floors, then down 9. Where does it stop?',
    'بدأ مصعد من الطابق −٢، ثم صعد ٤ طوابق ونزل ٩. عند أي طابق يتوقف؟'),
    T('The upward trip crosses zero to floor 2. Then $2−9=−7$.', 'يصعد المصعد عبر الصفر إلى الطابق ٢، ثم $2−9=−7$.')],
  ['percentages', 90, T('A 125-riyal ticket is discounted 20%, then the new price is discounted another 10%. What is the final price?',
    'سعر تذكرة ١٢٥ ريالاً. خُفِّض ٢٠٪ ثم خُفِّض السعر الجديد ١٠٪ أخرى. ما السعر النهائي؟'),
    T('Pay 80% of 125, then 90% of the resulting 100: $125×0.8×0.9=90$. The discounts use different starting amounts.',
      'ادفع ٨٠٪ من ١٢٥، ثم ٩٠٪ من السعر الناتج ١٠٠: $125×0.8×0.9=90$. يُحسب كل خصم من مبلغ ابتدائي مختلف.')],
  ['ratio-proportion', 7.5, T('Six identical pumps empty a tank in five hours. How many hours would four take at the same rate per pump?',
    'تُفرغ ست مضخات متماثلة خزاناً في خمس ساعات. كم ساعة تحتاج أربع مضخات بالمعدل نفسه لكل مضخة؟'),
    T('The work is 30 pump-hours in either case. Divide 30 by 4 to get 7.5 hours.',
      'يتطلب العمل ٣٠ ساعة-مضخة في الحالتين. اقسم ٣٠ على ٤ لتحصل على ٧٫٥ ساعات.')],
  ['powers-roots', 0.25, T('Evaluate $2^{−2}$.', 'احسب $2^{−2}$.'),
    T('Each step down in exponent divides by 2. From $2^0=1$, divide by 2 twice to get $[[1|4]]$.',
      'كل انخفاض بمقدار واحد في الأس يقسم القيمة على ٢. انطلق من $2^0=1$ واقسم على ٢ مرتين لتحصل على $[[1|4]]$.')],
  ['linear-equations', 9, T('A store charges 8 riyals to deliver and 3 per notebook. The bill is 35. How many notebooks are in the order?',
    'يتقاضى متجر ٨ ريالات للتوصيل و٣ لكل دفتر. الفاتورة ٣٥ ريالاً. كم دفتراً في الطلب؟'),
    T('Remove the fixed charge first. The remaining $35−8=27$ pays for $27÷3=9$ notebooks.',
      'اطرح الرسم الثابت أولاً. المبلغ المتبقي $35−8=27$ يدفع ثمن $27÷3=9$ دفاتر.')],
  ['systems-of-equations', 3, T('A stall sells 8 tickets for 34 riyals. Adult tickets cost 5 and child tickets cost 3. How many child tickets were sold?',
    'باع كشك ٨ تذاكر مقابل ٣٤ ريالاً. سعر تذكرة البالغ ٥ وسعر تذكرة الطفل ٣. كم تذكرة طفل بيعت؟'),
    T('Eight adult tickets would cost 40. Each child ticket lowers that total by 2, so $6÷2=3$ child tickets.',
      'ثماني تذاكر للبالغين تكلف ٤٠. تخفض كل تذكرة طفل المجموع بمقدار ٢، لذا بيع $6÷2=3$ تذاكر أطفال.')],
  ['linear-functions', -1.5, T('A tank reading goes from 49 litres at minute 2 to 40 litres at minute 8. Find the slope in litres per minute.',
    'تنتقل قراءة خزان من ٤٩ لتراً عند الدقيقة ٢ إلى ٤٠ لتراً عند الدقيقة ٨. أوجد الميل باللتر لكل دقيقة.'),
    T('The water drops by 9 litres in 6 minutes. Divide signed change by elapsed time: $[[40−49|8−2]]=−1.5$.',
      'تنخفض كمية الماء ٩ لترات خلال ٦ دقائق. اقسم التغيّر بإشارته على الزمن المنقضي: $[[40−49|8−2]]=−1.5$.')],
  ['quadratic-functions', 3, T('The height of a fountain jet is $h(t)=−2(t−3)^2+18$. At what time is the height greatest?',
    'ارتفاع نافورة هو $h(t)=−2(t−3)^2+18$. عند أي زمن يبلغ الارتفاع أقصاه؟'),
    T('The squared term is smallest at zero. The negative multiplier means every positive square lowers the height, so the maximum is at $t=3$.',
      'الحد المربّع أصغر ما يكون عند الصفر. وبسبب المعامل السالب يخفض أي مربع موجب الارتفاع، فتكون القيمة العظمى عند $t=3$.')],
  ['angles-triangles', 48, T('A scale model has corresponding lengths 6 cm and 10 cm. If the real length corresponding to 10 cm is 80 cm, what is the real length corresponding to 6 cm?',
    'في نموذج مصغّر طولان ٦ سم و١٠ سم. إذا كان الطول الحقيقي المناظر لـ١٠ سم هو ٨٠ سم، فما الطول المناظر لـ٦ سم؟'),
    T('The scale factor from model to real object is $80÷10=8$. Apply it to the matching side: $6×8=48$.',
      'معامل التكبير من النموذج إلى الجسم الحقيقي هو $80÷10=8$. طبّقه على الضلع المناظر: $6×8=48$.')],
  ['area-volume', 28, T('A 7-by-5 floor has a 3-by-2 opening and a separate 1-by-1 opening. How many unit squares of floor remain?',
    'أرضية أبعادها ٧ في ٥، فيها فتحة أبعادها ٣ في ٢ وفتحة منفصلة أبعادها ١ في ١. كم مربع وحدة يتبقى؟'),
    T('Start with 35 squares. The openings remove 6 and 1, leaving $35−6−1=28$.',
      'ابدأ بـ٣٥ مربعاً. تزيل الفتحتان ٦ و١، فيتبقى $35−6−1=28$.')],
  ['mean-spread', 11, T('The median of 3, 7, 9, 13, 20, 24 averages the middle pair. What is it?',
    'وسيط الأعداد ٣، ٧، ٩، ١٣، ٢٠، ٢٤ هو متوسط القيمتين الوسطيتين. كم يساوي؟'),
    T('There are six observations. Use the third and fourth: $[[9+13|2]]=11$.',
      'هناك ست مشاهدات. استخدم الثالثة والرابعة: $[[9+13|2]]=11$.')],
  ['probability', 0.3, T('A bag has 3 blue and 2 green counters. What is the probability of drawing two blues in a row if you do not replace the first counter?',
    'في كيس ٣ قطع زرقاء وقطعتان خضراوان. ما احتمال سحب قطعتين زرقاوين متتاليتين من الكيس الممتلئ إذا لم تُعد القطعة الأولى؟'),
    T('The first blue has probability $[[3|5]]$. If it is drawn, two blues remain among four counters, so multiply by $[[2|4]]$ to get $[[3|10]]$.',
      'احتمال سحب الزرقاء الأولى $[[3|5]]$. إذا سُحبت، تبقى زرقاوان من أربع قطع، فنضرب في $[[2|4]]$ لنحصل على $[[3|10]]$.')],
  ['sequences-recursion', 81, T('A pattern starts 3, 9, 27, … with a common ratio. Find the fourth term.',
    'يبدأ نمط بـ٣، ٩، ٢٧، … وله نسبة مشتركة. أوجد الحد الرابع.'),
    T('Each step triples the previous term. The fourth is $27×3=81$.',
      'في كل خطوة نضرب الحد السابق في ٣. الحد الرابع $27×3=81$.')],
  ['exponential-logarithmic', 529.2, T('A hypothetical balance of 480 riyals grows by 5% each year. What is it after two years?',
    'رصيد افتراضي قدره ٤٨٠ ريالاً يزيد ٥٪ كل سنة. كم يصبح بعد سنتين؟'),
    T('The second increase applies to the new balance. Multiply twice: $480×1.05^2=529.2$.',
      'تُحسب الزيادة الثانية من الرصيد الجديد. اضرب مرتين: $480×1.05^2=529.2$.')],
  ['right-triangle-ratios', 9, T('A 15-metre cable makes an angle with the ground whose sine is 0.6. How high does the cable reach?',
    'يصنع كابل طوله ١٥ متراً مع الأرض زاوية جيبها ٠٫٦. إلى أي ارتفاع يصل؟'),
    T('The cable is the hypotenuse. Height is the opposite side: $15×0.6=9$ metres.',
      'الكابل هو الوتر. الارتفاع هو الضلع المقابل: $15×0.6=9$ أمتار.')],
  ['limits-continuity', 4, T('A function equals $2x+2$ near 1 but has the value 9 at exactly 1. What is its limit at 1?',
    'تساوي دالة $2x+2$ قرب ١، لكن قيمتها عند ١ بالضبط هي ٩. ما نهايتها عند ١؟'),
    T('Nearby outputs tend to $2×1+2=4$. Changing one point changes continuity, while the limit remains 4.',
      'تقترب المخرجات القريبة من $2×1+2=4$. يغيّر تعديل نقطة واحدة الاتصال، وتبقى النهاية ٤.')],
  ['derivatives', 6, T('Find the derivative of $(2x+1)^3$ at $x=0$.', 'أوجد مشتقة $(2x+1)^3$ عند $x=0$.'),
    T('The outer cube contributes $3(2x+1)^2$ and the inner expression contributes 2. At 0 the product is 6.',
      'مشتقة التكعيب الخارجي $3(2x+1)^2$ ومشتقة العبارة الداخلية ٢. عند الصفر حاصل ضربهما ٦.')],
  ['integration', 9, T('A flow rate rises linearly from 2 to 4 litres per minute over 3 minutes. How many litres flow in total?',
    'يرتفع معدل التدفق خطياً من ٢ إلى ٤ لترات في الدقيقة خلال ٣ دقائق. كم لتراً يتدفق إجمالاً؟'),
    T('The area under the straight line is a trapezoid. Its mean height is $[[2+4|2]]=3$, so its area is $3×3=9$ litres.',
      'المساحة تحت المستقيم شبه منحرف. متوسط ارتفاعه $[[2+4|2]]=3$، فمساحته $3×3=9$ لترات.')]
];

for (const [slug, answer, q, solution] of schoolMathPractice) {
  const { blocks } = LESSONS.find(lesson => lesson.slug === slug);
  const firstQuestion = blocks.findIndex(block => block.t === 'mcq' || block.t === 'num');
  blocks.splice(firstQuestion, 0, { t: 'num', q, answer, solution });
}
