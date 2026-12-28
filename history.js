// Each milestone has an English and Arabic label, including the date where known.
const HISTORICAL_MILESTONES = {
  fractions: [
    T('c. 1550 BCE · Rhind Papyrus tables of unit fractions', 'نحو ١٥٥٠ ق.م. · جداول كسور الوحدة في بردية ريند'),
    T('12th century · Al-Hassar uses the fraction bar', 'القرن ١٢ · الحصّار يستعمل خط الكسر'),
    T('1202 · Fibonacci helps spread the notation in Europe', '١٢٠٢ · فيبوناتشي يساهم في نشر الرمز في أوروبا')
  ],
  'negative-numbers': [
    T('c. 1st century CE · Red and black counting rods in China', 'نحو القرن ١ م. · عيدان عدّ حمراء وسوداء في الصين'),
    T('628 · Brahmagupta gives rules for fortunes and debts', '٦٢٨ · براهماغوبتا يضع قواعد للأرباح والديون')
  ],
  percentages: [
    T('Roman Empire · Augustus taxes auction sales at 1 in 100', 'الإمبراطورية الرومانية · أغسطس يفرض ضريبة قدرها واحد من كل مئة على المزادات'),
    T('15th century onward · Italian trade abbreviations evolve into %', 'من القرن ١٥ · اختصارات التجار الإيطاليين تتطور إلى علامة النسبة المئوية')
  ],
  'linear-equations': [
    T('Ancient Egypt · Scribes solve linear problems by false position', 'مصر القديمة · الكتبة يحلون مسائل خطية بطريقة الوضع الخاطئ'),
    T('c. 820 · Al-Khwarizmi describes restoring and balancing', 'نحو ٨٢٠ · الخوارزمي يصف الجبر والمقابلة')
  ],
  'pythagorean-theorem': [
    T('c. 1800 BCE · Plimpton 322 records related number triples', 'نحو ١٨٠٠ ق.م. · لوح بليمبتون ٣٢٢ يسجل ثلاثيات عددية مرتبطة بالعلاقة'),
    T('c. 300 BCE · Euclid gives a proof in Elements I.47', 'نحو ٣٠٠ ق.م. · إقليدس يقدم برهاناً في القضية ٤٧ من المقالة الأولى')
  ],
  'quadratic-functions': [
    T('c. 1800 BCE · Babylonian scribes solve quadratic problems', 'نحو ١٨٠٠ ق.م. · كتبة بابل يحلون مسائل تربيعية'),
    T('628 · Brahmagupta states a rule equivalent to a root formula', '٦٢٨ · براهماغوبتا يصوغ قاعدة تكافئ صيغة لأحد الجذرين'),
    T('c. 820 · Al-Khwarizmi completes the square geometrically', 'نحو ٨٢٠ · الخوارزمي يكمل المربع هندسياً')
  ],
  'trigonometric-functions': [
    T('2nd century BCE · Hipparchus tabulates chords', 'القرن ٢ ق.م. · أبرخس يجدول الأوتار'),
    T('Indian astronomy · The half-chord becomes a tool for calculation', 'الفلك الهندي · نصف الوتر يصبح أداة للحساب'),
    T('13th century · Al-Tusi treats trigonometry as a subject in its own right', 'القرن ١٣ · الطوسي يتناول علم المثلثات علماً مستقلاً')
  ],
  probability: [
    T('9th century · Al-Kindi counts letter frequencies', 'القرن ٩ · الكندي يحسب تكرار الحروف'),
    T('1654 · Pascal and Fermat discuss dividing unfinished-game stakes', '١٦٥٤ · باسكال وفيرما يناقشان قسمة رهان لعبة غير مكتملة'),
    T('1713 · Bernoulli’s law of large numbers appears in print', '١٧١٣ · نشر قانون برنولي للأعداد الكبيرة')
  ],
  derivatives: [
    T('1630s · Fermat investigates tangents and maxima', 'ثلاثينيات القرن ١٧ · فيرما يدرس المماسات والقيم العظمى'),
    T('1660s · Newton develops fluxions', 'ستينيات القرن ١٧ · نيوتن يطور طريقة التدفقات'),
    T('1684 · Leibniz publishes his differential calculus', '١٦٨٤ · لايبنتس ينشر حسابه التفاضلي')
  ],
  integration: [
    T('3rd century BCE · Archimedes measures a parabolic segment', 'القرن ٣ ق.م. · أرخميدس يقيس مساحة قطعة مكافئة'),
    T('c. 1000 · Ibn al-Haytham uses sums of fourth powers for volume', 'نحو ١٠٠٠ · ابن الهيثم يستخدم مجاميع القوى الرابعة لحساب الحجم'),
    T('19th century · Riemann defines integration using sums', 'القرن ١٩ · ريمان يعرّف التكامل باستخدام المجاميع')
  ],
  'place-value': [
    T('628 · Brahmagupta treats zero as a number', '٦٢٨ · براهماغوبتا يعامل الصفر بوصفه عدداً'),
    T('9th century · Al-Khwarizmi writes about Hindu numerals', 'القرن ٩ · الخوارزمي يكتب عن الأرقام الهندية'),
    T('1202 · Liber Abaci promotes the numerals in Europe', '١٢٠٢ · كتاب الحساب لفيبوناتشي ينشر الأرقام في أوروبا')
  ],
  'prime-numbers': [
    T('c. 300 BCE · Euclid proves there are infinitely many primes', 'نحو ٣٠٠ ق.م. · إقليدس يبرهن أن الأعداد الأولية لا تنتهي'),
    T('Eratosthenes · Sieve for listing primes', 'إراتوستينس · غربال لحصر الأعداد الأولية'),
    T('c. 1300 · Al-Farisi studies prime factorisation', 'نحو ١٣٠٠ · الفارسي يدرس التحليل إلى عوامل أولية')
  ],
  'systems-of-equations': [
    T('Nine Chapters, chapter 8 · Arrange coefficients on a counting board', 'الفصل الثامن من الفصول التسعة · ترتيب المعاملات على لوحة العد'),
    T('Eliminate entries in stages to solve the system', 'حذف المعاملات على مراحل لحل النظام')
  ],
  polynomials: [
    T('c. 1000 · Al-Karaji develops polynomial arithmetic', 'نحو ١٠٠٠ · الكرجي يطور حساب كثيرات الحدود'),
    T('Omar Khayyam · Solves cubics using intersecting conics', 'عمر الخيام · يحل معادلات تكعيبية بتقاطع القطوع المخروطية'),
    T('12th century · Al-Samaw’al extends polynomial division', 'القرن ١٢ · السموأل يوسّع طرق قسمة كثيرات الحدود')
  ],
  'angles-triangles': [
    T('Elements I.32 · Euclid uses parallel lines to prove the angle sum', 'القضية ٣٢ من المقالة الأولى · إقليدس يستعمل التوازي لإثبات مجموع الزوايا'),
    T('19th century · Non-Euclidean geometries allow other angle sums', 'القرن ١٩ · الهندسات اللاإقليدية تسمح بمجاميع زوايا مختلفة')
  ],
  circles: [
    T('Archimedes · Bounds π using 96-sided polygons', 'أرخميدس · يحصر π باستخدام مضلعات ذات ٩٦ ضلعاً'),
    T('1424 · Al-Kashi computes 2π to 16 decimal places', '١٤٢٤ · الكاشي يحسب ضعف π حتى ١٦ منزلة عشرية')
  ],
  'area-volume': [
    T('Archimedes · A sphere occupies two thirds of its enclosing cylinder', 'أرخميدس · الكرة تشغل ثلثي حجم الأسطوانة المحيطة بها'),
    T('Cicero · Reports seeing the sphere and cylinder on Archimedes’ tomb', 'شيشرون · يروي أنه رأى رسماً للكرة والأسطوانة على قبر أرخميدس')
  ],
  'transformations-symmetry': [
    T('Historic Islamic architecture · Repeating tilings illustrate plane symmetries', 'العمارة الإسلامية التاريخية · الزخارف المتكررة توضح تناظرات المستوى'),
    T('19th century · Mathematicians classify 17 repeating plane patterns', 'القرن ١٩ · الرياضيون يصنفون ١٧ نوعاً من الأنماط المستوية المتكررة')
  ],
  'coordinate-geometry': [
    T('Omar Khayyam · Uses conics to solve cubic equations', 'عمر الخيام · يستخدم القطوع المخروطية لحل المعادلات التكعيبية'),
    T('17th century · Descartes and Fermat describe curves with equations', 'القرن ١٧ · ديكارت وفيرما يصفان المنحنيات بالمعادلات')
  ],
  'exponential-logarithmic': [
    T('1614 · Napier publishes logarithms for computation', '١٦١٤ · نابير ينشر اللوغاريتمات لتسهيل الحساب'),
    T('Henry Briggs · Produces base-10 logarithm tables', 'هنري بريغز · يضع جداول للوغاريتمات العشرية'),
    T('Before electronic calculators · Tables and slide rules aid computation', 'قبل الآلات الحاسبة الإلكترونية · الجداول والمساطر الحاسبة تسهّل الحساب')
  ],
  'sine-cosine-rules': [
    T('Abu al-Wafa and Al-Tusi · Sine rules for plane and spherical triangles', 'أبو الوفاء والطوسي · قوانين الجيب للمثلثات المستوية والكروية'),
    T('Al-Kashi · A cosine rule suited to computation', 'الكاشي · صيغة لقانون جيب التمام ملائمة للحساب')
  ],
  'limits-continuity': [
    T('Newton and Leibniz · Calculus uses vanishing quantities', 'نيوتن ولايبنتس · التفاضل يستخدم كميات متلاشية'),
    T('1734 · Berkeley challenges the reasoning', '١٧٣٤ · بيركلي ينتقد هذا الاستدلال'),
    T('19th century · Cauchy and Weierstrass make limits precise', 'القرن ١٩ · كوشي وفايرشتراس يصوغان النهايات بدقة')
  ],
  'data-visualization': [
    T('1786 · Playfair publishes line and bar charts', '١٧٨٦ · بلايفير ينشر رسوم الخطوط والأعمدة'),
    T('1801 · Playfair uses a pie chart', '١٨٠١ · بلايفير يستخدم مخططاً دائرياً'),
    T('1858 · Nightingale uses rose diagrams to show causes of death', '١٨٥٨ · نايتنغيل تستخدم المخططات الوردية لبيان أسباب الوفاة')
  ],
  distributions: [
    T('1733 · De Moivre approximates coin-toss counts with a bell curve', '١٧٣٣ · دي موافر يقرّب نتائج رمي القطع النقدية بمنحنى جرسي'),
    T('Gauss · Uses the curve to model astronomical measurement errors', 'غاوس · يستخدم المنحنى لنمذجة أخطاء القياس الفلكية')
  ],
  'statistical-inference': [
    T('1908 · Gosset publishes small-sample methods as “Student”', '١٩٠٨ · غوسيت ينشر طرق العينات الصغيرة باسم «ستيودنت»'),
    T('1920s · Fisher develops significance testing and randomised experiments', 'عشرينيات القرن ٢٠ · فيشر يطور اختبارات الدلالة والتجارب العشوائية')
  ],
  'sets-logic': [
    T('1854 · Boole expresses logic as algebra', '١٨٥٤ · بول يصوغ المنطق جبرياً'),
    T('1870s · Cantor lays the foundations of set theory', 'سبعينيات القرن ١٩ · كانتور يضع أسس نظرية المجموعات'),
    T('1937 · Shannon applies Boolean algebra to switches', '١٩٣٧ · شانون يطبق الجبر البولياني على المفاتيح الكهربائية')
  ],
  combinatorics: [
    T('8th century · Al-Khalil counts possible words of a given length', 'القرن ٨ · الخليل يحصي الكلمات الممكنة بطول محدد'),
    T('13th century · Ibn Mun’im studies combinations in Marrakesh', 'القرن ١٣ · ابن منعم يدرس التوافيق في مراكش'),
    T('1654 · Pascal writes about the number triangle, already known elsewhere', '١٦٥٤ · باسكال يكتب عن مثلث الأعداد المعروف سابقاً في مناطق أخرى')
  ],
  'sequences-recursion': [
    T('Indian prosody · Related counts appear in the study of poetic rhythms', 'العَروض الهندي · أعداد مرتبطة بالمتتالية تظهر في دراسة أوزان الشعر'),
    T('1202 · Fibonacci’s rabbit puzzle produces the sequence', '١٢٠٢ · مسألة الأرانب عند فيبوناتشي تنتج المتتالية')
  ],
  'numerical-methods': [
    T('c. 1800–1600 BCE · Tablet YBC 7289 records an approximation of √2', 'نحو ١٨٠٠–١٦٠٠ ق.م. · اللوح YBC 7289 يسجل تقريباً للجذر التربيعي للعدد ٢'),
    T('Heron’s method · Average a guess with the target divided by that guess', 'طريقة هيرون · نحسب متوسط التخمين وناتج قسمة العدد على التخمين')
  ],
  'dynamical-systems': [
    T('1890 · Poincaré publishes his memoir on the three-body problem', '١٨٩٠ · بوانكاريه ينشر بحثه عن مسألة الأجسام الثلاثة'),
    T('1961 · Lorenz sees two simulation runs diverge after rounding a starting value', '١٩٦١ · لورنز يلاحظ تباعد نتائج تشغيلين للمحاكاة بعد تقريب قيمة البداية'),
    T('1963 · Lorenz publishes a model that shows sensitivity to initial conditions', '١٩٦٣ · لورنز ينشر نموذجًا يوضّح الحساسية للقيم الابتدائية')
  ],
  divisibility: [
    T('c. 300 BCE · Euclid records a method for finding a common divisor', 'نحو ٣٠٠ ق.م. · إقليدس يسجل طريقة لإيجاد القاسم المشترك'),
    T('Today · The algorithm still computes greatest common divisors', 'اليوم · تُستخدم الخوارزمية لحساب القاسم المشترك الأكبر')
  ],
  'modular-arithmetic': [
    T('1801 · Gauss introduces congruence notation', '١٨٠١ · غاوس يقدم رمز التطابق'),
    T('Example · 17 and 5 have the same remainder modulo 12', 'مثال · العددان ١٧ و٥ لهما الباقي نفسه عند القسمة على ١٢')
  ],
  cryptography: [
    T('9th century · Al-Kindi describes frequency analysis', 'القرن ٩ · الكندي يصف تحليل التكرار'),
    T('1976 · Diffie and Hellman publish on public-key cryptography', '١٩٧٦ · ديفي وهيلمان ينشران عملاً عن التعمية بالمفتاح العام'),
    T('1977 · Rivest, Shamir and Adleman develop RSA', '١٩٧٧ · ريفست وشامير وأدلمان يطورون RSA')
  ],
  'complex-numbers': [
    T('1545 · Cardano encounters square roots of negative numbers', '١٥٤٥ · كاردانو يصادف جذوراً تربيعية لأعداد سالبة'),
    T('1572 · Bombelli gives rules for calculating with them', '١٥٧٢ · بومبيلي يضع قواعد للحساب بها'),
    T('1799 and 1806 · Wessel and Argand represent complex numbers in a plane', '١٧٩٩ و١٨٠٦ · فيسل وأرغان يمثّلان الأعداد المركبة في المستوى')
  ],
  'real-analysis': [
    T('14th century · Oresme shows the harmonic series diverges', 'القرن ١٤ · أوريم يبيّن تباعد المتسلسلة التوافقية'),
    T('19th century · Cauchy and Weierstrass make limits precise', 'القرن ١٩ · كوشي وفايرشتراس يصوغان النهايات بدقة'),
    T('1872 · Dedekind and Cantor develop constructions of the real numbers', '١٨٧٢ · ديدكند وكانتور يقدّمان طرقاً لبناء الأعداد الحقيقية')
  ],
  'abstract-algebra': [
    T('Galois · Studies permutations of polynomial roots', 'غالوا · يدرس تبديلات جذور كثيرات الحدود'),
    T('1918 · Noether links continuous symmetries to conservation laws', '١٩١٨ · نويثر تربط التناظرات المستمرة بقوانين الحفظ')
  ],
  topology: [
    T('1736 · Euler reduces the Königsberg bridges to a graph', '١٧٣٦ · أويلر يحوّل جسور كونيغسبرغ إلى رسم بياني'),
    T('c. 1895 · Poincaré lays foundations for algebraic topology', 'نحو ١٨٩٥ · بوانكاريه يضع أسس الطوبولوجيا الجبرية'),
    T('2003 · Perelman completes his proof of the Poincaré conjecture', '٢٠٠٣ · بيرلمان يكمل برهان حدسية بوانكاريه')
  ],
  'visual-proofs': [
    T('Zhoubi Suanjing · A square diagram explains a right-triangle rule', 'تشو بي سوان جينغ · رسم مربع يشرح قاعدة للمثلث القائم'),
    T('Ancient Greece · Dot patterns represent triangular and square numbers', 'اليونان القديمة · أنماط النقاط تمثّل الأعداد المثلثية والمربعة'),
    T('Roger Nelsen · Collects modern proofs without words', 'روجر نلسن · يجمع براهين حديثة بلا كلمات')
  ],
  'waves-signals': [
    T('1822 · Fourier publishes his work on heat flow', '١٨٢٢ · فورييه ينشر عمله عن انتقال الحرارة'),
    T('Dirichlet and Riemann · Help clarify when Fourier series work', 'ديريشليه وريمان · يساهمان في تحديد شروط صلاحية متسلسلات فورييه')
  ],
  'game-theory': [
    T('1944 · Von Neumann and Morgenstern publish their game theory book', '١٩٤٤ · فون نيومان ومورغنسترن ينشران كتابهما عن نظرية الألعاب'),
    T('1950 · Nash defines his equilibrium', '١٩٥٠ · ناش يعرّف مفهوم التوازن')
  ],
  'odd-even': [
    T('Elements IX.21–34 · Euclid records rules for odd and even numbers', 'القضايا ٢١–٣٤ من المقالة التاسعة · إقليدس يسجل قواعد الأعداد الفردية والزوجية'),
    T('Example · Join two collections of pairs and every item still has a partner', 'مثال · عند جمع مجموعتين من الأزواج يبقى لكل عنصر شريك')
  ],
  'ratio-proportion': [
    T('4th century BCE · Eudoxus develops a theory of proportion', 'القرن ٤ ق.م. · إيدوكسوس يطور نظرية للتناسب'),
    T('Elements V · Euclid presents the theory', 'المقالة الخامسة من العناصر · إقليدس يعرض النظرية'),
    T('Omar Khayyam · Extends the theory of ratios', 'عمر الخيام · يوسّع نظرية النسب')
  ],
  series: [
    T('Archimedes · Uses a geometric series to find a parabolic area', 'أرخميدس · يستخدم متسلسلة هندسية لإيجاد مساحة قطعة مكافئة'),
    T('14th–16th centuries · Kerala mathematicians find series for π and trig functions', 'القرون ١٤–١٦ · رياضيو كيرالا يجدون متسلسلات للعدد π وللدوال المثلثية')
  ],
  'radians-degrees': [
    T('Babylonian astronomy · Base-60 arithmetic underlies the 360-degree circle', 'الفلك البابلي · الحساب الستيني وراء تقسيم الدائرة إلى ٣٦٠ درجة'),
    T('Early 18th century · Cotes measures angles using arc length', 'أوائل القرن ١٨ · كوتس يقيس الزوايا بطول القوس'),
    T('1873 · The word “radian” appears in print', '١٨٧٣ · ظهور كلمة «راديان» في الطباعة')
  ],
  'newton-method': [
    T('Ancient Babylon · The square-root case is already known', 'بابل القديمة · طريقة حساب الجذر التربيعي معروفة'),
    T('c. 1669 · Newton describes a method for polynomial roots', 'نحو ١٦٦٩ · نيوتن يصف طريقة لإيجاد جذور كثيرات الحدود'),
    T('1690 · Raphson publishes a simpler iterative form', '١٦٩٠ · رافسون ينشر صيغة تكرارية أبسط')
  ],
  'numerical-integration': [
    T('1615 · Kepler uses a related rule to estimate barrel volumes', '١٦١٥ · كبلر يستخدم قاعدة مشابهة لتقدير أحجام البراميل'),
    T('1743 · Simpson popularises the rule now named after him', '١٧٤٣ · سمبسون ينشر القاعدة التي تحمل اسمه اليوم')
  ],
  'euler-method': [
    T('1768 · Euler describes a step-by-step approximation', '١٧٦٨ · أويلر يصف طريقة تقريب خطوة بخطوة'),
    T('Later methods · Runge–Kutta refines the idea using multiple slopes', 'طرق لاحقة · طرق رونغه–كوتا تطور الفكرة باستعمال عدة ميول')
  ],
  'unit-conversion': [
    T('1790s · France introduces the decimal metric system', 'تسعينيات القرن ١٨ · فرنسا تعتمد النظام المتري العشري'),
    T('1983 · The metre is defined via the speed of light', '١٩٨٣ · تعريف المتر باستخدام سرعة الضوء'),
    T('2019 · The kilogram is defined via the Planck constant', '٢٠١٩ · تعريف الكيلوغرام باستخدام ثابت بلانك')
  ],
  'bits-bytes': [
    T('1948 · Shannon uses “bit”, crediting Tukey', '١٩٤٨ · شانون يستعمل كلمة «بت» وينسبها إلى توكي'),
    T('1956 · Buchholz coins “byte” at IBM', '١٩٥٦ · بوخهولتس يصوغ كلمة «بايت» في آي بي إم'),
    T('1998 · The IEC introduces prefixes such as kibi and mebi', '١٩٩٨ · اللجنة الكهروتقنية الدولية تقدم بادئات مثل كيبي وميبي')
  ],
  'absolute-value': [
    T('1841 · Weierstrass introduces the vertical-bar notation', '١٨٤١ · فايرشتراس يقدم رمز الخطين العموديين'),
    T('Example · Both −4 and 4 are four units from zero', 'مثال · يبعد كل من −٤ و٤ أربع وحدات عن الصفر')
  ]
};

