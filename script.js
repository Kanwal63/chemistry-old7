// --- START OF FILE script.js ---

document.addEventListener('DOMContentLoaded', () => {

  // --- 100 QUESTIONS ---
  const questions_data = [
     // Chapter 1: Solutions - 100 Questions (Your provided 75 questions are used)
    {"question": "What are the three common states of matter?", "urdu_question": "مادے کی تین عام حالتیں کیا ہیں؟", "options": ["Solid, Liquid, Gas", "Metal, Non-metal, Metalloid", "Acid, Base, Salt", "Atom, Molecule, Ion"], "answer": "Solid, Liquid, Gas"},
    {"question": "In which state of matter do particles have the most kinetic energy?", "urdu_question": "مادے کی کس حالت میں ذرات میں سب سے زیادہ حرکی توانائی ہوتی ہے؟", "options": ["Solid", "Liquid", "Gas", "Plasma"], "answer": "Gas"},
    {"question": "In which state of matter do particles have the least kinetic energy?", "urdu_question": "مادے کی کس حالت میں ذرات میں سب سے کم حرکی توانائی ہوتی ہے؟", "options": ["Solid", "Liquid", "Gas", "Plasma"], "answer": "Solid"},
    {"question": "Which state of matter has a definite shape and a definite volume?", "urdu_question": "مادے کی کس حالت کی ایک مقررہ شکل اور ایک مقررہ حجم ہوتا ہے؟", "options": ["Solid", "Liquid", "Gas", "Plasma"], "answer": "Solid"},
    {"question": "Which state of matter has a definite volume but an indefinite shape?", "urdu_question": "مادے کی کس حالت کا ایک مقررہ حجم ہوتا ہے لیکن ایک غیر مقررہ شکل ہوتی ہے؟", "options": ["Solid", "Liquid, Gas", "Plasma"], "answer": "Liquid"},
    {"question": "Which state of matter has an indefinite shape and an indefinite volume?", "urdu_question": "مادے کی کس حالت کی ایک غیر مقررہ شکل اور ایک غیر مقررہ حجم ہوتا ہے؟", "options": ["Solid", "Liquid", "Gas", "Plasma"], "answer": "Gas"},
    {"question": "The conversion of a liquid to a gas at its boiling point is called:", "urdu_question": "ایک مائع کا اس کے نقطہ کھولاؤ پر گیس میں تبدیل ہونا کیا کہلاتا ہے؟", "options": ["Melting", "Freezing", "Evaporation", "Boiling"], "answer": "Boiling"},
    {"question": "The conversion of a liquid to a gas below its boiling point is called:", "urdu_question": "ایک مائع کا اس کے نقطہ کھولاؤ سے نیچے گیس میں تبدیل ہونا کیا کہلاتا ہے؟", "options": ["Melting", "Freezing", "Evaporation", "Condensation"], "answer": "Evaporation"},
    {"question": "The conversion of a solid directly to a gas without passing through the liquid state is called:", "urdu_question": "ایک ٹھوس کا مائع حالت سے گزرے بغیر براہ راست گیس میں تبدیل ہونا کیا کہلاتا ہے؟", "options": ["Melting", "Sublimation", "Evaporation", "Condensation"], "answer": "Sublimation"},
    {"question": "The conversion of a gas directly to a solid without passing through the liquid state is called:", "urdu_question": "ایک گیس کا مائع حالت سے گزرے بغیر براہ راست ٹھوس میں تبدیل ہونا کیا کہلاتا ہے؟", "options": ["Melting", "Deposition", "Evaporation", "Condensation"], "answer": "Deposition"},
    {"question": "What is the process called when a gas turns into a liquid?", "urdu_question": "اس عمل کو کیا کہتے ہیں جب ایک گیس مائع میں بدل جاتی ہے؟", "options": ["Evaporation", "Boiling", "Condensation", "Melting"], "answer": "Condensation"},
    {"question": "What is the process called when a liquid turns into a solid?", "urdu_question": "اس عمل کو کیا کہتے ہیں جب ایک مائع ٹھوس میں بدل جاتا ہے؟", "options": ["Melting", "Freezing", "Boiling", "Sublimation"], "answer": "Freezing"},
    {"question": "What is the process called when a solid turns into a liquid?", "urdu_question": "اس عمل کو کیا کہتے ہیں جب ایک ٹھوس مائع میں بدل جاتا ہے؟", "options": ["Melting", "Freezing", "Boiling", "Condensation"], "answer": "Melting"},
    {"question": "Boyle's Law states that for a fixed amount of gas at constant temperature, pressure is inversely proportional to:", "urdu_question": "بوائل کا قانون بیان کرتا ہے کہ مستقل درجہ حرارت پر گیس کی ایک مقررہ مقدار کے لیے، دباؤ کس کے الٹ متناسب ہوتا ہے؟", "options": ["Temperature", "Volume", "Number of moles", "Density"], "answer": "Volume"},
    {"question": "Charles's Law states that for a fixed amount of gas at constant pressure, volume is directly proportional to:", "urdu_question": "چارلس کا قانون بیان کرتا ہے کہ مستقل دباؤ پر گیس کی ایک مقررہ مقدار کے لیے، حجم کس کے براہ راست متناسب ہوتا ہے؟", "options": ["Temperature (in Kelvin)", "Pressure", "Number of moles", "Density"], "answer": "Temperature (in Kelvin)"},
    {"question": "Avogadro's Law states that for a fixed amount of gas at constant temperature and pressure, volume is directly proportional to:", "urdu_question": "ایوگاڈرو کا قانون بیان کرتا ہے کہ مستقل درجہ حرارت اور دباؤ پر گیس کی ایک مقررہ مقدار کے لیے، حجم کس کے براہ راست متناسب ہوتا ہے؟", "options": ["Temperature", "Pressure", "Number of moles", "Density"], "answer": "Number of moles"},
    {"question": "What is the SI unit of pressure?", "urdu_question": "دباؤ کی SI اکائی کیا ہے؟", "options": ["Liter", "Kelvin", "Pascal", "Gram"], "answer": "Pascal"},
    {"question": "What is the SI unit of temperature?", "urdu_question": "درجہ حرارت کی SI اکائی کیا ہے؟", "options": ["Celsius", "Fahrenheit", "Kelvin", "Joule"], "answer": "Kelvin"},
    {"question": "Absolute zero on the Kelvin scale is equivalent to what in Celsius?", "urdu_question": "کیلون پیمانے پر مطلق صفر سیلسیس میں کس کے برابر ہے؟", "options": ["0°C", "100°C", "-273.15°C", "273.15°C"], "answer": "-273.15°C"},
    {"question": "What is standard atmospheric pressure in mmHg?", "urdu_question": "معیاری ماحولیاتی دباؤ mmHg میں کتنا ہے؟", "options": ["760 mmHg", "1 atm", "101325 Pa", "7.6 mmHg"], "answer": "760 mmHg"},
    {"question": "The escape of gas molecules through a tiny hole into a vacuum is called:", "urdu_question": "گیس کے مالیکیولز کا ایک چھوٹے سے سوراخ سے ویکیوم میں فرار ہونا کیا کہلاتا ہے؟", "options": ["Diffusion", "Effusion", "Compression", "Expansion"], "answer": "Effusion"},
    {"question": "The spreading of gas molecules from an area of higher concentration to an area of lower concentration is called:", "urdu_question": "گیس کے مالیکیولز کا زیادہ ارتکاز والے علاقے سے کم ارتکاز والے علاقے میں پھیلنا کیا کہلاتا ہے؟", "options": ["Effusion", "Diffusion", "Contraction", "Sublimation"], "answer": "Diffusion"},
    {"question": "According to Graham's Law of Diffusion, the rate of diffusion of a gas is inversely proportional to the square root of its:", "urdu_question": "گریم کے قانون برائے ڈفیوژن کے مطابق، ایک گیس کے ڈفیوژن کی شرح اس کے ________ کے مربع جڑ کے الٹ متناسب ہوتی ہے؟", "options": ["Pressure", "Temperature", "Density or Molar Mass", "Volume"], "answer": "Density or Molar Mass"},
    {"question": "Ideal gases are characterized by which of the following assumptions?", "urdu_question": "مثالی گیسوں کی خصوصیت درج ذیل مفروضات میں سے کس سے ہے؟", "options": ["Strong intermolecular forces", "Particles have significant volume", "Elastic collisions between particles", "Particles attract each other"], "answer": "Elastic collisions between particles"},
    {"question": "Real gases deviate from ideal behavior at:", "urdu_question": "حقیقی گیسیں مثالی رویے سے کس پر انحراف کرتی ہیں؟", "options": ["High temperature and low pressure", "Low temperature and high pressure", "High temperature and high pressure", "Low temperature and low pressure"], "answer": "Low temperature and high pressure"},
    {"question": "The forces of attraction between liquid molecules are:", "urdu_question": "مائع مالیکیولز کے درمیان کشش کی قوتیں کیا ہیں؟", "options": ["Very strong", "Negligible", "Moderate", "Non-existent"], "answer": "Moderate"},
    {"question": "The surface tension of a liquid is caused by:", "urdu_question": "ایک مائع کی سطح کی کشیدگی کس وجہ سے ہوتی ہے؟", "options": ["Repulsive forces between molecules", "Upward forces on surface molecules", "Inward pull on surface molecules", "Gravity"], "answer": "Inward pull on surface molecules"},
    {"question": "The resistance of a liquid to flow is called:", "urdu_question": "ایک مائع کے بہاؤ کے خلاف مزاحمت کو کیا کہتے ہیں؟", "options": ["Surface tension", "Viscosity", "Vapor pressure", "Density"], "answer": "Viscosity"},
    {"question": "Liquids with strong intermolecular forces generally have:", "urdu_question": "مضبوط انٹر مالیکیولر قوتوں والے مائعات کا عام طور پر کیا ہوتا ہے؟", "options": ["Low viscosity", "High vapor pressure", "High surface tension", "Low boiling point"], "answer": "High surface tension"},
    {"question": "The pressure exerted by the vapor in equilibrium with its liquid phase at a given temperature is called:", "urdu_question": "ایک دیے گئے درجہ حرارت پر اس کے مائع مرحلے کے ساتھ توازن میں بخارات کے ذریعے لگایا جانے والا دباؤ کیا کہلاتا ہے؟", "options": ["Atmospheric pressure", "Partial pressure", "Vapor pressure", "Hydrostatic pressure"], "answer": "Vapor pressure"},
    {"question": "The boiling point of a liquid is the temperature at which its vapor pressure equals:", "urdu_question": "ایک مائع کا نقطہ کھولاؤ وہ درجہ حرارت ہے جس پر اس کا بخارات کا دباؤ کس کے برابر ہوتا ہے؟", "options": ["Zero", "Its critical pressure", "External atmospheric pressure", "Half the atmospheric pressure"], "answer": "External atmospheric pressure"},
    {"question": "Liquids with higher vapor pressure generally have:", "urdu_question": "زیادہ بخارات کا دباؤ والے مائعات کا عام طور پر کیا ہوتا ہے؟", "options": ["Higher boiling points", "Lower boiling points", "Higher viscosity", "Higher surface tension"], "answer": "Lower boiling points"},
    {"question": "What is the effect of increasing temperature on the vapor pressure of a liquid?", "urdu_question": "ایک مائع کے بخارات کے دباؤ پر درجہ حرارت بڑھانے کا کیا اثر ہوتا ہے؟", "options": ["Decreases", "Increases", "Remains constant", "First decreases then increases"], "answer": "Increases"},
    {"question": "What is an amorphous solid?", "urdu_question": "ایمورفوس ٹھوس کیا ہے؟", "options": ["A solid with a regular, repeating crystal structure", "A solid with no definite shape or ordered structure", "A solid that conducts electricity well", "A solid that melts at a specific temperature"], "answer": "A solid with no definite shape or ordered structure"},
    {"question": "What is a crystalline solid?", "urdu_question": "کرسٹلائن ٹھوس کیا ہے؟", "options": ["A solid with no definite shape", "A solid that melts over a range of temperatures", "A solid with a regular, repeating three-dimensional structure", "A solid that is always transparent"], "answer": "A solid with a regular, repeating three-dimensional structure"},
    {"question": "Crystalline solids have a sharp melting point, while amorphous solids melt over a range. This is due to:", "urdu_question": "کرسٹلائن ٹھوس کا ایک تیز نقطہ پگھلاؤ ہوتا ہے، جبکہ ایمورفوس ٹھوس ایک رینج میں پگھلتے ہیں۔ اس کی وجہ کیا ہے؟", "options": ["Differences in density", "Differences in heat capacity", "Ordered vs. disordered arrangement of particles", "Differences in color"], "answer": "Ordered vs. disordered arrangement of particles"},
    {"question": "What is allotropy?", "urdu_question": "ایلوٹروپی کیا ہے؟", "options": ["The ability of an element to exist in different physical states", "The ability of an element to exist in two or more forms in the same physical state", "The ability of an element to form different compounds", "The ability of an element to conduct electricity"], "answer": "The ability of an element to exist in two or more forms in the same physical state"},
    {"question": "Examples of allotropes of carbon include:", "urdu_question": "کاربن کے ایلوٹروپس کی مثالوں میں شامل ہیں:", "options": ["Water and Ice", "Diamond and Graphite", "Oxygen and Ozone", "Iron and Steel"], "answer": "Diamond and Graphite"},
    {"question": "The forces holding particles in a solid are typically:", "urdu_question": "ٹھوس میں ذرات کو تھامے رکھنے والی قوتیں عام طور پر کیا ہوتی ہیں؟", "options": ["Very weak", "Moderate", "Very strong", "Non-existent"], "answer": "Very strong"},
    {"question": "What happens to the density of most substances when they freeze?", "urdu_question": "جب زیادہ تر مادے جم جاتے ہیں تو ان کی کثافت کا کیا ہوتا ہے؟", "options": ["Increases", "Decreases", "Remains constant", "Becomes zero"], "answer": "Increases"},
    {"question": "Water is an exception to the general density trend upon freezing; its density:", "urdu_question": "پانی منجمد ہونے پر عام کثافت کے رجحان سے ایک استثناء ہے؛ اس کی کثافت:", "options": ["Increases", "Decreases", "Remains constant", "Becomes zero"], "answer": "Decreases"},
    {"question": "The specific temperature at which a liquid freezes into a solid is called its:", "urdu_question": "وہ مخصوص درجہ حرارت جس پر ایک مائع ٹھوس میں جم جاتا ہے، اس کا کیا کہلاتا ہے؟", "options": ["Boiling point", "Melting point", "Freezing point", "Sublimation point"], "answer": "Freezing point"},
    {"question": "What is the triple point?", "urdu_question": "ٹرپل پوائنٹ کیا ہے؟", "options": ["The point where a substance boils", "The point where a substance freezes", "The specific temperature and pressure at which all three phases (solid, liquid, gas) coexist in equilibrium", "The point where a substance sublimes"], "answer": "The specific temperature and pressure at which all three phases (solid, liquid, gas) coexist in equilibrium"},
    {"question": "The critical temperature is the temperature above which a gas cannot be liquefied, no matter how much:", "urdu_question": "کریٹیکل درجہ حرارت وہ درجہ حرارت ہے جس سے اوپر ایک گیس کو مائع نہیں بنایا جا سکتا، چاہے کتنا بھی ________ کیا جائے؟", "options": ["It is heated", "It is cooled", "Pressure is applied", "Volume is increased"], "answer": "Pressure is applied"},
    {"question": "What is the critical pressure?", "urdu_question": "کریٹیکل دباؤ کیا ہے؟", "options": ["The pressure required to boil a liquid", "The pressure required to freeze a liquid", "The minimum pressure required to liquefy a gas at its critical temperature", "The pressure at which a solid sublimes"], "answer": "The minimum pressure required to liquefy a gas at its critical temperature"},
    {"question": "The kinetic molecular theory of gases states that gas particles are in constant, random motion and have:", "urdu_question": "گیسوں کا حرکی مالیکیولر نظریہ بیان کرتا ہے کہ گیس کے ذرات مستقل، بے ترتیب حرکت میں ہوتے ہیں اور ان کے پاس کیا ہوتا ہے؟", "options": ["Strong attractive forces", "Negligible volume compared to container", "Definite shape", "Fixed positions"], "answer": "Negligible volume compared to container"},
    {"question": "According to the kinetic molecular theory, collisions between gas particles are:", "urdu_question": "حرکی مالیکیولر نظریہ کے مطابق، گیس کے ذرات کے درمیان ٹکریں کیا ہوتی ہیں؟", "options": ["Inelastic", "Random", "Elastic", "Always destructive"], "answer": "Elastic"},
    {"question": "Why do gases diffuse faster than liquids?", "urdu_question": "گیسیں مائعات کے مقابلے میں تیزی سے کیوں پھیلتی ہیں؟", "options": ["They have stronger intermolecular forces", "Their particles are more massive", "Their particles move faster and are farther apart", "They are more dense"], "answer": "Their particles move faster and are farther apart"},
    {"question": "Which of these factors increases the rate of evaporation?", "urdu_question": "ان میں سے کون سا عنصر بخارات کی شرح کو بڑھاتا ہے؟", "options": ["Decreased surface area", "Increased humidity", "Decreased temperature", "Increased temperature"], "answer": "Increased temperature"},
    {"question": "Which of these phenomena is NOT explained by the kinetic molecular theory?", "urdu_question": "ان میں سے کون سا مظہر حرکی مالیکیولر نظریہ سے واضح نہیں ہوتا؟", "options": ["Diffusion", "Effusion", "Ideal gas behavior", "Chemical bonding"], "answer": "Chemical bonding"},
    {"question": "The process of a solid changing to a liquid is endothermic (requires heat). True or False?", "urdu_question": "ایک ٹھوس کا مائع میں تبدیل ہونے کا عمل اینڈوتھرمک ہے (حرارت کی ضرورت ہوتی ہے)۔ صحیح یا غلط؟", "options": ["True", "False"], "answer": "True"},
    {"question": "The process of a liquid changing to a solid is exothermic (releases heat). True or False?", "urdu_question": "ایک مائع کا ٹھوس میں تبدیل ہونے کا عمل ایگزوتھرمک ہے (حرارت خارج کرتا ہے)۔ صحیح یا غلط؟", "options": ["True", "False"], "answer": "True"},
    {"question": "What is the unit of viscosity?", "urdu_question": "ویسکوسٹی کی اکائی کیا ہے؟", "options": ["Pascal", "Newton", "Poise", "Joule"], "answer": "Poise"},
    {"question": "The direct relationship between volume and temperature (in Kelvin) of a gas is described by:", "urdu_question": "ایک گیس کے حجم اور درجہ حرارت (کیلون میں) کے درمیان براہ راست تعلق کس سے بیان کیا جاتا ہے؟", "options": ["Boyle's Law", "Charles's Law", "Gay-Lussac's Law", "Avogadro's Law"], "answer": "Charles's Law"},
    {"question": "The inverse relationship between pressure and volume of a gas is described by:", "urdu_question": "ایک گیس کے دباؤ اور حجم کے درمیان الٹ تعلق کس سے بیان کیا جاتا ہے؟", "options": ["Boyle's Law", "Charles's Law", "Gay-Lussac's Law", "Dalton's Law"], "answer": "Boyle's Law"},
    {"question": "Dalton's Law of Partial Pressures states that the total pressure exerted by a mixture of non-reacting gases is equal to the:", "urdu_question": "ڈالٹن کا جزوی دباؤ کا قانون بیان کرتا ہے کہ غیر رد عمل والی گیسوں کے مرکب کے ذریعے لگایا جانے والا کل دباؤ کس کے برابر ہوتا ہے؟", "options": ["Product of individual pressures", "Difference of individual pressures", "Sum of individual partial pressures", "Average of individual pressures"], "answer": "Sum of individual partial pressures"},
    {"question": "A barometer is used to measure:", "urdu_question": "بیرومیٹر کس چیز کی پیمائش کے لیے استعمال ہوتا ہے؟", "options": ["Temperature", "Volume", "Atmospheric pressure", "Density"], "answer": "Atmospheric pressure"},
    {"question": "A manometer is used to measure:", "urdu_question": "مینو میٹر کس چیز کی پیمائش کے لیے استعمال ہوتا ہے؟", "options": ["Atmospheric pressure", "Pressure of a gas in a container", "Temperature", "Volume"], "answer": "Pressure of a gas in a container"},
    {"question": "Which type of solid typically has a very high melting point and is hard?", "urdu_question": "کس قسم کا ٹھوس عام طور پر بہت زیادہ نقطہ پگھلاؤ والا اور سخت ہوتا ہے؟", "options": ["Molecular solid", "Metallic solid", "Ionic solid", "Covalent network solid"], "answer": "Covalent network solid"},
    {"question": "Which type of solid is composed of individual molecules held together by weak intermolecular forces?", "urdu_question": "کس قسم کا ٹھوس انفرادی مالیکیولز پر مشتمل ہوتا ہے جو کم انٹر مالیکیولر قوتوں سے جڑے ہوتے ہیں؟", "options": ["Ionic solid", "Metallic solid", "Covalent network solid", "Molecular solid"], "answer": "Molecular solid"},
    {"question": "Which type of solid is composed of positive ions in a 'sea' of delocalized electrons?", "urdu_question": "کس قسم کا ٹھوس ڈیلوکلائزڈ الیکٹرانز کے 'سمندر' میں مثبت آئنوں پر مشتمل ہوتا ہے؟", "options": ["Ionic solid", "Covalent network solid", "Metallic solid", "Molecular solid"], "answer": "Metallic solid"},
    {"question": "Which type of solid is composed of positive and negative ions held together by strong electrostatic forces?", "urdu_question": "کس قسم کا ٹھوس مثبت اور منفی آئنوں پر مشتمل ہوتا ہے جو مضبوط الیکٹرو سٹیٹک قوتوں سے جڑے ہوتے ہیں؟", "options": ["Molecular solid", "Metallic solid", "Ionic solid", "Covalent network solid"], "answer": "Ionic solid"},
    {"question": "The ideal gas equation is:", "urdu_question": "مثالی گیس کی مساوات کیا ہے؟", "options": ["PV = nRT", "P1V1 = P2V2", "V1/T1 = V2/T2", "P/T = constant"], "answer": "PV = nRT"},
    {"question": "In the ideal gas equation, 'R' stands for the:", "urdu_question": "مثالی گیس کی مساوات میں، 'R' کس چیز کی نمائندگی کرتا ہے؟", "options": ["Reaction rate", "Resistance", "Gas constant", "Radius"], "answer": "Gas constant"},
    {"question": "The value of the gas constant 'R' in SI units is approximately:", "urdu_question": "SI اکائیوں میں گیس کانسٹنٹ 'R' کی قیمت تقریباً کیا ہے؟", "options": ["0.0821 L atm/mol K", "8.314 J/mol K", "6.022 x 10^23", "22.4 L"], "answer": "8.314 J/mol K"},
    {"question": "The phenomenon of intermolecular forces of attraction existing between liquid molecules is responsible for:", "urdu_question": "مائع مالیکیولز کے درمیان کشش کی انٹر مالیکیولر قوتوں کا مظہر کس کے لیے ذمہ دار ہے؟", "options": ["High density of gases", "Low boiling point of water", "Surface tension", "Thermal expansion"], "answer": "Surface tension"},
    {"question": "Which of these liquids would likely have the highest viscosity?", "urdu_question": "ان میں سے کس مائع کی ویسکوسٹی سب سے زیادہ ہوگی؟", "options": ["Water", "Ethanol", "Glycerine", "Acetone"], "answer": "Glycerine"},
    {"question": "Why does a gas expand to fill its container?", "urdu_question": "ایک گیس اپنے کنٹینر کو بھرنے کے لیے کیوں پھیلتی ہے؟", "options": ["Its particles are attracted to the container walls", "Its particles are in constant random motion and have negligible attractive forces", "It has a definite volume", "It wants to achieve a crystalline structure"], "answer": "Its particles are in constant random motion and have negligible attractive forces"},
    {"question": "The pressure of a gas is caused by:", "urdu_question": "ایک گیس کا دباؤ کس وجہ سے ہوتا ہے؟", "options": ["The volume of the container", "The mass of the gas particles", "Collisions of gas particles with the container walls", "The temperature of the gas"], "answer": "Collisions of gas particles with the container walls"},
    {"question": "Which of the following is an intensive property of matter?", "urdu_question": "درج ذیل میں سے کون سی مادے کی ایک اندرونی خصوصیت ہے؟", "options": ["Volume", "Mass", "Density", "Length"], "answer": "Density"},
    {"question": "Which of the following is an extensive property of matter?", "urdu_question": "درج ذیل میں سے کون سی مادے کی ایک وسیع خصوصیت ہے؟", "options": ["Temperature", "Density", "Boiling point", "Volume"], "answer": "Volume"},
    {"question": "The term 'supercooled liquid' refers to a liquid that:", "urdu_question": "'سپر کولڈ مائع' کی اصطلاح اس مائع سے مراد ہے جو:", "options": ["Has a very high boiling point", "Is heated above its critical temperature", "Has been cooled below its freezing point but remains liquid", "Is a mixture of liquid and gas"], "answer": "Has been cooled below its freezing point but remains liquid"},
    {"question": "Heat of fusion is the energy required to change a substance from:", "urdu_question": "حرارت کا امتزاج وہ توانائی ہے جو کسی مادے کو کس سے تبدیل کرنے کے لیے درکار ہوتی ہے؟", "options": ["Liquid to gas", "Solid to liquid", "Gas to liquid", "Solid to gas"], "answer": "Solid to liquid"},
    {"question": "Heat of vaporization is the energy required to change a substance from:", "urdu_question": "حرارت کا بخارات بننا وہ توانائی ہے جو کسی مادے کو کس سے تبدیل کرنے کے لیے درکار ہوتی ہے؟", "options": ["Solid to liquid", "Liquid to gas", "Gas to solid", "Liquid to solid"], "answer": "Liquid to gas"},
    {"question": "Which of these typically has the strongest intermolecular forces?", "urdu_question": "ان میں سے کس میں عام طور پر سب سے مضبوط انٹر مالیکیولر قوتیں ہوتی ہیں؟", "options": ["A gas", "A liquid", "A solid", "Plasma"], "answer": "A solid"},
    {"question": "The ability of a liquid to rise in a narrow tube against the force of gravity is called:", "urdu_question": "ایک مائع کی کشش ثقل کی قوت کے خلاف ایک تنگ ٹیوب میں اوپر اٹھنے کی صلاحیت کو کیا کہتے ہیں؟", "options": ["Viscosity", "Surface tension", "Capillary action", "Diffusion"], "answer": "Capillary action"},
    {"question": "Meniscus formation in a narrow tube is due to a balance between:", "urdu_question": "ایک تنگ ٹیوب میں مینیسکس کی تشکیل کس کے درمیان توازن کی وجہ سے ہوتی ہے؟", "options": ["Gravity and pressure", "Adhesive and cohesive forces", "Temperature and volume", "Density and mass"], "answer": "Adhesive and cohesive forces"},
    {"question": "If cohesive forces are stronger than adhesive forces, the meniscus will be:", "urdu_question": "اگر باہمی قوتیں چپکنے والی قوتوں سے زیادہ مضبوط ہوں تو مینیسکس کیا ہوگا؟", "options": ["Concave", "Convex", "Flat", "Irregular"], "answer": "Convex"},
    {"question": "If adhesive forces are stronger than cohesive forces, the meniscus will be:", "urdu_question": "اگر چپکنے والی قوتیں باہمی قوتوں سے زیادہ مضبوط ہوں تو مینیسکس کیا ہوگا؟", "options": ["Concave", "Convex", "Flat", "Irregular"], "answer": "Concave"},
    {"question": "The existence of different crystal forms for the same substance is called:", "urdu_question": "ایک ہی مادے کے لیے مختلف کرسٹل اشکال کا وجود کیا کہلاتا ہے؟", "options": ["Allotropy", "Isomerism", "Polymorphism", "Amorphism"], "answer": "Polymorphism"},
    {"question": "An example of a substance showing polymorphism is:", "urdu_question": "پولی مورفزم دکھانے والے مادے کی ایک مثال ہے:", "options": ["Water", "Carbon dioxide", "Silicon dioxide (quartz and cristobalite)", "Oxygen"], "answer": "Silicon dioxide (quartz and cristobalite)"},
    {"question": "What happens to the boiling point of a liquid at higher altitudes?", "urdu_question": "زیادہ بلندیوں پر ایک مائع کے نقطہ کھولاؤ کا کیا ہوتا ہے؟", "options": ["Increases", "Decreases", "Remains constant", "Becomes negative"], "answer": "Decreases"},
    {"question": "Why does the boiling point decrease at higher altitudes?", "urdu_question": "زیادہ بلندیوں پر نقطہ کھولاؤ کیوں کم ہوتا ہے؟", "options": ["Increased atmospheric pressure", "Decreased atmospheric pressure", "Increased temperature", "Decreased intermolecular forces"], "answer": "Decreased atmospheric pressure"},
    {"question": "What happens to the viscosity of a liquid as temperature increases?", "urdu_question": "جیسے جیسے درجہ حرارت بڑھتا ہے تو ایک مائع کی ویسکوسٹی کا کیا ہوتا ہے؟", "options": ["Increases", "Decreases", "Remains constant", "Fluctuates"], "answer": "Decreases"},
    {"question": "What happens to the vapor pressure of a liquid as temperature decreases?", "urdu_question": "جیسے جیسے درجہ حرارت کم ہوتا ہے تو ایک مائع کے بخارات کے دباؤ کا کیا ہوتا ہے؟", "options": ["Increases", "Decreases", "Remains constant", "Fluctuates"], "answer": "Decreases"},
    {"question": "The random motion of tiny particles suspended in a fluid is known as:", "urdu_question": "ایک سیال میں معلق چھوٹے ذرات کی بے ترتیب حرکت کو کیا کہتے ہیں؟", "options": ["Diffusion", "Effusion", "Brownian motion", "Osmosis"], "answer": "Brownian motion"},
    {"question": "What is meant by the term 'dynamic equilibrium' in the context of vapor pressure?", "urdu_question": "بخارات کے دباؤ کے تناظر میں 'متحرک توازن' کی اصطلاح سے کیا مراد ہے؟", "options": ["All molecules are at rest", "The rate of evaporation equals the rate of condensation", "The liquid has stopped evaporating", "The gas has stopped condensing"], "answer": "The rate of evaporation equals the rate of condensation"},
    {"question": "Which of these is a non-ideal gas behavior?", "urdu_question": "ان میں سے کون سا ایک غیر مثالی گیس کا رویہ ہے؟", "options": ["Particles have negligible volume", "Particles have no attractive forces", "Collisions are elastic", "Intermolecular forces are significant"], "answer": "Intermolecular forces are significant"},
    {"question": "The critical temperature and pressure represent the point beyond which the distinction between liquid and gas disappears. This is called the:", "urdu_question": "کریٹیکل درجہ حرارت اور دباؤ اس نقطہ کی نمائندگی کرتے ہیں جس کے بعد مائع اور گیس کے درمیان فرق ختم ہو جاتا ہے۔ اسے کیا کہتے ہیں؟", "options": ["Triple point", "Boiling point", "Critical point", "Melting point"], "answer": "Critical point"},
     ];
  // --- State and DOM Elements ---
  let questions = [];
  let current_question_index = 0;
  let score = 0;
  let userName = '';

  const allScreens = document.querySelectorAll('.screen');
  const loginScreen = document.getElementById('login-screen');
  const quizScreen = document.getElementById('quiz-screen');
  const resultsScreen = document.getElementById('results-screen');

  const nameEntry = document.getElementById('name-entry');
  const startQuizBtn = document.getElementById('start-quiz-btn');

  const welcomeText = document.querySelector('.welcome-text');
  const progressLabel = document.getElementById('progress-label');
  const scoreLabel = document.getElementById('score-label');
  const questionEng = document.getElementById('question-eng');
  const questionUrdu = document.getElementById('question-urdu');
  const optionsContainer = document.getElementById('options-container');
  const feedbackLabel = document.getElementById('feedback-label');
  const answerInput = document.getElementById('answer-input');

  const resultsSummary = document.getElementById('results-summary');
  const playAgainBtn = document.getElementById('play-again-btn');
  const mainMenuBtn = document.getElementById('main-menu-btn');

  // --- Functions ---
  function shuffleArray(array) {
    return [...array].sort(() => Math.random() - 0.5);
  }

  function showScreen(screen) {
    allScreens.forEach(s => s.classList.remove('active'));
    screen.classList.add('active');
  }

  function startQuiz() {
    userName = nameEntry.value.trim();
    current_question_index = 0;
    score = 0;

    // shuffle full set
    questions = shuffleArray(questions_data);

    welcomeText.textContent = `Welcome, ${userName}!`;
    scoreLabel.textContent = `Score: ${score}`;

    showScreen(quizScreen);
    displayQuestion();
  }

  function displayQuestion() {
    feedbackLabel.innerHTML = "";
    optionsContainer.innerHTML = "";
    answerInput.value = "";
    answerInput.disabled = false;
    answerInput.focus();

    if (current_question_index < questions.length) {
      const q = questions[current_question_index];
      progressLabel.textContent = `Question: ${current_question_index + 1} / ${questions.length}`;
      questionEng.textContent = q.question;
      questionUrdu.textContent = q.urdu_question;

      shuffleArray(q.options).forEach(option => {
        const div = document.createElement('div');
        div.className = 'option-display';
        div.textContent = option;
        div.addEventListener('click', () => {
          answerInput.value = option;
          checkAnswer();
        });
        optionsContainer.appendChild(div);
      });

      answerInput.dataset.correct = q.answer;
    } else {
      showResults();
    }
  }

  function checkAnswer() {
    const userAnswer = answerInput.value.trim();
    const correctAnswer = answerInput.dataset.correct;

    if (answerInput.disabled) return;
    answerInput.disabled = true;

    if (userAnswer.toLowerCase() === correctAnswer.toLowerCase()) {
      score++;
      feedbackLabel.innerHTML = `<span style="color:green">Correct!</span>`;
    } else {
      feedbackLabel.innerHTML = `<span style="color:red">Wrong!</span> Correct: ${correctAnswer}`;
    }

    scoreLabel.textContent = `Score: ${score}`;
    setTimeout(() => {
      current_question_index++;
      displayQuestion();
    }, 1000);
  }

  function showResults() {
    showScreen(resultsScreen);
    resultsSummary.textContent = `${userName}, your final score is ${score}/${questions.length}`;
  }

  // --- Event Listeners ---
  startQuizBtn.addEventListener('click', startQuiz);
  answerInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') checkAnswer();
  });
  playAgainBtn.addEventListener('click', () => {
    showScreen(loginScreen);
  });
  mainMenuBtn.addEventListener('click', () => {
    showScreen(loginScreen);
  });
});
