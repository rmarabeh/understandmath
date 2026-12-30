// Each milestone has an English and Arabic label, including the date where known.
const HISTORICAL_MILESTONES = {
  fractions: [
    T('c. 1550 BCE · Rhind Papyrus tables of unit fractions', 'نحو ١٥٥٠ ق.م. · جداول كسور الوحدة في بردية ريند', 'c. 1550 a. C. · Tablas de fracciones unitarias del papiro Rhind', 'vers 1550 av. J.-C. · Tables de fractions unitaires du papyrus Rhind'),
    T('12th century · Al-Hassar uses the fraction bar', 'القرن ١٢ · الحصّار يستعمل خط الكسر', 'Siglo XII · Al-Hassar usa la barra de fracción', 'XIIe siècle · Al-Hassar utilise la barre de fraction'),
    T('1202 · Fibonacci helps spread the notation in Europe', '١٢٠٢ · فيبوناتشي يساهم في نشر الرمز في أوروبا', '1202 · Fibonacci ayuda a difundir la notación en Europa', '1202 · Fibonacci aide à répandre la notation en Europe')
  ],
  'negative-numbers': [
    T('c. 1st century CE · Red and black counting rods in China', 'نحو القرن ١ م. · عيدان عدّ حمراء وسوداء في الصين', 'c. siglo I d. C. · Varillas de cálculo rojas y negras en China', 'vers le Ier siècle · Baguettes à compter rouges et noires en Chine'),
    T('628 · Brahmagupta gives rules for fortunes and debts', '٦٢٨ · براهماغوبتا يضع قواعد للأرباح والديون', '628 · Brahmagupta da reglas para fortunas y deudas', '628 · Brahmagupta donne des règles pour les fortunes et les dettes')
  ],
  percentages: [
    T('Roman Empire · Augustus taxes auction sales at 1 in 100', 'الإمبراطورية الرومانية · أغسطس يفرض ضريبة قدرها واحد من كل مئة على المزادات', 'Imperio romano · Augusto grava las subastas con 1 de cada 100', 'Empire romain · Auguste taxe les ventes aux enchères d’un centième'),
    T('15th century onward · Italian trade abbreviations evolve into %', 'من القرن ١٥ · اختصارات التجار الإيطاليين تتطور إلى علامة النسبة المئوية', 'Desde el siglo XV · Las abreviaturas comerciales italianas evolucionan hasta %', 'À partir du XVe siècle · Les abréviations commerciales italiennes deviennent %')
  ],
  'linear-equations': [
    T('Ancient Egypt · Scribes solve linear problems by false position', 'مصر القديمة · الكتبة يحلون مسائل خطية بطريقة الوضع الخاطئ', 'Antiguo Egipto · Los escribas resuelven problemas lineales por falsa posición', 'Égypte antique · Les scribes résolvent des problèmes linéaires par fausse position'),
    T('c. 820 · Al-Khwarizmi describes restoring and balancing', 'نحو ٨٢٠ · الخوارزمي يصف الجبر والمقابلة', 'c. 820 · Al-Juarismi describe la restauración y el equilibrio', 'vers 820 · Al-Khwarizmi décrit la restauration et la réduction')
  ],
  'pythagorean-theorem': [
    T('c. 1800 BCE · Plimpton 322 records related number triples', 'نحو ١٨٠٠ ق.م. · لوح بليمبتون ٣٢٢ يسجل ثلاثيات عددية مرتبطة بالعلاقة', 'c. 1800 a. C. · Plimpton 322 registra ternas numéricas relacionadas', 'vers 1800 av. J.-C. · Plimpton 322 consigne des triplets de nombres liés'),
    T('c. 300 BCE · Euclid gives a proof in Elements I.47', 'نحو ٣٠٠ ق.م. · إقليدس يقدم برهاناً في القضية ٤٧ من المقالة الأولى', 'c. 300 a. C. · Euclides da una demostración en Elementos I.47', 'vers 300 av. J.-C. · Euclide donne une preuve dans les Éléments I.47')
  ],
  'quadratic-functions': [
    T('c. 1800 BCE · Babylonian scribes solve quadratic problems', 'نحو ١٨٠٠ ق.م. · كتبة بابل يحلون مسائل تربيعية', 'c. 1800 a. C. · Escribas babilonios resuelven problemas cuadráticos', 'vers 1800 av. J.-C. · Les scribes babyloniens résolvent des problèmes du second degré'),
    T('628 · Brahmagupta states a rule equivalent to a root formula', '٦٢٨ · براهماغوبتا يصوغ قاعدة تكافئ صيغة لأحد الجذرين', '628 · Brahmagupta enuncia una regla equivalente a una fórmula para las raíces', '628 · Brahmagupta énonce une règle équivalente à une formule des racines'),
    T('c. 820 · Al-Khwarizmi completes the square geometrically', 'نحو ٨٢٠ · الخوارزمي يكمل المربع هندسياً', 'c. 820 · Al-Juarismi completa el cuadrado geométricamente', 'vers 820 · Al-Khwarizmi complète le carré géométriquement')
  ],
  'trigonometric-functions': [
    T('2nd century BCE · Hipparchus tabulates chords', 'القرن ٢ ق.م. · أبرخس يجدول الأوتار', 'Siglo II a. C. · Hiparco tabula cuerdas', 'IIe siècle av. J.-C. · Hipparque dresse des tables de cordes'),
    T('Indian astronomy · The half-chord becomes a tool for calculation', 'الفلك الهندي · نصف الوتر يصبح أداة للحساب', 'Astronomía india · La semicuerda se convierte en herramienta de cálculo', 'Astronomie indienne · La demi-corde devient un outil de calcul'),
    T('13th century · Al-Tusi treats trigonometry as a subject in its own right', 'القرن ١٣ · الطوسي يتناول علم المثلثات علماً مستقلاً', 'Siglo XIII · Al-Tusi trata la trigonometría como disciplina propia', 'XIIIe siècle · Al-Tusi fait de la trigonométrie une discipline à part entière')
  ],
  probability: [
    T('9th century · Al-Kindi counts letter frequencies', 'القرن ٩ · الكندي يحسب تكرار الحروف', 'Siglo IX · Al-Kindi cuenta frecuencias de letras', 'IXe siècle · Al-Kindi compte la fréquence des lettres'),
    T('1654 · Pascal and Fermat discuss dividing unfinished-game stakes', '١٦٥٤ · باسكال وفيرما يناقشان قسمة رهان لعبة غير مكتملة', '1654 · Pascal y Fermat discuten cómo repartir las apuestas de un juego inconcluso', '1654 · Pascal et Fermat discutent du partage des mises d’une partie interrompue'),
    T('1713 · Bernoulli’s law of large numbers appears in print', '١٧١٣ · نشر قانون برنولي للأعداد الكبيرة', '1713 · Se publica la ley de los grandes números de Bernoulli', '1713 · La loi des grands nombres de Bernoulli est publiée')
  ],
  derivatives: [
    T('1630s · Fermat investigates tangents and maxima', 'ثلاثينيات القرن ١٧ · فيرما يدرس المماسات والقيم العظمى', 'Década de 1630 · Fermat investiga tangentes y máximos', 'Années 1630 · Fermat étudie les tangentes et les maximums'),
    T('1660s · Newton develops fluxions', 'ستينيات القرن ١٧ · نيوتن يطور طريقة التدفقات', 'Década de 1660 · Newton desarrolla las fluxiones', 'Années 1660 · Newton développe les fluxions'),
    T('1684 · Leibniz publishes his differential calculus', '١٦٨٤ · لايبنتس ينشر حسابه التفاضلي', '1684 · Leibniz publica su cálculo diferencial', '1684 · Leibniz publie son calcul différentiel')
  ],
  integration: [
    T('3rd century BCE · Archimedes measures a parabolic segment', 'القرن ٣ ق.م. · أرخميدس يقيس مساحة قطعة مكافئة', 'Siglo III a. C. · Arquímedes mide un segmento parabólico', 'IIIe siècle av. J.-C. · Archimède mesure un segment de parabole'),
    T('c. 1000 · Ibn al-Haytham uses sums of fourth powers for volume', 'نحو ١٠٠٠ · ابن الهيثم يستخدم مجاميع القوى الرابعة لحساب الحجم', 'c. 1000 · Ibn al-Haytham usa sumas de cuartas potencias para hallar volúmenes', 'vers 1000 · Ibn al-Haytham utilise des sommes de puissances quatrièmes pour un volume'),
    T('19th century · Riemann defines integration using sums', 'القرن ١٩ · ريمان يعرّف التكامل باستخدام المجاميع', 'Siglo XIX · Riemann define la integración mediante sumas', 'XIXe siècle · Riemann définit l’intégrale à l’aide de sommes')
  ],
  'place-value': [
    T('628 · Brahmagupta treats zero as a number', '٦٢٨ · براهماغوبتا يعامل الصفر بوصفه عدداً', '628 · Brahmagupta trata el cero como un número', '628 · Brahmagupta traite zéro comme un nombre'),
    T('9th century · Al-Khwarizmi writes about Hindu numerals', 'القرن ٩ · الخوارزمي يكتب عن الأرقام الهندية', 'Siglo IX · Al-Juarismi escribe sobre los números hindúes', 'IXe siècle · Al-Khwarizmi écrit sur les chiffres indiens'),
    T('1202 · Liber Abaci promotes the numerals in Europe', '١٢٠٢ · كتاب الحساب لفيبوناتشي ينشر الأرقام في أوروبا', '1202 · El Liber Abaci promueve estos números en Europa', '1202 · Le Liber Abaci fait connaître ces chiffres en Europe')
  ],
  'prime-numbers': [
    T('c. 300 BCE · Euclid proves there are infinitely many primes', 'نحو ٣٠٠ ق.م. · إقليدس يبرهن أن الأعداد الأولية لا تنتهي', 'c. 300 a. C. · Euclides demuestra que hay infinitos primos', 'vers 300 av. J.-C. · Euclide démontre qu’il y a une infinité de nombres premiers'),
    T('Eratosthenes · Sieve for listing primes', 'إراتوستينس · غربال لحصر الأعداد الأولية', 'Eratóstenes · Criba para listar primos', 'Ératosthène · Un crible pour dresser la liste des nombres premiers'),
    T('c. 1300 · Al-Farisi studies prime factorisation', 'نحو ١٣٠٠ · الفارسي يدرس التحليل إلى عوامل أولية', 'c. 1300 · Al-Farisi estudia la factorización en primos', 'vers 1300 · Al-Farisi étudie la décomposition en facteurs premiers')
  ],
  'systems-of-equations': [
    T('Nine Chapters, chapter 8 · Arrange coefficients on a counting board', 'الفصل الثامن من الفصول التسعة · ترتيب المعاملات على لوحة العد', 'Los nueve capítulos, capítulo 8 · Ordenar coeficientes en un tablero de cálculo', 'Les Neuf Chapitres, chapitre 8 · Disposer les coefficients sur une planche à calculer'),
    T('Eliminate entries in stages to solve the system', 'حذف المعاملات على مراحل لحل النظام', 'Eliminar entradas por etapas para resolver el sistema', 'Éliminer des éléments par étapes pour résoudre le système')
  ],
  polynomials: [
    T('c. 1000 · Al-Karaji develops polynomial arithmetic', 'نحو ١٠٠٠ · الكرجي يطور حساب كثيرات الحدود', 'c. 1000 · Al-Karaji desarrolla la aritmética de polinomios', 'vers 1000 · Al-Karaji développe le calcul sur les polynômes'),
    T('Omar Khayyam · Solves cubics using intersecting conics', 'عمر الخيام · يحل معادلات تكعيبية بتقاطع القطوع المخروطية', 'Omar Jayam · Resuelve cúbicas con cónicas que se cortan', 'Omar Khayyam · Résout des équations cubiques par intersection de coniques'),
    T('12th century · Al-Samaw’al extends polynomial division', 'القرن ١٢ · السموأل يوسّع طرق قسمة كثيرات الحدود', 'Siglo XII · Al-Samawal amplía la división de polinomios', 'XIIe siècle · Al-Samaw’al prolonge la division des polynômes')
  ],
  'angles-triangles': [
    T('Elements I.32 · Euclid uses parallel lines to prove the angle sum', 'القضية ٣٢ من المقالة الأولى · إقليدس يستعمل التوازي لإثبات مجموع الزوايا', 'Elementos I.32 · Euclides usa paralelas para demostrar la suma de los ángulos', 'Éléments I.32 · Euclide utilise des parallèles pour démontrer la somme des angles'),
    T('19th century · Non-Euclidean geometries allow other angle sums', 'القرن ١٩ · الهندسات اللاإقليدية تسمح بمجاميع زوايا مختلفة', 'Siglo XIX · Las geometrías no euclidianas permiten otras sumas de ángulos', 'XIXe siècle · Les géométries non euclidiennes admettent d’autres sommes d’angles')
  ],
  circles: [
    T('Archimedes · Bounds π using 96-sided polygons', 'أرخميدس · يحصر π باستخدام مضلعات ذات ٩٦ ضلعاً', 'Arquímedes · Acota π con polígonos de 96 lados', 'Archimède · Encadre π à l’aide de polygones à 96 côtés'),
    T('1424 · Al-Kashi computes 2π to 16 decimal places', '١٤٢٤ · الكاشي يحسب ضعف π حتى ١٦ منزلة عشرية', '1424 · Al-Kashi calcula 2π con 16 decimales', '1424 · Al-Kashi calcule 2π avec 16 décimales')
  ],
  'area-volume': [
    T('Archimedes · A sphere occupies two thirds of its enclosing cylinder', 'أرخميدس · الكرة تشغل ثلثي حجم الأسطوانة المحيطة بها', 'Arquímedes · Una esfera ocupa dos tercios del cilindro que la contiene', 'Archimède · Une sphère occupe les deux tiers du cylindre qui l’entoure'),
    T('Cicero · Reports seeing the sphere and cylinder on Archimedes’ tomb', 'شيشرون · يروي أنه رأى رسماً للكرة والأسطوانة على قبر أرخميدس', 'Cicerón · Cuenta que vio la esfera y el cilindro en la tumba de Arquímedes', 'Cicéron · Raconte avoir vu la sphère et le cylindre sur la tombe d’Archimède')
  ],
  'transformations-symmetry': [
    T('Historic Islamic architecture · Repeating tilings illustrate plane symmetries', 'العمارة الإسلامية التاريخية · الزخارف المتكررة توضح تناظرات المستوى', 'Arquitectura islámica histórica · Los mosaicos repetidos ilustran simetrías del plano', 'Architecture islamique historique · Des pavages répétés illustrent les symétries du plan'),
    T('19th century · Mathematicians classify 17 repeating plane patterns', 'القرن ١٩ · الرياضيون يصنفون ١٧ نوعاً من الأنماط المستوية المتكررة', 'Siglo XIX · Los matemáticos clasifican 17 patrones periódicos del plano', 'XIXe siècle · Les mathématiciens classent 17 motifs répétés du plan')
  ],
  'coordinate-geometry': [
    T('Omar Khayyam · Uses conics to solve cubic equations', 'عمر الخيام · يستخدم القطوع المخروطية لحل المعادلات التكعيبية', 'Omar Jayam · Usa cónicas para resolver ecuaciones cúbicas', 'Omar Khayyam · Utilise des coniques pour résoudre des équations cubiques'),
    T('17th century · Descartes and Fermat describe curves with equations', 'القرن ١٧ · ديكارت وفيرما يصفان المنحنيات بالمعادلات', 'Siglo XVII · Descartes y Fermat describen curvas con ecuaciones', 'XVIIe siècle · Descartes et Fermat décrivent des courbes par des équations')
  ],
  'exponential-logarithmic': [
    T('1614 · Napier publishes logarithms for computation', '١٦١٤ · نابير ينشر اللوغاريتمات لتسهيل الحساب', '1614 · Napier publica los logaritmos para calcular', '1614 · Napier publie les logarithmes pour le calcul'),
    T('Henry Briggs · Produces base-10 logarithm tables', 'هنري بريغز · يضع جداول للوغاريتمات العشرية', 'Henry Briggs · Elabora tablas de logaritmos en base 10', 'Henry Briggs · Dresse des tables de logarithmes en base 10'),
    T('Before electronic calculators · Tables and slide rules aid computation', 'قبل الآلات الحاسبة الإلكترونية · الجداول والمساطر الحاسبة تسهّل الحساب', 'Antes de las calculadoras electrónicas · Las tablas y las reglas de cálculo ayudan a calcular', 'Avant les calculatrices électroniques · Tables et règles à calcul aident à calculer')
  ],
  'sine-cosine-rules': [
    T('Abu al-Wafa and Al-Tusi · Sine rules for plane and spherical triangles', 'أبو الوفاء والطوسي · قوانين الجيب للمثلثات المستوية والكروية', 'Abu al-Wafa y Al-Tusi · Leyes del seno para triángulos planos y esféricos', 'Abu al-Wafa et Al-Tusi · Lois des sinus pour les triangles plans et sphériques'),
    T('Al-Kashi · A cosine rule suited to computation', 'الكاشي · صيغة لقانون جيب التمام ملائمة للحساب', 'Al-Kashi · Una ley del coseno adecuada para el cálculo', 'Al-Kashi · Une loi des cosinus adaptée au calcul')
  ],
  'limits-continuity': [
    T('Newton and Leibniz · Calculus uses vanishing quantities', 'نيوتن ولايبنتس · التفاضل يستخدم كميات متلاشية', 'Newton y Leibniz · El cálculo usa cantidades que se desvanecen', 'Newton et Leibniz · Leur calcul utilise des quantités évanouissantes'),
    T('1734 · Berkeley challenges the reasoning', '١٧٣٤ · بيركلي ينتقد هذا الاستدلال', '1734 · Berkeley cuestiona el razonamiento', '1734 · Berkeley conteste le raisonnement'),
    T('19th century · Cauchy and Weierstrass make limits precise', 'القرن ١٩ · كوشي وفايرشتراس يصوغان النهايات بدقة', 'Siglo XIX · Cauchy y Weierstrass dan precisión a los límites', 'XIXe siècle · Cauchy et Weierstrass rendent les limites précises')
  ],
  'data-visualization': [
    T('1786 · Playfair publishes line and bar charts', '١٧٨٦ · بلايفير ينشر رسوم الخطوط والأعمدة', '1786 · Playfair publica gráficos de líneas y de barras', '1786 · Playfair publie des courbes et des diagrammes en barres'),
    T('1801 · Playfair uses a pie chart', '١٨٠١ · بلايفير يستخدم مخططاً دائرياً', '1801 · Playfair usa un gráfico circular', '1801 · Playfair utilise un diagramme circulaire'),
    T('1858 · Nightingale uses rose diagrams to show causes of death', '١٨٥٨ · نايتنغيل تستخدم المخططات الوردية لبيان أسباب الوفاة', '1858 · Nightingale usa diagramas de rosa para mostrar causas de muerte', '1858 · Nightingale montre les causes de décès avec des diagrammes en rose')
  ],
  distributions: [
    T('1733 · De Moivre approximates coin-toss counts with a bell curve', '١٧٣٣ · دي موافر يقرّب نتائج رمي القطع النقدية بمنحنى جرسي', '1733 · De Moivre aproxima los recuentos de lanzamientos de moneda con una curva de campana', '1733 · De Moivre approche les nombres de faces par une courbe en cloche'),
    T('Gauss · Uses the curve to model astronomical measurement errors', 'غاوس · يستخدم المنحنى لنمذجة أخطاء القياس الفلكية', 'Gauss · Usa la curva para modelar errores de medición astronómica', 'Gauss · Utilise la courbe pour modéliser les erreurs de mesure en astronomie')
  ],
  'statistical-inference': [
    T('1908 · Gosset publishes small-sample methods as “Student”', '١٩٠٨ · غوسيت ينشر طرق العينات الصغيرة باسم «ستيودنت»', '1908 · Gosset publica métodos para muestras pequeñas con el seudónimo «Student»', '1908 · Gosset publie des méthodes pour petits échantillons sous le nom de « Student »'),
    T('1920s · Fisher develops significance testing and randomised experiments', 'عشرينيات القرن ٢٠ · فيشر يطور اختبارات الدلالة والتجارب العشوائية', 'Década de 1920 · Fisher desarrolla las pruebas de significación y los experimentos aleatorizados', 'Années 1920 · Fisher développe les tests de signification et les expériences randomisées')
  ],
  'sets-logic': [
    T('1854 · Boole expresses logic as algebra', '١٨٥٤ · بول يصوغ المنطق جبرياً', '1854 · Boole expresa la lógica como álgebra', '1854 · Boole exprime la logique sous forme d’algèbre'),
    T('1870s · Cantor lays the foundations of set theory', 'سبعينيات القرن ١٩ · كانتور يضع أسس نظرية المجموعات', 'Década de 1870 · Cantor sienta las bases de la teoría de conjuntos', 'Années 1870 · Cantor pose les bases de la théorie des ensembles'),
    T('1937 · Shannon applies Boolean algebra to switches', '١٩٣٧ · شانون يطبق الجبر البولياني على المفاتيح الكهربائية', '1937 · Shannon aplica el álgebra de Boole a los interruptores', '1937 · Shannon applique l’algèbre de Boole aux interrupteurs')
  ],
  combinatorics: [
    T('8th century · Al-Khalil counts possible words of a given length', 'القرن ٨ · الخليل يحصي الكلمات الممكنة بطول محدد', 'Siglo VIII · Al-Jalil cuenta las palabras posibles de una longitud dada', 'VIIIe siècle · Al-Khalil compte les mots possibles d’une longueur donnée'),
    T('13th century · Ibn Mun’im studies combinations in Marrakesh', 'القرن ١٣ · ابن منعم يدرس التوافيق في مراكش', 'Siglo XIII · Ibn Munim estudia las combinaciones en Marrakech', 'XIIIe siècle · Ibn Mun’im étudie les combinaisons à Marrakech'),
    T('1654 · Pascal writes about the number triangle, already known elsewhere', '١٦٥٤ · باسكال يكتب عن مثلث الأعداد المعروف سابقاً في مناطق أخرى', '1654 · Pascal escribe sobre el triángulo numérico, ya conocido en otros lugares', '1654 · Pascal écrit sur le triangle de nombres, déjà connu ailleurs')
  ],
  'sequences-recursion': [
    T('Indian prosody · Related counts appear in the study of poetic rhythms', 'العَروض الهندي · أعداد مرتبطة بالمتتالية تظهر في دراسة أوزان الشعر', 'Prosodia india · Aparecen recuentos relacionados en el estudio de los ritmos poéticos', 'Prosodie indienne · Des dénombrements voisins apparaissent dans l’étude des rythmes poétiques'),
    T('1202 · Fibonacci’s rabbit puzzle produces the sequence', '١٢٠٢ · مسألة الأرانب عند فيبوناتشي تنتج المتتالية', '1202 · El problema de los conejos de Fibonacci produce la sucesión', '1202 · Le problème des lapins de Fibonacci produit la suite')
  ],
  'numerical-methods': [
    T('c. 1800–1600 BCE · Tablet YBC 7289 records an approximation of √2', 'نحو ١٨٠٠–١٦٠٠ ق.م. · اللوح YBC 7289 يسجل تقريباً للجذر التربيعي للعدد ٢', 'c. 1800–1600 a. C. · La tablilla YBC 7289 registra una aproximación de √2', 'vers 1800–1600 av. J.-C. · La tablette YBC 7289 consigne une approximation de √2'),
    T('Heron’s method · Average a guess with the target divided by that guess', 'طريقة هيرون · نحسب متوسط التخمين وناتج قسمة العدد على التخمين', 'Método de Herón · Promedia una estimación con el número dividido entre esa estimación', 'Méthode de Héron · Faire la moyenne d’une estimation et du nombre divisé par cette estimation')
  ],
  'dynamical-systems': [
    T('1890 · Poincaré publishes his memoir on the three-body problem', '١٨٩٠ · بوانكاريه ينشر بحثه عن مسألة الأجسام الثلاثة', '1890 · Poincaré publica su memoria sobre el problema de los tres cuerpos', '1890 · Poincaré publie son mémoire sur le problème des trois corps'),
    T('1961 · Lorenz sees two simulation runs diverge after rounding a starting value', '١٩٦١ · لورنز يلاحظ تباعد نتائج تشغيلين للمحاكاة بعد تقريب قيمة البداية', '1961 · Lorenz ve divergir dos simulaciones tras redondear un valor inicial', '1961 · Lorenz voit deux simulations diverger après avoir arrondi une valeur de départ'),
    T('1963 · Lorenz publishes a model that shows sensitivity to initial conditions', '١٩٦٣ · لورنز ينشر نموذجًا يوضّح الحساسية للقيم الابتدائية', '1963 · Lorenz publica un modelo que muestra sensibilidad a las condiciones iniciales', '1963 · Lorenz publie un modèle qui montre la sensibilité aux conditions initiales')
  ],
  divisibility: [
    T('c. 300 BCE · Euclid records a method for finding a common divisor', 'نحو ٣٠٠ ق.م. · إقليدس يسجل طريقة لإيجاد القاسم المشترك', 'c. 300 a. C. · Euclides registra un método para hallar un divisor común', 'vers 300 av. J.-C. · Euclide consigne une méthode pour trouver un diviseur commun'),
    T('Today · The algorithm still computes greatest common divisors', 'اليوم · تُستخدم الخوارزمية لحساب القاسم المشترك الأكبر', 'Hoy · El algoritmo sigue calculando máximos comunes divisores', 'Aujourd’hui · L’algorithme calcule toujours des plus grands communs diviseurs')
  ],
  'modular-arithmetic': [
    T('1801 · Gauss introduces congruence notation', '١٨٠١ · غاوس يقدم رمز التطابق', '1801 · Gauss introduce la notación de congruencia', '1801 · Gauss introduit la notation des congruences'),
    T('Example · 17 and 5 have the same remainder modulo 12', 'مثال · العددان ١٧ و٥ لهما الباقي نفسه عند القسمة على ١٢', 'Ejemplo · 17 y 5 tienen el mismo resto módulo 12', 'Exemple · 17 et 5 ont le même reste modulo 12')
  ],
  cryptography: [
    T('9th century · Al-Kindi describes frequency analysis', 'القرن ٩ · الكندي يصف تحليل التكرار', 'Siglo IX · Al-Kindi describe el análisis de frecuencias', 'IXe siècle · Al-Kindi décrit l’analyse des fréquences'),
    T('1976 · Diffie and Hellman publish on public-key cryptography', '١٩٧٦ · ديفي وهيلمان ينشران عملاً عن التعمية بالمفتاح العام', '1976 · Diffie y Hellman publican sobre criptografía de clave pública', '1976 · Diffie et Hellman publient sur la cryptographie à clé publique'),
    T('1977 · Rivest, Shamir and Adleman develop RSA', '١٩٧٧ · ريفست وشامير وأدلمان يطورون RSA', '1977 · Rivest, Shamir y Adleman desarrollan RSA', '1977 · Rivest, Shamir et Adleman mettent au point RSA')
  ],
  'complex-numbers': [
    T('1545 · Cardano encounters square roots of negative numbers', '١٥٤٥ · كاردانو يصادف جذوراً تربيعية لأعداد سالبة', '1545 · Cardano se topa con raíces cuadradas de números negativos', '1545 · Cardano rencontre des racines carrées de nombres négatifs'),
    T('1572 · Bombelli gives rules for calculating with them', '١٥٧٢ · بومبيلي يضع قواعد للحساب بها', '1572 · Bombelli da reglas para calcular con ellas', '1572 · Bombelli donne des règles pour calculer avec elles'),
    T('1799 and 1806 · Wessel and Argand represent complex numbers in a plane', '١٧٩٩ و١٨٠٦ · فيسل وأرغان يمثّلان الأعداد المركبة في المستوى', '1799 y 1806 · Wessel y Argand representan los números complejos en un plano', '1799 et 1806 · Wessel et Argand représentent les nombres complexes dans un plan')
  ],
  'real-analysis': [
    T('14th century · Oresme shows the harmonic series diverges', 'القرن ١٤ · أوريم يبيّن تباعد المتسلسلة التوافقية', 'Siglo XIV · Oresme demuestra que la serie armónica diverge', 'XIVe siècle · Oresme montre que la série harmonique diverge'),
    T('19th century · Cauchy and Weierstrass make limits precise', 'القرن ١٩ · كوشي وفايرشتراس يصوغان النهايات بدقة', 'Siglo XIX · Cauchy y Weierstrass dan precisión a los límites', 'XIXe siècle · Cauchy et Weierstrass rendent les limites précises'),
    T('1872 · Dedekind and Cantor develop constructions of the real numbers', '١٨٧٢ · ديدكند وكانتور يقدّمان طرقاً لبناء الأعداد الحقيقية', '1872 · Dedekind y Cantor desarrollan construcciones de los números reales', '1872 · Dedekind et Cantor construisent les nombres réels')
  ],
  'abstract-algebra': [
    T('Galois · Studies permutations of polynomial roots', 'غالوا · يدرس تبديلات جذور كثيرات الحدود', 'Galois · Estudia las permutaciones de las raíces de polinomios', 'Galois · Étudie les permutations des racines d’un polynôme'),
    T('1918 · Noether links continuous symmetries to conservation laws', '١٩١٨ · نويثر تربط التناظرات المستمرة بقوانين الحفظ', '1918 · Noether vincula las simetrías continuas con leyes de conservación', '1918 · Noether relie symétries continues et lois de conservation')
  ],
  topology: [
    T('1736 · Euler reduces the Königsberg bridges to a graph', '١٧٣٦ · أويلر يحوّل جسور كونيغسبرغ إلى رسم بياني', '1736 · Euler reduce los puentes de Königsberg a un grafo', '1736 · Euler ramène les ponts de Königsberg à un graphe'),
    T('c. 1895 · Poincaré lays foundations for algebraic topology', 'نحو ١٨٩٥ · بوانكاريه يضع أسس الطوبولوجيا الجبرية', 'c. 1895 · Poincaré sienta las bases de la topología algebraica', 'vers 1895 · Poincaré pose les bases de la topologie algébrique'),
    T('2003 · Perelman completes his proof of the Poincaré conjecture', '٢٠٠٣ · بيرلمان يكمل برهان حدسية بوانكاريه', '2003 · Perelman completa su demostración de la conjetura de Poincaré', '2003 · Perelman achève sa preuve de la conjecture de Poincaré')
  ],
  'visual-proofs': [
    T('Zhoubi Suanjing · A square diagram explains a right-triangle rule', 'تشو بي سوان جينغ · رسم مربع يشرح قاعدة للمثلث القائم', 'Zhoubi Suanjing · Un diagrama con cuadrados explica una regla del triángulo rectángulo', 'Zhoubi Suanjing · Un schéma carré explique une règle du triangle rectangle'),
    T('Ancient Greece · Dot patterns represent triangular and square numbers', 'اليونان القديمة · أنماط النقاط تمثّل الأعداد المثلثية والمربعة', 'Antigua Grecia · Patrones de puntos representan números triangulares y cuadrados', 'Grèce antique · Des motifs de points représentent les nombres triangulaires et carrés'),
    T('Roger Nelsen · Collects modern proofs without words', 'روجر نلسن · يجمع براهين حديثة بلا كلمات', 'Roger Nelsen · Reúne demostraciones modernas sin palabras', 'Roger Nelsen · Réunit des preuves sans mots modernes')
  ],
  'waves-signals': [
    T('1822 · Fourier publishes his work on heat flow', '١٨٢٢ · فورييه ينشر عمله عن انتقال الحرارة', '1822 · Fourier publica su trabajo sobre el flujo de calor', '1822 · Fourier publie ses travaux sur la propagation de la chaleur'),
    T('Dirichlet and Riemann · Help clarify when Fourier series work', 'ديريشليه وريمان · يساهمان في تحديد شروط صلاحية متسلسلات فورييه', 'Dirichlet y Riemann · Ayudan a aclarar cuándo funcionan las series de Fourier', 'Dirichlet et Riemann · Aident à préciser quand les séries de Fourier fonctionnent')
  ],
  'game-theory': [
    T('1944 · Von Neumann and Morgenstern publish their game theory book', '١٩٤٤ · فون نيومان ومورغنسترن ينشران كتابهما عن نظرية الألعاب', '1944 · Von Neumann y Morgenstern publican su libro de teoría de juegos', '1944 · Von Neumann et Morgenstern publient leur livre sur la théorie des jeux'),
    T('1950 · Nash defines his equilibrium', '١٩٥٠ · ناش يعرّف مفهوم التوازن', '1950 · Nash define su equilibrio', '1950 · Nash définit son équilibre')
  ],
  'odd-even': [
    T('Elements IX.21–34 · Euclid records rules for odd and even numbers', 'القضايا ٢١–٣٤ من المقالة التاسعة · إقليدس يسجل قواعد الأعداد الفردية والزوجية', 'Elementos IX.21–34 · Euclides registra reglas para números pares e impares', 'Éléments IX.21–34 · Euclide consigne des règles sur les nombres pairs et impairs'),
    T('Example · Join two collections of pairs and every item still has a partner', 'مثال · عند جمع مجموعتين من الأزواج يبقى لكل عنصر شريك', 'Ejemplo · Junta dos colecciones de parejas y cada elemento sigue teniendo pareja', 'Exemple · Réunissez deux collections de paires : chaque objet a toujours un partenaire')
  ],
  'ratio-proportion': [
    T('4th century BCE · Eudoxus develops a theory of proportion', 'القرن ٤ ق.م. · إيدوكسوس يطور نظرية للتناسب', 'Siglo IV a. C. · Eudoxo desarrolla una teoría de la proporción', 'IVe siècle av. J.-C. · Eudoxe élabore une théorie des proportions'),
    T('Elements V · Euclid presents the theory', 'المقالة الخامسة من العناصر · إقليدس يعرض النظرية', 'Elementos V · Euclides expone la teoría', 'Éléments V · Euclide présente la théorie'),
    T('Omar Khayyam · Extends the theory of ratios', 'عمر الخيام · يوسّع نظرية النسب', 'Omar Jayam · Amplía la teoría de las razones', 'Omar Khayyam · Prolonge la théorie des rapports')
  ],
  series: [
    T('Archimedes · Uses a geometric series to find a parabolic area', 'أرخميدس · يستخدم متسلسلة هندسية لإيجاد مساحة قطعة مكافئة', 'Arquímedes · Usa una serie geométrica para hallar un área parabólica', 'Archimède · Utilise une série géométrique pour trouver une aire parabolique'),
    T('14th–16th centuries · Kerala mathematicians find series for π and trig functions', 'القرون ١٤–١٦ · رياضيو كيرالا يجدون متسلسلات للعدد π وللدوال المثلثية', 'Siglos XIV–XVI · Matemáticos de Kerala hallan series para π y las funciones trigonométricas', 'XIVe–XVIe siècles · Les mathématiciens du Kerala trouvent des séries pour π et les fonctions trigonométriques')
  ],
  'radians-degrees': [
    T('Babylonian astronomy · Base-60 arithmetic underlies the 360-degree circle', 'الفلك البابلي · الحساب الستيني وراء تقسيم الدائرة إلى ٣٦٠ درجة', 'Astronomía babilónica · La aritmética en base 60 está en el origen del círculo de 360 grados', 'Astronomie babylonienne · Le calcul en base 60 est à l’origine du cercle de 360 degrés'),
    T('Early 18th century · Cotes measures angles using arc length', 'أوائل القرن ١٨ · كوتس يقيس الزوايا بطول القوس', 'Principios del siglo XVIII · Cotes mide ángulos con la longitud del arco', 'Début du XVIIIe siècle · Cotes mesure les angles par la longueur d’arc'),
    T('1873 · The word “radian” appears in print', '١٨٧٣ · ظهور كلمة «راديان» في الطباعة', '1873 · La palabra «radián» aparece impresa', '1873 · Le mot « radian » apparaît à l’écrit')
  ],
  'newton-method': [
    T('Ancient Babylon · The square-root case is already known', 'بابل القديمة · طريقة حساب الجذر التربيعي معروفة', 'Antigua Babilonia · Ya se conoce el caso de la raíz cuadrada', 'Babylone antique · Le cas de la racine carrée est déjà connu'),
    T('c. 1669 · Newton describes a method for polynomial roots', 'نحو ١٦٦٩ · نيوتن يصف طريقة لإيجاد جذور كثيرات الحدود', 'c. 1669 · Newton describe un método para raíces de polinomios', 'vers 1669 · Newton décrit une méthode pour les racines de polynômes'),
    T('1690 · Raphson publishes a simpler iterative form', '١٦٩٠ · رافسون ينشر صيغة تكرارية أبسط', '1690 · Raphson publica una forma iterativa más sencilla', '1690 · Raphson publie une forme itérative plus simple')
  ],
  'numerical-integration': [
    T('1615 · Kepler uses a related rule to estimate barrel volumes', '١٦١٥ · كبلر يستخدم قاعدة مشابهة لتقدير أحجام البراميل', '1615 · Kepler usa una regla relacionada para estimar volúmenes de barriles', '1615 · Kepler utilise une règle voisine pour estimer le volume de tonneaux'),
    T('1743 · Simpson popularises the rule now named after him', '١٧٤٣ · سمبسون ينشر القاعدة التي تحمل اسمه اليوم', '1743 · Simpson populariza la regla que hoy lleva su nombre', '1743 · Simpson popularise la règle qui porte aujourd’hui son nom')
  ],
  'euler-method': [
    T('1768 · Euler describes a step-by-step approximation', '١٧٦٨ · أويلر يصف طريقة تقريب خطوة بخطوة', '1768 · Euler describe una aproximación paso a paso', '1768 · Euler décrit une approximation pas à pas'),
    T('Later methods · Runge–Kutta refines the idea using multiple slopes', 'طرق لاحقة · طرق رونغه–كوتا تطور الفكرة باستعمال عدة ميول', 'Métodos posteriores · Runge–Kutta refina la idea con varias pendientes', 'Méthodes ultérieures · Runge-Kutta affine l’idée avec plusieurs pentes')
  ],
  'unit-conversion': [
    T('1790s · France introduces the decimal metric system', 'تسعينيات القرن ١٨ · فرنسا تعتمد النظام المتري العشري', 'Década de 1790 · Francia introduce el sistema métrico decimal', 'Années 1790 · La France introduit le système métrique décimal'),
    T('1983 · The metre is defined via the speed of light', '١٩٨٣ · تعريف المتر باستخدام سرعة الضوء', '1983 · El metro se define mediante la velocidad de la luz', '1983 · Le mètre est défini par la vitesse de la lumière'),
    T('2019 · The kilogram is defined via the Planck constant', '٢٠١٩ · تعريف الكيلوغرام باستخدام ثابت بلانك', '2019 · El kilogramo se define mediante la constante de Planck', '2019 · Le kilogramme est défini par la constante de Planck')
  ],
  'bits-bytes': [
    T('1948 · Shannon uses “bit”, crediting Tukey', '١٩٤٨ · شانون يستعمل كلمة «بت» وينسبها إلى توكي', '1948 · Shannon usa «bit» y atribuye el término a Tukey', '1948 · Shannon utilise le mot « bit », en l’attribuant à Tukey'),
    T('1956 · Buchholz coins “byte” at IBM', '١٩٥٦ · بوخهولتس يصوغ كلمة «بايت» في آي بي إم', '1956 · Buchholz acuña «byte» en IBM', '1956 · Buchholz crée le mot « byte » chez IBM'),
    T('1998 · The IEC introduces prefixes such as kibi and mebi', '١٩٩٨ · اللجنة الكهروتقنية الدولية تقدم بادئات مثل كيبي وميبي', '1998 · La IEC introduce prefijos como kibi y mebi', '1998 · La CEI introduit des préfixes comme kibi et mébi')
  ],
  'absolute-value': [
    T('1841 · Weierstrass introduces the vertical-bar notation', '١٨٤١ · فايرشتراس يقدم رمز الخطين العموديين', '1841 · Weierstrass introduce la notación de barras verticales', '1841 · Weierstrass introduit la notation avec barres verticales'),
    T('Example · Both −4 and 4 are four units from zero', 'مثال · يبعد كل من −٤ و٤ أربع وحدات عن الصفر', 'Ejemplo · Tanto −4 como 4 están a cuatro unidades del cero', 'Exemple · −4 et 4 sont tous deux à quatre unités de zéro')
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
        'مسألة بوانكاريه للأجسام الثلاثة. يوضّح السهمان اتجاه جذب الجسمين A وB للجسم الصغير C عند لحظة واحدة. ومع حركة الأجسام، يتغيّر اتجاه كل قوة وشدّتها.', 'El planteamiento de los tres cuerpos de Poincaré. Las flechas muestran la atracción de A y B sobre el cuerpo pequeño C en un instante. A medida que los cuerpos se mueven, cambian la dirección y la intensidad de ambas atracciones.', 'Le problème des trois corps de Poincaré. Les flèches montrent l’attraction de A et de B sur le petit corps C à un instant. Quand les corps se déplacent, la direction et l’intensité des deux attractions changent.')
    },
    {
      get drawing() { return `<path class="history-axis" d="M27 14 V111 H247 M27 63 H247 M27 111 V115 M137 111 V115 M247 111 V115"/>
        <text x="13" y="20" font-size="12">x</text>
        <text x="27" y="125" font-size="11">0</text><text x="137" y="125" font-size="11">16</text>
        <text x="247" y="125" font-size="11">32</text><text x="137" y="135" font-size="10">t</text>
        <path class="history-trajectory" d="${lorenzHistoryPath(1)}"/>
        <path class="history-trajectory history-trajectory-alt" d="${lorenzHistoryPath(1.0001)}"/>`; },
      caption: T('Numerical illustration of the 1963 model. The solid and dashed lines show the same variable x over time t. They start at 1 and 1.0001 with the other variables equal. The lines nearly overlap at first; by about t = 26, one is positive and the other negative.',
        'محاكاة عددية لنموذج ١٩٦٣. يبيّن الخط المتصل والخط المتقطّع تغيّر المتغيّر نفسه x مع الزمن t. تبدأ قيمة x من 1 في المحاكاة الأولى ومن 1.0001 في الثانية، وتبدأ بقية المتغيّرات بالقيم نفسها. يكاد الخطّان يتطابقان في البداية، لكن قرب t = 26 تكون إحدى القيمتين موجبة والأخرى سالبة.', 'Ilustración numérica del modelo de 1963. Las líneas continua y discontinua muestran la misma variable x a lo largo del tiempo t. Empiezan en 1 y 1.0001, con las demás variables iguales. Al principio casi coinciden; hacia t = 26, una es positiva y la otra negativa.', 'Illustration numérique du modèle de 1963. Les lignes pleine et pointillée montrent la même variable x au cours du temps t. Elles partent de 1 et 1.0001, les autres variables étant égales. Au début, elles se superposent presque ; vers t = 26, l’une est positive et l’autre négative.')
    }
  ],
  fractions: {
    drawing: `<rect x="20" y="39" width="220" height="42" rx="2"/>
      <path class="history-shade" d="M20 39 H185 V81 H20 Z"/>
      <path d="M130 39 V81 M185 39 V81"/>
      <text x="75" y="60">½</text><text x="157.5" y="60">¼</text>
      <text x="130" y="110">¾ = ½ + ¼</text>`,
    caption: T('Dividing a whole into a half and two quarters shows how ¾ can be written as the sum of two distinct unit fractions.',
      'يبيّن تقسيم الواحد إلى نصف وربعين كيف يمكن كتابة ثلاثة أرباع كمجموع كسرَي وحدة مختلفين.', 'Dividir un entero en una mitad y dos cuartos muestra cómo ¾ se puede escribir como suma de dos fracciones unitarias distintas.', 'Partager un tout en un demi et deux quarts montre comment écrire ¾ comme la somme de deux fractions unitaires distinctes.')
  },
  'factoring-quadratics': {
    drawing: `<rect x="74" y="10" width="120" height="120"/>
      <path class="history-shade" d="M156 92 H194 V130 H156 Z"/>
      <path d="M156 10 V130 M74 92 H194"/>
      <text x="115" y="51">x²</text><text x="175" y="51">5x</text>
      <text x="115" y="111">5x</text><text x="175" y="111">25</text>`,
    caption: T('Completing the square. Add a 5 by 5 corner to the area $x²+10x$ to form a square of area $(x+5)²$. The drawing uses modern notation.',
      'إكمال المربع. أضف مربعاً ضلعه ٥ إلى المساحة $x²+10x$ لتحصل على مربع مساحته $(x+5)²$. يستخدم الرسم الرموز الحديثة.', 'Completar el cuadrado. Añade una esquina de 5 por 5 al área $x²+10x$ para formar un cuadrado de área $(x+5)²$. El dibujo usa notación moderna.', 'Compléter le carré. Ajoutez un coin de 5 sur 5 à l’aire $x²+10x$ pour former un carré d’aire $(x+5)²$. Le dessin utilise la notation moderne.')
  },
  'graph-theory': {
    drawing: `<path d="M55 24 Q35 40 55 70 Q35 100 55 116 M55 24 Q75 40 55 70 Q75 100 55 116 M55 24 L205 70 L55 116 M55 70 H205"/>
      <circle cx="55" cy="24" r="14"/><circle cx="55" cy="70" r="14"/>
      <circle cx="55" cy="116" r="14"/><circle cx="205" cy="70" r="14"/>
      <text x="55" y="24">3</text><text x="55" y="70">5</text>
      <text x="55" y="116">3</text><text x="205" y="70">3</text>`,
    caption: T('Euler’s graph. All four land areas touch an odd number of bridges (3, 3, 3 and 5). In a walk that uses each bridge exactly once, only the starting and ending areas can have odd degrees.',
      'رسم أويلر البياني. تتصل كل منطقة من المناطق الأربع بعدد فردي من الجسور (٣ و٣ و٣ و٥). إذا مر المسار بكل جسر مرة واحدة، فلا يمكن أن تكون الدرجة فردية إلا عند البداية والنهاية.', 'El grafo de Euler. Las cuatro zonas de tierra tocan un número impar de puentes (3, 3, 3 y 5). En un paseo que use cada puente exactamente una vez, solo las zonas inicial y final pueden tener grado impar.', 'Le graphe d’Euler. Chacune des quatre zones de terre touche un nombre impair de ponts (3, 3, 3 et 5). Dans une promenade qui emprunte chaque pont exactement une fois, seules les zones de départ et d’arrivée peuvent avoir un degré impair.')
  }
};

