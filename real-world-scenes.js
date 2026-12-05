/* Each panel depicts a quantity, group, or step in its lesson's opening example. */
const scenePanel = (icon, en, ar, value = '') => ({ icon, label: T(en, ar), value });
const realWorldScenes = {
  'negative-numbers': [
    scenePanel('🌡️', '6 p.m.', '٦ مساءً', '+6 °C'),
    scenePanel('🌆', '10 p.m.', '١٠ مساءً', '0 °C'),
    scenePanel('🌙', 'Midnight', 'منتصف الليل', '−3 °C')
  ],
  percentages: [
    scenePanel('📝', 'Class A: passed', 'الصف أ: الناجحون', '18 / 24'),
    scenePanel('📝', 'Class B: passed', 'الصف ب: الناجحون', '21 / 30'),
    scenePanel('⚖️', 'Compare out of 100', 'قارن من أصل ١٠٠', '%')
  ],
  'linear-equations': [
    scenePanel('📱', 'Monthly fee', 'الرسم الشهري', '15'),
    scenePanel('⏱️', 'For each minute', 'لكل دقيقة', '+0.25'),
    scenePanel('🧾', 'Total bill', 'الفاتورة', '15 + 0.25x')
  ],
  probability: [
    scenePanel('⚽', 'Who kicks off?', 'من يبدأ اللعب؟'),
    scenePanel('🪙', 'Toss the coin', 'ارمِ العملة'),
    scenePanel('📝', 'Count heads and tails', 'عدّ نتائج كل وجه')
  ],
  integration: [
    scenePanel('🚗', 'Constant speed', 'سرعة ثابتة', '20 m/s'),
    scenePanel('⏱️', 'Time on the road', 'الزمن على الطريق', '3 s'),
    scenePanel('📏', 'Distance travelled', 'المسافة المقطوعة', '60 m')
  ],
  'systems-of-equations': [
    scenePanel('📱', 'Plan A', 'الباقة أ', '15 + 0.25x'),
    scenePanel('📱', 'Plan B', 'الباقة ب', '0.40x'),
    scenePanel('🧾', 'Same cost at?', 'متى تتساوى التكلفة؟', '? min')
  ],
  polynomials: [
    scenePanel('▧', 'Card sheet', 'ورقة مقوّاة', '20 × 20 cm'),
    scenePanel('✂️', 'Cut each corner', 'اقطع الأركان الأربعة', 'x × x'),
    scenePanel('📦', 'Fold up the sides', 'اطوِ الجوانب', '(20 − 2x)² × x')
  ],
  inequalities: [
    scenePanel('📱', 'Monthly allowance', 'الباقة الشهرية', '20 GB'),
    scenePanel('📶', 'Already used', 'الاستهلاك السابق', '6 GB'),
    scenePanel('▶', 'Video per hour', 'الفيديو لكل ساعة', '1.5 GB')
  ],
  'angles-triangles': [
    scenePanel('□', 'Four sticks make a square', 'أربعة أعواد تشكّل مربعاً'),
    scenePanel('▱', 'The frame can tilt', 'يمكن للإطار أن يميل'),
    scenePanel('△', 'Triangle holds its shape', 'المثلث يحافظ على شكله')
  ],
  'area-volume': [
    scenePanel('▱', 'Tank base', 'قاعدة الخزان', '2 × 1.5 m'),
    scenePanel('💧', 'A layer 1 m high', 'طبقة بارتفاع متر', '3 m³'),
    scenePanel('▽', 'Matching cone', 'مخروط مماثل', '? m³')
  ],
  'transformations-symmetry': [
    scenePanel('▧', 'Slide the tile', 'أزِح البلاطة', '→'),
    scenePanel('▧', 'Flip the tile', 'اعكس البلاطة', '↔'),
    scenePanel('▨', 'Turn the tile', 'أدِر البلاطة', '↻')
  ],
  'coordinate-geometry': [
    scenePanel('🏠', 'Your home', 'منزلك', '(1, 2)'),
    scenePanel('📍', 'Meeting point', 'نقطة اللقاء', '?'),
    scenePanel('🏠', 'Friend’s home', 'منزل الصديق', '(7, 10)')
  ],
  'domain-range': [
    scenePanel('🚙', 'Allowed parking time', 'مدة الوقوف المسموحة', '1–8 h'),
    scenePanel('🅿️', 'Rate per hour', 'الأجرة لكل ساعة', '2'),
    scenePanel('🧾', 'One price per duration', 'سعر واحد لكل مدة', '2x')
  ],
  'linear-functions': [
    scenePanel('🏊', 'Water already in the pool', 'الماء الموجود في المسبح', '2000 L'),
    scenePanel('💧', 'Added each hour', 'يُضاف كل ساعة', '+500 L'),
    scenePanel('⏱️', 'After one hour', 'بعد ساعة واحدة', '2500 L')
  ],
  'exponential-logarithmic': [
    scenePanel('💰', 'Same starting amount', 'المبلغ الابتدائي نفسه', '1000'),
    scenePanel('➕', 'Sara adds each year', 'سارة تضيف كل سنة', '+100'),
    scenePanel('📈', 'Omar’s yearly multiplier', 'معامل نمو مبلغ عمر سنوياً', '×1.1')
  ],
  'inverse-composite': [
    scenePanel('🧥', 'Jacket price', 'سعر السترة', '50 USD'),
    scenePanel('💱', 'Convert to riyals', 'حوّل إلى الريال', '×3.64'),
    scenePanel('🧾', 'Add tax', 'أضف الضريبة', '×1.05')
  ],
  'trig-identities': [
    scenePanel('🚗', 'Original direction', 'الاتجاه الأصلي', '30°'),
    scenePanel('↻', 'Turn again', 'استدر مرة أخرى', '+45°'),
    scenePanel('🧭', 'New heading', 'الاتجاه الجديد', '75°')
  ],
  'sine-cosine-rules': [
    scenePanel('🌊', 'Across the lake', 'عبر البحيرة', '? m'),
    scenePanel('📏', 'Measured from shore', 'مسافتان من الشاطئ', '300 m, 400 m'),
    scenePanel('∠', 'Angle between directions', 'الزاوية بين الاتجاهين', '50°')
  ],
  'limits-continuity': [
    scenePanel('🏃', 'Sprint filmed at', 'تصوير العدّاءة عند', '2.0 s'),
    scenePanel('🎥', 'Zoom into shorter times', 'قرّب الصورة إلى فترات أقصر', '0.1 s → 0.01 s'),
    scenePanel('⏱️', 'Speed approaches', 'تقترب السرعة من', '10 m/s')
  ],
  optimization: [
    scenePanel('🪴', 'Fence available', 'طول السياج المتاح', '100 m'),
    scenePanel('▭', 'Long, narrow garden', 'حديقة طويلة وضيّقة'),
    scenePanel('□', 'Compare with a square', 'قارنها بمربع')
  ],
  'differential-equations': [
    scenePanel('☕', 'Freshly poured tea', 'شاي صُبّ للتو', '90 °C'),
    scenePanel('🌡️', 'Room temperature', 'درجة حرارة الغرفة', '20 °C'),
    scenePanel('⏱️', 'Cooling slows over time', 'يتباطأ التبريد مع الزمن')
  ],
  'data-visualization': [
    scenePanel('🌡️', 'Read at noon daily', 'قِس الحرارة ظهراً كل يوم'),
    scenePanel('📋', 'Month of measurements', 'قياسات شهر', '30'),
    scenePanel('📉', 'Spot the unusual day', 'ابحث عن اليوم غير المعتاد')
  ],
  'mean-spread': [
    scenePanel('🏀', 'Ali: five games', 'علي: خمس مباريات', '10, 11, 9, 10, 10'),
    scenePanel('🏀', 'Hassan: five games', 'حسن: خمس مباريات', '2, 20, 4, 18, 6')
  ],
  distributions: [
    scenePanel('🍞', 'Target per loaf', 'الوزن المستهدف للرغيف', '500 g'),
    scenePanel('⚖️', 'Loaves weighed', 'عدد الأرغفة الموزونة', '1000'),
    scenePanel('📊', 'Count in each weight band', 'عدّ الأرغفة في كل فئة وزن')
  ],
  'statistical-inference': [
    scenePanel('👥', 'Randomly assigned', 'توزيع عشوائي', '200'),
    scenePanel('💊', 'Medicine: recovered', 'الدواء: عدد المتعافين', '62 / 100'),
    scenePanel('💊', 'Placebo: recovered', 'الدواء الوهمي: المتعافون', '50 / 100')
  ],
  'sets-logic': [
    scenePanel('🏊', 'Can swim', 'يجيدون السباحة', '18'),
    scenePanel('🚲', 'Can ride a bike', 'يجيدون ركوب الدراجة', '15'),
    scenePanel('🏊🚲', 'Can do both', 'يجيدون النشاطين', '7')
  ],
  'proof-techniques': [
    scenePanel('◯', 'Mark points on a circle', 'ضع نقاطاً على دائرة'),
    scenePanel('⊗', 'Join every pair', 'صِل كل نقطتين'),
    scenePanel('🔍', 'Count the new regions', 'عدّ المناطق الناتجة')
  ],
  combinatorics: [
    scenePanel('🔢', 'Choices per position', 'خيارات في كل خانة', '0–9'),
    scenePanel('🔒', 'Positions in the PIN', 'خانات الرمز', '4'),
    scenePanel('⏱️', 'One try per second', 'محاولة كل ثانية')
  ],
  'graph-theory': [
    scenePanel('🚚', 'Delivery driver', 'سائقة التوصيل'),
    scenePanel('🏪', 'Shops on the route', 'المتاجر على المسار', '5'),
    scenePanel('🛣️', 'Can every road be used once?', 'هل تمرّ بكل طريق مرة واحدة؟')
  ],
  vectors: [
    scenePanel('✈️', 'Plane flies north', 'الطائرة تتجه شمالاً', '300 km/h'),
    scenePanel('💨', 'Wind blows east', 'الريح تهب شرقاً', '40 km/h'),
    scenePanel('↗', 'Combined motion', 'الحركة الناتجة', '?')
  ],
  matrices: [
    scenePanel('🥤', 'Small and large prices', 'سعرا الكوب الصغير والكبير', '8, 12'),
    scenePanel('🏪', 'Branch 1 quantities', 'الكميات في الفرع الأول', '30, 20'),
    scenePanel('🏪', 'Branch 2 quantities', 'الكميات في الفرع الثاني', '25, 40')
  ],
  'linear-transformations': [
    scenePanel('🖼️', 'Original photo', 'الصورة الأصلية'),
    scenePanel('↔', 'Stretch horizontally', 'مدّد أفقياً', '×2'),
    scenePanel('▭', 'Pixels follow one rule', 'تتحرك البكسلات بقاعدة واحدة')
  ],
  eigenvalues: [
    scenePanel('🏙️', 'City residents', 'سكان المدينة', '600,000'),
    scenePanel('⇄', 'Each year', 'كل سنة', '10% / 5%'),
    scenePanel('🏘️', 'Suburb residents', 'سكان الضواحي', '400,000')
  ],
  'mathematical-modelling': [
    scenePanel('👥', 'Customers arrive', 'وصول الزبائن', '1 / min'),
    scenePanel('☕', 'One drink takes', 'تحضير مشروب يستغرق', '1.5 min'),
    scenePanel('🚶', 'Will the queue grow?', 'هل يطول الطابور؟')
  ],
  'numerical-methods': [
    scenePanel('□', 'Square room area', 'مساحة غرفة مربعة', '2 m²'),
    scenePanel('📏', 'Trial side length', 'طول ضلع تجريبي', '1.4 m'),
    scenePanel('🧮', 'Refine the estimate', 'حسّن التقدير', '√2')
  ],
  'dynamical-systems': [
    scenePanel('🐟', 'Fish reproduce', 'تتكاثر الأسماك'),
    scenePanel('🌿', 'Food is limited', 'الغذاء محدود'),
    scenePanel('🗓️', 'Next year’s population', 'عدد الأسماك العام المقبل', 'rx(1 − x)')
  ],
  'mathematics-of-ai': [
    scenePanel('🏡', 'House size and price', 'مساحة المنزل وسعره'),
    scenePanel('🧮', 'Predict, then check', 'تنبّأ ثم تحقّق', 'w × size'),
    scenePanel('🎯', 'Adjust the prediction', 'عدّل التنبؤ')
  ],
  divisibility: [
    scenePanel('✏️', 'Pencils', 'أقلام رصاص', '84'),
    scenePanel('▰', 'Erasers', 'مماحٍ', '36'),
    scenePanel('🎁', 'Identical gift bags', 'أكياس هدايا متماثلة', '?')
  ],
  'modular-arithmetic': [
    scenePanel('🗓️', 'Today is Monday', 'اليوم الاثنين'),
    scenePanel('↻', 'Weeks repeat', 'يتكرر الأسبوع', '7 days'),
    scenePanel('📝', 'Exam after 100 days', 'الاختبار بعد ١٠٠ يوم', '?')
  ],
  cryptography: [
    scenePanel('💳', 'Shopping online', 'التسوّق عبر الإنترنت'),
    scenePanel('🔒', 'Protect the message', 'احمِ الرسالة'),
    scenePanel('🛍️', 'The shop receives it', 'يستلمها المتجر')
  ],
  'complex-numbers': [
    scenePanel('→', 'Face east', 'اتّجه شرقاً'),
    scenePanel('↑', 'Quarter turn left', 'ربع دورة يساراً', '× i'),
    scenePanel('←', 'Another quarter turn', 'ربع دورة آخر', '× i')
  ],
  'real-analysis': [
    scenePanel('🚶', 'Start 1 m from the wall', 'ابدأ على بُعد متر من الجدار'),
    scenePanel('→', 'Walk half the gap', 'اقطع نصف المسافة المتبقية', '½ m'),
    scenePanel('▉', 'Keep halving the gap', 'واصل تنصيف المسافة', '¼ m, ⅛ m, …')
  ],
  'abstract-algebra': [
    scenePanel('▣', 'Square tile in its frame', 'بلاطة مربعة في إطارها'),
    scenePanel('↻', 'Quarter turns still fit', 'ربع الدورة يبقيها منطبقة', '90°, 180°, 270°'),
    scenePanel('▣', 'Full turn returns it', 'دورة كاملة تعيدها', '360°')
  ],
  estimation: [
    scenePanel('🪑', 'Estimate one row', 'قدّر مقاعد صف واحد'),
    scenePanel('▦', 'Count rows per section', 'عدّ الصفوف في كل قسم'),
    scenePanel('🏟️', 'Scale to the stadium', 'عمّم التقدير على الملعب')
  ],
  'visual-proofs': [
    scenePanel('■', 'Start with one tile', 'ابدأ ببلاطة واحدة', '1'),
    scenePanel('▦', 'Add an L of 3 tiles', 'أضف ٣ بلاطات على شكل زاوية', '1 + 3 = 4'),
    scenePanel('▦', 'Add another L of 5', 'أضف ٥ بلاطات أخرى', '4 + 5 = 9')
  ],
  'waves-signals': [
    scenePanel('🎸', 'Whole string', 'الوتر كاملاً', '110 Hz'),
    scenePanel('〰', 'String halves', 'نصفا الوتر', '220 Hz'),
    scenePanel('〰', 'String thirds', 'أثلاث الوتر', '330 Hz')
  ],
  'game-theory': [
    scenePanel('🏪', 'First shop chooses a price', 'المتجر الأول يختار سعراً'),
    scenePanel('🏪', 'Second shop chooses', 'المتجر الثاني يختار'),
    scenePanel('📱', 'Both sell the same phone', 'كلاهما يبيع الهاتف نفسه')
  ],
  'odd-even': [
    scenePanel('👥', 'Fourteen students', 'أربعة عشر طالباً', '7 × 2'),
    scenePanel('👤', 'Fifteen students', 'خمسة عشر طالباً', '7 × 2 + 1')
  ],
  series: [
    scenePanel('💰', 'Week 1', 'الأسبوع الأول', '10'),
    scenePanel('💰', 'Week 2', 'الأسبوع الثاني', '20'),
    scenePanel('💰', 'Week 3', 'الأسبوع الثالث', '30')
  ],
  'speed-distance-time': [
    scenePanel('🚗', 'Steady speed', 'سرعة ثابتة', '80 km/h'),
    scenePanel('⏱️', 'Time travelled', 'زمن الرحلة', '2½ h'),
    scenePanel('📍', 'How far?', 'ما المسافة؟', '? km')
  ],
  'coterminal-angles': [
    scenePanel('⛸️', 'One and a half turns', 'دورة ونصف', '540°'),
    scenePanel('⛸️', 'Half a turn', 'نصف دورة', '180°'),
    scenePanel('←', 'Same final direction', 'الاتجاه النهائي نفسه')
  ],
  'reference-angles': [
    scenePanel('🔦', 'Beam to the east', 'الشعاع شرقاً', '30°'),
    scenePanel('🔦', 'Beam to the west', 'الشعاع غرباً', '150°'),
    scenePanel('↕', 'Same reference angle', 'الزاوية المرجعية نفسها', '30°')
  ],
  'trig-graphs': [
    scenePanel('⛵', 'High tide', 'المدّ', '3.5 m'),
    scenePanel('⚓', 'Low tide', 'الجزر', '0.5 m'),
    scenePanel('↻', 'Cycle repeats', 'تتكرر الدورة', '12 h')
  ],
  'radians-degrees': [
    scenePanel('◯', 'Start with a round plate', 'ابدأ بطبق دائري'),
    scenePanel('📏', 'String as long as radius', 'خيط بطول نصف القطر', 'r'),
    scenePanel('⌒', 'Lay it on the rim', 'ضع الخيط على المحيط', '1 rad')
  ],
  'bisection-method': [
    scenePanel('🔢', 'Possible numbers', 'الأعداد الممكنة', '1–1000'),
    scenePanel('🎯', 'First guess', 'التخمين الأول', '500'),
    scenePanel('↔', 'Keep the indicated half', 'أبقِ النصف الذي يشير إليه الجواب')
  ],
  'newton-method': [
    scenePanel('🧮', 'Calculator starts here', 'تبدأ الآلة الحاسبة هنا', '2.5'),
    scenePanel('↻', 'Improve each guess', 'حسّن كل تخمين'),
    scenePanel('🎯', 'Approaches the answer', 'يقترب من الناتج', '√2')
  ],
  'numerical-integration': [
    scenePanel('🏊', 'Pool dimensions', 'أبعاد المسبح', '10 × 4 m'),
    scenePanel('📏', 'Measure depth every', 'قِس العمق كل', '2.5 m'),
    scenePanel('💧', 'Estimate total volume', 'قدّر الحجم الكلّي', '? m³')
  ],
  'euler-method': [
    scenePanel('⛵', 'Current position', 'الموقع الحالي'),
    scenePanel('🧭', 'Speed and heading', 'السرعة والاتجاه'),
    scenePanel('📍', 'Position one hour later', 'الموقع بعد ساعة')
  ],
  'unit-conversion': [
    scenePanel('🏃', 'Race sign', 'لافتة السباق', '5 km'),
    scenePanel('📏', 'Same distance in metres', 'المسافة نفسها بالمتر', '5000 m'),
    scenePanel('⌚', 'A different unit', 'وحدة أخرى', '≈3.1 mi')
  ],
  'length-mass-volume': [
    scenePanel('🍚', 'Mass of rice', 'كتلة الأرز', '2.5 kg'),
    scenePanel('🧃', 'Volume of juice', 'حجم العصير', '1.5 L'),
    scenePanel('🎀', 'Length of ribbon', 'طول الشريط', '3 m')
  ],
  'currency-conversion': [
    scenePanel('🏨', 'One hotel night', 'ليلة في الفندق', '150 USD'),
    scenePanel('💱', 'Riyals per dollar', 'ريالات لكل دولار', '3.64'),
    scenePanel('🧾', 'Price in riyals', 'السعر بالريال', '? QAR')
  ],
  'bits-bytes': [
    scenePanel('📱', 'Phone capacity', 'سعة الهاتف', '128 GB'),
    scenePanel('📷', 'One photo', 'صورة واحدة', '3 MB'),
    scenePanel('🎬', 'One film', 'فيلم واحد', '4 GB')
  ],
  'absolute-value': [
    scenePanel('🅿️', 'Underground parking', 'موقف تحت الأرض', '−3'),
    scenePanel('🛗', 'Ground floor', 'الطابق الأرضي', '0'),
    scenePanel('☕', 'Café upstairs', 'المقهى في الأعلى', '+3')
  ],
  'absolute-value-equations': [
    scenePanel('🚶', 'Three kilometres before', 'قبلها بثلاثة كيلومترات', '−1 km'),
    scenePanel('🚏', 'Bus stop', 'محطة الحافلة', '2 km'),
    scenePanel('🚶', 'Three kilometres after', 'بعدها بثلاثة كيلومترات', '5 km')
  ],
  'absolute-value-inequalities': [
    scenePanel('🔩', 'Shortest accepted', 'أقصر طول مقبول', '49.8 mm'),
    scenePanel('📏', 'Target length', 'الطول المستهدف', '50 mm'),
    scenePanel('🔩', 'Longest accepted', 'أطول طول مقبول', '50.2 mm')
  ],
  'order-of-operations': [
    scenePanel('📚', 'Two stacks of six', 'رزمتان في كلٍّ منهما ستة', '2 × 6'),
    scenePanel('📒', 'Six loose notebooks', 'ستة دفاتر منفردة', '+6'),
    scenePanel('▦', 'Count the groups first', 'احسب المجموعات أولاً', '18')
  ],
  'scientific-notation': [
    scenePanel('📏', 'First sensor', 'المستشعر الأول', '9 × 10⁻⁴ m'),
    scenePanel('📏', 'Second sensor', 'المستشعر الثاني', '2 × 10⁻³ m'),
    scenePanel('🔍', 'Use the same scale', 'استخدم المقياس نفسه', '9 vs 20')
  ],
  'factoring-quadratics': [
    scenePanel('▦', 'Put the area pieces together', 'ركّب قطع المساحة', 'x² + 5x + 6'),
    scenePanel('▭', 'Read both side lengths', 'اقرأ طولي الضلعين', '(x + 2)(x + 3)')
  ],
  'graphing-inequalities': [
    scenePanel('🔨', 'Hours building', 'ساعات البناء', 'x'),
    scenePanel('🎨', 'Hours painting', 'ساعات الطلاء', 'y'),
    scenePanel('⏱️', 'At most six hours total', 'ست ساعات على الأكثر', 'x + y ≤ 6')
  ],
  'piecewise-functions': [
    scenePanel('🚪', 'Room booking', 'حجز قاعة'),
    scenePanel('⏱️', 'Up to two hours', 'حتى ساعتين', '6 QAR'),
    scenePanel('⏱️', 'More than two hours', 'أكثر من ساعتين', '10 QAR')
  ],
  'rational-functions': [
    scenePanel('◌', 'Cancel the factor: a hole', 'اختصار العامل: ثقب', '(2, 3)'),
    scenePanel('↕', 'Divide near zero: unbounded', 'القسمة قرب الصفر: قيم غير محدودة', 'x = 2')
  ],
  'box-plots': [
    scenePanel('📖', 'Eight reading times', 'ثماني مدد للقراءة'),
    scenePanel('📋', 'Sort from short to long', 'رتّب من الأقصر إلى الأطول', '2 … 24 min'),
    scenePanel('▭', 'Box spans the quartiles', 'يمتد الصندوق بين الربيعين', '5 … 13 min')
  ],
  'two-way-tables': [
    scenePanel('🏛️', 'Museum visitors', 'زوّار المتحف', '40'),
    scenePanel('🌅', 'Morning visitors', 'زوّار الصباح', '20'),
    scenePanel('🎨', 'Morning sketchers', 'اختاروا الرسم صباحاً', '12')
  ]
};

