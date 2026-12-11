// The landing FAQ — questions and answers in every language of the site, grouped by theme.
// Kept as data rather than i18n messages: long free text (with apostrophes, slashes, "@"…) is safer
// out of the i18n message compiler, and one place holds all three languages side by side.
// Never name the biometric vendor here (confidential): "a certified 3D liveness technology".

export type FaqLang = 'en' | 'fr' | 'ar'
type Text = Record<FaqLang, string>

export interface FaqItem {
  q: Text
  /** Paragraphs of the answer. */
  a: Text[]
  /** Optional bullet list after the paragraphs. */
  list?: Text[]
  /** Paragraphs after the list. */
  after?: Text[]
  /** Adds a "Request a demo" button under the answer. */
  demo?: boolean
}

export interface FaqGroup {
  id: string
  title: Text
  items: FaqItem[]
}

export const FAQ_GROUPS: FaqGroup[] = [
  {
    id: 'general',
    title: { en: 'General & adoption', fr: 'Général et adoption', ar: 'عام والاعتماد' },
    items: [
      {
        q: { en: 'What is PROTEGEY used for?', fr: 'À quoi sert PROTEGEY ?', ar: 'ما هو استخدام PROTEGEY؟' },
        a: [
          {
            en: 'PROTEGEY is an AI-native fraud intelligence, risk and compliance infrastructure designed for regulated financial institutions.',
            fr: "PROTEGEY est une infrastructure d'intelligence anti-fraude, de gestion des risques et de conformité, native IA, conçue pour les institutions financières réglementées.",
            ar: 'PROTEGEY هي بنية تحتية أصيلة بالذكاء الاصطناعي لاستخبارات الاحتيال وإدارة المخاطر والامتثال، مصممة للمؤسسات المالية الخاضعة للتنظيم.',
          },
          {
            en: 'It enables institutions to verify individuals and businesses through KYC and KYB, screen customers against sanctions and politically exposed person (PEP) databases, assess customer risk, monitor transactions in real time, detect fraudulent activity, conduct investigations and support regulatory reporting.',
            fr: "Elle permet aux institutions de vérifier les particuliers et les entreprises (KYC et KYB), de filtrer leurs clients au regard des listes de sanctions et des bases de personnes politiquement exposées (PPE), d'évaluer le risque client, de surveiller les transactions en temps réel, de détecter les activités frauduleuses, de mener des enquêtes et de préparer leurs déclarations réglementaires.",
            ar: 'تمكّن المؤسسات من التحقق من الأفراد والشركات عبر KYC وKYB، وفحص العملاء مقابل قوائم العقوبات وقواعد بيانات الأشخاص المعرّضين سياسياً، وتقييم مخاطر العملاء، ومراقبة المعاملات في الوقت الفعلي، وكشف الأنشطة الاحتيالية، وإجراء التحقيقات، ودعم التقارير التنظيمية.',
          },
          {
            en: 'By connecting these capabilities within a unified infrastructure, PROTEGEY helps institutions prevent financial crime, improve operational efficiency and manage evolving regulatory requirements.',
            fr: "En réunissant ces capacités dans une infrastructure unifiée, PROTEGEY aide les institutions à prévenir la criminalité financière, à gagner en efficacité opérationnelle et à suivre l'évolution des exigences réglementaires.",
            ar: 'ومن خلال ربط هذه القدرات ضمن بنية تحتية موحّدة، تساعد PROTEGEY المؤسسات على منع الجرائم المالية وتحسين الكفاءة التشغيلية ومواكبة المتطلبات التنظيمية المتطورة.',
          },
        ],
      },
      {
        q: { en: 'Who is PROTEGEY designed for?', fr: 'À qui s’adresse PROTEGEY ?', ar: 'لمن صُممت PROTEGEY؟' },
        a: [
          {
            en: 'PROTEGEY is designed for banks, electronic money institutions, payment service providers, mobile money operators, microfinance institutions, remittance companies, digital lenders, fintechs and other regulated financial service providers.',
            fr: "PROTEGEY s'adresse aux banques, établissements de monnaie électronique, prestataires de services de paiement, opérateurs de mobile money, institutions de microfinance, sociétés de transfert d'argent, prêteurs numériques, fintechs et autres prestataires de services financiers réglementés.",
            ar: 'صُممت PROTEGEY للبنوك ومؤسسات النقود الإلكترونية ومقدّمي خدمات الدفع ومشغّلي الأموال عبر الهاتف المحمول ومؤسسات التمويل الأصغر وشركات التحويلات والمقرضين الرقميين وشركات التكنولوجيا المالية وغيرها من مقدّمي الخدمات المالية الخاضعين للتنظيم.',
          },
          {
            en: 'Its configurable architecture supports institutions with different operational models, transaction volumes, risk profiles and regulatory obligations.',
            fr: "Son architecture configurable s'adapte à des institutions aux modèles opérationnels, volumes de transactions, profils de risque et obligations réglementaires différents.",
            ar: 'وتدعم بنيتها القابلة للتهيئة مؤسسات ذات نماذج تشغيلية وأحجام معاملات وملفات مخاطر والتزامات تنظيمية مختلفة.',
          },
        ],
      },
      {
        q: {
          en: 'How is PROTEGEY different from traditional fraud and compliance systems?',
          fr: 'En quoi PROTEGEY se distingue-t-elle des systèmes traditionnels de fraude et de conformité ?',
          ar: 'ما الذي يميّز PROTEGEY عن الأنظمة التقليدية لمكافحة الاحتيال والامتثال؟',
        },
        a: [
          {
            en: 'Traditional systems often operate independently, separating identity verification, AML screening, transaction monitoring and fraud prevention into disconnected environments.',
            fr: "Les systèmes traditionnels fonctionnent souvent de manière isolée : vérification d'identité, filtrage LBC, surveillance des transactions et prévention de la fraude y sont répartis dans des environnements déconnectés.",
            ar: 'غالباً ما تعمل الأنظمة التقليدية بشكل منفصل، إذ تفصل التحقق من الهوية وفحص مكافحة غسل الأموال ومراقبة المعاملات ومنع الاحتيال في بيئات غير مترابطة.',
          },
          {
            en: 'PROTEGEY connects these capabilities within one infrastructure, enabling institutions to assess risk using a broader operational context rather than isolated data points.',
            fr: "PROTEGEY réunit ces capacités dans une seule infrastructure, ce qui permet d'évaluer le risque dans un contexte opérationnel plus large plutôt qu'à partir de données isolées.",
            ar: 'تربط PROTEGEY هذه القدرات ضمن بنية تحتية واحدة، ما يمكّن المؤسسات من تقييم المخاطر في سياق تشغيلي أوسع بدلاً من نقاط بيانات معزولة.',
          },
          {
            en: 'Its configurable architecture and controlled intelligence-sharing capabilities also allow institutions to adapt their defenses and benefit from collaborative fraud intelligence.',
            fr: "Son architecture configurable et ses capacités de partage maîtrisé du renseignement permettent aussi aux institutions d'adapter leurs défenses et de bénéficier d'une intelligence anti-fraude collaborative.",
            ar: 'كما تتيح بنيتها القابلة للتهيئة وقدراتها على المشاركة المنضبطة للمعلومات للمؤسسات تكييف دفاعاتها والاستفادة من الاستخبارات التعاونية لمكافحة الاحتيال.',
          },
        ],
      },
      {
        q: { en: 'Is PROTEGEY focused on Africa?', fr: 'PROTEGEY est-elle centrée sur l’Afrique ?', ar: 'هل تركّز PROTEGEY على أفريقيا؟' },
        a: [
          {
            en: 'Yes. PROTEGEY is designed around the operational, technological and regulatory realities of African financial markets.',
            fr: 'Oui. PROTEGEY est conçue autour des réalités opérationnelles, technologiques et réglementaires des marchés financiers africains.',
            ar: 'نعم. صُممت PROTEGEY حول الواقع التشغيلي والتقني والتنظيمي للأسواق المالية الأفريقية.',
          },
          {
            en: 'The infrastructure supports diverse payment channels, currencies, cross-border financial operations and jurisdiction-specific compliance requirements, while incorporating internationally recognized financial crime prevention practices.',
            fr: 'Elle prend en charge des canaux de paiement et des devises variés, les opérations financières transfrontalières et les exigences de conformité propres à chaque juridiction, tout en intégrant les pratiques internationalement reconnues de prévention de la criminalité financière.',
            ar: 'تدعم البنية التحتية قنوات دفع وعملات متنوعة، والعمليات المالية العابرة للحدود، ومتطلبات الامتثال الخاصة بكل ولاية قضائية، مع دمج الممارسات المعترف بها دولياً لمنع الجرائم المالية.',
          },
          {
            en: 'Its architecture is designed to support expansion beyond Africa as institutional needs evolve.',
            fr: "Son architecture est pensée pour accompagner une expansion au-delà de l'Afrique, au rythme des besoins des institutions.",
            ar: 'وصُممت بنيتها لدعم التوسع خارج أفريقيا مع تطور احتياجات المؤسسات.',
          },
        ],
      },
      {
        q: {
          en: 'Do we need to replace our existing fraud or compliance systems?',
          fr: 'Faut-il remplacer nos systèmes de fraude ou de conformité existants ?',
          ar: 'هل نحتاج إلى استبدال أنظمتنا الحالية لمكافحة الاحتيال أو الامتثال؟',
        },
        a: [
          {
            en: 'No. PROTEGEY can complement existing core banking systems, payment platforms, identity verification providers and compliance applications.',
            fr: "Non. PROTEGEY peut compléter vos systèmes bancaires centraux, plateformes de paiement, prestataires de vérification d'identité et applications de conformité existants.",
            ar: 'لا. يمكن لـ PROTEGEY أن تكمّل الأنظمة المصرفية الأساسية ومنصات الدفع ومقدّمي خدمات التحقق من الهوية وتطبيقات الامتثال القائمة.',
          },
          {
            en: 'Institutions can progressively integrate selected capabilities or consolidate their financial crime prevention operations within PROTEGEY, depending on their existing infrastructure and modernization objectives.',
            fr: "Les institutions peuvent intégrer progressivement certaines capacités ou regrouper leurs opérations de prévention de la criminalité financière dans PROTEGEY, selon leur infrastructure existante et leurs objectifs de modernisation.",
            ar: 'يمكن للمؤسسات دمج قدرات مختارة تدريجياً أو توحيد عمليات منع الجرائم المالية ضمن PROTEGEY، وفقاً لبنيتها التحتية الحالية وأهداف التحديث لديها.',
          },
        ],
      },
    ],
  },
  {
    id: 'identity',
    title: { en: 'Identity, KYC & KYB', fr: 'Identité, KYC et KYB', ar: 'الهوية وKYC وKYB' },
    items: [
      {
        q: { en: 'Does PROTEGEY provide KYC and KYB verification?', fr: 'PROTEGEY assure-t-elle la vérification KYC et KYB ?', ar: 'هل توفّر PROTEGEY التحقق KYC وKYB؟' },
        a: [
          {
            en: 'Yes. Through Pan-ID™, PROTEGEY supports the verification of individuals and businesses, including identity document verification, facial matching, liveness detection, business documentation collection and the screening of beneficial owners and directors.',
            fr: "Oui. Avec Pan-ID™, PROTEGEY permet de vérifier les particuliers et les entreprises : vérification des pièces d'identité, comparaison faciale, détection du vivant, collecte des documents d'entreprise et filtrage des bénéficiaires effectifs et des dirigeants.",
            ar: 'نعم. من خلال Pan-ID™، تدعم PROTEGEY التحقق من الأفراد والشركات، بما في ذلك التحقق من وثائق الهوية ومطابقة الوجه وكشف الحيوية وجمع وثائق الشركات وفحص المستفيدين الحقيقيين والمديرين.',
          },
          {
            en: 'Institutions can configure onboarding workflows according to customer categories, internal policies and applicable regulatory requirements.',
            fr: "Les institutions peuvent configurer leurs parcours d'entrée en relation selon les catégories de clients, leurs politiques internes et les exigences réglementaires applicables.",
            ar: 'يمكن للمؤسسات تهيئة مسارات استقبال العملاء وفقاً لفئات العملاء والسياسات الداخلية والمتطلبات التنظيمية المعمول بها.',
          },
        ],
      },
      {
        q: { en: 'What is 3D liveness detection, and why is it important?', fr: 'Qu’est-ce que la détection du vivant 3D, et pourquoi est-elle importante ?', ar: 'ما هو كشف الحيوية ثلاثي الأبعاد، ولماذا هو مهم؟' },
        a: [
          {
            en: '3D liveness detection helps establish whether a person undergoing remote identity verification is physically present rather than being represented by a photograph, prerecorded video, mask or other presentation attack.',
            fr: "La détection du vivant 3D permet d'établir qu'une personne qui vérifie son identité à distance est physiquement présente, et non représentée par une photo, une vidéo préenregistrée, un masque ou une autre attaque par présentation.",
            ar: 'يساعد كشف الحيوية ثلاثي الأبعاد على التأكد من أن الشخص الخاضع للتحقق من الهوية عن بُعد حاضر فعلياً، وليس ممثلاً بصورة أو فيديو مسجّل مسبقاً أو قناع أو أي هجوم عرض آخر.',
          },
          {
            en: 'PROTEGEY integrates a certified 3D liveness technology to strengthen identity verification and reduce exposure to impersonation and identity-related fraud.',
            fr: "PROTEGEY intègre une technologie certifiée de détection du vivant 3D pour renforcer la vérification d'identité et réduire l'exposition à l'usurpation et à la fraude à l'identité.",
            ar: 'تدمج PROTEGEY تقنية معتمدة لكشف الحيوية ثلاثي الأبعاد لتعزيز التحقق من الهوية والحد من التعرض لانتحال الشخصية والاحتيال المرتبط بالهوية.',
          },
        ],
      },
      {
        q: { en: "What security standards does PROTEGEY's liveness technology meet?", fr: 'À quelles normes de sécurité répond la technologie de détection du vivant de PROTEGEY ?', ar: 'ما معايير الأمان التي تستوفيها تقنية كشف الحيوية في PROTEGEY؟' },
        a: [
          {
            en: 'PROTEGEY integrates a 3D liveness technology that has undergone independent biometric security testing, including testing against CEN/TS 18099, a technical specification addressing biometric presentation attack detection.',
            fr: "PROTEGEY intègre une technologie de détection du vivant 3D qui a fait l'objet de tests indépendants de sécurité biométrique, notamment au regard de la CEN/TS 18099, une spécification technique consacrée à la détection des attaques biométriques par présentation.",
            ar: 'تدمج PROTEGEY تقنية لكشف الحيوية ثلاثي الأبعاد خضعت لاختبارات أمان بيومترية مستقلة، بما في ذلك الاختبار وفق CEN/TS 18099، وهي مواصفة تقنية تتناول كشف هجمات العرض البيومترية.',
          },
          {
            en: 'These assessments provide assurance regarding the tested biometric technology’s resistance to defined attack scenarios.',
            fr: 'Ces évaluations apportent une assurance sur la résistance de la technologie biométrique testée à des scénarios d’attaque définis.',
            ar: 'توفّر هذه التقييمات ضماناً بشأن مقاومة التقنية البيومترية المختبرة لسيناريوهات هجوم محددة.',
          },
          {
            en: 'The certification and testing scope applies to the integrated biometric technology, rather than constituting certification of the entire PROTEGEY infrastructure.',
            fr: "Le périmètre de certification et de test porte sur la technologie biométrique intégrée ; il ne constitue pas une certification de l'ensemble de l'infrastructure PROTEGEY.",
            ar: 'ينطبق نطاق الاعتماد والاختبار على التقنية البيومترية المدمجة، ولا يشكّل اعتماداً للبنية التحتية لـ PROTEGEY بأكملها.',
          },
        ],
      },
      {
        q: { en: 'Can PROTEGEY detect deepfakes and identity impersonation?', fr: 'PROTEGEY peut-elle détecter les deepfakes et l’usurpation d’identité ?', ar: 'هل تستطيع PROTEGEY كشف التزييف العميق وانتحال الهوية؟' },
        a: [
          {
            en: 'PROTEGEY combines 3D liveness detection, facial matching, document verification and identity-related risk signals to help identify impersonation attempts and biometric presentation attacks.',
            fr: "PROTEGEY combine détection du vivant 3D, comparaison faciale, vérification documentaire et signaux de risque liés à l'identité pour aider à repérer les tentatives d'usurpation et les attaques biométriques par présentation.",
            ar: 'تجمع PROTEGEY بين كشف الحيوية ثلاثي الأبعاد ومطابقة الوجه والتحقق من الوثائق وإشارات المخاطر المرتبطة بالهوية للمساعدة في رصد محاولات الانتحال وهجمات العرض البيومترية.',
          },
          {
            en: 'These controls strengthen resistance to sophisticated identity fraud, including certain deepfake-based attacks. No biometric technology can guarantee detection of every possible attack.',
            fr: "Ces contrôles renforcent la résistance aux fraudes à l'identité sophistiquées, y compris certaines attaques par deepfake. Aucune technologie biométrique ne peut garantir la détection de toutes les attaques possibles.",
            ar: 'تعزّز هذه الضوابط مقاومة الاحتيال المتطور في الهوية، بما في ذلك بعض الهجمات القائمة على التزييف العميق. ولا يمكن لأي تقنية بيومترية ضمان كشف كل هجوم ممكن.',
          },
        ],
      },
      {
        q: { en: 'Can PROTEGEY verify businesses and their beneficial owners?', fr: 'PROTEGEY peut-elle vérifier les entreprises et leurs bénéficiaires effectifs ?', ar: 'هل تستطيع PROTEGEY التحقق من الشركات ومستفيديها الحقيقيين؟' },
        a: [
          {
            en: 'Yes. PROTEGEY supports configurable KYB workflows covering business information, corporate documentation, ownership structures, beneficial owners, directors and relevant screening requirements.',
            fr: "Oui. PROTEGEY propose des parcours KYB configurables couvrant les informations sur l'entreprise, les documents sociaux, la structure de l'actionnariat, les bénéficiaires effectifs, les dirigeants et les exigences de filtrage applicables.",
            ar: 'نعم. تدعم PROTEGEY مسارات KYB قابلة للتهيئة تشمل معلومات الشركة ووثائقها وهياكل الملكية والمستفيدين الحقيقيين والمديرين ومتطلبات الفحص ذات الصلة.',
          },
          {
            en: 'Where direct access to official corporate registries is unavailable, institutions can conduct document-based verification and analyst-led due diligence.',
            fr: "Lorsque l'accès direct aux registres officiels des sociétés n'est pas disponible, les institutions peuvent procéder à une vérification documentaire et à une diligence menée par leurs analystes.",
            ar: 'وحيث لا يتوفّر وصول مباشر إلى سجلات الشركات الرسمية، يمكن للمؤسسات إجراء تحقق قائم على الوثائق وعناية واجبة يقودها المحللون.',
          },
        ],
      },
      {
        q: { en: 'Does PROTEGEY support ongoing customer due diligence?', fr: 'PROTEGEY permet-elle une vigilance continue sur les clients ?', ar: 'هل تدعم PROTEGEY العناية الواجبة المستمرة بالعملاء؟' },
        a: [
          {
            en: 'Yes. Customer risk management extends beyond initial onboarding.',
            fr: "Oui. La gestion du risque client va au-delà de l'entrée en relation.",
            ar: 'نعم. تمتد إدارة مخاطر العملاء إلى ما بعد مرحلة الاستقبال الأولي.',
          },
          {
            en: 'PROTEGEY supports periodic reassessment, automatic sanctions rescreening, customer risk evaluation and investigation workflows to help institutions identify changes in customer exposure throughout the financial relationship.',
            fr: "PROTEGEY permet la réévaluation périodique, le nouveau filtrage automatique au regard des listes de sanctions, l'évaluation du risque client et des parcours d'enquête, pour repérer l'évolution de l'exposition d'un client tout au long de la relation.",
            ar: 'تدعم PROTEGEY إعادة التقييم الدورية وإعادة الفحص التلقائي مقابل قوائم العقوبات وتقييم مخاطر العملاء ومسارات التحقيق، لمساعدة المؤسسات على رصد التغيرات في تعرّض العملاء طوال العلاقة المالية.',
          },
        ],
      },
    ],
  },
  {
    id: 'aml',
    title: { en: 'AML, monitoring & fraud', fr: 'LBC, surveillance et fraude', ar: 'مكافحة غسل الأموال والمراقبة والاحتيال' },
    items: [
      {
        q: { en: 'How does PROTEGEY support AML and CFT compliance?', fr: 'Comment PROTEGEY soutient-elle la conformité LBC/FT ?', ar: 'كيف تدعم PROTEGEY الامتثال لمكافحة غسل الأموال وتمويل الإرهاب؟' },
        a: [
          {
            en: 'PROTEGEY supports anti-money laundering and counter-terrorist financing operations through customer due diligence, sanctions and PEP screening, transaction monitoring, risk assessment, investigations and regulatory reporting workflows.',
            fr: 'PROTEGEY soutient la lutte contre le blanchiment de capitaux et le financement du terrorisme grâce à la vigilance client, au filtrage sanctions et PPE, à la surveillance des transactions, à l’évaluation des risques, aux enquêtes et aux déclarations réglementaires.',
            ar: 'تدعم PROTEGEY عمليات مكافحة غسل الأموال وتمويل الإرهاب من خلال العناية الواجبة بالعملاء وفحص العقوبات والأشخاص المعرّضين سياسياً ومراقبة المعاملات وتقييم المخاطر والتحقيقات ومسارات التقارير التنظيمية.',
          },
          {
            en: 'Institutions can configure controls according to applicable regulatory requirements and their internal risk management policies.',
            fr: 'Les institutions configurent leurs contrôles selon les exigences réglementaires applicables et leurs politiques internes de gestion des risques.',
            ar: 'يمكن للمؤسسات تهيئة الضوابط وفقاً للمتطلبات التنظيمية المعمول بها وسياساتها الداخلية لإدارة المخاطر.',
          },
        ],
      },
      {
        q: { en: 'Can PROTEGEY monitor transactions in real time?', fr: 'PROTEGEY peut-elle surveiller les transactions en temps réel ?', ar: 'هل تستطيع PROTEGEY مراقبة المعاملات في الوقت الفعلي؟' },
        a: [
          {
            en: 'Yes. PROTEGEY evaluates transactions against configured monitoring rules, risk thresholds, screening results and relevant contextual signals.',
            fr: 'Oui. PROTEGEY évalue chaque transaction au regard des règles de surveillance configurées, des seuils de risque, des résultats de filtrage et des signaux contextuels pertinents.',
            ar: 'نعم. تقيّم PROTEGEY المعاملات مقابل قواعد المراقبة المهيأة وحدود المخاطر ونتائج الفحص والإشارات السياقية ذات الصلة.',
          },
          {
            en: 'Institutions can receive real-time decisions indicating whether a transaction should proceed, undergo further review or be blocked according to their configured policies and integration logic.',
            fr: "Les institutions reçoivent en temps réel une décision indiquant si la transaction peut passer, doit être examinée ou doit être bloquée, selon leurs politiques et leur logique d'intégration.",
            ar: 'يمكن للمؤسسات تلقي قرارات فورية تحدد ما إذا كان ينبغي تمرير المعاملة أو إخضاعها لمراجعة إضافية أو حظرها وفقاً لسياساتها المهيأة ومنطق التكامل لديها.',
          },
        ],
      },
      {
        q: { en: 'What types of financial crime can PROTEGEY help detect?', fr: 'Quels types de criminalité financière PROTEGEY aide-t-elle à détecter ?', ar: 'ما أنواع الجرائم المالية التي تساعد PROTEGEY على كشفها؟' },
        a: [
          {
            en: 'PROTEGEY supports the detection of suspicious patterns associated with money laundering, transaction structuring, money mule activity, account takeover, identity fraud, unusual transaction behavior, coordinated fraud and other financial crime typologies.',
            fr: "PROTEGEY aide à détecter les schémas suspects liés au blanchiment, au fractionnement des transactions, aux comptes de transit (mules), à la prise de contrôle de compte, à la fraude à l'identité, aux comportements transactionnels inhabituels, à la fraude coordonnée et à d'autres typologies de criminalité financière.",
            ar: 'تدعم PROTEGEY كشف الأنماط المشبوهة المرتبطة بغسل الأموال وتجزئة المعاملات ونشاط حسابات الوسطاء (البغال) والاستيلاء على الحسابات والاحتيال في الهوية والسلوك غير المعتاد في المعاملات والاحتيال المنسّق وغيرها من أنماط الجرائم المالية.',
          },
          {
            en: "Detection capabilities can be adapted to the institution's business model, payment channels and available data.",
            fr: "Les capacités de détection s'adaptent au modèle économique de l'institution, à ses canaux de paiement et aux données disponibles.",
            ar: 'يمكن تكييف قدرات الكشف مع نموذج عمل المؤسسة وقنوات الدفع والبيانات المتاحة.',
          },
        ],
      },
      {
        q: { en: 'Which sanctions and watchlists does PROTEGEY cover?', fr: 'Quelles listes de sanctions et de surveillance PROTEGEY couvre-t-elle ?', ar: 'ما قوائم العقوبات والمراقبة التي تغطيها PROTEGEY؟' },
        a: [
          {
            en: 'PROTEGEY supports screening against major international sanctions lists, including UN, OFAC, European Union, United Kingdom and Canadian sanctions sources, alongside supported regional, national and institution-specific watchlists.',
            fr: "PROTEGEY permet le filtrage au regard des grandes listes de sanctions internationales — ONU, OFAC, Union européenne, Royaume-Uni et Canada — ainsi que des listes régionales, nationales et propres à l'institution prises en charge.",
            ar: 'تدعم PROTEGEY الفحص مقابل قوائم العقوبات الدولية الرئيسية، بما فيها مصادر الأمم المتحدة وOFAC والاتحاد الأوروبي والمملكة المتحدة وكندا، إلى جانب قوائم المراقبة الإقليمية والوطنية والخاصة بالمؤسسة المدعومة.',
          },
          {
            en: 'Institutions can also incorporate private watchlists according to their operational and regulatory requirements.',
            fr: 'Les institutions peuvent aussi ajouter leurs propres listes de surveillance selon leurs besoins opérationnels et réglementaires.',
            ar: 'ويمكن للمؤسسات أيضاً إدراج قوائم مراقبة خاصة بها وفقاً لمتطلباتها التشغيلية والتنظيمية.',
          },
          {
            en: 'Exact source coverage, update frequency and access to premium intelligence datasets depend on the agreed deployment and service configuration.',
            fr: "La couverture exacte des sources, la fréquence de mise à jour et l'accès aux jeux de données premium dépendent du déploiement et de la configuration de service convenus.",
            ar: 'تعتمد التغطية الدقيقة للمصادر وتواتر التحديث والوصول إلى مجموعات البيانات الاستخباراتية المتميزة على نموذج النشر وتهيئة الخدمة المتفق عليهما.',
          },
        ],
      },
      {
        q: { en: 'How does PROTEGEY help reduce false positives?', fr: 'Comment PROTEGEY aide-t-elle à réduire les faux positifs ?', ar: 'كيف تساعد PROTEGEY على تقليل الإنذارات الكاذبة؟' },
        a: [
          {
            en: 'PROTEGEY enables institutions to combine contextual risk information, configurable detection rules, customer segmentation and adjustable thresholds to improve alert relevance.',
            fr: 'PROTEGEY permet de combiner informations de risque contextuelles, règles de détection configurables, segmentation de la clientèle et seuils ajustables pour améliorer la pertinence des alertes.',
            ar: 'تمكّن PROTEGEY المؤسسات من الجمع بين معلومات المخاطر السياقية وقواعد الكشف القابلة للتهيئة وتقسيم العملاء والحدود القابلة للتعديل لتحسين دقة التنبيهات.',
          },
          {
            en: 'Compliance teams can test monitoring scenarios before activation, evaluate detection outcomes and refine their controls while maintaining explainability and human oversight.',
            fr: "Les équipes conformité peuvent tester les scénarios de surveillance avant de les activer, évaluer les résultats de détection et affiner leurs contrôles, tout en conservant l'explicabilité et la supervision humaine.",
            ar: 'يمكن لفرق الامتثال اختبار سيناريوهات المراقبة قبل تفعيلها وتقييم نتائج الكشف وتحسين ضوابطها مع الحفاظ على قابلية التفسير والإشراف البشري.',
          },
          {
            en: "Actual improvements depend on data quality, configuration and the institution's operating environment.",
            fr: "Les gains réels dépendent de la qualité des données, de la configuration et de l'environnement opérationnel de l'institution.",
            ar: 'تعتمد التحسينات الفعلية على جودة البيانات والتهيئة وبيئة عمل المؤسسة.',
          },
        ],
      },
      {
        q: { en: 'Can PROTEGEY monitor cross-border transactions and multiple currencies?', fr: 'PROTEGEY peut-elle surveiller les transactions transfrontalières et multidevises ?', ar: 'هل تستطيع PROTEGEY مراقبة المعاملات العابرة للحدود ومتعددة العملات؟' },
        a: [
          {
            en: 'Yes. PROTEGEY supports multi-currency transaction monitoring and jurisdiction-specific risk configurations.',
            fr: 'Oui. PROTEGEY prend en charge la surveillance multidevise des transactions et des paramétrages de risque propres à chaque juridiction.',
            ar: 'نعم. تدعم PROTEGEY مراقبة المعاملات متعددة العملات وتهيئات المخاطر الخاصة بكل ولاية قضائية.',
          },
          {
            en: 'Institutions can establish different thresholds, monitoring scenarios and risk policies according to currencies, transaction corridors, counterparties and applicable regulatory requirements.',
            fr: 'Les institutions peuvent définir des seuils, scénarios de surveillance et politiques de risque différents selon les devises, les corridors de transactions, les contreparties et les exigences réglementaires applicables.',
            ar: 'يمكن للمؤسسات وضع حدود وسيناريوهات مراقبة وسياسات مخاطر مختلفة وفقاً للعملات وممرات المعاملات والأطراف المقابلة والمتطلبات التنظيمية المعمول بها.',
          },
        ],
      },
      {
        q: { en: 'Does PROTEGEY support cryptocurrency and stablecoin-related compliance?', fr: 'PROTEGEY prend-elle en charge la conformité liée aux cryptomonnaies et aux stablecoins ?', ar: 'هل تدعم PROTEGEY الامتثال المتعلق بالعملات المشفرة والعملات المستقرة؟' },
        a: [
          {
            en: 'PROTEGEY supports selected digital asset compliance capabilities, including wallet address screening against supported sanctions sources, stablecoin-related monitoring scenarios and controls for applicable Travel Rule information.',
            fr: "PROTEGEY offre certaines capacités de conformité pour les actifs numériques : filtrage des adresses de portefeuille au regard des sources de sanctions prises en charge, scénarios de surveillance liés aux stablecoins et contrôles des informations requises par la Travel Rule.",
            ar: 'تدعم PROTEGEY قدرات مختارة للامتثال في مجال الأصول الرقمية، منها فحص عناوين المحافظ مقابل مصادر العقوبات المدعومة، وسيناريوهات مراقبة مرتبطة بالعملات المستقرة، وضوابط لمعلومات قاعدة السفر (Travel Rule) المعمول بها.',
          },
          {
            en: 'The scope of blockchain analytics, wallet attribution and jurisdiction-specific digital asset compliance requirements is assessed during implementation.',
            fr: "Le périmètre de l'analyse blockchain, de l'attribution des portefeuilles et des exigences propres à chaque juridiction en matière d'actifs numériques est évalué lors de la mise en œuvre.",
            ar: 'يُقيَّم نطاق تحليلات سلاسل الكتل ونسب المحافظ ومتطلبات امتثال الأصول الرقمية الخاصة بكل ولاية قضائية أثناء التنفيذ.',
          },
        ],
      },
    ],
  },
  {
    id: 'ai',
    title: { en: 'AI & Pan-Studio™', fr: 'IA et Pan-Studio™', ar: 'الذكاء الاصطناعي وPan-Studio™' },
    items: [
      {
        q: { en: 'What makes PROTEGEY an AI-native infrastructure?', fr: 'Qu’est-ce qui fait de PROTEGEY une infrastructure native IA ?', ar: 'ما الذي يجعل PROTEGEY بنية تحتية أصيلة بالذكاء الاصطناعي؟' },
        a: [
          {
            en: "Artificial intelligence is incorporated into PROTEGEY's approach to financial crime detection, risk analysis and institutional configuration rather than being treated solely as an additional interface.",
            fr: "L'intelligence artificielle est intégrée à l'approche de PROTEGEY en matière de détection de la criminalité financière, d'analyse des risques et de configuration, plutôt que d'être une simple interface supplémentaire.",
            ar: 'الذكاء الاصطناعي مدمج في نهج PROTEGEY لكشف الجرائم المالية وتحليل المخاطر وتهيئة المؤسسات، وليس مجرد واجهة إضافية.',
          },
          {
            en: 'The infrastructure combines configurable detection logic, contextual risk analysis, connected intelligence and AI-assisted rule creation to help institutions identify suspicious patterns and adapt their controls more efficiently.',
            fr: "L'infrastructure combine logique de détection configurable, analyse contextuelle des risques, intelligence connectée et création de règles assistée par IA pour aider les institutions à repérer les schémas suspects et à adapter leurs contrôles plus efficacement.",
            ar: 'تجمع البنية التحتية بين منطق كشف قابل للتهيئة وتحليل سياقي للمخاطر واستخبارات مترابطة وإنشاء قواعد بمساعدة الذكاء الاصطناعي لمساعدة المؤسسات على رصد الأنماط المشبوهة وتكييف ضوابطها بكفاءة أكبر.',
          },
          {
            en: 'AI-assisted capabilities complement established risk controls and human decision-making.',
            fr: "Les capacités assistées par IA complètent les contrôles de risque établis et la décision humaine.",
            ar: 'تكمّل القدرات المدعومة بالذكاء الاصطناعي ضوابط المخاطر القائمة واتخاذ القرار البشري.',
          },
        ],
      },
      {
        q: { en: 'How does artificial intelligence improve financial crime detection?', fr: 'Comment l’intelligence artificielle améliore-t-elle la détection de la criminalité financière ?', ar: 'كيف يحسّن الذكاء الاصطناعي كشف الجرائم المالية؟' },
        a: [
          {
            en: 'AI-assisted analysis helps institutions evaluate relationships and contextual patterns across multiple risk signals, supporting the identification of suspicious behavior that may be difficult to recognize through isolated checks.',
            fr: "L'analyse assistée par IA aide à évaluer les relations et les schémas contextuels entre de multiples signaux de risque, pour identifier des comportements suspects difficiles à repérer par des contrôles isolés.",
            ar: 'يساعد التحليل المدعوم بالذكاء الاصطناعي المؤسسات على تقييم العلاقات والأنماط السياقية عبر إشارات مخاطر متعددة، ما يدعم رصد سلوكيات مشبوهة قد يصعب اكتشافها بفحوصات منفردة.',
          },
          {
            en: 'By combining these insights with configurable rules and institutional policies, PROTEGEY helps compliance teams develop more informed and adaptive detection strategies.',
            fr: 'En combinant ces éclairages avec des règles configurables et les politiques de l’institution, PROTEGEY aide les équipes conformité à bâtir des stratégies de détection plus éclairées et plus adaptatives.',
            ar: 'ومن خلال الجمع بين هذه الرؤى والقواعد القابلة للتهيئة وسياسات المؤسسة، تساعد PROTEGEY فرق الامتثال على تطوير استراتيجيات كشف أكثر استنارة وقدرة على التكيّف.',
          },
        ],
      },
      {
        q: { en: 'Can compliance teams create monitoring rules without writing code?', fr: 'Les équipes conformité peuvent-elles créer des règles de surveillance sans écrire de code ?', ar: 'هل يمكن لفرق الامتثال إنشاء قواعد مراقبة دون كتابة شيفرة برمجية؟' },
        a: [
          {
            en: 'Yes. Through Pan-Studio™, authorized compliance and risk professionals can describe monitoring scenarios using natural language.',
            fr: 'Oui. Avec Pan-Studio™, les professionnels habilités de la conformité et des risques décrivent leurs scénarios de surveillance en langage naturel.',
            ar: 'نعم. من خلال Pan-Studio™، يمكن لمختصي الامتثال والمخاطر المخوّلين وصف سيناريوهات المراقبة باللغة الطبيعية.',
          },
          {
            en: 'The infrastructure assists in translating these requirements into configurable detection rules that can be reviewed, simulated and approved before activation.',
            fr: "L'infrastructure aide à traduire ces besoins en règles de détection configurables, qui peuvent être relues, simulées et approuvées avant activation.",
            ar: 'تساعد البنية التحتية في تحويل هذه المتطلبات إلى قواعد كشف قابلة للتهيئة يمكن مراجعتها ومحاكاتها واعتمادها قبل التفعيل.',
          },
          {
            en: 'This reduces dependence on engineering teams for routine changes to monitoring policies.',
            fr: 'Les équipes dépendent ainsi beaucoup moins des développeurs pour les modifications courantes de leurs politiques de surveillance.',
            ar: 'ويقلل ذلك الاعتماد على الفرق الهندسية في التغييرات الروتينية لسياسات المراقبة.',
          },
        ],
      },
      {
        q: { en: 'Can institutions test detection rules before activating them?', fr: 'Les institutions peuvent-elles tester les règles de détection avant de les activer ?', ar: 'هل يمكن للمؤسسات اختبار قواعد الكشف قبل تفعيلها؟' },
        a: [
          {
            en: 'Yes. PROTEGEY supports rule simulation, enabling authorized users to evaluate how a proposed monitoring scenario behaves under defined transaction conditions before introducing it into live operations.',
            fr: "Oui. PROTEGEY permet de simuler les règles : les utilisateurs habilités évaluent le comportement d'un scénario de surveillance dans des conditions de transaction définies, avant de le mettre en production.",
            ar: 'نعم. تدعم PROTEGEY محاكاة القواعد، ما يمكّن المستخدمين المخوّلين من تقييم سلوك سيناريو المراقبة المقترح في ظروف معاملات محددة قبل إدخاله في العمليات الفعلية.',
          },
          {
            en: 'This helps institutions assess rule behavior, refine thresholds and reduce unintended operational disruption.',
            fr: 'Les institutions évaluent ainsi le comportement des règles, affinent leurs seuils et limitent les perturbations opérationnelles involontaires.',
            ar: 'يساعد ذلك المؤسسات على تقييم سلوك القواعد وتحسين الحدود والحد من الاضطرابات التشغيلية غير المقصودة.',
          },
        ],
      },
      {
        q: { en: 'Are AI-assisted decisions explainable?', fr: 'Les décisions assistées par IA sont-elles explicables ?', ar: 'هل القرارات المدعومة بالذكاء الاصطناعي قابلة للتفسير؟' },
        a: [
          {
            en: 'PROTEGEY is designed to support explainable risk decisions by providing relevant detection rules, thresholds, observed values and contextual information behind generated alerts.',
            fr: 'PROTEGEY est conçue pour des décisions de risque explicables : chaque alerte est accompagnée des règles de détection, des seuils, des valeurs observées et des informations contextuelles qui l’ont déclenchée.',
            ar: 'صُممت PROTEGEY لدعم قرارات مخاطر قابلة للتفسير، من خلال توفير قواعد الكشف والحدود والقيم المرصودة والمعلومات السياقية الكامنة وراء التنبيهات الصادرة.',
          },
          {
            en: 'This enables authorized analysts to understand, investigate and document the reasons for suspicious activity assessments.',
            fr: "Les analystes habilités peuvent ainsi comprendre, instruire et documenter les raisons d'une évaluation d'activité suspecte.",
            ar: 'يمكّن ذلك المحللين المخوّلين من فهم أسباب تقييمات النشاط المشبوه والتحقيق فيها وتوثيقها.',
          },
        ],
      },
      {
        q: { en: 'Does artificial intelligence replace compliance officers?', fr: 'L’intelligence artificielle remplace-t-elle les responsables conformité ?', ar: 'هل يحل الذكاء الاصطناعي محل مسؤولي الامتثال؟' },
        a: [
          {
            en: 'No. PROTEGEY is designed to augment institutional expertise, not replace it.',
            fr: "Non. PROTEGEY est conçue pour renforcer l'expertise de l'institution, pas pour la remplacer.",
            ar: 'لا. صُممت PROTEGEY لتعزيز خبرة المؤسسة لا لاستبدالها.',
          },
          {
            en: 'Compliance officers retain responsibility for risk policies, investigations, regulatory decisions and applicable reporting obligations. AI-assisted capabilities help teams analyze information, identify patterns and operate more efficiently within institution-defined controls.',
            fr: "Les responsables conformité restent responsables des politiques de risque, des enquêtes, des décisions réglementaires et des obligations déclaratives. Les capacités assistées par IA aident les équipes à analyser l'information, à repérer des schémas et à travailler plus efficacement dans le cadre de contrôle défini par l'institution.",
            ar: 'يظل مسؤولو الامتثال مسؤولين عن سياسات المخاطر والتحقيقات والقرارات التنظيمية والتزامات الإبلاغ المعمول بها. وتساعد القدرات المدعومة بالذكاء الاصطناعي الفرق على تحليل المعلومات ورصد الأنماط والعمل بكفاءة أكبر ضمن الضوابط التي تحددها المؤسسة.',
          },
        ],
      },
      {
        q: { en: 'Does PROTEGEY use customer data to train its AI models?', fr: 'PROTEGEY utilise-t-elle les données clients pour entraîner ses modèles d’IA ?', ar: 'هل تستخدم PROTEGEY بيانات العملاء لتدريب نماذج الذكاء الاصطناعي؟' },
        a: [
          {
            en: 'Institutional data processing is governed by the applicable commercial agreement, data protection terms and agreed service configuration.',
            fr: "Le traitement des données de l'institution est régi par l'accord commercial applicable, les clauses de protection des données et la configuration de service convenue.",
            ar: 'تخضع معالجة بيانات المؤسسة للاتفاقية التجارية المعمول بها وشروط حماية البيانات وتهيئة الخدمة المتفق عليها.',
          },
          {
            en: 'Any use of customer data for model training must be explicitly addressed within those arrangements and comply with applicable data protection requirements.',
            fr: "Toute utilisation de données clients pour l'entraînement de modèles doit être explicitement prévue dans ces accords et respecter les exigences applicables en matière de protection des données.",
            ar: 'ويجب أن يُنصّ صراحةً على أي استخدام لبيانات العملاء في تدريب النماذج ضمن تلك الترتيبات، وأن يمتثل لمتطلبات حماية البيانات المعمول بها.',
          },
        ],
      },
    ],
  },
  {
    id: 'network',
    title: { en: 'Collaborative intelligence', fr: 'Intelligence collaborative', ar: 'الاستخبارات التعاونية' },
    items: [
      {
        q: { en: 'Can multiple financial institutions share fraud intelligence?', fr: 'Plusieurs institutions financières peuvent-elles partager du renseignement anti-fraude ?', ar: 'هل يمكن لعدة مؤسسات مالية تبادل المعلومات الاستخباراتية عن الاحتيال؟' },
        a: [
          {
            en: 'Yes. PROTEGEY enables verified participating institutions to exchange authorized fraud intelligence through its controlled intelligence-sharing infrastructure.',
            fr: 'Oui. PROTEGEY permet aux institutions participantes vérifiées d’échanger du renseignement anti-fraude autorisé grâce à son infrastructure de partage maîtrisé.',
            ar: 'نعم. تمكّن PROTEGEY المؤسسات المشاركة الموثّقة من تبادل المعلومات الاستخباراتية المصرّح بها عن الاحتيال عبر بنيتها التحتية للمشاركة المنضبطة.',
          },
          {
            en: 'This helps institutions benefit from a broader understanding of emerging threats, recurring fraud patterns and suspicious activity beyond their individual operating environments.',
            fr: 'Chaque institution bénéficie ainsi d’une vision plus large des menaces émergentes, des schémas de fraude récurrents et des activités suspectes, au-delà de son seul périmètre.',
            ar: 'ويساعد ذلك المؤسسات على الاستفادة من فهم أوسع للتهديدات الناشئة وأنماط الاحتيال المتكررة والأنشطة المشبوهة خارج نطاق بيئتها التشغيلية الفردية.',
          },
        ],
      },
      {
        q: { en: 'Is fraud intelligence automatically shared with other institutions?', fr: 'Le renseignement anti-fraude est-il automatiquement partagé avec d’autres institutions ?', ar: 'هل تُشارك المعلومات الاستخباراتية عن الاحتيال تلقائياً مع مؤسسات أخرى؟' },
        a: [
          {
            en: 'No. Participating institutions retain control over their intelligence-sharing preferences.',
            fr: 'Non. Les institutions participantes gardent la maîtrise de leurs préférences de partage.',
            ar: 'لا. تحتفظ المؤسسات المشاركة بالتحكم في تفضيلات مشاركة المعلومات الخاصة بها.',
          },
          {
            en: 'They determine what information can be shared, which counterparties are authorized to receive it and how long access remains available.',
            fr: 'Elles décident des informations partageables, des contreparties autorisées à les recevoir et de la durée pendant laquelle l’accès reste ouvert.',
            ar: 'وهي التي تحدد المعلومات القابلة للمشاركة، والأطراف المخوّلة بتلقيها، ومدة إتاحة الوصول.',
          },
          {
            en: 'Participation in the network does not automatically grant other institutions access to confidential customer information or transaction records.',
            fr: 'La participation au réseau ne donne pas automatiquement aux autres institutions accès aux informations confidentielles sur les clients ni aux historiques de transactions.',
            ar: 'ولا تمنح المشاركة في الشبكة المؤسسات الأخرى تلقائياً حق الوصول إلى معلومات العملاء السرية أو سجلات المعاملات.',
          },
        ],
      },
      {
        q: { en: 'Can PROTEGEY identify coordinated fraud across institutions?', fr: 'PROTEGEY peut-elle identifier une fraude coordonnée entre plusieurs institutions ?', ar: 'هل تستطيع PROTEGEY رصد الاحتيال المنسّق بين المؤسسات؟' },
        a: [
          {
            en: "PROTEGEY's connected intelligence capabilities are designed to help identify relationships between suspicious identities, devices, accounts, counterparties and transactions.",
            fr: "Les capacités d'intelligence connectée de PROTEGEY aident à identifier les liens entre identités, appareils, comptes, contreparties et transactions suspects.",
            ar: 'صُممت قدرات الاستخبارات المترابطة في PROTEGEY للمساعدة في رصد العلاقات بين الهويات والأجهزة والحسابات والأطراف المقابلة والمعاملات المشبوهة.',
          },
          {
            en: 'Where participating institutions authorize relevant intelligence sharing, these capabilities can support the identification of recurring threats and coordinated fraud patterns across institutional boundaries.',
            fr: 'Lorsque les institutions participantes autorisent le partage, ces capacités permettent de repérer des menaces récurrentes et des schémas de fraude coordonnée qui dépassent les frontières d’une seule institution.',
            ar: 'وحيث تأذن المؤسسات المشاركة بمشاركة المعلومات ذات الصلة، يمكن لهذه القدرات دعم رصد التهديدات المتكررة وأنماط الاحتيال المنسّق عبر حدود المؤسسات.',
          },
        ],
      },
      {
        q: { en: 'How does PROTEGEY protect confidentiality when institutions share intelligence?', fr: 'Comment PROTEGEY protège-t-elle la confidentialité lors du partage de renseignement ?', ar: 'كيف تحمي PROTEGEY السرية عند تبادل المؤسسات للمعلومات؟' },
        a: [
          {
            en: 'PROTEGEY supports institution-controlled sharing permissions, restricted access and privacy-preserving intelligence exchange.',
            fr: 'PROTEGEY repose sur des autorisations de partage contrôlées par chaque institution, un accès restreint et un échange de renseignement respectueux de la vie privée.',
            ar: 'تدعم PROTEGEY أذونات مشاركة تتحكم فيها المؤسسة، ووصولاً مقيّداً، وتبادلاً للمعلومات يحافظ على الخصوصية.',
          },
          {
            en: 'Institutions retain control over authorized information, recipients and sharing duration, subject to applicable legal and data protection requirements.',
            fr: 'Les institutions gardent la maîtrise des informations autorisées, des destinataires et de la durée du partage, dans le respect des exigences légales et de protection des données applicables.',
            ar: 'وتحتفظ المؤسسات بالتحكم في المعلومات المصرّح بها والجهات المتلقية ومدة المشاركة، وفقاً للمتطلبات القانونية ومتطلبات حماية البيانات المعمول بها.',
          },
        ],
      },
    ],
  },
  {
    id: 'compliance',
    title: { en: 'Compliance, security & deployment', fr: 'Conformité, sécurité et déploiement', ar: 'الامتثال والأمان والنشر' },
    items: [
      {
        q: { en: 'Can PROTEGEY adapt to different regulatory frameworks?', fr: 'PROTEGEY peut-elle s’adapter à différents cadres réglementaires ?', ar: 'هل تستطيع PROTEGEY التكيّف مع أطر تنظيمية مختلفة؟' },
        a: [
          {
            en: 'Yes. PROTEGEY is designed as a configurable infrastructure rather than a solution hardcoded to a single regulatory framework.',
            fr: "Oui. PROTEGEY est une infrastructure configurable, et non une solution figée sur un seul cadre réglementaire.",
            ar: 'نعم. صُممت PROTEGEY كبنية تحتية قابلة للتهيئة، لا كحل مقيّد بإطار تنظيمي واحد.',
          },
          {
            en: 'Institutions can adapt monitoring rules, screening requirements, risk thresholds, investigation workflows and reporting configurations according to their jurisdiction, supervisory requirements and internal policies.',
            fr: "Les institutions adaptent leurs règles de surveillance, exigences de filtrage, seuils de risque, parcours d'enquête et paramètres de déclaration selon leur juridiction, les attentes de leur superviseur et leurs politiques internes.",
            ar: 'يمكن للمؤسسات تكييف قواعد المراقبة ومتطلبات الفحص وحدود المخاطر ومسارات التحقيق وتهيئات التقارير وفقاً لولايتها القضائية ومتطلبات الجهات الرقابية وسياساتها الداخلية.',
          },
        ],
      },
      {
        q: { en: 'Does using PROTEGEY guarantee regulatory compliance?', fr: 'Utiliser PROTEGEY garantit-il la conformité réglementaire ?', ar: 'هل يضمن استخدام PROTEGEY الامتثال التنظيمي؟' },
        a: [
          {
            en: "No technology provider can independently guarantee an institution's regulatory compliance.",
            fr: "Aucun fournisseur de technologie ne peut garantir à lui seul la conformité réglementaire d'une institution.",
            ar: 'لا يمكن لأي مزوّد تقنية أن يضمن بمفرده الامتثال التنظيمي لمؤسسة ما.',
          },
          {
            en: 'PROTEGEY provides capabilities that support financial crime prevention, compliance operations, documentation and regulatory reporting. Institutions remain responsible for interpreting applicable regulations, establishing appropriate controls and fulfilling their legal obligations.',
            fr: "PROTEGEY fournit des capacités qui soutiennent la prévention de la criminalité financière, les opérations de conformité, la documentation et les déclarations réglementaires. Les institutions restent responsables de l'interprétation des réglementations applicables, de la mise en place de contrôles adaptés et du respect de leurs obligations légales.",
            ar: 'توفّر PROTEGEY قدرات تدعم منع الجرائم المالية وعمليات الامتثال والتوثيق والتقارير التنظيمية. وتظل المؤسسات مسؤولة عن تفسير اللوائح المعمول بها ووضع الضوابط المناسبة والوفاء بالتزاماتها القانونية.',
          },
        ],
      },
      {
        q: { en: 'Can PROTEGEY support multiple subsidiaries or legal entities?', fr: 'PROTEGEY peut-elle gérer plusieurs filiales ou entités juridiques ?', ar: 'هل تدعم PROTEGEY عدة شركات تابعة أو كيانات قانونية؟' },
        a: [
          {
            en: 'Yes. PROTEGEY supports distinct operational environments for multiple entities within a financial group.',
            fr: 'Oui. PROTEGEY propose des environnements opérationnels distincts pour les différentes entités d’un groupe financier.',
            ar: 'نعم. تدعم PROTEGEY بيئات تشغيلية مستقلة لعدة كيانات ضمن مجموعة مالية.',
          },
          {
            en: 'Each entity can maintain its own customers, transactions, monitoring rules, access permissions and risk configurations, while authorized group-level users can benefit from consolidated oversight.',
            fr: "Chaque entité conserve ses propres clients, transactions, règles de surveillance, droits d'accès et paramètres de risque, tandis que les utilisateurs habilités au niveau du groupe disposent d'une supervision consolidée.",
            ar: 'يحتفظ كل كيان بعملائه ومعاملاته وقواعد المراقبة وأذونات الوصول وتهيئات المخاطر الخاصة به، بينما يستفيد المستخدمون المخوّلون على مستوى المجموعة من إشراف موحّد.',
          },
        ],
      },
      {
        q: { en: 'Does PROTEGEY support regulatory reporting?', fr: 'PROTEGEY prend-elle en charge les déclarations réglementaires ?', ar: 'هل تدعم PROTEGEY التقارير التنظيمية؟' },
        a: [
          {
            en: 'Yes. PROTEGEY supports structured investigation records, audit trails and the preparation of regulatory reports using supported jurisdiction-specific formats.',
            fr: "Oui. PROTEGEY permet de constituer des dossiers d'enquête structurés et des pistes d'audit, et de préparer les déclarations réglementaires dans les formats pris en charge propres à chaque juridiction.",
            ar: 'نعم. تدعم PROTEGEY سجلات تحقيق منظّمة ومسارات تدقيق وإعداد التقارير التنظيمية بالصيغ المدعومة الخاصة بكل ولاية قضائية.',
          },
          {
            en: 'Reports remain subject to review and approval by authorized institutional personnel before submission to the relevant authorities.',
            fr: "Les déclarations restent soumises à la relecture et à l'approbation du personnel habilité de l'institution avant leur transmission aux autorités compétentes.",
            ar: 'وتظل التقارير خاضعة للمراجعة والاعتماد من قبل موظفي المؤسسة المخوّلين قبل تقديمها إلى السلطات المختصة.',
          },
        ],
      },
      {
        q: { en: 'Where is institutional data hosted?', fr: 'Où sont hébergées les données de l’institution ?', ar: 'أين تُستضاف بيانات المؤسسة؟' },
        a: [
          {
            en: 'PROTEGEY offers shared cloud, dedicated cloud and on-premise deployment options.',
            fr: 'PROTEGEY propose un déploiement en cloud mutualisé, en cloud dédié ou sur site (on-premise).',
            ar: 'تقدّم PROTEGEY خيارات نشر عبر السحابة المشتركة والسحابة المخصصة والنشر داخل مقر المؤسسة.',
          },
          {
            en: 'Hosting locations, backup arrangements and data residency requirements are established according to the selected deployment model, applicable regulatory obligations and contractual arrangements.',
            fr: "Les lieux d'hébergement, les dispositifs de sauvegarde et les exigences de localisation des données sont définis selon le modèle de déploiement retenu, les obligations réglementaires applicables et les dispositions contractuelles.",
            ar: 'تُحدَّد مواقع الاستضافة وترتيبات النسخ الاحتياطي ومتطلبات إقامة البيانات وفقاً لنموذج النشر المختار والالتزامات التنظيمية المعمول بها والترتيبات التعاقدية.',
          },
        ],
      },
      {
        q: { en: 'Can institutions retain control over their data?', fr: 'Les institutions gardent-elles la maîtrise de leurs données ?', ar: 'هل تحتفظ المؤسسات بالتحكم في بياناتها؟' },
        a: [
          {
            en: 'Yes. PROTEGEY supports institutional control over data access, export, deletion and intelligence-sharing permissions.',
            fr: "Oui. PROTEGEY permet à l'institution de maîtriser l'accès à ses données, leur export, leur suppression et les autorisations de partage de renseignement.",
            ar: 'نعم. تدعم PROTEGEY تحكّم المؤسسة في الوصول إلى البيانات وتصديرها وحذفها وأذونات مشاركة المعلومات.',
          },
          {
            en: 'Data processing, retention and deletion arrangements are governed by the applicable contractual terms, technical configuration and regulatory requirements.',
            fr: 'Le traitement, la conservation et la suppression des données sont régis par les clauses contractuelles applicables, la configuration technique et les exigences réglementaires.',
            ar: 'تخضع ترتيبات معالجة البيانات والاحتفاظ بها وحذفها للشروط التعاقدية المعمول بها والتهيئة التقنية والمتطلبات التنظيمية.',
          },
        ],
      },
      {
        q: { en: 'Is PROTEGEY SOC 2 Type II or ISO 27001 certified?', fr: 'PROTEGEY est-elle certifiée SOC 2 Type II ou ISO 27001 ?', ar: 'هل حصلت PROTEGEY على شهادة SOC 2 Type II أو ISO 27001؟' },
        a: [
          {
            en: 'PROTEGEY is currently progressing toward SOC 2 Type II attestation and ISO/IEC 27001 certification, alongside its ongoing data protection and GDPR compliance initiatives.',
            fr: "PROTEGEY est engagée dans une démarche vers l'attestation SOC 2 Type II et la certification ISO/IEC 27001, en parallèle de ses initiatives en cours de protection des données et de conformité au RGPD.",
            ar: 'تعمل PROTEGEY حالياً على الحصول على تصديق SOC 2 Type II وشهادة ISO/IEC 27001، إلى جانب مبادراتها الجارية في حماية البيانات والامتثال للائحة العامة لحماية البيانات (GDPR).',
          },
          {
            en: 'Relevant security documentation, completed assessments and certification status can be discussed during institutional due diligence.',
            fr: "La documentation de sécurité, les évaluations réalisées et l'état d'avancement des certifications peuvent être examinés lors de la due diligence de l'institution.",
            ar: 'ويمكن مناقشة وثائق الأمان ذات الصلة والتقييمات المنجزة وحالة الشهادات خلال إجراءات العناية الواجبة للمؤسسة.',
          },
        ],
      },
      {
        q: { en: 'How does PROTEGEY integrate with existing financial systems?', fr: 'Comment PROTEGEY s’intègre-t-elle aux systèmes financiers existants ?', ar: 'كيف تتكامل PROTEGEY مع الأنظمة المالية القائمة؟' },
        a: [
          {
            en: 'PROTEGEY supports integration through REST APIs, webhooks, supported SDKs and file-based data exchange.',
            fr: "PROTEGEY s'intègre via des API REST, des webhooks, des SDK officiels et l'échange de données par fichiers.",
            ar: 'تدعم PROTEGEY التكامل عبر واجهات REST API وخطافات الويب (webhooks) وحزم تطوير البرمجيات المدعومة وتبادل البيانات عبر الملفات.',
          },
          {
            en: 'Institutions can access a sandbox environment to evaluate integration requirements, test workflows and validate monitoring scenarios before production deployment.',
            fr: "Les institutions disposent d'un environnement de test (sandbox) pour évaluer l'intégration, tester leurs parcours et valider leurs scénarios de surveillance avant la mise en production.",
            ar: 'ويمكن للمؤسسات الوصول إلى بيئة اختبار (sandbox) لتقييم متطلبات التكامل واختبار المسارات والتحقق من سيناريوهات المراقبة قبل النشر في بيئة الإنتاج.',
          },
        ],
      },
    ],
  },
  {
    id: 'commercial',
    title: { en: 'Pricing & implementation', fr: 'Tarifs et mise en œuvre', ar: 'الأسعار والتنفيذ' },
    items: [
      {
        q: { en: 'How much does PROTEGEY cost?', fr: 'Combien coûte PROTEGEY ?', ar: 'كم تبلغ تكلفة PROTEGEY؟' },
        a: [
          {
            en: "PROTEGEY operates a Platform-as-a-Service commercial model, with pricing adapted to each institution's operational requirements. Kindly speak to our sales team.",
            fr: "PROTEGEY fonctionne selon un modèle commercial Platform-as-a-Service, avec une tarification adaptée aux besoins opérationnels de chaque institution. N'hésitez pas à contacter notre équipe commerciale.",
            ar: 'تعمل PROTEGEY وفق نموذج تجاري للمنصة كخدمة (PaaS)، بأسعار تتكيّف مع المتطلبات التشغيلية لكل مؤسسة. يُرجى التواصل مع فريق المبيعات لدينا.',
          },
        ],
        demo: true,
      },
      {
        q: { en: 'Are KYC, KYB, AML and transaction monitoring sold separately?', fr: 'KYC, KYB, LBC et surveillance des transactions sont-ils vendus séparément ?', ar: 'هل تُباع خدمات KYC وKYB ومكافحة غسل الأموال ومراقبة المعاملات بشكل منفصل؟' },
        a: [
          {
            en: "PROTEGEY's commercial approach prioritizes unified access to core infrastructure capabilities.",
            fr: "L'approche commerciale de PROTEGEY privilégie un accès unifié aux capacités clés de l'infrastructure.",
            ar: 'يعطي النهج التجاري لـ PROTEGEY الأولوية للوصول الموحّد إلى القدرات الأساسية للبنية التحتية.',
          },
          {
            en: "The applicable usage allowances, third-party verification services, premium intelligence datasets and deployment arrangements are defined within each institution's commercial agreement.",
            fr: "Les volumes d'utilisation inclus, les services de vérification tiers, les jeux de données premium et les modalités de déploiement sont définis dans l'accord commercial de chaque institution.",
            ar: 'وتُحدَّد حصص الاستخدام المعمول بها وخدمات التحقق من أطراف ثالثة ومجموعات البيانات الاستخباراتية المتميزة وترتيبات النشر ضمن الاتفاقية التجارية لكل مؤسسة.',
          },
        ],
      },
      {
        q: { en: 'Can institutions test PROTEGEY before making a commercial commitment?', fr: 'Peut-on tester PROTEGEY avant de s’engager commercialement ?', ar: 'هل يمكن للمؤسسات تجربة PROTEGEY قبل الالتزام التجاري؟' },
        a: [
          {
            en: 'Yes. Eligible institutions can access our sandbox or participate in an agreed pilot program to evaluate relevant capabilities, integration requirements and operational outcomes before production deployment.',
            fr: "Oui. Les institutions éligibles peuvent accéder à notre sandbox ou participer à un programme pilote convenu pour évaluer les capacités utiles, les besoins d'intégration et les résultats opérationnels avant la mise en production.",
            ar: 'نعم. يمكن للمؤسسات المؤهلة الوصول إلى بيئة الاختبار لدينا أو المشاركة في برنامج تجريبي متفق عليه لتقييم القدرات ذات الصلة ومتطلبات التكامل والنتائج التشغيلية قبل النشر في بيئة الإنتاج.',
          },
          {
            en: 'Pilot scope, duration and success criteria are established jointly.',
            fr: 'Le périmètre, la durée et les critères de réussite du pilote sont définis ensemble.',
            ar: 'ويُحدَّد نطاق البرنامج التجريبي ومدته ومعايير نجاحه بشكل مشترك.',
          },
        ],
      },
      {
        q: { en: 'How long does it take to implement PROTEGEY?', fr: 'Combien de temps faut-il pour mettre en œuvre PROTEGEY ?', ar: 'كم من الوقت يستغرق تنفيذ PROTEGEY؟' },
        a: [
          {
            en: "Implementation timelines depend on the institution's existing infrastructure, integration requirements, regulatory environment, data availability and deployment preferences.",
            fr: "Les délais de mise en œuvre dépendent de l'infrastructure existante de l'institution, de ses besoins d'intégration, de son environnement réglementaire, de la disponibilité des données et du mode de déploiement choisi.",
            ar: 'تعتمد الجداول الزمنية للتنفيذ على البنية التحتية القائمة للمؤسسة ومتطلبات التكامل والبيئة التنظيمية وتوفر البيانات وتفضيلات النشر.',
          },
          {
            en: 'PROTEGEY supports progressive implementation, enabling institutions to validate priority workflows before expanding across additional capabilities, channels or entities.',
            fr: "PROTEGEY permet une mise en œuvre progressive : les institutions valident d'abord leurs parcours prioritaires avant d'étendre l'usage à d'autres capacités, canaux ou entités.",
            ar: 'تدعم PROTEGEY التنفيذ التدريجي، ما يتيح للمؤسسات التحقق من المسارات ذات الأولوية قبل التوسع إلى قدرات أو قنوات أو كيانات إضافية.',
          },
        ],
      },
      {
        q: { en: 'How can institutions measure the value of PROTEGEY?', fr: 'Comment mesurer la valeur apportée par PROTEGEY ?', ar: 'كيف يمكن للمؤسسات قياس قيمة PROTEGEY؟' },
        a: [
          {
            en: 'Institutions can assess operational outcomes using indicators such as:',
            fr: 'Les institutions peuvent évaluer les résultats opérationnels à l’aide d’indicateurs tels que :',
            ar: 'يمكن للمؤسسات تقييم النتائج التشغيلية باستخدام مؤشرات مثل:',
          },
        ],
        list: [
          { en: 'Fraud losses and suspicious activity detection.', fr: 'Les pertes liées à la fraude et la détection des activités suspectes.', ar: 'خسائر الاحتيال وكشف الأنشطة المشبوهة.' },
          { en: 'Customer onboarding completion rates and processing times.', fr: "Les taux d'achèvement et les délais d'entrée en relation des clients.", ar: 'معدلات إتمام استقبال العملاء وأوقات المعالجة.' },
          { en: 'Alert relevance and false-positive rates.', fr: 'La pertinence des alertes et le taux de faux positifs.', ar: 'دقة التنبيهات ومعدلات الإنذارات الكاذبة.' },
          { en: 'Investigation processing times.', fr: 'Les délais de traitement des enquêtes.', ar: 'أوقات معالجة التحقيقات.' },
          { en: 'Regulatory reporting preparation times.', fr: 'Les délais de préparation des déclarations réglementaires.', ar: 'أوقات إعداد التقارير التنظيمية.' },
          { en: 'Compliance operating costs.', fr: 'Les coûts opérationnels de la conformité.', ar: 'التكاليف التشغيلية للامتثال.' },
          { en: 'Time required to introduce new financial products or enter new markets.', fr: 'Le temps nécessaire pour lancer de nouveaux produits financiers ou entrer sur de nouveaux marchés.', ar: 'الوقت اللازم لطرح منتجات مالية جديدة أو دخول أسواق جديدة.' },
        ],
        after: [
          {
            en: 'Success indicators can be established before implementation and evaluated throughout the institutional relationship.',
            fr: "Les indicateurs de réussite peuvent être définis avant la mise en œuvre et suivis tout au long de la relation.",
            ar: 'ويمكن تحديد مؤشرات النجاح قبل التنفيذ وتقييمها طوال العلاقة مع المؤسسة.',
          },
        ],
      },
    ],
  },
]
