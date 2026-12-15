
const languages = [
  { code: "ar", label: "العربية", short: "ع" },
  { code: "en", label: "English", short: "EN" },
  { code: "fr", label: "Français", short: "FR" },
  { code: "zh", label: "中文", short: "中" },
];

const ui = {
  museum: { ar: "متحف دار الفنون الإسلامية", en: "House of Islamic Art Museum Jeddah", fr: "Musée de la Maison des arts islamiques de Djeddah", zh: "吉达伊斯兰艺术之家博物馆" },
  hall: { ar: "المسكوكات الإسلامية", en: "Islamic Coinage", fr: "Les monnaies islamiques", zh: "伊斯兰钱币" },
  home: { ar: "الرئيسية", en: "Home", fr: "Accueil", zh: "首页" },
  about: { ar: "عن المسكوكات", en: "About Coinage", fr: "À propos des monnaies", zh: "走近伊斯兰钱币" },
  exploreCoins: { ar: "تعرّف على المسكوكات", en: "Explore the coins", fr: "Découvrir les monnaies", zh: "认识这些钱币" },
  explore: { ar: "اكتشف الحكاية", en: "Follow the story", fr: "Suivre le fil de l’histoire", zh: "开启钱币故事" },
  intro: {
    ar: "رحلةٌ عبر تاريخ النقود في العالم الإسلامي، من العهد النبوي والخلفاء الراشدين إلى الدول الإسلامية المتعاقبة، نكتشف فيها تطوّر العملات، وجمال نقوشها، وما تحمله من شواهد على تاريخ الحضارة الإسلامية وهويتها.",
    en: "Trace the story of money across the Islamic world—from the Prophet’s era and the Rightly Guided Caliphs to the dynasties that followed. Discover how coinage changed, admire its inscriptions, and explore the history these small objects still reveal.",
    fr: "Parcourez l’histoire de la monnaie dans le monde islamique, du temps du Prophète et des califes bien guidés aux dynasties qui leur ont succédé. L’évolution des pièces, la finesse de leurs inscriptions et les traces de civilisation qu’elles ont préservées vous accompagnent tout au long du voyage.",
    zh: "沿着伊斯兰世界的钱币史一路探寻：从先知时代与正统哈里发时期，走向此后相继兴起的王朝。透过钱币的形制与铭文，读出一段文明的历史与身份印记。",
  },
  historyTitle: { ar: "تاريخ النقود في العالم الإسلامي", en: "Coinage across Islamic history", fr: "La monnaie au fil de l’histoire islamique", zh: "伊斯兰世界的货币变迁" },
  historyListen: { ar: "استمع إلى تاريخ النقود", en: "Listen to the coinage history", fr: "Écouter l’histoire des monnaies", zh: "聆听伊斯兰钱币史" },
  historyNarration: {
    ar: "في العهد النبوي، استمر التعامل بالنظام النقدي المتداول آنذاك، ومنه الدنانير البيزنطية والدراهم الساسانية، إلى جانب نقود أخرى كالحميرية في اليمن. ثم بدأت الإصلاحات النقدية في عهد عمر بن الخطاب رضي الله عنه. وفي العصر الأموي، سُكّ أول دينار إسلامي في عهد عبد الملك بن مروان، واستُخدم الذهب والفضة والنحاس والخلائط المعدنية. وأسست الخلافة العباسية نظامها النقدي الخاص. وبعد اجتياح المغول وسقوط الدولة العباسية، ظهرت دول وأقاليم إسلامية متعددة، وسكّ كل منها نقودًا تحمل نقوشًا تعبّر عن توجهها. وتحفظ تلك النقوش شواهد على الحكام والتجارة والتبادل الثقافي.",
    en: "During the Prophet’s era, the money already in circulation remained in use: Byzantine dinars, Sasanian dirhams, and other issues, including Himyarite coins in Yemen. Monetary reforms began under Caliph Umar ibn al-Khattab. In the Umayyad era, the first Islamic dinar was struck under Abd al-Malik ibn Marwan, and coinage included gold, silver, copper, and mixed metals. The Abbasid Caliphate established its own monetary system. After the Mongol invasion and the fall of the Abbasid state, new Islamic states and regions emerged, each issuing coins with inscriptions reflecting its outlook. Those inscriptions preserve traces of rulers, commerce, and cultural exchange.",
    fr: "À l’époque du Prophète, le système monétaire déjà en circulation reste en usage : dinars byzantins, dirhams sassanides et autres monnaies, dont les pièces himyarites du Yémen. Les réformes monétaires commencent sous le calife Umar ibn al-Khattab. À l’époque omeyyade, le premier dinar islamique est frappé sous Abd al-Malik ibn Marwan. On frappe alors des pièces d’or, d’argent, de cuivre et d’alliages. Le califat abbasside établit son propre système monétaire. Après l’invasion mongole et la chute de l’État abbasside, de nouveaux États et régions islamiques apparaissent, chacun frappant des monnaies dont les inscriptions reflètent son orientation. Ces inscriptions gardent la trace des souverains, du commerce et des échanges culturels.",
    zh: "先知时代，人们继续使用当时流通的钱币体系，包括拜占庭第纳尔、萨珊迪拉姆，以及也门的希木叶尔钱币等。欧麦尔·伊本·哈塔卜哈里发时期，货币改革开始推进。倭马亚时期，阿卜杜勒·马利克·本·麦尔万在位时铸造了第一枚伊斯兰第纳尔；当时也使用黄金、白银、铜和合金钱币。阿拔斯哈里发国建立了自己的货币体系。蒙古入侵、阿拔斯政权覆亡后，新的伊斯兰国家和地区相继兴起，各自铸币并刻写体现其取向的铭文。这些铭文为统治者、贸易往来和文化交流留下了历史见证。",
  },
  importance: { ar: "وتحفظ النقوش شواهد على الحكام والتبادل التجاري والثقافي وهوية كل دولة.", en: "Across these periods, inscriptions preserve clues to rulers, trade, cultural exchange and the outlook of each state.", fr: "Au fil des siècles, les inscriptions témoignent des souverains, du commerce, des échanges culturels et de l’orientation de chaque État.", zh: "历代钱币铭文都留下了统治者、贸易往来、文化交流与各国取向的印记。" },
  history: {
    ar: "من النقود المتداولة في العهد النبوي إلى دول ما بعد العباسيين، مرّ تاريخ المسكوكات الإسلامية بمحطات بارزة:",
    en: "From the money in circulation in the Prophet’s era to the states that followed the Abbasids, Islamic coinage evolved through five defining moments:",
    fr: "Des monnaies en circulation à l’époque du Prophète aux États nés après les Abbassides, l’histoire monétaire islamique se dessine en cinq étapes marquantes :",
    zh: "从先知时代流通的钱币，到阿拔斯王朝之后兴起的诸国，伊斯兰钱币史经历了五个重要阶段：",
  },
  collectionLabel: { ar: "نقود تحكي التاريخ", en: "History in every coin", fr: "Chaque monnaie a son histoire", zh: "一枚钱币，一段历史" },
  collectionIntro: { ar: "تعرّف إلى العملات ونقوشها، واستمع إلى الحكاية وراء كل قطعة.", en: "Meet the coins, explore their inscriptions, and hear the story behind each one.", fr: "Découvrez les pièces, leurs inscriptions et l’histoire qu’elles racontent.", zh: "认识这些钱币，细看铭文，聆听每一枚背后的故事。" },
  catalog: { ar: "العملات الإسلامية", en: "The coins", fr: "Les monnaies", zh: "钱币一览" },
  item: { ar: "عملة", en: "Coin", fr: "Monnaie", zh: "枚钱币" },
  items: { ar: "عملات", en: "coins", fr: "monnaies", zh: "枚钱币" },
  detailsToCome: { ar: "ستُضاف المعلومات والصورة لاحقًا", en: "Details and image to be added", fr: "Informations et image à ajouter", zh: "展品资料与图片待补充" },
  imagePlaceholder: { ar: "الصورة الرسمية ستُضاف لاحقًا", en: "Official image to be added", fr: "Image officielle à ajouter", zh: "官方图片待补充" },
  imageAlt: { ar: "صورة لعملة", en: "Coin photograph", fr: "Photographie d’une monnaie", zh: "钱币照片" },
  ready: { ar: "جاهز", en: "Ready", fr: "Prêt", zh: "已就绪" },
  listen: { ar: "استمع إلى الوصف", en: "Listen to the description", fr: "Écouter la description", zh: "聆听介绍" },
  stop: { ar: "إيقاف السرد", en: "Stop narration", fr: "Arrêter la narration", zh: "停止讲解" },
  audioMissing: { ar: "أضف ملفًا صوتيًا لهذه القطعة باللغة المختارة، أو فعّل الصوت في متصفحك.", en: "Add an audio file for this object in the selected language, or enable your browser's speech voice.", fr: "Ajoutez un fichier audio pour cette pièce dans la langue choisie, ou activez la synthèse vocale du navigateur.", zh: "请为此展品添加所选语言的音频文件，或启用浏览器语音。" },
  speakUnsupported: { ar: "الصوت الآلي غير متاح في هذا المتصفح. أضف ملفًا صوتيًا للغة المختارة.", en: "Speech is unavailable in this browser. Add an audio file for the selected language.", fr: "La synthèse vocale n’est pas disponible dans ce navigateur. Ajoutez un fichier audio dans la langue choisie.", zh: "此浏览器不支持语音合成，请添加所选语言的音频文件。" },
  credit: { ar: "صورة مقدمة من متحف دار الفنون الإسلامية", en: "Image courtesy of House of Islamic Art Museum Jeddah", fr: "Image fournie par le Musée de la Maison des arts islamiques de Djeddah", zh: "图片由吉达伊斯兰艺术之家博物馆提供" },
  footer: { ar: "شواهد صغيرة، وحكايات حضارة كاملة.", en: "Small objects. A civilisation's story.", fr: "De petits objets, toute une histoire de civilisation.", zh: "方寸钱币，映照文明长河。" },
};