// Plot x(t) in Lorenz’s 1963 model, with σ = 10, ρ = 28 and β = 8/3.
function lorenzHistoryPath(initialX) {
  const dt = 0.01;
  const rates = ([x, y, z]) => [10 * (y - x), x * (28 - z) - y, x * y - (8 / 3) * z];
  const advance = (state, rate, dt) => state.map((value, i) => value + dt * rate[i]);
  let state = [initialX, 1, 1];
  const points = [];
  for (let step = 0; step <= 3200; step++) {
    if (step % 10 === 0) {
      const x = 27 + (step / 3200) * 220;
      const y = 63 - state[0] * 2.2;
      points.push(`${x.toFixed(1)} ${y.toFixed(1)}`);
    }
    // One fourth-order Runge–Kutta step.
    const a = rates(state);
    const b = rates(advance(state, a, dt / 2));
    const c = rates(advance(state, b, dt / 2));
    const d = rates(advance(state, c, dt));
    state = state.map((value, i) => value + dt * (a[i] + 2 * b[i] + 2 * c[i] + d[i]) / 6);
  }
  return 'M' + points.join(' L');
}

const HISTORY_DIAGRAMS = {
  'dynamical-systems': [
    {
      drawing: `<circle cx="55" cy="43" r="24"/><text x="55" y="43">A</text>
        <circle cx="202" cy="43" r="17"/><text x="202" y="43">B</text>
        <path d="M119 91 L83 62 M83 62 L94 64 M83 62 L87 73
                 M141 90 L179 58 M179 58 L168 61 M179 58 L175 69"/>
        <circle cx="130" cy="101" r="10"/><text x="130" y="102" font-size="12">C</text>`,
      caption: T('Poincaré’s three-body setup. The arrows show the pulls from A and B on the small body C at one instant. As the bodies move, the directions and strengths of both pulls change.',
        'مسألة بوانكاريه للأجسام الثلاثة. يوضّح السهمان اتجاه جذب الجسمين A وB للجسم الصغير C عند لحظة واحدة. ومع حركة الأجسام، يتغيّر اتجاه كل قوة وشدّتها.')
    },
    {
      get drawing() { return `<path class="history-axis" d="M27 14 V111 H247 M27 63 H247 M27 111 V115 M137 111 V115 M247 111 V115"/>
        <text x="13" y="20" font-size="12">x</text>
        <text x="27" y="125" font-size="11">0</text><text x="137" y="125" font-size="11">16</text>
        <text x="247" y="125" font-size="11">32</text><text x="137" y="135" font-size="10">t</text>
        <path class="history-trajectory" d="${lorenzHistoryPath(1)}"/>
        <path class="history-trajectory history-trajectory-alt" d="${lorenzHistoryPath(1.0001)}"/>`; },
      caption: T('Numerical illustration of the 1963 model. The solid and dashed lines show the same variable x over time t. They start at 1 and 1.0001 with the other variables equal. The lines nearly overlap at first; by about t = 26, one is positive and the other negative.',
        'محاكاة عددية لنموذج ١٩٦٣. يبيّن الخط المتصل والخط المتقطّع تغيّر المتغيّر نفسه x مع الزمن t. تبدأ قيمة x من 1 في المحاكاة الأولى ومن 1.0001 في الثانية، وتبدأ بقية المتغيّرات بالقيم نفسها. يكاد الخطّان يتطابقان في البداية، لكن قرب t = 26 تكون إحدى القيمتين موجبة والأخرى سالبة.')
    }
  ],
  fractions: {
    drawing: `<rect x="20" y="39" width="220" height="42" rx="2"/>
      <path class="history-shade" d="M20 39 H185 V81 H20 Z"/>
      <path d="M130 39 V81 M185 39 V81"/>
      <text x="75" y="60">½</text><text x="157.5" y="60">¼</text>
      <text x="130" y="110">¾ = ½ + ¼</text>`,
    caption: T('Dividing a whole into a half and two quarters shows how ¾ can be written as the sum of two distinct unit fractions.',
      'يبيّن تقسيم الواحد إلى نصف وربعين كيف يمكن كتابة ثلاثة أرباع كمجموع كسرَي وحدة مختلفين.')
  },
  'quadratic-functions': {
    drawing: `<rect x="74" y="10" width="120" height="120"/>
      <path class="history-shade" d="M156 92 H194 V130 H156 Z"/>
      <path d="M156 10 V130 M74 92 H194"/>
      <text x="115" y="51">x²</text><text x="175" y="51">3x</text>
      <text x="115" y="111">3x</text><text x="175" y="111">9</text>`,
    caption: T('Completing the square. Add a 3 by 3 corner to the area $x²+6x$ to form a square of area $(x+3)²$. The drawing uses modern notation.',
      'إكمال المربع. أضف مربعاً ضلعه ٣ إلى المساحة $x²+6x$ لتحصل على مربع مساحته $(x+3)²$. يستخدم الرسم الرموز الحديثة.')
  },
  'graph-theory': {
    drawing: `<path d="M55 24 Q35 40 55 70 Q35 100 55 116 M55 24 Q75 40 55 70 Q75 100 55 116 M55 24 L205 70 L55 116 M55 70 H205"/>
      <circle cx="55" cy="24" r="14"/><circle cx="55" cy="70" r="14"/>
      <circle cx="55" cy="116" r="14"/><circle cx="205" cy="70" r="14"/>
      <text x="55" y="24">3</text><text x="55" y="70">5</text>
      <text x="55" y="116">3</text><text x="205" y="70">3</text>`,
    caption: T('Euler’s graph. All four land areas touch an odd number of bridges (3, 3, 3 and 5). In a walk that uses each bridge exactly once, only the starting and ending areas can have odd degrees.',
      'رسم أويلر البياني. تتصل كل منطقة من المناطق الأربع بعدد فردي من الجسور (٣ و٣ و٣ و٥). إذا مر المسار بكل جسر مرة واحدة، فلا يمكن أن تكون الدرجة فردية إلا عند البداية والنهاية.')
  }
};