function historyVisualHTML(slug) {
  const milestones = HISTORICAL_MILESTONES[slug];
  const diagrams = [HISTORY_DIAGRAMS[slug]].flat().filter(Boolean);
  const timeline = milestones ? `<ol class="history-milestones" aria-label="${esc(L(T('Historical milestones', 'محطات تاريخية', 'Hitos históricos', 'Étapes historiques')))}" role="list">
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
    title: T('The name that became “algorithm”', 'الرجل الذي صار اسمه «خوارزمية»', 'El nombre que se convirtió en «algoritmo»', 'Le nom devenu « algorithme »'),
    context: T('Al-Khwarizmi · Baghdad, ninth century', 'الخوارزمي · بغداد، القرن التاسع', 'Al-Juarismi · Bagdad, siglo IX', 'Al-Khwarizmi · Bagdad, neuvième siècle'),
    story: T('Al-Khwarizmi wrote a book of practical algebra for problems such as trade and inheritance. The word algebra comes from al-jabr in its title. The Latin form of his name, Algoritmi, eventually gave us the word algorithm.', 'ألّف الخوارزمي كتابًا في الجبر لمعالجة مسائل عملية مثل التجارة والمواريث. ومن كلمة «الجبر» في عنوانه جاءت كلمة algebra، ومن الصيغة اللاتينية لاسمه Algoritmi جاءت كلمة algorithm.', 'Al-Juarismi escribió un libro de álgebra práctica para problemas como el comercio y las herencias. La palabra álgebra viene de al-jabr, que aparece en su título. La forma latina de su nombre, Algoritmi, acabó dándonos la palabra algoritmo.', 'Al-Khwarizmi écrivit un livre d’algèbre pratique pour des problèmes de commerce et d’héritage, entre autres. Le mot algèbre vient d’al-jabr, dans son titre. La forme latine de son nom, Algoritmi, a fini par donner le mot algorithme.'),
    math: T('Restore a subtracted quantity on both sides: add 3 to both sides of $x−3=5$ to get $x=8$.', 'نزيل الطرح بإضافة المطروح إلى طرفي المعادلة. فإذا أضفنا ٣ إلى طرفي $x−3=5$ حصلنا على $x=8$.', 'Restaura en ambos lados una cantidad restada: suma 3 a los dos lados de $x−3=5$ para obtener $x=8$.', 'Restaurer une quantité soustraite des deux côtés : ajoutez 3 aux deux membres de $x−3=5$ pour obtenir $x=8$.')
  },
  {
    evidence: 'disputed', lesson: 'integration', source: 'MacTutor',
    title: T('The scholar who supposedly feigned madness', 'العالم الذي قيل إنه تظاهر بالجنون', 'El sabio que supuestamente fingió estar loco', 'Le savant qui aurait simulé la folie'),
    context: T('Ibn al-Haytham · Cairo, early eleventh century', 'ابن الهيثم · القاهرة، أوائل القرن الحادي عشر', 'Ibn al-Haytham · El Cairo, principios del siglo XI', 'Ibn al-Haytham · Le Caire, début du onzième siècle'),
    story: T('Later biographers say Ibn al-Haytham proposed regulating the Nile and then admitted his plan would fail. Some versions say he feigned madness to escape punishment. The accounts differ; his seven-book work on optics survives.', 'تروي كتب التراجم أن ابن الهيثم اقترح تنظيم جريان النيل ثم أقرّ بأن خطته لن تنجح. وتقول بعض الروايات إنه تظاهر بالجنون خشية العقاب. تختلف التفاصيل، وقد بقي كتابه «المناظر» بأجزائه السبعة.', 'Biógrafos posteriores cuentan que Ibn al-Haytham propuso regular el Nilo y luego admitió que su plan fracasaría. Algunas versiones dicen que fingió estar loco para evitar el castigo. Los relatos difieren; su obra de óptica en siete libros se conserva.', 'Des biographes ultérieurs racontent qu’Ibn al-Haytham proposa de régulariser le Nil, puis reconnut que son projet échouerait. Selon certaines versions, il simula la folie pour échapper à une punition. Les récits diffèrent ; son ouvrage d’optique en sept livres nous est parvenu.'),
    math: T('He used sums of fourth powers to find a volume. Adding many thin slices is also a way to understand integration.', 'استعمل مجموع القوى الرابعة لحساب حجم. وجمع أحجام شرائح رقيقة طريقة لفهم فكرة التكامل.', 'Usó sumas de cuartas potencias para hallar un volumen. Sumar muchas rebanadas finas es también una forma de entender la integración.', 'Il utilisa des sommes de puissances quatrièmes pour trouver un volume. Additionner beaucoup de tranches minces est aussi une façon de comprendre l’intégration.')
  },
  {
    evidence: 'disputed', lesson: 'right-triangle-ratios', source: 'MacTutor · The History of Cartography',
    title: T('Measuring Earth from a mountain', 'قياس الأرض من فوق جبل', 'Medir la Tierra desde una montaña', 'Mesurer la Terre depuis une montagne'),
    context: T('Al-Biruni · eleventh century', 'البيروني · القرن الحادي عشر', 'Al-Biruni · siglo XI', 'Al-Biruni · onzième siècle'),
    story: T('Al-Biruni described how to estimate Earth’s radius from a mountain’s height and the dip of the horizon. The geometry is sound, but the precision of his reported result is debated because the length unit and atmospheric refraction are uncertain.', 'شرح البيروني كيف نقدّر نصف قطر الأرض من ارتفاع جبل وزاوية انخفاض الأفق من قمّته. الطريقة الهندسية صحيحة، وتبقى دقّة النتيجة التاريخية محل نقاش بسبب وحدة القياس وانكسار الضوء قرب الأفق.', 'Al-Biruni describió cómo estimar el radio de la Tierra a partir de la altura de una montaña y la depresión del horizonte. La geometría es correcta, pero se discute la precisión del resultado que dio, porque no se conocen con certeza la unidad de longitud ni la refracción atmosférica.', 'Al-Biruni décrivit comment estimer le rayon de la Terre à partir de la hauteur d’une montagne et de l’abaissement de l’horizon. La géométrie est juste, mais on débat de la précision de son résultat, car l’unité de longueur et la réfraction atmosphérique sont incertaines.'),
    math: T('With mountain height $h$ and horizon dip $d$, the idealised right triangle gives $R = [[h cos d|1−cos d]]$.', 'إذا كان ارتفاع الجبل $h$ وزاوية انخفاض الأفق $d$، فإن المثلث القائم في النموذج المثالي يعطي $R = [[h cos d|1−cos d]]$.', 'Con altura de la montaña $h$ y depresión del horizonte $d$, el triángulo rectángulo idealizado da $R = [[h cos d|1−cos d]]$.', 'Avec la hauteur de la montagne $h$ et l’abaissement de l’horizon $d$, le triangle rectangle idéalisé donne $R = [[h cos d|1−cos d]]$.')
  },
  {
    evidence: 'legend', lesson: 'area-volume', source: 'Vitruvius · New York University',
    title: T('“Eureka!” and the king’s crown', '«وجدتها!» وتاج الملك', '«¡Eureka!» y la corona del rey', '« Eurêka ! » et la couronne du roi'),
    context: T('Archimedes · Syracuse, third century BCE', 'أرخميدس · سرقوسة، القرن الثالث قبل الميلاد', 'Arquímedes · Siracusa, siglo III a. C.', 'Archimède · Syracuse, troisième siècle av. J.-C.'),
    story: T('Vitruvius, writing roughly two centuries later, says that Archimedes noticed the water rise in a bath and found a way to test whether a crown contained silver. A water-level test would have been difficult to measure accurately. A submerged balance is a plausible alternative.', 'روى فيتروفيوس بعد نحو قرنين أن أرخميدس لاحظ ارتفاع الماء في الحمّام فاهتدى إلى طريقة لفحص تاج يُشتبه في خلط ذهبه بالفضة. وكان من الصعب قياس الفرق الصغير في مستوى الماء بدقة. ومن الطرق الممكنة مقارنة التاج والذهب بميزان تحت الماء.', 'Vitruvio, que escribió unos dos siglos después, cuenta que Arquímedes notó cómo subía el agua en una bañera y halló una forma de comprobar si una corona contenía plata. Medir con precisión el nivel del agua habría sido difícil. Una balanza sumergida es una alternativa verosímil.', 'Vitruve, qui écrit environ deux siècles plus tard, raconte qu’Archimède remarqua que l’eau montait dans son bain et trouva ainsi comment vérifier si une couronne contenait de l’argent. Il aurait été difficile de mesurer précisément le niveau de l’eau. Une balance plongée dans l’eau est une autre possibilité plausible.'),
    math: T('Density is mass divided by volume. At the same mass, silver occupies more space than gold.', 'الكثافة هي الكتلة مقسومة على الحجم. وعند تساوي الكتلة تشغل الفضة حجمًا أكبر من الذهب.', 'La densidad es la masa dividida entre el volumen. Con la misma masa, la plata ocupa más espacio que el oro.', 'La densité est la masse divisée par le volume. À masse égale, l’argent occupe plus de place que l’or.')
  },
  {
    evidence: 'legend', lesson: 'proof-techniques', source: 'Proclus · MacTutor',
    title: T('No royal road to geometry', 'لا طريق ملكيًا إلى الهندسة', 'No hay camino real hacia la geometría', 'Pas de voie royale vers la géométrie'),
    context: T('Euclid · Alexandria, around 300 BCE', 'إقليدس · الإسكندرية، نحو ٣٠٠ ق.م.', 'Euclides · Alejandría, hacia el 300 a. C.', 'Euclide · Alexandrie, vers 300 av. J.-C.'),
    story: T('According to Proclus, King Ptolemy asked for a shorter way to learn geometry than Euclid’s Elements. Euclid is said to have answered that there is no royal road. Proclus lived centuries later, so the exchange cannot be verified.', 'يروي بروكلس أن الملك بطليموس سأل إقليدس عن طريق أقصر لتعلّم الهندسة من كتاب «العناصر»، فأجابه بأنه لا طريق ملكيًا إليها. عاش بروكلس بعد إقليدس بقرون، فلا يمكن التحقق من الحوار.', 'Según Proclo, el rey Ptolomeo pidió un camino más corto para aprender geometría que los Elementos de Euclides. Se dice que Euclides respondió que no hay camino real. Proclo vivió siglos después, así que el diálogo no se puede verificar.', 'Selon Proclus, le roi Ptolémée demanda s’il existait un chemin plus court que les Éléments d’Euclide pour apprendre la géométrie. Euclide aurait répondu qu’il n’y a pas de voie royale. Proclus vécut des siècles plus tard : l’échange ne peut donc pas être vérifié.'),
    math: T('In the Elements, results follow from definitions, postulates and earlier results. Each step has a reason.', 'في «العناصر»، تُبنى النتائج على التعريفات والمسلّمات والنتائج السابقة. ولكل خطوة في البرهان سبب.', 'En los Elementos, los resultados se siguen de definiciones, postulados y resultados anteriores. Cada paso tiene una razón.', 'Dans les Éléments, les résultats découlent de définitions, de postulats et de résultats antérieurs. Chaque étape a sa raison.')
  },
  {
    evidence: 'documented', lesson: 'derivatives', source: 'William Stukeley · Linda Hall Library',
    title: T('What did Newton say about the apple?', 'ما حقيقة قصة التفاحة؟', '¿Qué dijo Newton sobre la manzana?', 'Qu’a dit Newton à propos de la pomme ?'),
    context: T('Isaac Newton · England, 1643–1727', 'إسحاق نيوتن · إنجلترا، ١٦٤٣–١٧٢٧', 'Isaac Newton · Inglaterra, 1643–1727', 'Isaac Newton · Angleterre, 1643–1727'),
    story: T('William Stukeley recorded a 1726 conversation in which Newton recalled wondering why an apple falls toward Earth. His account says nothing about an apple hitting Newton’s head. Turning the question into a theory took years.', 'دوّن وليم ستوكلي حديثًا جرى عام ١٧٢٦، تذكّر فيه نيوتن كيف تساءل عن سبب سقوط التفاحة نحو الأرض. لا تقول الرواية إن التفاحة أصابت رأسه. واستغرق تحويل السؤال إلى نظرية سنوات من العمل.', 'William Stukeley anotó una conversación de 1726 en la que Newton recordaba haberse preguntado por qué una manzana cae hacia la Tierra. Su relato no dice que ninguna manzana golpeara a Newton en la cabeza. Convertir la pregunta en una teoría llevó años.', 'William Stukeley consigna une conversation de 1726 où Newton se rappelait s’être demandé pourquoi une pomme tombe vers la Terre. Son récit ne dit rien d’une pomme tombée sur la tête de Newton. Il fallut des années pour faire de la question une théorie.'),
    math: T('The derivative of the apple’s position gives its velocity at a particular instant.', 'تعطي مشتقة موضع التفاحة سرعتها عند لحظة معيّنة.', 'La derivada de la posición de la manzana da su velocidad en un instante concreto.', 'La dérivée de la position de la pomme donne sa vitesse à un instant précis.')
  },
  {
    evidence: 'documented', lesson: 'prime-numbers', source: 'MacTutor',
    title: T('The mysterious Monsieur LeBlanc', 'السيد لوبلان الغامض', 'El misterioso Monsieur LeBlanc', 'Le mystérieux Monsieur LeBlanc'),
    bio: T('Sophie Germain (1776–1831) was born in Paris and taught herself mathematics. She corresponded with Lagrange and Gauss and won the French Academy’s prize for work on elasticity in 1816.', 'وُلدت صوفي جيرمان (١٧٧٦–١٨٣١) في باريس وتعلّمت الرياضيات بنفسها. راسلت لاغرانج وغاوس، وفازت عام ١٨١٦ بجائزة الأكاديمية الفرنسية عن عملها في المرونة.', 'Sophie Germain (1776–1831) nació en París y aprendió matemáticas por su cuenta. Mantuvo correspondencia con Lagrange y Gauss y ganó en 1816 el premio de la Academia Francesa por su trabajo sobre la elasticidad.', 'Sophie Germain (1776–1831) naquit à Paris et apprit seule les mathématiques. Elle correspondit avec Lagrange et Gauss et remporta en 1816 le prix de l’Académie des sciences pour ses travaux sur l’élasticité.'),
    context: T('Sophie Germain · France, 1776–1831', 'صوفي جيرمان · فرنسا، ١٧٧٦–١٨٣١', 'Sophie Germain · Francia, 1776–1831', 'Sophie Germain · France, 1776–1831'),
    story: T('Denied the same educational opportunities as men, Sophie Germain studied independently and corresponded with mathematicians under the name LeBlanc. She contributed to the study of Fermat’s Last Theorem and won a French Academy prize for work on vibrating elastic surfaces.', 'درست صوفي جيرمان الرياضيات بنفسها بعدما حُرمت من فرص التعليم المتاحة للرجال، وراسلت علماء الرياضيات باسم «لوبلان». ساهمت في دراسة مبرهنة فيرما الأخيرة وفازت بجائزة الأكاديمية الفرنسية عن عملها في اهتزاز السطوح المرنة.', 'Sin las mismas oportunidades de estudio que los hombres, Sophie Germain estudió por su cuenta y se escribió con matemáticos bajo el nombre de LeBlanc. Contribuyó al estudio del último teorema de Fermat y ganó un premio de la Academia Francesa por su trabajo sobre superficies elásticas vibrantes.', 'Privée des possibilités d’études offertes aux hommes, Sophie Germain étudia seule et correspondit avec des mathématiciens sous le nom de LeBlanc. Elle contribua à l’étude du dernier théorème de Fermat et remporta un prix de l’Académie des sciences pour ses travaux sur les surfaces élastiques vibrantes.'),
    math: T('A prime $p$ is a Sophie Germain prime if $2p+1$ is also prime. For $p=11$, the second prime is 23.', 'يُسمّى العدد الأولي $p$ أوليًا من نوع صوفي جيرمان إذا كان $2p+1$ أوليًا أيضًا. والعدد ١١ مثال على ذلك، لأن ٢٣ أولي.', 'Un primo $p$ es primo de Sophie Germain si $2p+1$ también es primo. Para $p=11$, el segundo primo es 23.', 'Un nombre premier $p$ est un nombre premier de Sophie Germain si $2p+1$ est aussi premier. Pour $p=11$, le second nombre premier est 23.')
  },
  {
    evidence: 'documented', lesson: 'series', source: 'MacTutor · MathWorld',
    title: T('A letter from Madras and taxi 1729', 'رسالة من مدراس وسيارة الأجرة ١٧٢٩', 'Una carta desde Madrás y el taxi 1729', 'Une lettre de Madras et le taxi 1729'),
    context: T('Srinivasa Ramanujan · India, 1887–1920', 'سرينيفاسا رامانوجان · الهند، ١٨٨٧–١٩٢٠', 'Srinivasa Ramanujan · India, 1887–1920', 'Srinivasa Ramanujan · Inde, 1887–1920'),
    story: T('Ramanujan sent Hardy a letter full of formulas in 1913 and went to Cambridge the next year. Hardy later recalled calling his taxi number, 1729, uninteresting. Ramanujan recognised it as the smallest number expressible as a sum of two positive cubes in two different ways.', 'أرسل رامانوجان إلى هاردي رسالة مليئة بالصيغ سنة ١٩١٣، وسافر إلى كامبريدج في العام التالي. وتذكّر هاردي أنه وصف رقم سيارة أجرته، ١٧٢٩، بالعدد الممل. فعرفه رامانوجان على أنه أصغر عدد يمكن كتابته مجموع مكعّبين موجبين بطريقتين مختلفتين.', 'Ramanujan envió a Hardy una carta llena de fórmulas en 1913 y viajó a Cambridge al año siguiente. Hardy recordó más tarde que había calificado de poco interesante el número de su taxi, 1729. Ramanujan reconoció que es el menor número que se puede expresar como suma de dos cubos positivos de dos formas distintas.', 'En 1913, Ramanujan envoya à Hardy une lettre pleine de formules, et partit pour Cambridge l’année suivante. Hardy raconta plus tard avoir jugé inintéressant le numéro de son taxi, 1729. Ramanujan y reconnut le plus petit nombre qui s’écrit de deux façons différentes comme somme de deux cubes positifs.'),
    math: T('Check the two sums: $1³+12³=1729$ and $9³+10³=1729$.', 'تحقّق من المجموعين: $1³+12³=1729$ و$9³+10³=1729$.', 'Comprueba las dos sumas: $1³+12³=1729$ y $9³+10³=1729$.', 'Vérifiez les deux sommes : $1³+12³=1729$ et $9³+10³=1729$.')
  },
  {
    evidence: 'documented', lesson: 'numerical-methods', source: 'NASA',
    title: T('The astronaut who asked for a second calculation', 'رائد الفضاء الذي طلب مراجعة الحسابات', 'El astronauta que pidió un segundo cálculo', 'L’astronaute qui demanda un second calcul'),
    context: T('Katherine Johnson · United States, 1918–2020', 'كاثرين جونسون · الولايات المتحدة، ١٩١٨–٢٠٢٠', 'Katherine Johnson · Estados Unidos, 1918–2020', 'Katherine Johnson · États-Unis, 1918–2020'),
    story: T('Before his 1962 orbital flight, John Glenn asked Katherine Johnson to check the electronic computer’s trajectories using her own desk calculator. Johnson had joined NASA’s predecessor in 1953 and later received the Presidential Medal of Freedom in 2015.', 'قبل رحلته المدارية عام ١٩٦٢، طلب جون غلين من كاثرين جونسون مراجعة حسابات مسار الرحلة التي أنتجها الحاسوب الإلكتروني باستخدام آلتها الحاسبة المكتبية. بدأت عملها في الهيئة التي سبقت ناسا عام ١٩٥٣، ونالت وسام الحرية الرئاسي عام ٢٠١٥.', 'Antes de su vuelo orbital de 1962, John Glenn pidió que Katherine Johnson comprobara con su calculadora de escritorio las trayectorias de la computadora electrónica. Johnson había ingresado en 1953 en la agencia predecesora de la NASA y recibió la Medalla Presidencial de la Libertad en 2015.', 'Avant son vol orbital de 1962, John Glenn demanda à Katherine Johnson de vérifier avec sa propre calculatrice de bureau les trajectoires calculées par l’ordinateur. Johnson avait rejoint en 1953 l’organisme qui précéda la NASA et reçut plus tard, en 2015, la médaille présidentielle de la Liberté.'),
    math: T('A second, independent calculation can help check an important numerical result.', 'طريقة حساب ثانية ومستقلة تساعد على التحقّق من نتيجة عددية مهمة.', 'Un segundo cálculo independiente puede ayudar a comprobar un resultado numérico importante.', 'Un second calcul indépendant peut aider à vérifier un résultat numérique important.')
  },
  {
    evidence: 'documented', lesson: 'topology', source: 'Quanta Magazine · International Mathematical Union',
    title: T('“Mommy is painting again!”', '«أمي ترسم من جديد!»', '«¡Mamá está pintando otra vez!»', '« Maman peint encore ! »'),
    context: T('Maryam Mirzakhani · Iran and the United States, 1977–2017', 'مريم ميرزاخاني · إيران والولايات المتحدة، ١٩٧٧–٢٠١٧', 'Maryam Mirzakhani · Irán y Estados Unidos, 1977–2017', 'Maryam Mirzakhani · Iran et États-Unis, 1977–2017'),
    story: T('Mirzakhani loved stories as a child and once imagined becoming a writer. She later thought through hard geometry problems by covering large sheets of paper with drawings. Her young daughter described this work as painting.', 'أحبّت ميرزاخاني القصص في طفولتها وفكّرت في أن تصبح كاتبة. وعندما عملت على مسائل هندسية صعبة، كانت تفكّر فيها وهي تملأ أوراقًا كبيرة بالرسوم. وكانت ابنتها الصغيرة تصف هذا العمل بأنه رسم.', 'De niña, a Mirzakhani le encantaban los cuentos y llegó a imaginarse escritora. Más tarde pensaba los problemas difíciles de geometría cubriendo de dibujos grandes hojas de papel. Su hija pequeña decía que ese trabajo era pintar.', 'Enfant, Mirzakhani adorait les histoires et s’imaginait un jour écrivaine. Plus tard, elle réfléchissait à des problèmes difficiles de géométrie en couvrant de dessins de grandes feuilles de papier. Sa petite fille disait qu’elle peignait.'),
    math: T('Drawing a surface and tracing several closed paths on it can reveal which properties depend on the surface’s shape.', 'رسم سطح وتتبّع عدة مسارات مغلقة عليه يساعدان على ملاحظة الخصائص التي تعتمد على شكل السطح.', 'Dibujar una superficie y trazar en ella varios caminos cerrados puede revelar qué propiedades dependen de la forma de la superficie.', 'Dessiner une surface et y tracer plusieurs chemins fermés peut révéler quelles propriétés dépendent de la forme de la surface.')
  },
  {
    evidence: 'documented', lesson: 'place-value', source: 'MacTutor',
    title: T('The long journey of zero', 'رحلة الصفر الطويلة', 'El largo viaje del cero', 'Le long voyage du zéro'),
    context: T('Babylonia, India, Baghdad and Italy', 'بابل والهند وبغداد وإيطاليا', 'Babilonia, India, Bagdad e Italia', 'Babylonie, Inde, Bagdad et Italie'),
    story: T('Babylonian scribes came to use a mark for an empty place. In 628 Brahmagupta gave rules for zero as a number, although his rule for dividing zero by zero does not hold. The Arabic word ṣifr passed into medieval Latin and eventually gave rise to the English words zero and cipher.', 'استخدم كتبة بابل علامة للمنزلة الفارغة. وفي عام ٦٢٨ وضع براهماغوبتا قواعد للصفر بوصفه عددًا، مع أن قاعدته لقسمة الصفر على صفر غير صحيحة. وانتقلت كلمة «صفر» العربية إلى اللاتينية في العصور الوسطى، ومنها جاءت كلمتا zero وcipher في الإنجليزية.', 'Los escribas babilonios llegaron a usar una marca para un lugar vacío. En 628, Brahmagupta dio reglas para el cero como número, aunque su regla para dividir cero entre cero no es válida. La palabra árabe ṣifr pasó al latín medieval y con el tiempo dio origen a las palabras españolas cero y cifra.', 'Les scribes babyloniens finirent par utiliser une marque pour une place vide. En 628, Brahmagupta donna des règles pour le nombre zéro, même si sa règle pour diviser zéro par zéro n’est pas valable. Le mot arabe ṣifr passa dans le latin médiéval et finit par donner les mots français zéro et chiffre.'),
    math: T('The zero in 205 holds the tens place. Removing it gives 25, a different number.', 'يحفظ الصفر في ٢٠٥ منزلة العشرات. إذا حذفناه نحصل على العدد ٢٥، وهو عدد مختلف.', 'El cero de 205 ocupa el lugar de las decenas. Si se quita, queda 25, un número distinto.', 'Dans 205, le zéro tient la place des dizaines. Si on l’enlève, on obtient 25, un nombre différent.')
  },
  {
    evidence: 'disputed', lesson: 'expressions-identities', source: 'MacTutor · Florian Cajori',
    title: T('Why do we call the unknown x?', 'لماذا نسمّي المجهول x؟', '¿Por qué llamamos x a la incógnita?', 'Pourquoi appelle-t-on l’inconnue x ?'),
    context: T('René Descartes · 1637', 'رينيه ديكارت · ١٦٣٧', 'René Descartes · 1637', 'René Descartes · 1637'),
    story: T('Arabic algebraists did call the unknown a “thing”. A popular story connects that word to x, but the historical evidence does not establish the connection. We can document Descartes’s use of x, y and z for unknowns in 1637.', 'سمّى علماء الجبر الذين كتبوا بالعربية المجهول «شيئًا». تربط رواية شائعة هذه الكلمة بالحرف x، لكن الأدلة التاريخية لا تثبت الصلة. والثابت أن ديكارت استخدم x وy وz للمجاهيل عام ١٦٣٧.', 'Los algebristas árabes sí llamaban «cosa» a la incógnita. Una historia popular relaciona esa palabra con la x, pero las pruebas históricas no confirman la conexión. Sí está documentado que Descartes usó x, y, z para las incógnitas en 1637.', 'Les algébristes de langue arabe appelaient bien l’inconnue une « chose ». Une histoire populaire relie ce mot à x, mais les preuves historiques n’établissent pas ce lien. On peut documenter l’emploi de x, y et z pour les inconnues chez Descartes en 1637.'),
    math: T('The letter can change: $x+2=5$ and $s+2=5$ both have solution 3.', 'يمكن تغيير الحرف دون أن يتغيّر الحل: حل $x+2=5$ وحل $s+2=5$ كلاهما ٣.', 'La letra puede cambiar: $x+2=5$ y $s+2=5$ tienen ambas la solución 3.', 'La lettre peut changer : $x+2=5$ et $s+2=5$ ont toutes deux pour solution 3.')
  },
  {
    evidence: 'documented', lesson: 'linear-equations', source: 'MAA Convergence',
    title: T('Who introduced the equals sign?', 'من وضع إشارة المساواة؟', '¿Quién introdujo el signo igual?', 'Qui a introduit le signe égal ?'),
    bio: T('Robert Recorde (c. 1510–1558) was a Welsh physician and author who studied at Oxford and Cambridge. He wrote mathematical textbooks in English to make arithmetic and algebra accessible to more readers.', 'كان روبرت ريكورد (نحو ١٥١٠–١٥٥٨) طبيبًا ومؤلّفًا ويلزيًا درس في أكسفورد وكامبريدج. ألّف كتبًا رياضية بالإنجليزية لتيسير تعلّم الحساب والجبر لعدد أكبر من القرّاء.', 'Robert Recorde (c. 1510–1558) fue un médico y autor galés que estudió en Oxford y Cambridge. Escribió libros de texto de matemáticas en inglés para acercar la aritmética y el álgebra a más lectores.', 'Robert Recorde (vers 1510–1558) était un médecin et auteur gallois qui étudia à Oxford et à Cambridge. Il écrivit des manuels de mathématiques en anglais pour rendre l’arithmétique et l’algèbre accessibles à plus de lecteurs.'),
    context: T('Robert Recorde · 1557', 'روبرت ريكورد · ١٥٥٧', 'Robert Recorde · 1557', 'Robert Recorde · 1557'),
    story: T('In The Whetstone of Witte, Welsh mathematician Robert Recorde drew two long parallel lines to avoid repeating “is equal to”. He explained that two lines of the same length suggested equality.', 'في كتاب «مِشحذ الذكاء»، رسم الرياضي الويلزي روبرت ريكورد خطّين طويلين متوازيين بدل تكرار عبارة «يساوي». وعلّل اختياره بأن الخطين المتساويين في الطول يوحيان بالمساواة.', 'En The Whetstone of Witte, el matemático galés Robert Recorde dibujó dos largas líneas paralelas para no repetir «es igual a». Explicó que dos líneas de la misma longitud sugerían igualdad.', 'Dans The Whetstone of Witte, le mathématicien gallois Robert Recorde traça deux longues lignes parallèles pour éviter de répéter « est égal à ». Il expliqua que deux lignes de même longueur évoquaient l’égalité.'),
    math: T('The sign says both sides have the same value, so $7=3+4$ is as valid as $3+4=7$.', 'تعني الإشارة أن للطرفين القيمة نفسها، ولذلك تصح $7=3+4$ كما تصح $3+4=7$.', 'El signo dice que ambos lados tienen el mismo valor, así que $7=3+4$ es tan válido como $3+4=7$.', 'Le signe dit que les deux membres ont la même valeur : $7=3+4$ est donc aussi valable que $3+4=7$.')
  },
  {
    evidence: 'documented', lesson: 'pythagorean-theorem', source: 'The Abel Prize · MacTutor',
    title: T('The margin that could not hold the proof', 'الهامش الذي لم يتّسع للبرهان', 'El margen donde no cabía la demostración', 'La marge trop petite pour la preuve'),
    bio: T('Andrew Wiles grew up in Cambridge and became a professor at Princeton. His proof of Fermat’s Last Theorem connected elliptic curves and modular forms, and he received the Abel Prize in 2016.', 'نشأ أندرو وايلز في كامبريدج وأصبح أستاذًا في برينستون. وربط برهانه لمبرهنة فيرما الأخيرة بين المنحنيات الإهليلجية والأشكال المعيارية. ونال جائزة آبل عام ٢٠١٦.', 'Andrew Wiles creció en Cambridge y fue profesor en Princeton. Su demostración del último teorema de Fermat conectó las curvas elípticas con las formas modulares, y recibió el Premio Abel en 2016.', 'Andrew Wiles grandit à Cambridge et devint professeur à Princeton. Sa preuve du dernier théorème de Fermat relia les courbes elliptiques et les formes modulaires, et il reçut le prix Abel en 2016.'),
    context: T('Pierre de Fermat to Andrew Wiles · 1995', 'من بيير دي فيرما إلى أندرو وايلز · ١٩٩٥', 'De Pierre de Fermat a Andrew Wiles · 1995', 'De Pierre de Fermat à Andrew Wiles · 1995'),
    story: T('Fermat wrote that he had a proof but the margin was too small. That proof has never been found. Wiles announced his own proof in 1993 and corrected a gap with Richard Taylor. The corrected proof appeared in 1995.', 'كتب فيرما أن لديه برهانًا وأن هامش الكتاب أضيق من أن يتّسع له. لم يُعثر على ذلك البرهان. وأعلن وايلز برهانه عام ١٩٩٣، ثم أصلح ثغرة فيه بمساعدة ريتشارد تايلور. ونُشر البرهان المصحّح عام ١٩٩٥.', 'Fermat escribió que tenía una demostración, pero que el margen era demasiado pequeño. Nunca se ha encontrado. Wiles anunció la suya en 1993 y corrigió una laguna con Richard Taylor. La demostración corregida se publicó en 1995.', 'Fermat écrivit qu’il avait une preuve mais que la marge était trop petite. Cette preuve n’a jamais été retrouvée. Wiles annonça la sienne en 1993 et corrigea une lacune avec Richard Taylor. La preuve corrigée parut en 1995.'),
    math: T('We have $3²+4²=5²$. Fermat’s Last Theorem says $x^n+y^n=z^n$ has no positive integer solutions for integer $n>2$.', 'لدينا $3²+4²=5²$. وتقول مبرهنة فيرما الأخيرة إن $x^n+y^n=z^n$ لا تقبل حلولًا صحيحة موجبة لأي أسّ صحيح $n>2$.', 'Tenemos $3²+4²=5²$. El último teorema de Fermat dice que $x^n+y^n=z^n$ no tiene soluciones enteras positivas para $n>2$ entero.', 'On a $3²+4²=5²$. Le dernier théorème de Fermat dit que $x^n+y^n=z^n$ n’a pas de solution en entiers strictement positifs pour tout entier $n>2$.')
  },
  {
    evidence: 'legend', lesson: 'exponential-logarithmic', source: T('Ibn Khallikan · Wheat and chessboard legend', 'ابن خلكان · حكاية القمح ورقعة الشطرنج', 'Ibn Jallikán · Leyenda del trigo y el tablero de ajedrez', 'Ibn Khallikan · Légende du blé et de l’échiquier'),
    title: T('Wheat on a chessboard', 'القمح على رقعة الشطرنج', 'Trigo en un tablero de ajedrez', 'Du blé sur un échiquier'),
    context: T('Recorded by Ibn Khallikan in the thirteenth century', 'رواها ابن خلكان في القرن الثالث عشر', 'Recogida por Ibn Jallikán en el siglo XIII', 'Consignée par Ibn Khallikan au treizième siècle'),
    story: T('In the tale, the inventor of chess asks a king for one grain of wheat on the first square, two on the second and double the amount on each square after that. The king thinks the request is small until the total is calculated. The inventor’s identity is unknown.', 'تقول الحكاية إن مخترع الشطرنج طلب من الملك حبّة قمح في المربع الأول، وحبّتين في الثاني، ثم ضعف العدد في كل مربع تالٍ. بدا الطلب متواضعًا حتى حُسب المجموع. ولا تُعرف هوية مخترع الشطرنج على وجه اليقين.', 'En el relato, el inventor del ajedrez pide a un rey un grano de trigo por la primera casilla, dos por la segunda y el doble por cada casilla siguiente. Al rey le parece poco hasta que se calcula el total. No se sabe quién fue el inventor.', 'Dans le conte, l’inventeur des échecs demande à un roi un grain de blé sur la première case, deux sur la deuxième, et le double sur chaque case suivante. Le roi trouve la demande modeste, jusqu’à ce qu’on calcule le total. On ne connaît pas l’identité de l’inventeur.'),
    math: T('Across 64 squares, the total is $1+2+4+⋯+2^{63}=2^{64}−1$.', 'على ٦٤ مربعًا، يكون المجموع $1+2+4+⋯+2^{63}=2^{64}−1$.', 'En las 64 casillas, el total es $1+2+4+⋯+2^{63}=2^{64}−1$.', 'Sur 64 cases, le total est $1+2+4+⋯+2^{63}=2^{64}−1$.')
  }
];