const illustratedOpenings = {
  'right-triangle-ratios': {
    kind: 'shadow-triangles', dur: 2400,
    caption: T('Both objects stand at right angles to the ground and the sun rays are parallel, so the two triangles have the same shape. Each shadow forms the horizontal leg. The drawings use different scales so the shorter triangle is easy to see.',
      'العمود والشجرة عموديان على الأرض وأشعة الشمس متوازية، لذلك فالمثلثان متشابهان. ويمثّل الظلّ الضلع الأفقي في كل مثلث. رُسم المثلثان بمقياسين مختلفين كي تظهر تفاصيل المثلث الأصغر.')
  },
  fractions: {
    kind: 'pizza-sharing', dur: 2600,
    caption: T('Cut each of the three pizzas into four equal slices. Each friend gets one slice from each pizza, making three quarters of a pizza.',
      'قسّم كل بيتزا من الثلاث إلى أربع قطع متساوية. يأخذ كل صديق قطعة من كل بيتزا، فيحصل على ثلاثة أرباع بيتزا.')
  },
  'pythagorean-theorem': {
    kind: 'park-shortcut', dur: 2600,
    caption: T('The street route goes 300 m east and 400 m north. The shortcut runs from the same starting point to the same school across the park.',
      'يمتد طريق الشوارع ٣٠٠ متر شرقاً و٤٠٠ متر شمالاً. يربط الطريق المختصر نقطة البداية نفسها بالمدرسة عبر الحديقة.')
  },
  'trigonometric-functions': {
    kind: 'ferris-wheel-scene', dur: 2800,
    caption: T('The cabin starts level with the wheel’s centre, 12 m above the ground. After a 30° turn, it rises by half the radius, or 5 m. Its height above ground is 17 m.',
      'تبدأ العربة على مستوى مركز العجلة، على ارتفاع ١٢ متراً عن الأرض. وبعد دوران ٣٠° ترتفع نصف نصف القطر، أي ٥ أمتار. فيصبح ارتفاعها عن الأرض ١٧ متراً.')
  },
  'expressions-identities': {
    kind: 'cafe-tables', dur: 2700,
    caption: T('Each new table adds a chair above and a chair below. The two chairs at the ends stay, so n tables seat 2n + 2 people.',
      'تضيف كل طاولة كرسياً في الأعلى وآخر في الأسفل. ويبقى كرسيّ الطرفين، لذا يتّسع صفّ من n طاولات لـ 2n + 2 شخصاً.')
  },
  'sequences-recursion': {
    kind: 'matchstick-squares',
    caption: T('The first square uses four matches. Each next square shares a side, so only three new matches are needed.',
      'يحتاج المربع الأول إلى أربعة أعواد. ويشترك كل مربع جديد في ضلع مع سابقه، فتحتاج إلى ثلاثة أعواد إضافية فقط.')
  },
  'powers-roots': {
    kind: 'message-tree', dur: 3300,
    caption: T('One sender reaches 3 different friends on day 1. Each of those 3 reaches 3 new friends on day 2, making 9 new recipients. Repeat the same rule to predict day 5.',
      'يصل الإرسال من شخص واحد إلى ٣ أصدقاء مختلفين في اليوم الأول. وفي اليوم الثاني يرسل كلٌّ من الثلاثة إلى ٣ أصدقاء جدد، فيصل العدد إلى ٩. كرّر القاعدة نفسها لتتوقّع عدد المستلمين في اليوم الخامس.')
  },
  'ratio-proportion': {
    kind: 'lemonade-pour', dur: 3400,
    caption: T('Two cups of lemon juice and three cups of water fill the small pitcher. The larger pitcher uses four cups of juice and six of water. Both recipes have the ratio 2 : 3.',
      'نملأ الإبريق الصغير بكوبين من عصير الليمون وثلاثة أكواب من الماء. وللإبريق الأكبر نستخدم أربعة أكواب من العصير وستة من الماء. النسبة في الوصفتين هي ٢ : ٣.')
  }
};

