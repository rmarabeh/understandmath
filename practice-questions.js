const EXTRA_PRACTICE = {
  fractions: [
    T('A jug has $[[2|3]]$ L of water. You add $[[3|8]]$ L. How much is in the jug?', 'في إبريق $[[2|3]]$ لتر من الماء. أضفت $[[3|8]]$ لتر. كم أصبح فيه؟'),
    T('Use denominator 24: $[[16|24]] + [[9|24]] = [[25|24]]$ L.', 'وحّد المقام إلى ٢٤: $[[16|24]] + [[9|24]] = [[25|24]]$ لتر.')],
  'negative-numbers': [
    T('The temperature is −4°C. It rises 9°C and then drops 7°C. What is the final temperature?', 'درجة الحرارة −٤°م. ارتفعت ٩ درجات ثم انخفضت ٧ درجات. ما درجة الحرارة النهائية؟'),
    T('$-4+9-7=-2$, so it ends at −2°C.', '$-4+9-7=-2$، أي −٢°م.')],
  percentages: [
    T('A backpack costs 80 riyals. What is the price after a 15% discount?', 'ثمن حقيبة ٨٠ ريالاً. ما السعر بعد خصم ١٥٪؟'),
    T('You pay 85% of the price: $80 × 0.85 = 68$ riyals.', 'تدفع ٨٥٪ من السعر: $80 × 0.85 = 68$ ريالاً.')],
  'linear-equations': [
    T('Solve $4x+7=31$.', 'حل المعادلة $4x+7=31$.'),
    T('Subtract 7 from both sides, then divide by 4 to get $x=6$.', 'اطرح ٧ من الطرفين ثم اقسم على ٤ لتحصل على $x=6$.')],
  'pythagorean-theorem': [
    T('A rectangular garden is 9 m wide and 12 m long. How long is the diagonal?', 'حديقة مستطيلة عرضها ٩ أمتار وطولها ١٢ متراً. ما طول قطرها؟'),
    T('$9²+12²=225$, so the diagonal is 15 m.', '$9²+12²=225$، إذن طول القطر ١٥ متراً.')],
  'quadratic-functions': [
    T('Find both roots of $x²-x-12=0$.', 'أوجد جذري المعادلة $x²-x-12=0$.'),
    T('Factor to $(x-4)(x+3)=0$, giving $x=4$ or $x=-3$.', 'حلّل إلى $(x-4)(x+3)=0$، فتحصل على $x=4$ أو $x=-3$.')],
  'trigonometric-functions': [
    T('On the unit circle, a point has angle 150°. Find its sine and say whether its cosine is positive or negative.', 'نقطة على دائرة الوحدة زاويتها ١٥٠°. أوجد جيب الزاوية وحدد إشارة جيب تمامها.'),
    T('The reference angle is 30°, so the sine is $[[1|2]]$. The cosine is negative in quadrant II.', 'الزاوية المرجعية ٣٠°، لذا الجيب $[[1|2]]$. جيب التمام سالب في الربع الثاني.')],
  probability: [
    T('A bag contains 4 green, 3 orange and 5 purple tiles. What is the probability of drawing a tile that is not purple?', 'في كيس ٤ قطع خضراء و٣ برتقالية و٥ بنفسجية. ما احتمال سحب قطعة غير بنفسجية؟'),
    T('Seven of the twelve tiles are green or orange, so the probability is $[[7|12]]$.', 'سبع من القطع الاثنتي عشرة خضراء أو برتقالية، فالاحتمال $[[7|12]]$.')],
  derivatives: [
    T('The height of a toy rocket is $h(t)=18t-3t²$ metres. Find its velocity at 2 seconds.', 'ارتفاع صاروخ لعبة هو $h(t)=18t-3t²$ متراً. أوجد سرعته بعد ثانيتين.'),
    T('$h′(t)=18-6t$, so $h′(2)=6$ m/s upwards.', '$h′(t)=18-6t$، ومنه $h′(2)=6$ م/ث إلى أعلى.')],
  integration: [
    T('Find the area under $y=2x+1$ from $x=0$ to $x=3$.', 'أوجد المساحة تحت $y=2x+1$ من $x=0$ إلى $x=3$.'),
    T('Evaluate the antiderivative $x²+x$ at 3 and 0 and subtract: $12-0=12$.', 'عوّض ٣ و٠ في الدالة الأصلية $x²+x$ واطرح: $12-0=12$.')],
  'place-value': [
    T('What does the 7 represent in 307,408?', 'ما قيمة الرقم ٧ في العدد ٣٠٧٬٤٠٨؟'),
    T('It is in the thousands place and represents 7,000.', 'يقع في منزلة الآلاف، فقيمته ٧٬٠٠٠.')],
  'powers-roots': [
    T('Simplify $3^5 × 3² ÷ 3^4$.', 'بسّط $3^5 × 3² ÷ 3^4$.'),
    T('Add the exponents when multiplying and subtract when dividing: $3^{5+2-4}=27$.', 'اجمع الأسس عند الضرب واطرح عند القسمة: $3^{5+2-4}=27$.')],
  'prime-numbers': [
    T('Is 91 prime or composite? Give a reason.', 'هل ٩١ أولي أم مركب؟ اذكر السبب.'),
    T('It is composite because $91=7×13$.', 'هو مركب لأن $91=7×13$.')],
  'expressions-identities': [
    T('Expand and simplify $3(2x-5)+4(x+1)$.', 'فك الأقواس وبسّط $3(2x-5)+4(x+1)$.'),
    T('Distribute to get $6x-15+4x+4=10x-11$.', 'وزّع الضرب لتحصل على $6x-15+4x+4=10x-11$.')],
  'systems-of-equations': [
    T('Solve $x+y=11$ and $2x-y=4$ together.', 'حل النظام $x+y=11$ و$2x-y=4$.'),
    T('Add the equations to get $3x=15$. Then $x=5$ and $y=6$.', 'اجمع المعادلتين لتحصل على $3x=15$. إذن $x=5$ و$y=6$.')],
  polynomials: [
    T('Find the degree and leading coefficient of $-2x⁴+7x²-9$.', 'أوجد درجة كثيرة الحدود $-2x⁴+7x²-9$ ومعامل حدها الرئيس.'),
    T('The highest exponent is 4 and its coefficient is −2.', 'أكبر أس هو ٤ ومعامله −٢.')],
  inequalities: [
    T('Solve $-3x+2>14$.', 'حل المتباينة $-3x+2>14$.'),
    T('Subtract 2 and divide by −3. The inequality reverses, giving $x<-4$.', 'اطرح ٢ واقسم على −٣. ينعكس اتجاه المتباينة، فنحصل على $x<-4$.')],
  'angles-triangles': [
    T('Two angles of a triangle measure 46° and 68°. Find the third angle.', 'قياس زاويتين في مثلث ٤٦° و٦٨°. أوجد قياس الزاوية الثالثة.'),
    T('$180°-46°-68°=66°$.', '$180°-46°-68°=66°$.')],
  circles: [
    T('A circular table has a diameter of 1.4 m. How much edging do you need, to the nearest centimetre?', 'قطر طاولة دائرية ١٫٤ متر. ما طول شريط حافتها إلى أقرب سنتيمتر؟'),
    T('Use $C=πd=1.4π$, about 4.40 m.', 'استخدم $C=πd=1.4π$، أي نحو ٤٫٤٠ متر.')],
  'area-volume': [
    T('Find the volume of a cylinder with radius 3 cm and height 8 cm.', 'أوجد حجم أسطوانة نصف قطرها ٣ سم وارتفاعها ٨ سم.'),
    T('Multiply the base area by the height: $π×3²×8=72π$ cubic centimetres.', 'اضرب مساحة القاعدة في الارتفاع: $π×3²×8=72π$ سنتيمتراً مكعباً.')],
  'transformations-symmetry': [
    T('Rotate $(2,5)$ 90° counterclockwise about the origin.', 'دوّر النقطة $(2,5)$ بزاوية ٩٠° عكس عقارب الساعة حول نقطة الأصل.'),
    T('The rotation maps $(x,y)$ to $(-y,x)$, so the image is $(-5,2)$.', 'يحوّل الدوران $(x,y)$ إلى $(-y,x)$، فالصورة هي $(-5,2)$.')],
  'coordinate-geometry': [
    T('Find the slope of the line through $(-2,1)$ and $(4,10)$.', 'أوجد ميل المستقيم المار بالنقطتين $(-2,1)$ و$(4,10)$.'),
    T('Rise over run is $[[10-1|4-(-2)]] = [[3|2]]$.', 'الميل هو التغير الرأسي مقسوماً على الأفقي: $[[10-1|4-(-2)]] = [[3|2]]$.')],
  'domain-range': [
    T('What real inputs are allowed for $f(x)=√(x-5)$?', 'ما المدخلات الحقيقية المسموح بها للدالة $f(x)=√(x-5)$؟'),
    T('Require $x-5≥0$, so the domain is $x≥5$.', 'يشترط أن يكون $x-5≥0$، لذا المجال هو $x≥5$.')],
  'linear-functions': [
    T('A bike rental costs 7 riyals up front plus 4 per hour. Write the cost function for $h$ hours.', 'استئجار دراجة يكلف ٧ ريالات رسماً ثابتاً و٤ ريالات لكل ساعة. اكتب دالة التكلفة لمدة $h$ ساعات.'),
    T('The fixed cost is 7 and the rate is 4, so $C(h)=7+4h$.', 'التكلفة الثابتة ٧ والمعدل ٤، لذا $C(h)=7+4h$.')],
  'exponential-logarithmic': [
    T('Evaluate $log₂(32)$ using an equivalent power equation.', 'احسب $log₂(32)$ بكتابة معادلة أسية مكافئة.'),
    T('$2^5=32$, so $log₂(32)=5$.', '$2^5=32$، ولذلك $log₂(32)=5$.')],
  'inverse-composite': [
    T('Find the inverse of $f(x)=3x-8$.', 'أوجد الدالة العكسية للدالة $f(x)=3x-8$.'),
    T('Solve $y=3x-8$ for $x$, giving $f⁻¹(x)=[[x+8|3]]$.', 'حلّ $y=3x-8$ لإيجاد $x$، فتحصل على $f⁻¹(x)=[[x+8|3]]$.')],
  'right-triangle-ratios': [
    T('A ramp rises 2 m over a horizontal distance of 5 m. What is the tangent of its angle with the ground?', 'يرتفع منحدر مترين على مسافة أفقية قدرها ٥ أمتار. ما ظل زاويته مع الأرض؟'),
    T('Opposite over adjacent gives $[[2|5]]=0.4$.', 'اقسم المقابل على المجاور: $[[2|5]]=0.4$.')],
  'sine-cosine-rules': [
    T('Two sides are 5 and 8, with an included angle of 60°. Find the opposite side.', 'طولا ضلعين ٥ و٨ والزاوية المحصورة بينهما ٦٠°. أوجد طول الضلع المقابل لها.'),
    T('$c²=25+64-2×5×8×0.5=49$, so $c=7$.', '$c²=25+64-2×5×8×0.5=49$، إذن $c=7$.')],
  'limits-continuity': [
    T('Find the limit of $[[x²-16|x-4]]$ as $x$ approaches 4.', 'أوجد نهاية $[[x²-16|x-4]]$ عندما يقترب $x$ من ٤.'),
    T('For $x≠4$ the expression is $x+4$, so the limit is 8.', 'عندما $x≠4$ يكافئ التعبير $x+4$، ولذلك النهاية ٨.')],
  optimization: [
    T('A rectangle has perimeter 28 m. Which dimensions give the greatest area?', 'محيط مستطيل ٢٨ متراً. ما الأبعاد التي تعطي أكبر مساحة؟'),
    T('With width $x$, area is $x(14-x)=49-(x-7)²$. It is greatest at 7 m by 7 m.', 'إذا كان العرض $x$ فالمساحة $x(14-x)=49-(x-7)²$. تبلغ أقصاها عندما يكون كل ضلع ٧ أمتار.')],
  'data-visualization': [
    T('Six of 24 students walk to school. What angle should the walking sector have in a pie chart?', 'ستة من أصل ٢٤ طالباً يذهبون إلى المدرسة مشياً. ما زاوية القطاع الذي يمثلهم في المخطط الدائري؟'),
    T('They represent one quarter of the class, so the angle is $360°÷4=90°$.', 'يمثلون ربع الصف، إذن الزاوية $360°÷4=90°$.')],
  'mean-spread': [
    T('Four quiz scores are 6, 8, 8 and 10. Find the mean and range.', 'أربع درجات اختبار هي ٦ و٨ و٨ و١٠. أوجد المتوسط والمدى.'),
    T('The mean is $32÷4=8$. The range is $10-6=4$.', 'المتوسط $32÷4=8$ والمدى $10-6=4$.')],
  distributions: [
    T('A normal distribution has mean 50 and standard deviation 5. What is the z-score of 60?', 'متوسط توزيع طبيعي ٥٠ وانحرافه المعياري ٥. ما الدرجة المعيارية للقيمة ٦٠؟'),
    T('$z=[[60-50|5]]=2$, so 60 is two standard deviations above the mean.', '$z=[[60-50|5]]=2$، أي إن ٦٠ أعلى من المتوسط بانحرافين معياريين.')],
  'sets-logic': [
    T('In a club, 12 members play chess, 9 play checkers and 4 play both. How many play at least one?', 'في نادٍ، يلعب ١٢ عضواً الشطرنج و٩ الداما و٤ اللعبتين. كم عضواً يلعب لعبة واحدة على الأقل؟'),
    T('Subtract the overlap counted twice: $12+9-4=17$.', 'اطرح التقاطع الذي حُسب مرتين: $12+9-4=17$.')],
  combinatorics: [
    T('How many ways can you choose two distinct books from six if order does not matter?', 'بكم طريقة تستطيع اختيار كتابين مختلفين من ستة إذا كان الترتيب لا يهم؟'),
    T('There are $6×5$ ordered choices. Divide by 2 to get 15 pairs.', 'هناك $6×5$ اختياراً مرتباً. اقسم على ٢ لتحصل على ١٥ زوجاً.')],
  'sequences-recursion': [
    T('A sequence begins at 11 and each term increases by 4. Find the sixth term.', 'تبدأ متتالية بالعدد ١١، ويزيد كل حد بمقدار ٤. أوجد الحد السادس.'),
    T('There are five increases: $11+5×4=31$.', 'هناك خمس زيادات: $11+5×4=31$.')],
  vectors: [
    T('Add the displacements $(4,-3)$ and $(-1,7)$.', 'اجمع الإزاحتين $(4,-3)$ و$(-1,7)$.'),
    T('Add corresponding components: $(4-1,-3+7)=(3,4)$.', 'اجمع المركبات المتناظرة: $(4-1,-3+7)=(3,4)$.')],
  matrices: [
    T('Multiply the row $(2,-1,3)$ by the column with entries 4, 5 and 2.', 'اضرب الصف $(2,-1,3)$ في العمود الذي عناصره ٤ و٥ و٢.'),
    T('Multiply corresponding entries and add: $2×4-1×5+3×2=9$.', 'اضرب العناصر المتناظرة واجمع: $2×4-1×5+3×2=9$.')],
  divisibility: [
    T('Is 4,158 divisible by both 3 and 9?', 'هل العدد ٤١٥٨ يقبل القسمة على ٣ وعلى ٩؟'),
    T('Its digits sum to 18, which is a multiple of both 3 and 9.', 'مجموع أرقامه ١٨، وهو من مضاعفات ٣ و٩.')],
  'complex-numbers': [
    T('Simplify $(3+2i)(1-i)$.', 'بسّط $(3+2i)(1-i)$.'),
    T('Expand and use $i²=-1$: $3-3i+2i-2i²=5-i$.', 'فك الأقواس واستخدم $i²=-1$: $3-3i+2i-2i²=5-i$.')],
  estimation: [
    T('Estimate $398×21$ by first rounding each factor to one significant digit.', 'قدّر $398×21$ بعد تقريب كل عامل إلى رقم معنوي واحد.'),
    T('Use $400×20=8000$.', 'استخدم $400×20=8000$.')],
  'odd-even': [
    T('Is the sum of three odd integers even or odd?', 'هل مجموع ثلاثة أعداد صحيحة فردية زوجي أم فردي؟'),
    T('The first two give an even sum. Adding the third odd integer makes it odd.', 'مجموع الأول والثاني زوجي، وإضافة الثالث الفردي تجعل المجموع فردياً.')],
  'ratio-proportion': [
    T('Blue and white paint are mixed in a 3:2 ratio. How much white paint is needed for 9 L of blue?', 'يُخلط طلاء أزرق وأبيض بنسبة ٣ إلى ٢. كم لتراً من الأبيض يلزم مع ٩ لترات من الأزرق؟'),
    T('Multiply both parts by 3, giving 9 L blue and 6 L white.', 'اضرب جزأي النسبة في ٣، فتحصل على ٩ لترات من الأزرق و٦ من الأبيض.')],
  series: [
    T('Find the sum of the first four terms of $3,6,12,…$.', 'أوجد مجموع أول أربعة حدود من $3,6,12,…$.'),
    T('The fourth term is 24, so $3+6+12+24=45$.', 'الحد الرابع ٢٤، إذن $3+6+12+24=45$.')],
  'complementary-supplementary': [
    T('What is the supplement of an angle measuring 137°?', 'ما قياس الزاوية المتكاملة مع زاوية قياسها ١٣٧°؟'),
    T('Supplementary angles add to 180°, so the answer is 43°.', 'مجموع الزاويتين المتكاملتين ١٨٠°، فالجواب ٤٣°.')],
  'trig-graphs': [
    T('Find the amplitude and period of $y=3sin(2x)$, with angles in radians.', 'أوجد السعة والدورة للدالة $y=3sin(2x)$، حيث الزوايا بالراديان.'),
    T('The amplitude is 3 and the period is $[[2π|2]]=π$.', 'السعة ٣ والدورة $[[2π|2]]=π$.')],
  'radians-degrees': [
    T('Convert 225° to radians.', 'حوّل ٢٢٥° إلى راديان.'),
    T('Multiply by $[[π|180]]$ to get $[[5π|4]]$ radians.', 'اضرب في $[[π|180]]$ لتحصل على $[[5π|4]]$ راديان.')],
  'unit-conversion': [
    T('A walking route measures 2.35 km. How many metres is that?', 'طول مسار مشي ٢٫٣٥ كم. كم يبلغ طوله بالأمتار؟'),
    T('Multiply by 1,000 to get 2,350 m.', 'اضرب في ١٬٠٠٠ لتحصل على ٢٬٣٥٠ متراً.')],
  'length-mass-volume': [
    T('A bottle holds 750 mL. What is three and a half bottles in litres?', 'تسع زجاجة ٧٥٠ مل. كم لتراً تسع ثلاث زجاجات ونصف؟'),
    T('$750×3.5=2625$ mL, or 2.625 L.', '$750×3.5=2625$ مل، أي ٢٫٦٢٥ لتر.')],
  'absolute-value': [
    T('Evaluate $|-9|-|4|$.', 'احسب $|-9|-|4|$.'),
    T('The distances from zero are 9 and 4, giving $9-4=5$.', 'المسافتان عن الصفر هما ٩ و٤، والناتج $9-4=5$.')],
  'absolute-value-equations': [
    T('Find all solutions to $|x-3|=8$.', 'أوجد جميع حلول $|x-3|=8$.'),
    T('A distance of 8 from 3 gives $x=3+8=11$ or $x=3-8=-5$.', 'على بُعد ٨ من ٣ نجد $x=3+8=11$ أو $x=3-8=-5$.')],
  'absolute-value-inequalities': [
    T('Solve $|x+2|<5$.', 'حل المتباينة $|x+2|<5$.'),
    T('The distance from −2 must be less than 5, so $-7<x<3$.', 'يجب أن تقل المسافة عن −٢ عن ٥، لذا $-7<x<3$.')]
};

function extraPracticeHTML(slug) {
  const exercise = EXTRA_PRACTICE[slug];
  if (!exercise) return '';

  const [question, solution] = exercise;
  return `<section class="box model extra-practice">
    <h2>${esc(L(T('Extra practice', 'تدريب إضافي')))}</h2>
    <p>${rich(L(question))}</p>
    <details>
      <summary>${esc(L(T('Show worked answer', 'عرض الحل بالخطوات')))}</summary>
      <p>${rich(L(solution))}</p>
    </details>
  </section>`;
}