const L = (ar, en, fr, zh) => ({ar, en, fr, zh});

const historyPoints = [
  {
    period: L("العهد النبوي", "The Prophet’s era", "À l’époque du Prophète ﷺ", "先知 ﷺ 时代"),
    title: L("النقود المتداولة", "Coins already in circulation", "Les monnaies déjà en circulation", "沿用既有货币"),
    description: L("استمر التعامل بدنانير بيزنطية ودراهم ساسانية، إلى جانب نقود أخرى كالحميرية في اليمن.", "The existing system continued: Byzantine dinars, Sasanian dirhams and other issues, including Himyarite coins in Yemen.", "Le système en place perdure : dinars byzantins, dirhams sassanides et autres monnaies, dont les pièces himyarites du Yémen.", "当时沿用既有货币体系，包括拜占庭第纳尔、萨珊迪拉姆，以及也门流通的希木叶尔钱币。"),
  },
  {
    period: L("عهد عمر بن الخطاب رضي الله عنه", "Under Caliph Umar ibn al-Khattab", "Sous le calife Umar ibn al-Khattab", "欧麦尔·伊本·哈塔卜哈里发时期"),
    title: L("بدايات الإصلاح النقدي", "The first monetary reforms", "Les premières réformes monétaires", "货币改革的开端"),
    description: L("بدأت الإصلاحات النقدية في عهد الخليفة عمر بن الخطاب رضي الله عنه، وجاء هذا الإصلاح عن طريق تعريب العملات، وخاصة الفلس، عام 18هـ.", "Monetary reforms began under Caliph Umar ibn al-Khattab. They came through the Arabisation of coins, especially the fals, in 18 AH.", "Les réformes monétaires commencent sous le calife Umar ibn al-Khattab. Elles passent par l’arabisation des monnaies, surtout du fals, en l’an 18 de l’hégire.", "货币改革始于欧麦尔·伊本·哈塔卜哈里发时期，伊斯兰历18年通过钱币（尤其是法尔斯）的阿拉伯化得以推行。"),
  },
  {
    period: L("العصر الأموي", "The Umayyad era", "À l’époque omeyyade", "倭马亚时期"),
    title: L("الدينار الإسلامي الأول", "The first Islamic dinar", "Le premier dinar islamique", "第一枚伊斯兰第纳尔"),
    description: L("سُكّ في عهد عبد الملك بن مروان، واستُخدم الذهب والفضة والنحاس والخلائط المعدنية في النقود.", "The first Islamic dinar was struck under Abd al-Malik ibn Marwan. Umayyad coinage included gold, silver, copper and mixed-metal issues.", "Le premier dinar islamique est frappé sous Abd al-Malik ibn Marwan. Les monnaies omeyyades comprennent des pièces d’or, d’argent, de cuivre et d’alliages.", "第一枚伊斯兰第纳尔铸于阿卜杜勒·马利克·本·麦尔万时期。倭马亚钱币采用黄金、白银、铜及合金。"),
  },
  {
    period: L("الخلافة العباسية", "The Abbasid Caliphate", "Le califat abbasside", "阿拔斯哈里发国"),
    title: L("نظام نقدي خاص", "A monetary system of its own", "Un système monétaire propre", "建立独立货币体系"),
    description: L("أسست الدولة العباسية نظامها النقدي الخاص بها، وازدهر في عهد هارون الرشيد. وقام على الدينار الذهبي (نحو 4.25 غرام) للمعاملات الكبرى، والدرهم الفضي (نحو 2.97 غرام) للبيع والشراء والأجور، والفلس النحاسي للمعاملات الصغيرة.", "The Abbasid state established its own monetary system, which prospered under Harun al-Rashid. It rested on the gold dinar (about 4.25 g) for large transactions, the silver dirham (about 2.97 g) for trade and wages, and the copper fals for small purchases.", "L’État abbasside met en place son propre système monétaire, prospère sous Haroun al-Rachid. Il repose sur le dinar d’or (environ 4,25 g) pour les grandes transactions, le dirham d’argent (environ 2,97 g) pour le commerce et les salaires, et le fals de cuivre pour les petits achats.", "阿拔斯王朝建立了自己的货币体系，并在哈伦·拉希德时期走向繁荣：金第纳尔（约4.25克）用于大宗交易，银迪拉姆（约2.97克）用于买卖和工资，铜法尔斯用于小额交易。"),
  },
  {
    period: L("بعد اجتياح المغول", "After the Mongol invasion", "Après l’invasion mongole", "蒙古入侵之后"),
    title: L("دول ونقوش متنوّعة", "New states, new inscriptions", "De nouveaux États, de nouvelles inscriptions", "诸国兴起，铭文各异"),
    description: L("بعد سقوط الدولة العباسية، نشأت دول وأقاليم إسلامية، وسكّت نقودًا بنقوش تعبّر عن توجهاتها.", "After the Abbasid state fell, new Islamic states and regions emerged, each issuing coins with inscriptions reflecting its outlook.", "Après la chute de l’État abbasside, de nouveaux États et régions islamiques apparaissent, chacun frappant des monnaies aux inscriptions révélatrices de son orientation.", "阿拔斯政权覆亡后，新的伊斯兰国家与地区相继兴起，各自铸币，并刻写体现其取向的铭文。"),
  },
];