function addRealWorldScenes() {
  for (const lesson of LESSONS) {
    const { blocks, slug } = lesson;
    const panels = realWorldScenes[slug];
    const figure = illustratedOpenings[slug] || (panels && {
      kind: 'real-world-scene', panels,
      caption: T(...['en', 'ar'].map(lang => panels.map(({label, value}) =>
        label[lang] + (value ? ' (' + value + ')' : '')).join(lang === 'ar' ? '، ' : ', ') + '.'))
    });
    if (!figure) continue;
    const model = blocks.findIndex(b => b.t === 'model');
    const opening = model >= 0 ? model : blocks.findIndex(b => b.t === 'example');
    if (opening >= 0) blocks.splice(opening + 1, 0, { t: 'visual', ...figure });
  }
}

function vRealWorldScene(b, P) {
  const width = 600 / b.panels.length;
  const svg = b.panels.map(({icon, label, value}, i) => {
    const left = 20 + i * width, centre = left + width / 2;
    const appear = vPhase(P, i * .2, i * .2 + .35);
    const lines = [];
    for (const word of L(label).split(' ')) {
      const last = lines.length - 1;
      if (last >= 0 && lines[last].length + word.length < 22) lines[last] += ' ' + word;
      else lines.push(word);
    }
    return `<rect x="${left + 5}" y="14" width="${width - 10}" height="125" rx="14" fill="var(--card)" stroke="var(--line)"/>
      <g opacity="${appear}" transform="translate(0,${(1 - appear) * 8})">
        <text x="${centre}" y="59" text-anchor="middle" font-size="32">${esc(icon)}</text>
        ${lines.map((line, n) => vText(centre, 81 + n * 19, line, 'var(--ink)', 17)).join('')}
        ${vText(centre, 125, value, 'var(--primary-text)', 19, 'middle', 'direction="ltr"')}
      </g>`;
  }).join('');
  return { h: 145, svg };
}