function historyVisualHTML(slug) {
  const milestones = HISTORICAL_MILESTONES[slug];
  const diagrams = [HISTORY_DIAGRAMS[slug]].flat().filter(Boolean);
  const timeline = milestones ? `<ol class="history-milestones" aria-label="${esc(L(T('Historical milestones', 'محطات تاريخية')))}" role="list">
    ${milestones.map(event => `<li>${esc(L(event))}</li>`).join('')}
  </ol>` : '';
  const figures = diagrams.map(diagram => `<figure class="history-diagram">
    <svg viewBox="0 0 260 140" aria-hidden="true">${diagram.drawing}</svg>
    <figcaption>${rich(L(diagram.caption))}</figcaption>
  </figure>`).join('');
  return timeline + figures;
}

const MATH_STORIES = [
  {
    evidence: 'documented', lesson: 'linear-equations', source: 'MacTutor',
    title: T('The name that became “algorithm”', 'الرجل الذي صار اسمه «خوارزمية»'),
    context: T('Al-Khwarizmi · Baghdad, ninth century', 'الخوارزمي · بغداد، القرن التاسع'),
    story: T('Al-Khwarizmi wrote a book of practical algebra for problems such as trade and inheritance. The word algebra comes from al-jabr in its title. The Latin form of his name, Algoritmi, eventually gave us the word algorithm.', 'ألّف الخوارزمي كتابًا في الجبر لمعالجة مسائل عملية مثل التجارة والمواريث. ومن كلمة «الجبر» في عنوانه جاءت كلمة algebra، ومن الصيغة اللاتينية لاسمه Algoritmi جاءت كلمة algorithm.'),
    math: T('Restore a subtracted quantity on both sides: add 3 to both sides of $x−3=5$ to get $x=8$.', 'نزيل الطرح بإضافة المطروح إلى طرفي المعادلة. فإذا أضفنا ٣ إلى طرفي $x−3=5$ حصلنا على $x=8$.')
  },
  {
    evidence: 'disputed', lesson: 'integration', source: 'MacTutor',
    title: T('The scholar who supposedly feigned madness', 'العالم الذي قيل إنه تظاهر بالجنون'),
    context: T('Ibn al-Haytham · Cairo, early eleventh century', 'ابن الهيثم · القاهرة، أوائل القرن الحادي عشر'),
    story: T('Later biographers say Ibn al-Haytham proposed regulating the Nile and then admitted his plan would fail. Some versions say he feigned madness to escape punishment. The accounts differ; his seven-book work on optics survives.', 'تروي كتب التراجم أن ابن الهيثم اقترح تنظيم جريان النيل ثم أقرّ بأن خطته لن تنجح. وتقول بعض الروايات إنه تظاهر بالجنون خشية العقاب. تختلف التفاصيل، وقد بقي كتابه «المناظر» بأجزائه السبعة.'),
    math: T('He used sums of fourth powers to find a volume. Adding many thin slices is also a way to understand integration.', 'استعمل مجموع القوى الرابعة لحساب حجم. وجمع أحجام شرائح رقيقة طريقة لفهم فكرة التكامل.')
  },
  {
    evidence: 'disputed', lesson: 'right-triangle-ratios', source: 'MacTutor · The History of Cartography',
    title: T('Measuring Earth from a mountain', 'قياس الأرض من فوق جبل'),
    context: T('Al-Biruni · eleventh century', 'البيروني · القرن الحادي عشر'),
    story: T('Al-Biruni described how to estimate Earth’s radius from a mountain’s height and the dip of the horizon. The geometry is sound, but the precision of his reported result is debated because the length unit and atmospheric refraction are uncertain.', 'شرح البيروني كيف نقدّر نصف قطر الأرض من ارتفاع جبل وزاوية انخفاض الأفق من قمّته. الطريقة الهندسية صحيحة، وتبقى دقّة النتيجة التاريخية محل نقاش بسبب وحدة القياس وانكسار الضوء قرب الأفق.'),
    math: T('With mountain height $h$ and horizon dip $d$, the idealised right triangle gives $R = [[h cos d|1−cos d]]$.', 'إذا كان ارتفاع الجبل $h$ وزاوية انخفاض الأفق $d$، فإن المثلث القائم في النموذج المثالي يعطي $R = [[h cos d|1−cos d]]$.')
  },
  {
    evidence: 'legend', lesson: 'area-volume', source: 'Vitruvius · New York University',
    title: T('“Eureka!” and the king’s crown', '«وجدتها!» وتاج الملك'),
    context: T('Archimedes · Syracuse, third century BCE', 'أرخميدس · سرقوسة، القرن الثالث قبل الميلاد'),
    story: T('Vitruvius, writing roughly two centuries later, says that Archimedes noticed the water rise in a bath and found a way to test whether a crown contained silver. A water-level test would have been difficult to measure accurately. A submerged balance is a plausible alternative.', 'روى فيتروفيوس بعد نحو قرنين أن أرخميدس لاحظ ارتفاع الماء في الحمّام فاهتدى إلى طريقة لفحص تاج يُشتبه في خلط ذهبه بالفضة. وكان من الصعب قياس الفرق الصغير في مستوى الماء بدقة. ومن الطرق الممكنة مقارنة التاج والذهب بميزان تحت الماء.'),
    math: T('Density is mass divided by volume. At the same mass, silver occupies more space than gold.', 'الكثافة هي الكتلة مقسومة على الحجم. وعند تساوي الكتلة تشغل الفضة حجمًا أكبر من الذهب.')
  },
  {
    evidence: 'legend', lesson: 'proof-techniques', source: 'Proclus · MacTutor',
    title: T('No royal road to geometry', 'لا طريق ملكيًا إلى الهندسة'),
    context: T('Euclid · Alexandria, around 300 BCE', 'إقليدس · الإسكندرية، نحو ٣٠٠ ق.م.'),
    story: T('According to Proclus, King Ptolemy asked for a shorter way to learn geometry than Euclid’s Elements. Euclid is said to have answered that there is no royal road. Proclus lived centuries later, so the exchange cannot be verified.', 'يروي بروكلس أن الملك بطليموس سأل إقليدس عن طريق أقصر لتعلّم الهندسة من كتاب «العناصر»، فأجابه بأنه لا طريق ملكيًا إليها. عاش بروكلس بعد إقليدس بقرون، فلا يمكن التحقق من الحوار.'),
    math: T('In the Elements, results follow from definitions, postulates and earlier results. Each step has a reason.', 'في «العناصر»، تُبنى النتائج على التعريفات والمسلّمات والنتائج السابقة. ولكل خطوة في البرهان سبب.')
  },
  {
    evidence: 'documented', lesson: 'derivatives', source: 'William Stukeley · Linda Hall Library',
    title: T('What did Newton say about the apple?', 'ما حقيقة قصة التفاحة؟'),
    context: T('Isaac Newton · England, 1643–1727', 'إسحاق نيوتن · إنجلترا، ١٦٤٣–١٧٢٧'),
    story: T('William Stukeley recorded a 1726 conversation in which Newton recalled wondering why an apple falls toward Earth. His account says nothing about an apple hitting Newton’s head. Turning the question into a theory took years.', 'دوّن وليم ستوكلي حديثًا جرى عام ١٧٢٦، تذكّر فيه نيوتن كيف تساءل عن سبب سقوط التفاحة نحو الأرض. لا تقول الرواية إن التفاحة أصابت رأسه. واستغرق تحويل السؤال إلى نظرية سنوات من العمل.'),
    math: T('The derivative of the apple’s position gives its velocity at a particular instant.', 'تعطي مشتقة موضع التفاحة سرعتها عند لحظة معيّنة.')
  },
  {
    evidence: 'documented', lesson: 'prime-numbers', source: 'MacTutor',
    title: T('The mysterious Monsieur LeBlanc', 'السيد لوبلان الغامض'),
    bio: T('Sophie Germain (1776–1831) was born in Paris and taught herself mathematics. She corresponded with Lagrange and Gauss and won the French Academy’s prize for work on elasticity in 1816.', 'وُلدت صوفي جيرمان (١٧٧٦–١٨٣١) في باريس وتعلّمت الرياضيات بنفسها. راسلت لاغرانج وغاوس، وفازت عام ١٨١٦ بجائزة الأكاديمية الفرنسية عن عملها في المرونة.'),
    context: T('Sophie Germain · France, 1776–1831', 'صوفي جيرمان · فرنسا، ١٧٧٦–١٨٣١'),
    story: T('Denied the same educational opportunities as men, Sophie Germain studied independently and corresponded with mathematicians under the name LeBlanc. She contributed to the study of Fermat’s Last Theorem and won a French Academy prize for work on vibrating elastic surfaces.', 'درست صوفي جيرمان الرياضيات بنفسها بعدما حُرمت من فرص التعليم المتاحة للرجال، وراسلت علماء الرياضيات باسم «لوبلان». ساهمت في دراسة مبرهنة فيرما الأخيرة وفازت بجائزة الأكاديمية الفرنسية عن عملها في اهتزاز السطوح المرنة.'),
    math: T('A prime $p$ is a Sophie Germain prime if $2p+1$ is also prime. For $p=11$, the second prime is 23.', 'يُسمّى العدد الأولي $p$ أوليًا من نوع صوفي جيرمان إذا كان $2p+1$ أوليًا أيضًا. والعدد ١١ مثال على ذلك، لأن ٢٣ أولي.')
  },
  {
    evidence: 'documented', lesson: 'series', source: 'MacTutor · MathWorld',
    title: T('A letter from Madras and taxi 1729', 'رسالة من مدراس وسيارة الأجرة ١٧٢٩'),
    context: T('Srinivasa Ramanujan · India, 1887–1920', 'سرينيفاسا رامانوجان · الهند، ١٨٨٧–١٩٢٠'),
    story: T('Ramanujan sent Hardy a letter full of formulas in 1913 and went to Cambridge the next year. Hardy later recalled calling his taxi number, 1729, uninteresting. Ramanujan recognised it as the smallest number expressible as a sum of two positive cubes in two different ways.', 'أرسل رامانوجان إلى هاردي رسالة مليئة بالصيغ سنة ١٩١٣، وسافر إلى كامبريدج في العام التالي. وتذكّر هاردي أنه وصف رقم سيارة أجرته، ١٧٢٩، بالعدد الممل. فعرفه رامانوجان على أنه أصغر عدد يمكن كتابته مجموع مكعّبين موجبين بطريقتين مختلفتين.'),
    math: T('Check the two sums: $1³+12³=1729$ and $9³+10³=1729$.', 'تحقّق من المجموعين: $1³+12³=1729$ و$9³+10³=1729$.')
  },
  {
    evidence: 'documented', lesson: 'numerical-methods', source: 'NASA',
    title: T('The astronaut who asked for a second calculation', 'رائد الفضاء الذي طلب مراجعة الحسابات'),
    context: T('Katherine Johnson · United States, 1918–2020', 'كاثرين جونسون · الولايات المتحدة، ١٩١٨–٢٠٢٠'),
    story: T('Before his 1962 orbital flight, John Glenn asked Katherine Johnson to check the electronic computer’s trajectories using her own desk calculator. Johnson had joined NASA’s predecessor in 1953 and later received the Presidential Medal of Freedom in 2015.', 'قبل رحلته المدارية عام ١٩٦٢، طلب جون غلين من كاثرين جونسون مراجعة حسابات مسار الرحلة التي أنتجها الحاسوب الإلكتروني باستخدام آلتها الحاسبة المكتبية. بدأت عملها في الهيئة التي سبقت ناسا عام ١٩٥٣، ونالت وسام الحرية الرئاسي عام ٢٠١٥.'),
    math: T('A second, independent calculation can help check an important numerical result.', 'طريقة حساب ثانية ومستقلة تساعد على التحقّق من نتيجة عددية مهمة.')
  },
  {
    evidence: 'documented', lesson: 'topology', source: 'Quanta Magazine · International Mathematical Union',
    title: T('“Mommy is painting again!”', '«أمي ترسم من جديد!»'),
    context: T('Maryam Mirzakhani · Iran and the United States, 1977–2017', 'مريم ميرزاخاني · إيران والولايات المتحدة، ١٩٧٧–٢٠١٧'),
    story: T('Mirzakhani loved stories as a child and once imagined becoming a writer. She later thought through hard geometry problems by covering large sheets of paper with drawings. Her young daughter described this work as painting.', 'أحبّت ميرزاخاني القصص في طفولتها وفكّرت في أن تصبح كاتبة. وعندما عملت على مسائل هندسية صعبة، كانت تفكّر فيها وهي تملأ أوراقًا كبيرة بالرسوم. وكانت ابنتها الصغيرة تصف هذا العمل بأنه رسم.'),
    math: T('Drawing a surface and tracing several closed paths on it can reveal which properties depend on the surface’s shape.', 'رسم سطح وتتبّع عدة مسارات مغلقة عليه يساعدان على ملاحظة الخصائص التي تعتمد على شكل السطح.')
  },
  {
    evidence: 'documented', lesson: 'place-value', source: 'MacTutor',
    title: T('The long journey of zero', 'رحلة الصفر الطويلة'),
    context: T('Babylonia, India, Baghdad and Italy', 'بابل والهند وبغداد وإيطاليا'),
    story: T('Babylonian scribes came to use a mark for an empty place. In 628 Brahmagupta gave rules for zero as a number, although his rule for dividing zero by zero does not hold. The Arabic word ṣifr passed into medieval Latin and eventually gave rise to the English words zero and cipher.', 'استخدم كتبة بابل علامة للمنزلة الفارغة. وفي عام ٦٢٨ وضع براهماغوبتا قواعد للصفر بوصفه عددًا، مع أن قاعدته لقسمة الصفر على صفر غير صحيحة. وانتقلت كلمة «صفر» العربية إلى اللاتينية في العصور الوسطى، ومنها جاءت كلمتا zero وcipher في الإنجليزية.'),
    math: T('The zero in 205 holds the tens place. Removing it gives 25, a different number.', 'يحفظ الصفر في ٢٠٥ منزلة العشرات. إذا حذفناه نحصل على العدد ٢٥، وهو عدد مختلف.')
  },
  {
    evidence: 'disputed', lesson: 'expressions-identities', source: 'MacTutor · Florian Cajori',
    title: T('Why do we call the unknown x?', 'لماذا نسمّي المجهول x؟'),
    context: T('René Descartes · 1637', 'رينيه ديكارت · ١٦٣٧'),
    story: T('Arabic algebraists did call the unknown a “thing”. A popular story connects that word to x, but the historical evidence does not establish the connection. We can document Descartes’s use of x, y and z for unknowns in 1637.', 'سمّى علماء الجبر الذين كتبوا بالعربية المجهول «شيئًا». تربط رواية شائعة هذه الكلمة بالحرف x، لكن الأدلة التاريخية لا تثبت الصلة. والثابت أن ديكارت استخدم x وy وz للمجاهيل عام ١٦٣٧.'),
    math: T('The letter can change: $x+2=5$ and $s+2=5$ both have solution 3.', 'يمكن تغيير الحرف دون أن يتغيّر الحل: حل $x+2=5$ وحل $s+2=5$ كلاهما ٣.')
  },
  {
    evidence: 'documented', lesson: 'linear-equations', source: 'MAA Convergence',
    title: T('Who introduced the equals sign?', 'من وضع إشارة المساواة؟'),
    bio: T('Robert Recorde (c. 1510–1558) was a Welsh physician and author who studied at Oxford and Cambridge. He wrote mathematical textbooks in English to make arithmetic and algebra accessible to more readers.', 'كان روبرت ريكورد (نحو ١٥١٠–١٥٥٨) طبيبًا ومؤلّفًا ويلزيًا درس في أكسفورد وكامبريدج. ألّف كتبًا رياضية بالإنجليزية لتيسير تعلّم الحساب والجبر لعدد أكبر من القرّاء.'),
    context: T('Robert Recorde · 1557', 'روبرت ريكورد · ١٥٥٧'),
    story: T('In The Whetstone of Witte, Welsh mathematician Robert Recorde drew two long parallel lines to avoid repeating “is equal to”. He explained that two lines of the same length suggested equality.', 'في كتاب «مِشحذ الذكاء»، رسم الرياضي الويلزي روبرت ريكورد خطّين طويلين متوازيين بدل تكرار عبارة «يساوي». وعلّل اختياره بأن الخطين المتساويين في الطول يوحيان بالمساواة.'),
    math: T('The sign says both sides have the same value, so $7=3+4$ is as valid as $3+4=7$.', 'تعني الإشارة أن للطرفين القيمة نفسها، ولذلك تصح $7=3+4$ كما تصح $3+4=7$.')
  },
  {
    evidence: 'documented', lesson: 'pythagorean-theorem', source: 'The Abel Prize · MacTutor',
    title: T('The margin that could not hold the proof', 'الهامش الذي لم يتّسع للبرهان'),
    bio: T('Andrew Wiles grew up in Cambridge and became a professor at Princeton. His proof of Fermat’s Last Theorem connected elliptic curves and modular forms, and he received the Abel Prize in 2016.', 'نشأ أندرو وايلز في كامبريدج وأصبح أستاذًا في برينستون. وربط برهانه لمبرهنة فيرما الأخيرة بين المنحنيات الإهليلجية والأشكال المعيارية. ونال جائزة آبل عام ٢٠١٦.'),
    context: T('Pierre de Fermat to Andrew Wiles · 1995', 'من بيير دي فيرما إلى أندرو وايلز · ١٩٩٥'),
    story: T('Fermat wrote that he had a proof but the margin was too small. That proof has never been found. Wiles announced his own proof in 1993 and corrected a gap with Richard Taylor. The corrected proof appeared in 1995.', 'كتب فيرما أن لديه برهانًا وأن هامش الكتاب أضيق من أن يتّسع له. لم يُعثر على ذلك البرهان. وأعلن وايلز برهانه عام ١٩٩٣، ثم أصلح ثغرة فيه بمساعدة ريتشارد تايلور. ونُشر البرهان المصحّح عام ١٩٩٥.'),
    math: T('We have $3²+4²=5²$. Fermat’s Last Theorem says $x^n+y^n=z^n$ has no positive integer solutions for integer $n>2$.', 'لدينا $3²+4²=5²$. وتقول مبرهنة فيرما الأخيرة إن $x^n+y^n=z^n$ لا تقبل حلولًا صحيحة موجبة لأي أسّ صحيح $n>2$.')
  },
  {
    evidence: 'legend', lesson: 'exponential-logarithmic', source: T('Ibn Khallikan · Wheat and chessboard legend', 'ابن خلكان · حكاية القمح ورقعة الشطرنج'),
    title: T('Wheat on a chessboard', 'القمح على رقعة الشطرنج'),
    context: T('Recorded by Ibn Khallikan in the thirteenth century', 'رواها ابن خلكان في القرن الثالث عشر'),
    story: T('In the tale, the inventor of chess asks a king for one grain of wheat on the first square, two on the second and double the amount on each square after that. The king thinks the request is small until the total is calculated. The inventor’s identity is unknown.', 'تقول الحكاية إن مخترع الشطرنج طلب من الملك حبّة قمح في المربع الأول، وحبّتين في الثاني، ثم ضعف العدد في كل مربع تالٍ. بدا الطلب متواضعًا حتى حُسب المجموع. ولا تُعرف هوية مخترع الشطرنج على وجه اليقين.'),
    math: T('Across 64 squares, the total is $1+2+4+⋯+2^{63}=2^{64}−1$.', 'على ٦٤ مربعًا، يكون المجموع $1+2+4+⋯+2^{63}=2^{64}−1$.')
  }
];