const coins = [
  {
    id: "phocas",
    title: L("دينار فوكاس", "Dinar of Phocas", "Dinar de Phocas", "福卡斯第纳尔"),
    description: L("عملة ذهبية من الدولة البيزنطية، ارتبط تداولها بالعرب في الجاهلية حتى نزول الوحي على النبي ﷺ.", "A Byzantine gold dinar used by Arabs in the pre-Islamic era, when it remained in circulation until revelation came to the Prophet ﷺ.", "Dinar d’or byzantin utilisé par les Arabes à l’époque préislamique, jusqu’à la révélation reçue par le Prophète ﷺ.", "拜占庭金币。伊斯兰兴起前，阿拉伯人曾使用这类钱币；先知 ﷺ 开始接受启示时仍在流通。"),
    facts: [L("الدولة البيزنطية", "Byzantine Empire", "Empire byzantin", "拜占庭帝国"), L("حكم فوكاس (602–610م)", "Reign of Phocas (602–610 CE)", "Règne de Phocas (602–610 apr. J.-C.)", "福卡斯统治时期（公元602–610年）"), L("ذهب", "Gold", "Or", "黄金"), L("تداوله العرب قبل الإسلام حتى نزول الوحي على النبي ﷺ", "Used by Arabs before Islam until revelation came to the Prophet ﷺ", "Utilisé par les Arabes avant l’islam jusqu’à la révélation au Prophète ﷺ", "先知 ﷺ 开始接受启示时仍在阿拉伯地区流通")],
  },
  {
    id: "abd-al-malik",
    title: L("دينار عبد الملك بن مروان", "Dinar of Abd al-Malik ibn Marwan", "Dinar d’Abd al-Malik ibn Marwan", "阿卜杜勒·马利克·本·麦尔万第纳尔"),
    description: L("يعد هذا الدينار أول دينار إسلامي مُعرّب بالكامل، وقد سُكّ أثناء خلافة عبد الملك بن مروان عام 77 للهجرة. مثّل اكتمال مرحلة التحول إلى النقد العربي الصرف، وإزالة الرموز المسيحية والتأثيرات الأجنبية من الدنانير والدراهم والفلوس السابقة، واستبدالها بنصوص عربية مستمدة من القرآن الكريم والعقيدة الإسلامية.", "Struck in 77 AH during Abd al-Malik ibn Marwan’s caliphate, this is regarded as the first fully Arabised Islamic dinar. It marked the shift to Arabic-only coinage: Christian symbols and other foreign influences on earlier dinars, dirhams, and fulus gave way to Arabic inscriptions rooted in the Qur’an and Islamic belief.", "Frappé en 77 de l’Hégire sous le califat d’Abd al-Malik ibn Marwan, ce dinar est considéré comme le premier dinar islamique entièrement arabisé. Il marque le passage à une monnaie uniquement arabe : les symboles chrétiens et autres influences étrangères des anciens dinars, dirhams et fulus cèdent la place à des inscriptions inspirées du Coran et de la foi islamique.", "这枚第纳尔铸于哈里发阿卜杜勒·马利克·本·麦尔万在位期间，即伊斯兰历77年，被视为首枚完全阿拉伯化的伊斯兰第纳尔。它标志着钱币转向纯阿拉伯文字：早期第纳尔、迪拉姆和富卢斯上的基督教符号与外来影响，逐渐让位于源自《古兰经》和伊斯兰信仰的阿拉伯文铭文。"),
    facts: [L("الخلافة الأموية", "Umayyad Caliphate", "Califat omeyyade", "倭马亚哈里发国"), L("عبد الملك بن مروان", "Abd al-Malik ibn Marwan", "Abd al-Malik ibn Marwan", "阿卜杜勒·马利克·本·麦尔万"), L("77هـ", "77 AH", "77 de l’hégire", "伊斯兰历77年"), L("نقد إسلامي مُعرّب بالكامل", "Fully Arabised Islamic coinage", "Monnaie islamique entièrement arabisée", "完全阿拉伯化的伊斯兰钱币")],
  },
  {
    id: "fatimid",
    title: L("دينار فاطمي", "Fatimid Dinar", "Dinar fatimide", "法蒂玛第纳尔"),
    description: L("دينار من الدولة الفاطمية، يعود إلى فترة حكم العزيز بالله، وقد سُكّ في مصر.", "An Egyptian dinar from the Fatimid period, minted during al-Aziz Billah’s reign.", "Dinar fatimide frappé en Égypte sous le règne d’al-Aziz Billah.", "法蒂玛王朝的钱币，铸于埃及，属于阿齐兹·比拉在位时期。"),
    facts: [L("الدولة الفاطمية", "Fatimid state", "État fatimide", "法蒂玛王朝"), L("العزيز بالله (365–386هـ)", "Al-Aziz Billah (365–386 AH)", "Al-Aziz Billah (365–386 de l’hégire)", "阿齐兹·比拉（伊斯兰历365–386年）"), L("370هـ · مصر", "370 AH · Egypt", "370 de l’hégire · Égypte", "伊斯兰历370年 · 埃及"), L("ذهب", "Gold", "Or", "黄金")],
  },
  {
    id: "almohad-half-dinar",
    title: L("نصف دينار", "Half Dinar", "Demi-dinar", "半第纳尔"),
    description: L("نصف دينار من دولة الموحدين، خلال فترة حكم عبد المؤمن بن علي الكومي.", "A half dinar of the Almohad state, from the reign of Abd al-Mu’min ibn Ali al-Kumi.", "Demi-dinar almohade du règne d’Abd al-Mu’min ibn Ali al-Kumi.", "穆瓦希德王朝的半第纳尔，属于阿卜杜勒·穆明·本·阿里·库米在位时期。"),
    facts: [L("دولة الموحدين", "Almohad state", "État almohade", "穆瓦希德王朝"), L("عبد المؤمن بن علي الكومي (524–558هـ)", "Abd al-Mu’min ibn Ali al-Kumi (524–558 AH)", "Abd al-Mu’min ibn Ali al-Kumi (524–558 de l’hégire)", "阿卜杜勒·穆明·本·阿里·库米（伊斯兰历524–558年）"), L("ذهب", "Gold", "Or", "黄金")],
  },
  {
    id: "ottoman-mustafa",
    title: L("دينار عثماني", "Ottoman Dinar", "Dinar ottoman", "奥斯曼第纳尔"),
    description: L("دينار عثماني من عهد السلطان مصطفى الأول بن محمد، ضُرب في مصر.", "An Ottoman dinar struck in Egypt during the reign of Sultan Mustafa I ibn Muhammad.", "Dinar ottoman frappé en Égypte sous le règne du sultan Mustafa Ier ibn Muhammad.", "一枚在埃及铸造的奥斯曼第纳尔，属于苏丹穆斯塔法一世·本·穆罕默德在位时期。"),
    facts: [L("الدولة العثمانية", "Ottoman Empire", "Empire ottoman", "奥斯曼帝国"), L("مصطفى الأول بن محمد (1031–1032هـ)", "Mustafa I ibn Muhammad (1031–1032 AH)", "Mustafa Ier ibn Muhammad (1031–1032 de l’hégire)", "穆斯塔法一世·本·穆罕默德（伊斯兰历1031–1032年）"), L("1031هـ · مصر", "1031 AH · Egypt", "1031 de l’hégire · Égypte", "伊斯兰历1031年 · 埃及"), L("ذهب", "Gold", "Or", "黄金")],
  },
  {
    id: "maria-najd",
    title: L("الريال الفرنسي (تالر) — دمغة نجد", "French Riyal (Thaler) — Najd countermark", "Riyal français (thaler) — contremarque du Najd", "法国里亚尔（塔勒）——内志戳记"),
    description: L("ريال فرنسي (تالر) يحمل دمغة نجد. تُنسب القطعة في النص إلى الإمبراطورة ماريا تيريزا.", "A French thaler bearing a Najd countermark; the listing attributes the piece to Empress Maria Theresa.", "Thaler français portant une contremarque du Najd; la notice attribue la pièce à l’impératrice Maria Theresa.", "一枚带有内志戳记的法国塔勒；资料将此币归于玛丽亚·特蕾莎女皇。"),
    facts: [L("الإمبراطورة ماريا تيريزا (1740–1780م)", "Empress Maria Theresa (1740–1780 CE)", "Impératrice Marie-Thérèse (1740–1780 apr. J.-C.)", "玛丽亚·特蕾莎女皇（公元1740–1780年）"), L("دمغة نجد", "Najd countermark", "Contremarque du Najd", "内志戳记"), L("فضة", "Silver", "Argent", "白银")],
  },
  {
    id: "maria-najd-hijaz",
    title: L("الريال الفرنسي (تالر) — دمغة نجد والحجاز", "French Riyal (Thaler) — Najd and Hejaz countermark", "Riyal français (thaler) — contremarque du Najd et du Hedjaz", "法国里亚尔（塔勒）——内志与汉志戳记"),
    description: L("ريال فرنسي (تالر) يحمل دمغة نجد والحجاز. تُنسب القطعة في النص إلى الإمبراطورة ماريا تيريزا.", "A French thaler bearing Najd and Hejaz countermarks; the listing attributes the piece to Empress Maria Theresa.", "Thaler français portant les contremarques du Najd et du Hedjaz; la notice attribue la pièce à l’impératrice Marie-Thérèse.", "一枚带有内志和汉志戳记的法国塔勒；资料将此币归于玛丽亚·特蕾莎女皇。"),
    facts: [L("الإمبراطورة ماريا تيريزا (1740–1780م)", "Empress Maria Theresa (1740–1780 CE)", "Impératrice Marie-Thérèse (1740–1780 apr. J.-C.)", "玛丽亚·特蕾莎女皇（公元1740–1780年）"), L("دمغة نجد والحجاز", "Najd and Hejaz countermark", "Contremarque du Najd et du Hedjaz", "内志与汉志戳记"), L("فضة", "Silver", "Argent", "白银")],
  },
  {
    id: "victoria-rupee",
    title: L("روبية", "Rupee", "Roupie", "卢比"),
    description: L("روبية الملكة فيكتوريا، عليها دمغة. يورد النص عجمان و1256هـ.", "A Queen Victoria rupee with a countermark; the accompanying record associates it with Ajman and 1256 AH.", "Roupie de la reine Victoria portant une contremarque; la notice la rattache à Ajman et à l’année 1256 de l’Hégire.", "一枚带有戳记的维多利亚女王卢比；资料将其与阿治曼及伊斯兰历1256年联系起来。"),
    facts: [L("روبية الملكة فيكتوريا (1840م)، عليها دمغة", "Queen Victoria rupee (1840 CE), countermarked", "Roupie de la reine Victoria (1840 apr. J.-C.), contremarquée", "维多利亚女王卢比（公元1840年），带戳记"), L("عجمان", "Ajman", "Ajman", "阿治曼"), L("1256هـ", "1256 AH", "1256 de l’hégire", "伊斯兰历1256年"), L("فضة", "Silver", "Argent", "白银")],
  },
  {
    id: "saudi-riyal-1354",
    title: L("ريال سعودي — 1354هـ", "Saudi Riyal — 1354 AH", "Riyal saoudien — 1354 de l’hégire", "沙特里亚尔——伊斯兰历1354年"),
    description: L("ريال من عهد الملك عبد العزيز بن عبد الرحمن آل سعود، ضُرب في مكة المكرمة سنة 1354هـ.", "A silver riyal struck in Mecca in 1354 AH, during the reign of King Abdulaziz bin Abdul Rahman Al Saud.", "Riyal en argent frappé à La Mecque en 1354 de l’Hégire, sous le règne du roi Abdelaziz ben Abderrahman Al Saoud.", "一枚银里亚尔，于伊斯兰历1354年在麦加铸造，时值阿卜杜勒阿齐兹·本·阿卜杜勒·拉赫曼·阿勒沙特国王在位。"),
    facts: [L("الملك عبد العزيز بن عبد الرحمن آل سعود (1292–1373هـ)", "King Abdulaziz bin Abdul Rahman Al Saud (1292–1373 AH)", "Roi Abdulaziz ben Abdul Rahman Al Saoud (1292–1373 de l’hégire)", "阿卜杜勒-阿齐兹·本·阿卜杜勒-拉赫曼·阿勒沙特国王（伊斯兰历1292–1373年）"), L("مكة المكرمة · 1354هـ", "Mecca · 1354 AH", "La Mecque · 1354 de l’hégire", "麦加 · 伊斯兰历1354年"), L("فضة", "Silver", "Argent", "白银")],
  },
  {
    id: "saudi-half-qirsh",
    title: L("نصف قرش", "Half Qirsh", "Demi-qirsh", "半皮阿斯特"),
    description: L("نصف قرش من عهد الملك عبد العزيز بن عبد الرحمن آل سعود، مؤرخ بسنة 1356هـ.", "A half qirsh dated 1356 AH, from the reign of King Abdulaziz bin Abdul Rahman Al Saud.", "Demi-qirsh daté de 1356 de l’Hégire, du règne du roi Abdelaziz ben Abderrahman Al Saoud.", "一枚半吉尔什，纪年为伊斯兰历1356年，铸于阿卜杜勒阿齐兹·本·阿卜杜勒拉赫曼·阿勒沙特国王在位时期。"),
    facts: [L("الملك عبد العزيز بن عبد الرحمن آل سعود (1292–1373هـ)", "King Abdulaziz bin Abdul Rahman Al Saud (1292–1373 AH)", "Roi Abdulaziz ben Abdul Rahman Al Saoud (1292–1373 de l’hégire)", "阿卜杜勒-阿齐兹·本·阿卜杜勒-拉赫曼·阿勒沙特国王（伊斯兰历1292–1373年）"), L("1356هـ", "1356 AH", "1356 de l’hégire", "伊斯兰历1356年"), L("فضة", "Silver", "Argent", "白银")],
  },
  {
    id: "saudi-pound",
    title: L("جنيهات سعودية", "Saudi Pounds", "Livres saoudiennes", "沙特镑"),
    description: L("جنيهات سعودية من عهد الملك عبد العزيز بن عبد الرحمن آل سعود، ضُربت في مكة المكرمة سنة 1370هـ.", "Saudi gold pounds minted in Mecca in 1370 AH during the reign of King Abdulaziz bin Abdul Rahman Al Saud.", "Livres d’or saoudiennes frappées à La Mecque en 1370 de l’Hégire, sous le règne du roi Abdelaziz ben Abderrahman Al Saoud.", "沙特金币镑于伊斯兰历1370年在麦加铸造，时值阿卜杜勒阿齐兹·本·阿卜杜勒拉赫曼·阿勒沙特国王在位。"),
    facts: [L("الملك عبد العزيز بن عبد الرحمن آل سعود (1292–1373هـ)", "King Abdulaziz bin Abdul Rahman Al Saud (1292–1373 AH)", "Roi Abdulaziz ben Abdul Rahman Al Saoud (1292–1373 de l’hégire)", "阿卜杜勒-阿齐兹·本·阿卜杜勒-拉赫曼·阿勒沙特国王（伊斯兰历1292–1373年）"), L("مكة المكرمة · 1370هـ", "Mecca · 1370 AH", "La Mecque · 1370 de l’hégire", "麦加 · 伊斯兰历1370年"), L("ذهب", "Gold", "Or", "黄金")],
  },
  {
    id: "ottoman-500-qirsh",
    title: L("500 قرش", "500 Qirsh", "500 qirsh", "500皮阿斯特"),
    description: L("500 قرشًا من الدولة العثمانية في عهد السلطان عبد الحميد الثاني، ضُربت في القسطنطينية سنة 1293هـ.", "A gold 500-qirsh coin of the Ottoman Empire, struck in Constantinople in 1293 AH under Sultan Abdülhamid II.", "Pièce d’or ottomane de 500 qirsh, frappée à Constantinople en 1293 de l’Hégire sous le règne du sultan Abdülhamid II.", "奥斯曼帝国的500库鲁什金币，于伊斯兰历1293年在君士坦丁堡铸造，时值苏丹阿卜杜勒-哈米德二世在位。"),
    facts: [L("الدولة العثمانية", "Ottoman Empire", "Empire ottoman", "奥斯曼帝国"), L("السلطان عبد الحميد الثاني (1293–1327هـ)", "Sultan Abdul Hamid II (1293–1327 AH)", "Sultan Abdülhamid II (1293–1327 de l’hégire)", "苏丹阿卜杜勒·哈米德二世（伊斯兰历1293–1327年）"), L("1293هـ · القسطنطينية", "1293 AH · Constantinople", "1293 de l’hégire · Constantinople", "伊斯兰历1293年 · 君士坦丁堡"), L("ذهب", "Gold", "Or", "黄金")],
  },
];