function vMessageTree(P) {
  const stages = [[250], [105, 250, 395], [53, 105, 157, 198, 250, 302, 343, 395, 447]];
  const heights = [35, 104, 184];
  const colours = ['var(--primary-text)', 'var(--predict-ink)', 'var(--primary-text)'];
  const labels = [
    T('Sender', 'المرسل'),
    T('Day 1: 3 recipients', 'اليوم الأول: ٣ مستلمين'),
    T('Day 2: 9 recipients', 'اليوم الثاني: ٩ مستلمين')
  ];
  let svg = '';
  stages.forEach((row, day) => {
    const phase = vPhase(P, day * .28, day * .28 + .28);
    const y = heights[day];
    row.forEach((x, i) => {
      if (day > 0) {
        const parent = stages[day - 1][Math.floor(i / 3)];
        svg += `<path d="M${parent} ${heights[day - 1] + 11} L${x} ${y - 11}"
          stroke="${colours[day]}" stroke-width="2" opacity="${phase * .65}"
          pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="${1 - phase}"/>`;
      }
      svg += `<g class="message-recipient" data-day="${day}" opacity="${phase}">
        <rect x="${x - 14}" y="${y - 10}" width="28" height="20" rx="4" fill="var(--card)" stroke="${colours[day]}" stroke-width="2"/>
        <path d="M${x - 12} ${y - 7} l12 8 12 -8" fill="none" stroke="${colours[day]}" stroke-width="2"/>
      </g>`;
    });
    svg += vText(550, y + 5, labels[day], 'var(--ink)', 18, 'middle', `opacity="${phase}"`);
  });
  return { h: 214, svg };
}

