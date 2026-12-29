const EXTRA_PRACTICE = {
  fractions: [
    T('A jug has $[[2|3]]$ L of water. You add $[[3|8]]$ L. How much is in the jug?', 'في إبريق $[[2|3]]$ لتر من الماء. أضفت $[[3|8]]$ لتر. كم أصبح فيه؟', 'Una jarra tiene $[[2|3]]$ L de agua. Añades $[[3|8]]$ L. ¿Cuánta agua hay en la jarra?', 'Une carafe contient $[[2|3]]$ L d’eau. Vous ajoutez $[[3|8]]$ L. Combien contient-elle ?'),
    T('Use denominator 24: $[[16|24]] + [[9|24]] = [[25|24]]$ L.', 'وحّد المقام إلى ٢٤: $[[16|24]] + [[9|24]] = [[25|24]]$ لتر.', 'Usa el denominador 24: $[[16|24]] + [[9|24]] = [[25|24]]$ L.', 'Utilisez le dénominateur 24 : $[[16|24]] + [[9|24]] = [[25|24]]$ L.')],
  'negative-numbers': [
    T('The temperature is −4°C. It rises 9°C and then drops 7°C. What is the final temperature?', 'درجة الحرارة −٤°م. ارتفعت ٩ درجات ثم انخفضت ٧ درجات. ما درجة الحرارة النهائية؟', 'La temperatura es de −4 °C. Sube 9 °C y luego baja 7 °C. ¿Cuál es la temperatura final?', 'La température est de −4°C. Elle monte de 9°C puis baisse de 7°C. Quelle est la température finale ?'),
    T('$-4+9-7=-2$, so it ends at −2°C.', '$-4+9-7=-2$، أي −٢°م.', '$-4+9-7=-2$, así que termina en −2 °C.', '$-4+9-7=-2$ : elle est donc finalement de −2°C.')],
  percentages: [
    T('A backpack costs 80 riyals. What is the price after a 15% discount?', 'ثمن حقيبة ٨٠ ريالاً. ما السعر بعد خصم ١٥٪؟', 'Una mochila cuesta 80 riyales. ¿Cuál es el precio tras un descuento del 15%?', 'Un sac à dos coûte 80 riyals. Quel est son prix après une remise de 15 % ?'),
    T('You pay 85% of the price: $80 × 0.85 = 68$ riyals.', 'تدفع ٨٥٪ من السعر: $80 × 0.85 = 68$ ريالاً.', 'Pagas el 85% del precio: $80 × 0.85 = 68$ riyales.', 'Vous payez 85 % du prix : $80 × 0.85 = 68$ riyals.')],
  'linear-equations': [
    T('Solve $4x+7=31$.', 'حل المعادلة $4x+7=31$.', 'Resuelve $4x+7=31$.', 'Résolvez $4x+7=31$.'),
    T('Subtract 7 from both sides, then divide by 4 to get $x=6$.', 'اطرح ٧ من الطرفين ثم اقسم على ٤ لتحصل على $x=6$.', 'Resta 7 en ambos lados y luego divide entre 4 para obtener $x=6$.', 'Soustrayez 7 des deux membres, puis divisez par 4 pour obtenir $x=6$.')],
  'pythagorean-theorem': [
    T('A rectangular garden is 9 m wide and 12 m long. How long is the diagonal?', 'حديقة مستطيلة عرضها ٩ أمتار وطولها ١٢ متراً. ما طول قطرها؟', 'Un jardín rectangular mide 9 m de ancho y 12 m de largo. ¿Cuánto mide la diagonal?', 'Un jardin rectangulaire mesure 9 m de large et 12 m de long. Quelle est la longueur de la diagonale ?'),
    T('$9²+12²=225$, so the diagonal is 15 m.', '$9²+12²=225$، إذن طول القطر ١٥ متراً.', '$9²+12²=225$, así que la diagonal mide 15 m.', '$9²+12²=225$, donc la diagonale mesure 15 m.')],
  'quadratic-functions': [
    T('Find both roots of $x²-x-12=0$.', 'أوجد جذري المعادلة $x²-x-12=0$.', 'Halla las dos raíces de $x²-x-12=0$.', 'Trouvez les deux racines de $x²-x-12=0$.'),
    T('Factor to $(x-4)(x+3)=0$, giving $x=4$ or $x=-3$.', 'حلّل إلى $(x-4)(x+3)=0$، فتحصل على $x=4$ أو $x=-3$.', 'Factoriza como $(x-4)(x+3)=0$, lo que da $x=4$ o $x=-3$.', 'Factorisez en $(x-4)(x+3)=0$, ce qui donne $x=4$ ou $x=-3$.')],
  'trigonometric-functions': [
    T('On the unit circle, a point has angle 150°. Find its sine and say whether its cosine is positive or negative.', 'نقطة على دائرة الوحدة زاويتها ١٥٠°. أوجد جيب الزاوية وحدد إشارة جيب تمامها.', 'En la circunferencia unitaria, un punto tiene un ángulo de 150°. Halla su seno e indica si su coseno es positivo o negativo.', 'Sur le cercle trigonométrique, un point correspond à l’angle 150°. Trouvez son sinus et dites si son cosinus est positif ou négatif.'),
    T('The reference angle is 30°, so the sine is $[[1|2]]$. The cosine is negative in quadrant II.', 'الزاوية المرجعية ٣٠°، لذا الجيب $[[1|2]]$. جيب التمام سالب في الربع الثاني.', 'El ángulo de referencia es 30°, así que el seno es $[[1|2]]$. El coseno es negativo en el segundo cuadrante.', 'L’angle de référence est 30°, donc le sinus vaut $[[1|2]]$. Le cosinus est négatif dans le quadrant II.')],
  probability: [
    T('A bag contains 4 green, 3 orange and 5 purple tiles. What is the probability of drawing a tile that is not purple?', 'في كيس ٤ قطع خضراء و٣ برتقالية و٥ بنفسجية. ما احتمال سحب قطعة غير بنفسجية؟', 'Una bolsa contiene 4 fichas verdes, 3 naranjas y 5 moradas. ¿Cuál es la probabilidad de sacar una ficha que no sea morada?', 'Un sac contient 4 jetons verts, 3 orange et 5 violets. Quelle est la probabilité de tirer un jeton qui n’est pas violet ?'),
    T('Seven of the twelve tiles are green or orange, so the probability is $[[7|12]]$.', 'سبع من القطع الاثنتي عشرة خضراء أو برتقالية، فالاحتمال $[[7|12]]$.', 'Siete de las doce fichas son verdes o naranjas, así que la probabilidad es $[[7|12]]$.', 'Sept des douze jetons sont verts ou orange, donc la probabilité est $[[7|12]]$.')],
  derivatives: [
    T('The height of a toy rocket is $h(t)=18t-3t²$ metres. Find its velocity at 2 seconds.', 'ارتفاع صاروخ لعبة هو $h(t)=18t-3t²$ متراً. أوجد سرعته بعد ثانيتين.', 'La altura de un cohete de juguete es $h(t)=18t-3t²$ metros. Halla su velocidad a los 2 segundos.', 'La hauteur d’une fusée jouet est $h(t)=18t-3t²$ mètres. Trouvez sa vitesse à 2 secondes.'),
    T('$h′(t)=18-6t$, so $h′(2)=6$ m/s upwards.', '$h′(t)=18-6t$، ومنه $h′(2)=6$ م/ث إلى أعلى.', '$h′(t)=18-6t$, así que $h′(2)=6$ m/s hacia arriba.', '$h′(t)=18-6t$, donc $h′(2)=6$ m/s vers le haut.')],
  integration: [
    T('Find the area under $y=2x+1$ from $x=0$ to $x=3$.', 'أوجد المساحة تحت $y=2x+1$ من $x=0$ إلى $x=3$.', 'Halla el área bajo $y=2x+1$ desde $x=0$ hasta $x=3$.', 'Trouvez l’aire sous $y=2x+1$ de $x=0$ à $x=3$.'),
    T('Evaluate the antiderivative $x²+x$ at 3 and 0 and subtract: $12-0=12$.', 'عوّض ٣ و٠ في الدالة الأصلية $x²+x$ واطرح: $12-0=12$.', 'Evalúa la antiderivada $x²+x$ en 3 y en 0 y resta: $12-0=12$.', 'Évaluez la primitive $x²+x$ en 3 et en 0, puis soustrayez : $12-0=12$.')],
  'place-value': [
    T('What does the 7 represent in 307,408?', 'ما قيمة الرقم ٧ في العدد ٣٠٧٬٤٠٨؟', '¿Qué representa el 7 en 307 408?', 'Que représente le 7 dans 307 408 ?'),
    T('It is in the thousands place and represents 7,000.', 'يقع في منزلة الآلاف، فقيمته ٧٬٠٠٠.', 'Está en la posición de los millares y representa 7000.', 'Il est à la place des milliers et représente 7000.')],
  'powers-roots': [
    T('Simplify $3^5 × 3² ÷ 3^4$.', 'بسّط $3^5 × 3² ÷ 3^4$.', 'Simplifica $3^5 × 3² ÷ 3^4$.', 'Simplifiez $3^5 × 3² ÷ 3^4$.'),
    T('Add the exponents when multiplying and subtract when dividing: $3^{5+2-4}=27$.', 'اجمع الأسس عند الضرب واطرح عند القسمة: $3^{5+2-4}=27$.', 'Suma los exponentes al multiplicar y réstalos al dividir: $3^{5+2-4}=27$.', 'Additionnez les exposants pour multiplier et soustrayez-les pour diviser : $3^{5+2-4}=27$.')],
  'prime-numbers': [
    T('Is 91 prime or composite? Give a reason.', 'هل ٩١ أولي أم مركب؟ اذكر السبب.', '¿Es 91 primo o compuesto? Da una razón.', '91 est-il premier ou composé ? Justifiez.'),
    T('It is composite because $91=7×13$.', 'هو مركب لأن $91=7×13$.', 'Es compuesto porque $91=7×13$.', 'Il est composé, car $91=7×13$.')],
  'expressions-identities': [
    T('Expand and simplify $3(2x-5)+4(x+1)$.', 'فك الأقواس وبسّط $3(2x-5)+4(x+1)$.', 'Desarrolla y simplifica $3(2x-5)+4(x+1)$.', 'Développez et réduisez $3(2x-5)+4(x+1)$.'),
    T('Distribute to get $6x-15+4x+4=10x-11$.', 'وزّع الضرب لتحصل على $6x-15+4x+4=10x-11$.', 'Aplica la propiedad distributiva: $6x-15+4x+4=10x-11$.', 'Distribuez pour obtenir $6x-15+4x+4=10x-11$.')],
  'systems-of-equations': [
    T('Solve $x+y=11$ and $2x-y=4$ together.', 'حل النظام $x+y=11$ و$2x-y=4$.', 'Resuelve a la vez $x+y=11$ y $2x-y=4$.', 'Résolvez ensemble $x+y=11$ et $2x-y=4$.'),
    T('Add the equations to get $3x=15$. Then $x=5$ and $y=6$.', 'اجمع المعادلتين لتحصل على $3x=15$. إذن $x=5$ و$y=6$.', 'Suma las ecuaciones para obtener $3x=15$. Entonces $x=5$ e $y=6$.', 'Additionnez les équations pour obtenir $3x=15$. Alors $x=5$ et $y=6$.')],
  polynomials: [
    T('Find the degree and leading coefficient of $-2x⁴+7x²-9$.', 'أوجد درجة كثيرة الحدود $-2x⁴+7x²-9$ ومعامل حدها الرئيس.', 'Halla el grado y el coeficiente principal de $-2x⁴+7x²-9$.', 'Trouvez le degré et le coefficient dominant de $-2x⁴+7x²-9$.'),
    T('The highest exponent is 4 and its coefficient is −2.', 'أكبر أس هو ٤ ومعامله −٢.', 'El mayor exponente es 4 y su coeficiente es −2.', 'Le plus grand exposant est 4 et son coefficient est −2.')],
  inequalities: [
    T('Solve $-3x+2>14$.', 'حل المتباينة $-3x+2>14$.', 'Resuelve $-3x+2>14$.', 'Résolvez $-3x+2>14$.'),
    T('Subtract 2 and divide by −3. The inequality reverses, giving $x<-4$.', 'اطرح ٢ واقسم على −٣. ينعكس اتجاه المتباينة، فنحصل على $x<-4$.', 'Resta 2 y divide entre −3. La desigualdad se invierte y da $x<-4$.', 'Soustrayez 2 et divisez par −3. L’inégalité change de sens, ce qui donne $x<-4$.')],
  'angles-triangles': [
    T('Two angles of a triangle measure 46° and 68°. Find the third angle.', 'قياس زاويتين في مثلث ٤٦° و٦٨°. أوجد قياس الزاوية الثالثة.', 'Dos ángulos de un triángulo miden 46° y 68°. Halla el tercer ángulo.', 'Deux angles d’un triangle mesurent 46° et 68°. Trouvez le troisième angle.'),
    T('$180°-46°-68°=66°$.', '$180°-46°-68°=66°$.', '$180°-46°-68°=66°$.', '$180°-46°-68°=66°$.')],
  circles: [
    T('A circular table has a diameter of 1.4 m. How much edging do you need, to the nearest centimetre?', 'قطر طاولة دائرية ١٫٤ متر. ما طول شريط حافتها إلى أقرب سنتيمتر؟', 'Una mesa circular tiene un diámetro de 1.4 m. ¿Cuánto borde necesitas, redondeado al centímetro?', 'Une table ronde a un diamètre de 1.4 m. Quelle longueur de bordure faut-il, au centimètre près ?'),
    T('Use $C=πd=1.4π$, about 4.40 m.', 'استخدم $C=πd=1.4π$، أي نحو ٤٫٤٠ متر.', 'Usa $C=πd=1.4π$, unos 4.40 m.', 'Utilisez $C=πd=1.4π$, soit environ 4.40 m.')],
  'area-volume': [
    T('Find the volume of a cylinder with radius 3 cm and height 8 cm.', 'أوجد حجم أسطوانة نصف قطرها ٣ سم وارتفاعها ٨ سم.', 'Halla el volumen de un cilindro de radio 3 cm y altura 8 cm.', 'Trouvez le volume d’un cylindre de rayon 3 cm et de hauteur 8 cm.'),
    T('Multiply the base area by the height: $π×3²×8=72π$ cubic centimetres.', 'اضرب مساحة القاعدة في الارتفاع: $π×3²×8=72π$ سنتيمتراً مكعباً.', 'Multiplica el área de la base por la altura: $π×3²×8=72π$ centímetros cúbicos.', 'Multipliez l’aire de la base par la hauteur : $π×3²×8=72π$ centimètres cubes.')],
  'transformations-symmetry': [
    T('Rotate $(2,5)$ 90° counterclockwise about the origin.', 'دوّر النقطة $(2,5)$ بزاوية ٩٠° عكس عقارب الساعة حول نقطة الأصل.', 'Gira $(2,5)$ 90° en sentido antihorario alrededor del origen.', 'Faites tourner $(2,5)$ de 90° dans le sens antihoraire autour de l’origine.'),
    T('The rotation maps $(x,y)$ to $(-y,x)$, so the image is $(-5,2)$.', 'يحوّل الدوران $(x,y)$ إلى $(-y,x)$، فالصورة هي $(-5,2)$.', 'El giro lleva $(x,y)$ a $(-y,x)$, así que la imagen es $(-5,2)$.', 'La rotation envoie $(x,y)$ sur $(-y,x)$, donc l’image est $(-5,2)$.')],
  'coordinate-geometry': [
    T('Find the slope of the line through $(-2,1)$ and $(4,10)$.', 'أوجد ميل المستقيم المار بالنقطتين $(-2,1)$ و$(4,10)$.', 'Halla la pendiente de la recta que pasa por $(-2,1)$ y $(4,10)$.', 'Trouvez la pente de la droite passant par $(-2,1)$ et $(4,10)$.'),
    T('Rise over run is $[[10-1|4-(-2)]] = [[3|2]]$.', 'الميل هو التغير الرأسي مقسوماً على الأفقي: $[[10-1|4-(-2)]] = [[3|2]]$.', 'Subida entre avance: $[[10-1|4-(-2)]] = [[3|2]]$.', 'La variation verticale sur la variation horizontale est $[[10-1|4-(-2)]] = [[3|2]]$.')],
  'domain-range': [
    T('What real inputs are allowed for $f(x)=√(x-5)$?', 'ما المدخلات الحقيقية المسموح بها للدالة $f(x)=√(x-5)$؟', '¿Qué entradas reales admite $f(x)=√(x-5)$?', 'Quelles entrées réelles sont permises pour $f(x)=√(x-5)$ ?'),
    T('Require $x-5≥0$, so the domain is $x≥5$.', 'يشترط أن يكون $x-5≥0$، لذا المجال هو $x≥5$.', 'Se necesita $x-5≥0$, así que el dominio es $x≥5$.', 'Il faut $x-5≥0$, donc le domaine est $x≥5$.')],
  'linear-functions': [
    T('A bike rental costs 7 riyals up front plus 4 per hour. Write the cost function for $h$ hours.', 'استئجار دراجة يكلف ٧ ريالات رسماً ثابتاً و٤ ريالات لكل ساعة. اكتب دالة التكلفة لمدة $h$ ساعات.', 'Alquilar una bicicleta cuesta 7 riyales fijos más 4 por hora. Escribe la función de costo para $h$ horas.', 'Louer un vélo coûte 7 riyals au départ, plus 4 par heure. Écrivez la fonction de coût pour $h$ heures.'),
    T('The fixed cost is 7 and the rate is 4, so $C(h)=7+4h$.', 'التكلفة الثابتة ٧ والمعدل ٤، لذا $C(h)=7+4h$.', 'El costo fijo es 7 y la tarifa es 4, así que $C(h)=7+4h$.', 'Le coût fixe est 7 et le tarif horaire 4, donc $C(h)=7+4h$.')],
  'exponential-logarithmic': [
    T('Evaluate $log₂(32)$ using an equivalent power equation.', 'احسب $log₂(32)$ بكتابة معادلة أسية مكافئة.', 'Calcula $log₂(32)$ con una ecuación de potencias equivalente.', 'Évaluez $log₂(32)$ à l’aide d’une équation équivalente avec une puissance.'),
    T('$2^5=32$, so $log₂(32)=5$.', '$2^5=32$، ولذلك $log₂(32)=5$.', '$2^5=32$, así que $log₂(32)=5$.', '$2^5=32$, donc $log₂(32)=5$.')],
  'inverse-composite': [
    T('Find the inverse of $f(x)=3x-8$.', 'أوجد الدالة العكسية للدالة $f(x)=3x-8$.', 'Halla la inversa de $f(x)=3x-8$.', 'Trouvez la réciproque de $f(x)=3x-8$.'),
    T('Solve $y=3x-8$ for $x$, giving $f⁻¹(x)=[[x+8|3]]$.', 'حلّ $y=3x-8$ لإيجاد $x$، فتحصل على $f⁻¹(x)=[[x+8|3]]$.', 'Despeja $x$ en $y=3x-8$: $f⁻¹(x)=[[x+8|3]]$.', 'Résolvez $y=3x-8$ en $x$, ce qui donne $f⁻¹(x)=[[x+8|3]]$.')],
  'right-triangle-ratios': [
    T('A ramp rises 2 m over a horizontal distance of 5 m. What is the tangent of its angle with the ground?', 'يرتفع منحدر مترين على مسافة أفقية قدرها ٥ أمتار. ما ظل زاويته مع الأرض؟', 'Una rampa sube 2 m en una distancia horizontal de 5 m. ¿Cuál es la tangente de su ángulo con el suelo?', 'Une rampe monte de 2 m sur une distance horizontale de 5 m. Quelle est la tangente de son angle avec le sol ?'),
    T('Opposite over adjacent gives $[[2|5]]=0.4$.', 'اقسم المقابل على المجاور: $[[2|5]]=0.4$.', 'Opuesto entre adyacente da $[[2|5]]=0.4$.', 'Opposé sur adjacent donne $[[2|5]]=0.4$.')],
  'sine-cosine-rules': [
    T('Two sides are 5 and 8, with an included angle of 60°. Find the opposite side.', 'طولا ضلعين ٥ و٨ والزاوية المحصورة بينهما ٦٠°. أوجد طول الضلع المقابل لها.', 'Dos lados miden 5 y 8, y el ángulo comprendido es de 60°. Halla el lado opuesto.', 'Deux côtés mesurent 5 et 8 et forment un angle de 60°. Trouvez le côté opposé.'),
    T('$c²=25+64-2×5×8×0.5=49$, so $c=7$.', '$c²=25+64-2×5×8×0.5=49$، إذن $c=7$.', '$c²=25+64-2×5×8×0.5=49$, así que $c=7$.', '$c²=25+64-2×5×8×0.5=49$, donc $c=7$.')],
  'limits-continuity': [
    T('Find the limit of $[[x²-16|x-4]]$ as $x$ approaches 4.', 'أوجد نهاية $[[x²-16|x-4]]$ عندما يقترب $x$ من ٤.', 'Halla el límite de $[[x²-16|x-4]]$ cuando $x$ se acerca a 4.', 'Trouvez la limite de $[[x²-16|x-4]]$ quand $x$ tend vers 4.'),
    T('For $x≠4$ the expression is $x+4$, so the limit is 8.', 'عندما $x≠4$ يكافئ التعبير $x+4$، ولذلك النهاية ٨.', 'Para $x≠4$ la expresión es $x+4$, así que el límite es 8.', 'Pour $x≠4$, l’expression vaut $x+4$, donc la limite est 8.')],
  optimization: [
    T('A rectangle has perimeter 28 m. Which dimensions give the greatest area?', 'محيط مستطيل ٢٨ متراً. ما الأبعاد التي تعطي أكبر مساحة؟', 'Un rectángulo tiene un perímetro de 28 m. ¿Qué dimensiones dan la mayor área?', 'Un rectangle a un périmètre de 28 m. Quelles dimensions donnent la plus grande aire ?'),
    T('With width $x$, area is $x(14-x)=49-(x-7)²$. It is greatest at 7 m by 7 m.', 'إذا كان العرض $x$ فالمساحة $x(14-x)=49-(x-7)²$. تبلغ أقصاها عندما يكون كل ضلع ٧ أمتار.', 'Con ancho $x$, el área es $x(14-x)=49-(x-7)²$. Es máxima con 7 m por 7 m.', 'Avec la largeur $x$, l’aire est $x(14-x)=49-(x-7)²$. Elle est maximale pour 7 m sur 7 m.')],
  'data-visualization': [
    T('Six of 24 students walk to school. What angle should the walking sector have in a pie chart?', 'ستة من أصل ٢٤ طالباً يذهبون إلى المدرسة مشياً. ما زاوية القطاع الذي يمثلهم في المخطط الدائري؟', 'Seis de 24 estudiantes van a pie a la escuela. ¿Qué ángulo debe tener el sector de los que van a pie en un gráfico circular?', 'Six élèves sur 24 vont à l’école à pied. Quel angle doit avoir le secteur « à pied » dans un diagramme circulaire ?'),
    T('They represent one quarter of the class, so the angle is $360°÷4=90°$.', 'يمثلون ربع الصف، إذن الزاوية $360°÷4=90°$.', 'Representan un cuarto de la clase, así que el ángulo es $360°÷4=90°$.', 'Ils représentent un quart de la classe, donc l’angle est $360°÷4=90°$.')],
  'mean-spread': [
    T('Four quiz scores are 6, 8, 8 and 10. Find the mean and range.', 'أربع درجات اختبار هي ٦ و٨ و٨ و١٠. أوجد المتوسط والمدى.', 'Cuatro notas de un examen son 6, 8, 8 y 10. Halla la media y el rango.', 'Quatre notes d’interrogation sont 6, 8, 8 et 10. Trouvez la moyenne et l’étendue.'),
    T('The mean is $32÷4=8$. The range is $10-6=4$.', 'المتوسط $32÷4=8$ والمدى $10-6=4$.', 'La media es $32÷4=8$. El rango es $10-6=4$.', 'La moyenne est $32÷4=8$. L’étendue est $10-6=4$.')],
  distributions: [
    T('A normal distribution has mean 50 and standard deviation 5. What is the z-score of 60?', 'متوسط توزيع طبيعي ٥٠ وانحرافه المعياري ٥. ما الدرجة المعيارية للقيمة ٦٠؟', 'Una distribución normal tiene media 50 y desviación estándar 5. ¿Cuál es la puntuación z de 60?', 'Une loi normale a pour moyenne 50 et pour écart-type 5. Quel est le score z de 60 ?'),
    T('$z=[[60-50|5]]=2$, so 60 is two standard deviations above the mean.', '$z=[[60-50|5]]=2$، أي إن ٦٠ أعلى من المتوسط بانحرافين معياريين.', '$z=[[60-50|5]]=2$, así que 60 está dos desviaciones estándar por encima de la media.', '$z=[[60-50|5]]=2$, donc 60 est à deux écarts-types au-dessus de la moyenne.')],
  'sets-logic': [
    T('In a club, 12 members play chess, 9 play checkers and 4 play both. How many play at least one?', 'في نادٍ، يلعب ١٢ عضواً الشطرنج و٩ الداما و٤ اللعبتين. كم عضواً يلعب لعبة واحدة على الأقل؟', 'En un club, 12 miembros juegan al ajedrez, 9 a las damas y 4 a ambos. ¿Cuántos juegan al menos a uno?', 'Dans un club, 12 membres jouent aux échecs, 9 aux dames et 4 aux deux. Combien jouent à au moins un des deux jeux ?'),
    T('Subtract the overlap counted twice: $12+9-4=17$.', 'اطرح التقاطع الذي حُسب مرتين: $12+9-4=17$.', 'Resta la parte común, que se contó dos veces: $12+9-4=17$.', 'Soustrayez la partie commune, comptée deux fois : $12+9-4=17$.')],
  combinatorics: [
    T('How many ways can you choose two distinct books from six if order does not matter?', 'بكم طريقة تستطيع اختيار كتابين مختلفين من ستة إذا كان الترتيب لا يهم؟', '¿De cuántas formas puedes elegir dos libros distintos entre seis si el orden no importa?', 'De combien de façons peut-on choisir deux livres distincts parmi six, sans tenir compte de l’ordre ?'),
    T('There are $6×5$ ordered choices. Divide by 2 to get 15 pairs.', 'هناك $6×5$ اختياراً مرتباً. اقسم على ٢ لتحصل على ١٥ زوجاً.', 'Hay $6×5$ elecciones ordenadas. Divide entre 2 para obtener 15 pares.', 'Il y a $6×5$ choix ordonnés. Divisez par 2 pour obtenir 15 paires.')],
  'sequences-recursion': [
    T('A sequence begins at 11 and each term increases by 4. Find the sixth term.', 'تبدأ متتالية بالعدد ١١، ويزيد كل حد بمقدار ٤. أوجد الحد السادس.', 'Una sucesión empieza en 11 y cada término aumenta 4. Halla el sexto término.', 'Une suite commence à 11 et chaque terme augmente de 4. Trouvez le sixième terme.'),
    T('There are five increases: $11+5×4=31$.', 'هناك خمس زيادات: $11+5×4=31$.', 'Hay cinco aumentos: $11+5×4=31$.', 'Il y a cinq augmentations : $11+5×4=31$.')],
  vectors: [
    T('Add the displacements $(4,-3)$ and $(-1,7)$.', 'اجمع الإزاحتين $(4,-3)$ و$(-1,7)$.', 'Suma los desplazamientos $(4,-3)$ y $(-1,7)$.', 'Additionnez les déplacements $(4,-3)$ et $(-1,7)$.'),
    T('Add corresponding components: $(4-1,-3+7)=(3,4)$.', 'اجمع المركبات المتناظرة: $(4-1,-3+7)=(3,4)$.', 'Suma las componentes correspondientes: $(4-1,-3+7)=(3,4)$.', 'Additionnez les composantes correspondantes : $(4-1,-3+7)=(3,4)$.')],
  matrices: [
    T('Multiply the row $(2,-1,3)$ by the column with entries 4, 5 and 2.', 'اضرب الصف $(2,-1,3)$ في العمود الذي عناصره ٤ و٥ و٢.', 'Multiplica la fila $(2,-1,3)$ por la columna con entradas 4, 5 y 2.', 'Multipliez la ligne $(2,-1,3)$ par la colonne d’éléments 4, 5 et 2.'),
    T('Multiply corresponding entries and add: $2×4-1×5+3×2=9$.', 'اضرب العناصر المتناظرة واجمع: $2×4-1×5+3×2=9$.', 'Multiplica las entradas correspondientes y suma: $2×4-1×5+3×2=9$.', 'Multipliez les éléments correspondants et additionnez : $2×4-1×5+3×2=9$.')],
  divisibility: [
    T('Is 4,158 divisible by both 3 and 9?', 'هل العدد ٤١٥٨ يقبل القسمة على ٣ وعلى ٩؟', '¿Es 4158 divisible entre 3 y entre 9?', '4158 est-il divisible à la fois par 3 et par 9 ?'),
    T('Its digits sum to 18, which is a multiple of both 3 and 9.', 'مجموع أرقامه ١٨، وهو من مضاعفات ٣ و٩.', 'Sus cifras suman 18, que es múltiplo de 3 y de 9.', 'La somme de ses chiffres est 18, un multiple de 3 et de 9.')],
  'complex-numbers': [
    T('Simplify $(3+2i)(1-i)$.', 'بسّط $(3+2i)(1-i)$.', 'Simplifica $(3+2i)(1-i)$.', 'Simplifiez $(3+2i)(1-i)$.'),
    T('Expand and use $i²=-1$: $3-3i+2i-2i²=5-i$.', 'فك الأقواس واستخدم $i²=-1$: $3-3i+2i-2i²=5-i$.', 'Desarrolla y usa $i²=-1$: $3-3i+2i-2i²=5-i$.', 'Développez et utilisez $i²=-1$ : $3-3i+2i-2i²=5-i$.')],
  estimation: [
    T('Estimate $398×21$ by first rounding each factor to one significant digit.', 'قدّر $398×21$ بعد تقريب كل عامل إلى رقم معنوي واحد.', 'Estima $398×21$ redondeando primero cada factor a una cifra significativa.', 'Estimez $398×21$ en arrondissant d’abord chaque facteur à un chiffre significatif.'),
    T('Use $400×20=8000$.', 'استخدم $400×20=8000$.', 'Usa $400×20=8000$.', 'Utilisez $400×20=8000$.')],
  'odd-even': [
    T('Is the sum of three odd integers even or odd?', 'هل مجموع ثلاثة أعداد صحيحة فردية زوجي أم فردي؟', '¿La suma de tres enteros impares es par o impar?', 'La somme de trois entiers impairs est-elle paire ou impaire ?'),
    T('The first two give an even sum. Adding the third odd integer makes it odd.', 'مجموع الأول والثاني زوجي، وإضافة الثالث الفردي تجعل المجموع فردياً.', 'Los dos primeros dan una suma par. Al añadir el tercer impar, el resultado es impar.', 'Les deux premiers donnent une somme paire. Ajouter le troisième entier impair la rend impaire.')],
  'ratio-proportion': [
    T('Blue and white paint are mixed in a 3:2 ratio. How much white paint is needed for 9 L of blue?', 'يُخلط طلاء أزرق وأبيض بنسبة ٣ إلى ٢. كم لتراً من الأبيض يلزم مع ٩ لترات من الأزرق؟', 'Se mezcla pintura azul y blanca en razón 3:2. ¿Cuánta pintura blanca hace falta para 9 L de azul?', 'On mélange de la peinture bleue et blanche dans le rapport 3:2. Combien de peinture blanche faut-il pour 9 L de bleue ?'),
    T('Multiply both parts by 3, giving 9 L blue and 6 L white.', 'اضرب جزأي النسبة في ٣، فتحصل على ٩ لترات من الأزرق و٦ من الأبيض.', 'Multiplica ambas partes por 3: 9 L de azul y 6 L de blanca.', 'Multipliez les deux parties par 3 : 9 L de bleue et 6 L de blanche.')],
  series: [
    T('Find the sum of the first four terms of $3,6,12,…$.', 'أوجد مجموع أول أربعة حدود من $3,6,12,…$.', 'Halla la suma de los cuatro primeros términos de $3,6,12,…$.', 'Trouvez la somme des quatre premiers termes de $3,6,12,…$.'),
    T('The fourth term is 24, so $3+6+12+24=45$.', 'الحد الرابع ٢٤، إذن $3+6+12+24=45$.', 'El cuarto término es 24, así que $3+6+12+24=45$.', 'Le quatrième terme est 24, donc $3+6+12+24=45$.')],
  'complementary-supplementary': [
    T('What is the supplement of an angle measuring 137°?', 'ما قياس الزاوية المتكاملة مع زاوية قياسها ١٣٧°؟', '¿Cuál es el suplemento de un ángulo de 137°?', 'Quel est le supplémentaire d’un angle de 137° ?'),
    T('Supplementary angles add to 180°, so the answer is 43°.', 'مجموع الزاويتين المتكاملتين ١٨٠°، فالجواب ٤٣°.', 'Los ángulos suplementarios suman 180°, así que la respuesta es 43°.', 'Des angles supplémentaires ont pour somme 180°, donc la réponse est 43°.')],
  'trig-graphs': [
    T('Find the amplitude and period of $y=3sin(2x)$, with angles in radians.', 'أوجد السعة والدورة للدالة $y=3sin(2x)$، حيث الزوايا بالراديان.', 'Halla la amplitud y el período de $y=3sen(2x)$, con ángulos en radianes.', 'Trouvez l’amplitude et la période de $y=3sin(2x)$, les angles étant en radians.'),
    T('The amplitude is 3 and the period is $[[2π|2]]=π$.', 'السعة ٣ والدورة $[[2π|2]]=π$.', 'La amplitud es 3 y el período es $[[2π|2]]=π$.', 'L’amplitude est 3 et la période est $[[2π|2]]=π$.')],
  'radians-degrees': [
    T('Convert 225° to radians.', 'حوّل ٢٢٥° إلى راديان.', 'Convierte 225° a radianes.', 'Convertissez 225° en radians.'),
    T('Multiply by $[[π|180]]$ to get $[[5π|4]]$ radians.', 'اضرب في $[[π|180]]$ لتحصل على $[[5π|4]]$ راديان.', 'Multiplica por $[[π|180]]$ para obtener $[[5π|4]]$ radianes.', 'Multipliez par $[[π|180]]$ pour obtenir $[[5π|4]]$ radians.')],
  'unit-conversion': [
    T('A walking route measures 2.35 km. How many metres is that?', 'طول مسار مشي ٢٫٣٥ كم. كم يبلغ طوله بالأمتار؟', 'Una ruta a pie mide 2.35 km. ¿Cuántos metros son?', 'Un parcours à pied mesure 2.35 km. Combien de mètres cela fait-il ?'),
    T('Multiply by 1,000 to get 2,350 m.', 'اضرب في ١٬٠٠٠ لتحصل على ٢٬٣٥٠ متراً.', 'Multiplica por 1000 para obtener 2350 m.', 'Multipliez par 1000 pour obtenir 2350 m.')],
  'length-mass-volume': [
    T('A bottle holds 750 mL. What is three and a half bottles in litres?', 'تسع زجاجة ٧٥٠ مل. كم لتراً تسع ثلاث زجاجات ونصف؟', 'Una botella contiene 750 mL. ¿Cuántos litros son tres botellas y media?', 'Une bouteille contient 750 mL. Combien de litres font trois bouteilles et demie ?'),
    T('$750×3.5=2625$ mL, or 2.625 L.', '$750×3.5=2625$ مل، أي ٢٫٦٢٥ لتر.', '$750×3.5=2625$ mL, o 2.625 L.', '$750×3.5=2625$ mL, soit 2.625 L.')],
  'absolute-value': [
    T('Evaluate $|-9|-|4|$.', 'احسب $|-9|-|4|$.', 'Calcula $|-9|-|4|$.', 'Évaluez $|-9|-|4|$.'),
    T('The distances from zero are 9 and 4, giving $9-4=5$.', 'المسافتان عن الصفر هما ٩ و٤، والناتج $9-4=5$.', 'Las distancias al cero son 9 y 4, así que $9-4=5$.', 'Les distances à zéro sont 9 et 4, ce qui donne $9-4=5$.')],
  'absolute-value-equations': [
    T('Find all solutions to $|x-3|=8$.', 'أوجد جميع حلول $|x-3|=8$.', 'Halla todas las soluciones de $|x-3|=8$.', 'Trouvez toutes les solutions de $|x-3|=8$.'),
    T('A distance of 8 from 3 gives $x=3+8=11$ or $x=3-8=-5$.', 'على بُعد ٨ من ٣ نجد $x=3+8=11$ أو $x=3-8=-5$.', 'Una distancia de 8 desde 3 da $x=3+8=11$ o $x=3-8=-5$.', 'Une distance de 8 à 3 donne $x=3+8=11$ ou $x=3-8=-5$.')],
  'absolute-value-inequalities': [
    T('Solve $|x+2|<5$.', 'حل المتباينة $|x+2|<5$.', 'Resuelve $|x+2|<5$.', 'Résolvez $|x+2|<5$.'),
    T('The distance from −2 must be less than 5, so $-7<x<3$.', 'يجب أن تقل المسافة عن −٢ عن ٥، لذا $-7<x<3$.', 'La distancia a −2 debe ser menor que 5, así que $-7<x<3$.', 'La distance à −2 doit être inférieure à 5, donc $-7<x<3$.')]
};

function extraPracticeHTML(slug) {
  const exercise = EXTRA_PRACTICE[slug];
  if (!exercise) return '';

  const [question, solution] = exercise;
  return `<section class="box model extra-practice">
    <h2>${esc(L(T('Extra practice', 'تدريب إضافي', 'Práctica adicional', 'Exercices supplémentaires')))}</h2>
    <p>${rich(L(question))}</p>
    <details>
      <summary>${esc(L(T('Show worked answer', 'عرض الحل بالخطوات', 'Ver la respuesta desarrollada', 'Afficher la solution détaillée')))}</summary>
      <p>${rich(L(solution))}</p>
    </details>
  </section>`;
}