/* extra history that continues the description of some of the coins */
const notes = {
  "maria-najd": L(
    "بعد توحيد أجزاء من المملكة العربية السعودية، شرع الملك عبدالعزيز في الاهتمام بالجانب الاقتصادي في أركان دولته، فاعتمد الريال الفرنسي وكُتبت كلمة «نجد» على واجهة العملة.",
    "After uniting parts of what became Saudi Arabia, King Abdulaziz turned to the economy of his state. He adopted the Maria Theresa thaler, known locally as the “French riyal”, and had the word “Najd” stamped on its face.",
    "Après avoir unifié une partie de la future Arabie saoudite, le roi Abdelaziz se consacre à l’économie de son État. Il adopte le thaler de Marie-Thérèse, appelé localement « riyal français », et y fait frapper le mot « Najd ».",
    "在统一沙特部分地区后，阿卜杜勒阿齐兹国王开始着手国家经济建设。他采用当地俗称“法国里亚尔”的玛丽亚·特蕾莎塔勒，并在币面加盖“内志”字样。"),
  "maria-najd-hijaz": L(
    "وبعد توحيد الحجاز مع نجد، أُضيفت كلمتا «نجد» و«الحجاز» معًا على العملة، واستمر التعامل بالعملة ذاتها، وهي الريال الفرنسي.",
    "Once the Hejaz was united with Najd, both names, “Najd” and “Hejaz”, were stamped on the coin, and the same “French riyal” stayed in use.",
    "Après l’union du Hedjaz et du Najd, les deux noms, « Najd » et « Hedjaz », sont frappés sur la pièce, et le même « riyal français » reste en usage.",
    "汉志与内志统一后，币面同时加盖“内志”与“汉志”字样，这种“法国里亚尔”继续流通。"),
  "saudi-half-qirsh": L(
    "في عام 1343هـ أمر الملك عبدالعزيز بسك أول عملة سعودية خالصة، وانطلق بعد ذلك سك المزيد من العملات السعودية، مثل القرش ونصف القرش وربع القرش والريال. وفي عام 1356هـ سُك القرش وأجزاؤه بالاسم الجديد للدولة: المملكة العربية السعودية.",
    "In 1343 AH King Abdulaziz ordered the first purely Saudi coinage. More Saudi coins followed, among them the qirsh, half qirsh, quarter qirsh and riyal. In 1356 AH the qirsh and its fractions were struck with the state’s new name: the Kingdom of Saudi Arabia.",
    "En 1343 de l’hégire, le roi Abdelaziz ordonne la frappe des premières monnaies purement saoudiennes. D’autres suivent, dont le qirsh, le demi-qirsh, le quart de qirsh et le riyal. En 1356 de l’hégire, le qirsh et ses fractions sont frappés au nouveau nom de l’État : Royaume d’Arabie saoudite.",
    "伊斯兰历1343年，阿卜杜勒阿齐兹国王下令铸造首批真正的沙特本国钱币。此后又陆续铸造了吉尔什、半吉尔什、四分之一吉尔什和里亚尔等钱币。伊斯兰历1356年，吉尔什及其辅币以新国名“沙特阿拉伯王国”铸造。"),
  "saudi-pound": L(
    "وهي أول جنيه ذهبي سعودي، وقد طُرح للتداول وحُدد سعر صرفه عام 1372هـ. وفي العام نفسه اتخذ الملك عبدالعزيز خطوة هامة بإصدار الريالات الورقية التي عُرفت باسم «إيصالات الحجاج»، إذ خشي من تعرّض قوافل الحجاج للسرقة، فجاءت هذه الخطوة تأكيدًا لحرصه على سلامة قاصدي بيت الله الحرام.",
    "This was the first Saudi gold pound; it was released, and its exchange rate set, in 1372 AH. That same year King Abdulaziz took an important step: paper riyals, known as “pilgrims’ receipts”. He feared that pilgrim caravans might be robbed, and the notes reflected his care for the safety of those travelling to the Sacred House of God.",
    "C’est la première livre d’or saoudienne, mise en circulation en 1372 de l’hégire, année où son taux de change est fixé. La même année, le roi Abdelaziz franchit une étape importante avec les riyals en papier, connus sous le nom de « reçus des pèlerins ». Craignant le vol des caravanes, il veille ainsi à la sécurité de ceux qui se rendent à la Maison sacrée de Dieu.",
    "这是首款沙特金镑，于伊斯兰历1372年投入流通并确定兑换率。同年，阿卜杜勒阿齐兹国王迈出重要一步，发行了被称为“朝觐者收据”的纸质里亚尔。他担心朝觐商队遭遇抢劫，此举体现了他对前往真主禁寺者安全的关怀。"),
  "fatimid": L(
    "تميّزت النقود في العصر الفاطمي بازدهار صناعة السكّ، وتنوّع المعادن المستخدمة، وظهور نقوش وعبارات دينية وسياسية عبّرت عن هوية الدولة ومذهبها الإسماعيلي، فكانت وسيلة للتبادل التجاري وأداة لإظهار شرعية الخلافة الفاطمية ونفوذها السياسي. والدينار الذهبي أهم عملاتها وأبرزها، تميّز بجودة الذهب ودقة النقوش، واستُخدم في التجارة والمعاملات ذات القيمة المرتفعة، وإلى جانبه الدرهم الفضي في المعاملات التجارية، والفلس النحاسي الأقل قيمة في الأسواق والمعاملات اليومية.",
    "Minting flourished under the Fatimids, in a variety of metals. Religious and political inscriptions expressed the state’s identity and its Ismaili creed, so coins served trade and also displayed the caliphate’s legitimacy and political reach. The gold dinar was the most important of them, known for fine gold and precise inscriptions and used in trade and high-value dealings. Alongside it were the silver dirham, used in commerce, and the lower-value copper fals, used in markets and daily life.",
    "La frappe prospère sous les Fatimides, dans des métaux variés. Des inscriptions religieuses et politiques expriment l’identité de l’État et sa doctrine ismaélienne : la monnaie sert au commerce, mais aussi à affirmer la légitimité et l’influence du califat. Le dinar d’or, la plus importante de ces monnaies, est réputé pour la qualité de son or et la finesse de ses inscriptions, et s’emploie dans le commerce et les transactions de valeur. À ses côtés circulent le dirham d’argent, pour le commerce, et le fals de cuivre, de moindre valeur, pour les marchés et la vie quotidienne.",
    "法蒂玛时期铸币业兴盛，所用金属多样，宗教与政治铭文体现了国家身份及其伊斯玛仪派信仰。钱币既是贸易媒介，也用以彰显哈里发国的正统性与政治影响力。其中金第纳尔最为重要，以金质优良、铭文精细著称，用于贸易和大额交易；此外还有用于商业的银迪拉姆，以及价值较低、用于市场和日常交易的铜法尔斯。"),
  "ottoman-mustafa": L(
    "شهدت النقود في الدولة العثمانية تطورًا كبيرًا على امتداد أكثر من ستة قرون، وأصبحت إحدى أبرز مظاهر السيادة العثمانية، إذ حملت اسم السلطان وألقابه وتاريخ توليه الحكم، إلى جانب عبارات دينية ونقوش كتابية. ومن أبرز عملاتها الذهبية «السلطاني»، الذي ظهر في عهد السلطان محمد الفاتح واستُخدم في المعاملات التجارية الكبرى.",
    "Ottoman money developed greatly over more than six centuries and became a leading sign of sovereignty. Coins carried the sultan’s name, titles and accession date, along with religious phrases and inscriptions. Among the best-known gold coins was the sultani, introduced under Sultan Mehmed the Conqueror and used for large commercial transactions.",
    "La monnaie ottomane évolue profondément pendant plus de six siècles et devient un signe majeur de souveraineté : elle porte le nom du sultan, ses titres et sa date d’avènement, ainsi que des formules religieuses et des inscriptions. Parmi ses grandes monnaies d’or figure le sultani, apparu sous le sultan Mehmed le Conquérant et employé pour les grandes transactions.",
    "奥斯曼货币在六百多年间变化巨大，成为主权的重要象征，刻有苏丹的名号、头衔和即位年份，以及宗教语句与铭文。著名金币“苏丹尼”始于征服者穆罕默德苏丹时期，用于大宗商业交易。"),
  "ottoman-500-qirsh": L(
    "تأثرت النقود العثمانية بالتغيرات السياسية والاقتصادية واتساع رقعة الدولة. ففي القرون الأولى كانت «الآقچه» الفضية من أهم وحدات النقد، واستُخدمت في المعاملات اليومية وجمع الضرائب ودفع الرواتب، أما «البارة» فهي فئة نقدية صغيرة أصبحت جزءًا من تقسيمات العملة المتأخرة.",
    "Ottoman money was shaped by political and economic change and by the growth of the empire. In the early centuries the silver akçe was a key unit, used for daily dealings, taxes and salaries. The para was a small denomination that became one of the later currency’s subdivisions.",
    "La monnaie ottomane suit les changements politiques et économiques et l’expansion de l’empire. Aux premiers siècles, l’akçe d’argent est une unité essentielle, utilisée au quotidien, pour les impôts et les salaires. Le para, petite valeur, devient une subdivision de la monnaie plus tardive.",
    "奥斯曼货币深受政治、经济变迁和疆域扩张影响。早期数百年间，银币“阿克切”是最重要的货币单位之一，用于日常交易、征税和发放薪俸；“帕拉”则是小面额单位，后来成为晚期货币的分级单位。"),
  "saudi-riyal-1354": L(
    "وفي هذا العام صدر أول ريال فضي يحمل اسم «المملكة العربية السعودية». ويُعد الريال السعودي من أبرز مظاهر الاستقلال النقدي للمملكة. وقد صدر أول ريال سعودي فضي عام 1346هـ / 1928م في عهد الملك عبدالعزيز، ونُقش عليه أنه ضُرب في مكة المكرمة، وحمل لقب «ملك الحجاز ونجد وملحقاتها»، فكان بداية مهمة في توحيد النظام النقدي تحت سلطة الدولة السعودية.",
    "That year saw the first silver riyal to bear the name “Kingdom of Saudi Arabia”. The Saudi riyal is one of the clearest signs of the Kingdom’s monetary independence. The first silver Saudi riyal was issued in 1346 AH / 1928 CE under King Abdulaziz. Its inscription names Mecca as the mint and gives his title as “King of Hejaz and Najd and their dependencies”. It was an important start in unifying the monetary system under the Saudi state.",
    "Cette année-là paraît le premier riyal d’argent portant le nom de « Royaume d’Arabie saoudite ». Le riyal saoudien est l’un des grands symboles de l’indépendance monétaire du Royaume. Le premier riyal saoudien d’argent est émis en 1346 de l’hégire (1928) sous le roi Abdelaziz. Son inscription cite La Mecque comme atelier et porte le titre de « roi du Hedjaz, du Najd et de leurs dépendances ». Il marque une étape importante vers l’unification monétaire sous l’autorité de l’État saoudien.",
    "同年发行了首枚刻有“沙特阿拉伯王国”国名的银里亚尔。沙特里亚尔是王国货币独立的重要标志。首枚沙特银里亚尔于伊斯兰历1346年（公元1928年）在阿卜杜勒阿齐兹国王时期发行，币文注明铸于麦加，并刻有“汉志、内志及其属地国王”头衔，是在沙特国家治下统一货币体系的重要开端。"),
  "phocas": L(
    "يظهر على وجه الدينار الإمبراطور فوكاس ملتحيًا، يعتمر التاج ويحمل الصليب، وعلى ظهره ملاك واقف يحمل رموزًا مسيحية. وتُنسب القطع المماثلة المحفوظة في المتاحف العالمية إلى دار السك في القسطنطينية، ويبلغ وزن الواحدة منها نحو 4.5 غرام.",
    "The face shows Emperor Phocas, bearded and crowned, holding a cross; on the back stands an angel carrying Christian symbols. Similar pieces in international museums are attributed to the mint of Constantinople and weigh about 4.5 g each.",
    "L’avers montre l’empereur Phocas, barbu et couronné, tenant une croix ; au revers se dresse un ange portant des symboles chrétiens. Les pièces semblables conservées dans les musées internationaux sont attribuées à l’atelier de Constantinople et pèsent environ 4,5 g.",
    "正面为蓄须、戴冠、手持十字架的福卡斯皇帝，背面是手持基督教象征物的站立天使。国际博物馆所藏同类钱币被归于君士坦丁堡造币厂，每枚重约4.5克。"),
  "almohad-half-dinar": L(
    "كان عبد المؤمن بن علي أول خلفاء الموحدين. وتتميز نقودهم بمربع داخل دائرة تملؤه الكتابة العربية دون أي صورة، ونُقشت فيه عبارة «المهدي إمام الأمة القائم بأمر الله»، إشارةً إلى محمد بن تومرت مؤسس الدعوة الموحدية، ويحيط بالمربع اسم الخليفة ولقبه «أمير المؤمنين». ويبلغ وزن قطعة مماثلة محفوظة في فيينا 2.30 غرام.",
    "Abd al-Mu’min ibn Ali was the first Almohad caliph. Almohad coins are known for a square set inside a circle and filled with Arabic script, with no images. The square carries the words “al-Mahdi, imam of the community, who upholds the command of God”, a reference to Muhammad ibn Tumart, founder of the Almohad movement. Around it run the caliph’s name and his title, Commander of the Faithful. A similar piece kept in Vienna weighs 2.30 g.",
    "Abd al-Mu’min ibn Ali est le premier calife almohade. Les monnaies almohades se reconnaissent au carré inscrit dans un cercle et rempli d’écriture arabe, sans aucune image. On y lit « al-Mahdi, imam de la communauté, qui exécute l’ordre de Dieu », allusion à Muhammad ibn Tumart, fondateur du mouvement almohade. Autour figurent le nom du calife et son titre de commandeur des croyants. Une pièce semblable conservée à Vienne pèse 2,30 g.",
    "阿卜杜勒·穆明·本·阿里是穆瓦希德王朝首任哈里发。该王朝钱币以圆内方框为特色，框内满布阿拉伯文，没有图像。框中刻有“马赫迪，奉真主之命的民族伊玛目”，指穆瓦希德运动创始人穆罕默德·本·图马特；四周环绕哈里发之名及“信士的长官”头衔。维也纳所藏一枚同类钱币重2.30克。"),
  "victoria-rupee": L(
    "وكانت الروبية الهندية من العملات الأجنبية المتداولة في الأسواق المحلية قبل توحيد النقد السعودي، إلى جانب الريال الفرنسي والجنيه الإنجليزي. وهي عملة فضية عُرفت في شبه القارة الهندية لمئات السنين، قبل أن تبدأ شركة الهند الشرقية البريطانية بإصدار روبياتها عام 1773م.",
    "The Indian rupee was one of the foreign coins used in local markets before Saudi money was unified, alongside the “French riyal” and the English pound. This silver coin had been known in the Indian subcontinent for hundreds of years before the British East India Company began issuing its own rupees in 1773.",
    "La roupie indienne fait partie des monnaies étrangères en usage sur les marchés locaux avant l’unification de la monnaie saoudienne, avec le « riyal français » et la livre anglaise. Cette pièce d’argent est connue dans le sous-continent indien depuis des siècles lorsque la Compagnie britannique des Indes orientales commence à émettre ses propres roupies en 1773.",
    "在沙特货币统一之前，印度卢比与“法国里亚尔”、英镑一样，是当地市场流通的外国货币之一。这种银币在印度次大陆已流通数百年，1773年英国东印度公司开始发行自己的卢比。"),
};