function vEvenShares(P) {
  const apple = (x, y, opacity) => `<g class="share-apple" opacity="${opacity}">
    <path d="M${x} ${y - 8} q2 -6 6 -7" fill="none" stroke="#0f766e" stroke-width="3"/>
    <path d="M${x} ${y - 8} C${x - 20} ${y - 18} ${x - 16} ${y + 13} ${x} ${y + 9}
      C${x + 16} ${y + 13} ${x + 20} ${y - 18} ${x} ${y - 8}Z" fill="#e11d48"/>
    </g>`;
  const draw = (total, top, start) => {
    let svg = vText(320, top + 23, total === 14
      ? T('14 apples: even', '١٤ تفاحة: زوجي') : T('15 apples: odd', '١٥ تفاحة: فردي'), 'var(--ink)', 23);
    const baskets = [20, 252];
    for (const [index, x] of baskets.entries()) {
      svg += `<rect x="${x}" y="${top + 35}" width="220" height="48" rx="14" fill="var(--soft)" stroke="var(--line)"/>`;
      svg += `<g data-basket="${index}">` + Array.from({ length: 7 }, (_, pair) =>
        apple(x + 18 + pair * 30, top + 60, vPhase(P, start + pair * .055, start + pair * .055 + .11))
      ).join('') + '</g>' + vText(x + 110, top + 106, '7', 'var(--primary-text)', 19);
    }
    const leftover = total % 2;
    const visible = vPhase(P, start + .43, start + .55);
    svg += `<g data-leftover="${leftover}" opacity="${visible}">` +
      (leftover ? apple(552, top + 60, 1) : '') +
      vText(552, top + 106, leftover ? T('1 left', 'تبقّت ١') : T('None left', 'لم يتبقّ شيء'), 'var(--ink)', 18) + '</g>';
    return svg;
  };
  return { h: 242, svg: draw(14, 4, 0) + draw(15, 123, .42) };
}

function vLemonadePour(P) {
  const lemon = '#e6a826', water = '#48a6d3', glass = 'var(--ink)';
  const cup = (color, level = 1) =>
    `<path d="M-11 -13 H11 L8 11 H-8 Z" fill="var(--card)" stroke="${glass}" stroke-width="1.6"/>
    <path d="M${-8 - 2 * level} ${10 - 19 * level} H${8 + 2 * level} L7 10 H-7 Z" fill="${color}" opacity=".85"/>`;

  const pour = (x, y, start, end, color) => {
    const progress = vPhase(P, start, end);
    if (progress === 0 || progress === 1) return '';
    const tip = Math.min(progress * 3, 1);
    return `<g transform="translate(${x - 26} ${y - 19}) rotate(${58 * tip})">${cup(color, 1 - progress)}</g>
      <path d="M${x - 13} ${y - 18} Q${x + 2} ${y - 13} ${x + 2} ${y + 16}"
        fill="none" stroke="${color}" stroke-width="5" stroke-linecap="round" opacity="${tip}"/>`;
  };

  const recipe = (left, servings) => {
    const centre = left + 145, height = servings === 1 ? 78 : 102;
    const half = servings === 1 ? 30 : 43;
    const bottom = 244, top = bottom - height;
    const juiceProgress = vPhase(P, .16, .48), waterProgress = vPhase(P, .48, .83);
    const level = .4 * juiceProgress + .6 * waterProgress;
    const fillBottom = bottom - 5, fillTop = fillBottom - (height - 17) * level;
    let svg = `<g data-recipe="${servings}"><rect x="${left}" y="9" width="290" height="278" rx="17" fill="var(--card)" stroke="var(--line)"/>` +
      vText(centre, 35, servings === 1 ? T('One pitcher', 'إبريق واحد') : T('Double the recipe', 'ضاعف الوصفة'), glass, 22);
    for (const [row, count, color] of [[0, 2 * servings, lemon], [1, 3 * servings, water]]) {
      const y = 65 + 37 * row;
      const label = row === 0 ? T('Lemon juice', 'عصير الليمون') : T('Water', 'الماء');
      svg += vText(left + 60, y + 5, label, glass, 17);
      for (let i = 0; i < count; i++) {
        svg += `<g data-ingredient="${row === 0 ? 'juice' : 'water'}" transform="translate(${left + 116 + i * 28} ${y})">${cup(color)}</g>`;
      }
    }
    svg += `<path d="M${centre + half - 4} ${top + 13} c40 -12 42 46 -2 43" fill="none" stroke="${glass}" stroke-width="4"/>
      <path d="M${centre - half - 9} ${top} H${centre + half} L${centre + half - 4} ${bottom - 8}
        Q${centre + half - 4} ${bottom} ${centre + half - 13} ${bottom} H${centre - half + 13}
        Q${centre - half + 4} ${bottom} ${centre - half + 4} ${bottom - 8} L${centre - half} ${top + 10} Z"
        fill="var(--bg)" stroke="${glass}" stroke-width="2.5" stroke-linejoin="round"/>
      <rect class="lemonade-level" x="${centre - half + 7}" y="${fillTop}" width="${2 * half - 14}"
        height="${fillBottom - fillTop}" rx="3" fill="${lemon}" opacity=".8"/>`;
    svg += pour(centre, top, .16, .48, lemon) + pour(centre, top, .48, .83, water) +
      vText(centre, 272, servings === 1 ? '2 : 3' : '4 : 6 = 2 : 3', 'var(--primary-text)', 23) + '</g>';
    return svg;
  };
  return { h: 297, svg: recipe(20, 1) + recipe(330, 2) };
}

function vPizzaSharing(P) {
  const colours = ['#de7344', '#e8b242', '#86a84d', '#529dba'];
  const cut = vPhase(P, .05, .42), share = vPhase(P, .46, .95);
  const slice = (index, radius) =>
    `<path d="M0 0 H${radius} A${radius} ${radius} 0 0 1 0 ${radius} Z"
      transform="rotate(${90 * index})" fill="${colours[index]}" stroke="#754723" stroke-width="2"/>
      <circle cx="${radius * .42}" cy="${radius * .42}" r="${radius * .11}" fill="#a53732" transform="rotate(${90 * index})"/>`;
  let svg = vText(320, 22, T('Cut three pizzas into quarters', 'قسّم ثلاث بيتزا إلى أرباع'), 'var(--ink)', 22);
  for (const x of [172, 320, 468]) {
    svg += `<g transform="translate(${x} 68)"><circle r="32" fill="#e8b242" stroke="#754723" stroke-width="3"/>
      <g opacity="${cut}">${colours.map((_, i) => slice(i, 32)).join('')}</g></g>`;
  }
  for (const [i, x] of [95, 245, 395, 545].entries()) {
    svg += `<circle cx="${x}" cy="166" r="49" fill="var(--card)" stroke="var(--line)" stroke-width="3"/>
      <g opacity="${share}" class="pizza-portion">${[x - 22, x, x + 22].map(tx =>
        `<g transform="translate(${tx} 160) rotate(${-90 * i})">${slice(i, 19)}</g>`).join('')}</g>` +
      vText(x, 231, '3 × ¼ = ¾', 'var(--ink)', 18);
  }
  return { h: 248, svg };
}

function vParkShortcut(P) {
  const legs = vPhase(P, 0, .56), shortcut = vPhase(P, .55, .96);
  const route = (d, color, progress) => `<path d="${d}" fill="none" stroke="${color}" stroke-width="7"
    stroke-linecap="round" pathLength="100" stroke-dasharray="100 100" stroke-dashoffset="${100 * (1 - progress)}"/>`;
  const trees = [[343, 165], [301, 193], [363, 134], [382, 101]].map(([x, y]) =>
    `<path d="M${x} ${y} l-10 17 h20 Z" fill="#238654"/><path d="M${x} ${y + 17} v6" stroke="#875c3f" stroke-width="3"/>`).join('');
  const svg = '<path d="M250 219 H389 V34 Z" fill="#8bc67a" opacity=".25"/>' + trees +
    route('M250 219 H389 V34', 'var(--primary-text)', legs) +
    route('M250 219 L389 34', 'var(--predict-ink)', shortcut) +
    '<path d="M373 219 v-16 h16" fill="none" stroke="var(--ink)" stroke-width="2"/>' +
    '<circle cx="250" cy="219" r="6" fill="var(--ink)"/><circle cx="389" cy="34" r="6" fill="var(--ink)"/>' +
    vText(242, 250, T('Start', 'البداية'), 'var(--ink)', 19) +
    vText(418, 37, T('School', 'المدرسة'), 'var(--ink)', 19, 'start') +
    vText(324, 245, '300 m', 'var(--primary-text)', 20) +
    vText(411, 135, '400 m', 'var(--primary-text)', 20, 'start') +
    vText(302, 124, '? m', 'var(--predict-ink)', 23);
  return { h: 262, svg };
}

function vFerrisWheelScene(P) {
  const cx = 320, cy = 106, r = 78, ground = cy + 1.2 * r;
  const angle = vPhase(P, .15, .85) * Math.PI / 6;
  const cabinX = cx + r * Math.cos(angle), cabinY = cy - r * Math.sin(angle);
  const spokes = Array.from({ length: 12 }, (_, i) => {
    const theta = i * Math.PI / 6 + angle;
    return `<path d="M${cx} ${cy} L${cx + r * Math.cos(theta)} ${cy - r * Math.sin(theta)}" stroke="var(--muted)" opacity=".6"/>`;
  }).join('');
  const svg = `<path d="M140 ${ground} H508 M285 ${ground} L320 106 L355 ${ground}" fill="none" stroke="var(--muted)" stroke-width="3"/>
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="var(--primary-text)" stroke-width="4"/>` + spokes +
    `<path d="M${cx} ${cy} L${cabinX} ${cabinY}" stroke="var(--primary-text)" stroke-width="4"/>
    <path d="M${cabinX} ${cabinY} H463 M463 ${cabinY} V${ground}" fill="none" stroke="var(--predict-ink)" stroke-dasharray="5 4"/>
    <rect class="ferris-cabin" x="${cabinX - 11}" y="${cabinY - 7}" width="22" height="15" rx="5" fill="#e6a826" stroke="var(--ink)"/>
    <circle cx="${cx}" cy="${cy}" r="5" fill="var(--primary-text)"/>` +
    vText(210, 151, '12 m', 'var(--ink)', 20) +
    vText(349, 82, '10 m', 'var(--primary-text)', 17) +
    vText(485, 143, T('Cabin height', 'ارتفاع العربة'), 'var(--predict-ink)', 17, 'start') +
    vText(cx, 229, T('Ground', 'الأرض'), 'var(--ink)', 19);
  return { h: 246, svg };
}

function vCafeTables(P) {
  const chair = (x, y) => `<rect class="cafe-chair" x="${x - 7}" y="${y - 7}" width="14" height="14" rx="4"
    fill="var(--primary-text)" stroke="var(--card)" stroke-width="1.5"/>`;
  let svg = '';
  for (const [i, cx] of [110, 320, 530].entries()) {
    const count = i + 1, width = count * 32, left = cx - width / 2;
    svg += `<g opacity="${vPhase(P, i * .2, i * .2 + .4)}">` + chair(left - 15, 77) + chair(left + width + 15, 77);
    for (let j = 0; j < count; j++) {
      const x = left + j * 32;
      svg += `<rect x="${x}" y="61" width="32" height="32" rx="3" fill="#c89261" stroke="#72401e"/>` +
        chair(x + 16, 47) + chair(x + 16, 107);
    }
    svg += vText(cx, 145, `2 × ${count} + 2 = ${2 * count + 2}`, 'var(--ink)', 20) + '</g>';
  }
  return { h: 164, svg };
}

function vMatchstickSquares(P) {
  const match = (x1, y1, x2, y2, color) =>
    `<path class="square-matchstick" d="M${x1} ${y1} L${x2} ${y2}" stroke="#ba8256" stroke-width="4" stroke-linecap="round"/>
    <circle cx="${x1}" cy="${y1}" r="3.4" fill="${color}"/>`;
  let svg = '';
  for (const [i, cx] of [110, 320, 530].entries()) {
    const count = i + 1, left = cx - 19 * count, top = 41, bottom = 79;
    svg += `<g opacity="${vPhase(P, i * .2, i * .2 + .36)}">` +
      match(left, top, left, bottom, '#c93c44');
    for (let j = 0; j < count; j++) {
      const a = left + j * 38, b = a + 38;
      const color = j === count - 1 && i > 0 ? '#0d897a' : '#c93c44';
      svg += match(a + 3, top, b - 3, top, color) + match(a + 3, bottom, b - 3, bottom, color) +
        match(b, top, b, bottom, color);
    }
    svg += vText(cx, 116, 1 + 3 * count, 'var(--ink)', 22) + '</g>';
  }
  return { h: 135, svg };
}

function vShadowTriangles(P) {
  const ground = 187, ray = 'var(--predict-ink)', shadow = 'var(--primary-text)';
  const diagrams = [
    { x: 85, height: 84, title: T('Pole', 'العمود'), rise: T('1 m', '١ م'), run: T('Shadow · 1.5 m', 'الظل · ١٫٥ م') },
    { x: 329, height: 130, title: T('Tree', 'الشجرة'), rise: T('? m', '؟ م'), run: T('Shadow · 12 m', 'الظل · ١٢ م'), tree: true }
  ];
  const svg = diagrams.map(({ x, height, title, rise, run, tree }) => {
    const tip = x + 1.5 * height, top = ground - height;
    const p = vPhase(P, .2, .8);
    return `<path d="M${x} ${top} V${ground} H${tip} Z" fill="var(--predict-bg)"/>
      <path d="M${x - 25} ${ground} H${tip + 25}" stroke="var(--muted)" stroke-width="2"/>
      ${tree ? `<path d="M${x} ${top} Q${x - 50} ${top + 14} ${x - 36} ${top + 55}
          Q${x} ${top + 76} ${x + 34} ${top + 54} Q${x + 48} ${top + 17} ${x} ${top}Z" fill="#059669" opacity=".35"/>` : ''}
      <path d="M${x} ${top} V${ground}" stroke="var(--ink)" stroke-width="${tree ? 7 : 4}"/>
      <path d="M${x} ${ground} H${tip}" stroke="${shadow}" stroke-width="5"/>
      <path d="M${x} ${top} L${tip} ${ground}" stroke="${ray}" stroke-width="3" pathLength="1"
        stroke-dasharray="1" stroke-dashoffset="${1 - p}"/>
      <path d="M${x} ${ground - 13} h13 v13" fill="none" stroke="var(--ink)" stroke-width="2"/>
      <path d="M${tip - 31} ${ground} A31 31 0 0 1 ${tip - 25.8} ${ground - 17.2}"
        fill="none" stroke="${ray}" stroke-width="3" opacity="${p}"/>
      ${vText(tip - 46, ground - 8, 'θ', ray, 21)}
      ${vText(x, top - 16, title, 'var(--ink)', 23)}
      ${vText(x - 16, (top + ground) / 2 + 4, rise, 'var(--ink)', 23, 'end')}
      ${vText((x + tip) / 2, ground + 32, run, shadow, 23)}`;
  }).join('');
  return { h: 237, svg };
}
