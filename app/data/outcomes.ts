// The landing "Key outcomes" — what an institution gets out of PROTEGEY, in every language of the
// site. Kept as data (like the FAQ) so the three languages sit side by side.

export type OutcomeLang = 'en' | 'fr' | 'ar'
type Text = Record<OutcomeLang, string>

export interface Outcome {
  id: string
  title: Text
  lead: Text
  body: Text
}

export const OUTCOMES_HEADER: { eyebrow: Text, title: Text, intro: Text } = {
  eyebrow: { en: 'Key outcomes', fr: 'Résultats clés', ar: 'النتائج الرئيسية' },
  title: {
    en: 'Better intelligence. Stronger controls. Smarter decisions.',
    fr: 'Une meilleure intelligence. Des contrôles renforcés. Des décisions plus éclairées.',
    ar: 'استخبارات أفضل. ضوابط أقوى. قرارات أذكى.',
  },
  intro: {
    en: 'Transform how your institution prevents financial crime, manages risk and meets evolving regulatory expectations through one AI-native infrastructure.',
    fr: "Transformez la façon dont votre institution prévient la criminalité financière, gère les risques et répond à des exigences réglementaires en constante évolution, grâce à une seule infrastructure native IA.",
    ar: 'غيّروا الطريقة التي تمنع بها مؤسستكم الجرائم المالية وتدير المخاطر وتستجيب للمتطلبات التنظيمية المتطورة، من خلال بنية تحتية واحدة أصيلة بالذكاء الاصطناعي.',
  },
}

export const OUTCOMES: Outcome[] = [
  {
    id: 'trust',
    title: { en: 'Establish trust from the first interaction', fr: 'Instaurer la confiance dès la première interaction', ar: 'بناء الثقة منذ التفاعل الأول' },
    lead: {
      en: 'Know who you are doing business with before establishing a financial relationship.',
      fr: "Sachez avec qui vous traitez avant d'établir une relation financière.",
      ar: 'اعرفوا مع من تتعاملون قبل إقامة أي علاقة مالية.',
    },
    body: {
      en: 'Verify individuals, businesses, beneficial owners and directors (UBO) through integrated KYC and KYB workflows. Combine document verification, 3D liveness detection, facial matching, sanctions screening and risk assessment to support secure onboarding while reducing unnecessary friction for legitimate customers.',
      fr: "Vérifiez les personnes, les entreprises, les bénéficiaires effectifs et les dirigeants (UBO) grâce à des parcours KYC et KYB intégrés. Combinez vérification documentaire, détection de vivacité 3D, correspondance faciale, filtrage des sanctions et évaluation des risques pour sécuriser l'entrée en relation tout en réduisant les frictions inutiles pour les clients légitimes.",
      ar: 'تحققوا من الأفراد والشركات والمستفيدين الفعليين والمديرين (UBO) عبر مسارات KYC وKYB متكاملة. اجمعوا بين التحقق من الوثائق والكشف ثلاثي الأبعاد عن الحيوية ومطابقة الوجه وفحص العقوبات وتقييم المخاطر لتأمين انضمام العملاء مع تقليل الاحتكاك غير الضروري للعملاء الشرعيين.',
    },
  },
  {
    id: 'detect',
    title: { en: 'Detect suspicious activity before it escalates', fr: "Détecter les activités suspectes avant qu'elles ne s'aggravent", ar: 'رصد النشاط المشبوه قبل تفاقمه' },
    lead: {
      en: 'Move from reactive investigations to proactive financial crime prevention.',
      fr: 'Passez des enquêtes réactives à une prévention proactive de la criminalité financière.',
      ar: 'انتقلوا من التحقيقات التفاعلية إلى الوقاية الاستباقية من الجرائم المالية.',
    },
    body: {
      en: 'Monitor transactions across payment channels, currencies, jurisdictions and customer segments. Combine configurable detection rules, behavioral analysis, device intelligence and contextual risk signals to identify suspicious activity and support real-time transaction decisions.',
      fr: 'Surveillez les transactions sur tous vos canaux de paiement, devises, juridictions et segments de clientèle. Combinez règles de détection configurables, analyse comportementale, intelligence des appareils et signaux de risque contextuels pour repérer les activités suspectes et éclairer les décisions de transaction en temps réel.',
      ar: 'راقبوا المعاملات عبر قنوات الدفع والعملات والولايات القضائية وشرائح العملاء. اجمعوا بين قواعد كشف قابلة للتهيئة والتحليل السلوكي واستخبارات الأجهزة وإشارات المخاطر السياقية لرصد النشاط المشبوه ودعم قرارات المعاملات في الوقت الفعلي.',
    },
  },
  {
    id: 'continuous',
    title: { en: 'Understand customer risk continuously', fr: 'Comprendre le risque client en continu', ar: 'فهم مخاطر العملاء بشكل مستمر' },
    lead: {
      en: 'Build a dynamic understanding of risk beyond the onboarding stage.',
      fr: "Construisez une vision dynamique du risque au-delà de l'entrée en relation.",
      ar: 'كوّنوا فهمًا ديناميكيًا للمخاطر يتجاوز مرحلة الانضمام.',
    },
    body: {
      en: 'Connect customer identity, transaction history, sanctions exposure, behavioral changes and fraud intelligence to maintain an evolving view of customer risk throughout the financial relationship. Identify emerging risks and prioritize customers requiring enhanced due diligence.',
      fr: "Reliez l'identité du client, l'historique des transactions, l'exposition aux sanctions, les changements de comportement et l'intelligence anti-fraude pour garder une vue à jour du risque client tout au long de la relation. Repérez les risques émergents et priorisez les clients qui nécessitent une vigilance renforcée.",
      ar: 'اربطوا هوية العميل وسجل معاملاته وتعرضه للعقوبات والتغيرات السلوكية واستخبارات الاحتيال للحفاظ على رؤية متجددة لمخاطر العميل طوال العلاقة المالية. حددوا المخاطر الناشئة وأعطوا الأولوية للعملاء الذين يحتاجون إلى عناية واجبة معززة.',
    },
  },
  {
    id: 'precision',
    title: { en: 'Improve alert precision and operational efficiency', fr: "Gagner en précision d'alerte et en efficacité opérationnelle", ar: 'تحسين دقة التنبيهات والكفاءة التشغيلية' },
    lead: {
      en: 'Focus your compliance resources on the activity that matters most.',
      fr: "Concentrez vos ressources de conformité sur l'activité qui compte vraiment.",
      ar: 'ركزوا موارد الامتثال على النشاط الأكثر أهمية.',
    },
    body: {
      en: 'Use contextual risk scoring, configurable thresholds, scenario simulation and explainable detection logic to improve alert relevance, reduce unnecessary manual reviews and help analysts distinguish legitimate activity from potentially suspicious behavior.',
      fr: "Utilisez un score de risque contextuel, des seuils configurables, la simulation de scénarios et une logique de détection explicable pour améliorer la pertinence des alertes, réduire les revues manuelles inutiles et aider les analystes à distinguer l'activité légitime des comportements potentiellement suspects.",
      ar: 'استخدموا تقييم المخاطر السياقي والعتبات القابلة للتهيئة ومحاكاة السيناريوهات ومنطق الكشف القابل للتفسير لتحسين ملاءمة التنبيهات وتقليل المراجعات اليدوية غير الضرورية ومساعدة المحللين على التمييز بين النشاط المشروع والسلوك المشبوه المحتمل.',
    },
  },
  {
    id: 'intelligence',
    title: { en: 'Turn fragmented signals into actionable intelligence', fr: 'Transformer des signaux épars en intelligence exploitable', ar: 'تحويل الإشارات المتفرقة إلى استخبارات قابلة للتنفيذ' },
    lead: {
      en: 'Understand the relationships behind suspicious activity, not just isolated events.',
      fr: 'Comprenez les liens derrière une activité suspecte, pas seulement des événements isolés.',
      ar: 'افهموا العلاقات الكامنة وراء النشاط المشبوه، لا مجرد أحداث معزولة.',
    },
    body: {
      en: 'Connect identities, accounts, devices, counterparties and transactions to uncover hidden relationships, coordinated fraud patterns and recurring threats. Enrich institutional intelligence through controlled collaboration with verified participants in the PROTEGEY network.',
      fr: 'Reliez identités, comptes, appareils, contreparties et transactions pour révéler des liens cachés, des schémas de fraude coordonnée et des menaces récurrentes. Enrichissez votre intelligence grâce à une collaboration encadrée avec les participants vérifiés du réseau PROTEGEY.',
      ar: 'اربطوا الهويات والحسابات والأجهزة والأطراف المقابلة والمعاملات للكشف عن العلاقات الخفية وأنماط الاحتيال المنسق والتهديدات المتكررة. أثروا استخبارات مؤسستكم من خلال تعاون مضبوط مع المشاركين الموثقين في شبكة PROTEGEY.',
    },
  },
  {
    id: 'investigations',
    title: { en: 'Accelerate investigations and regulatory reporting', fr: 'Accélérer les enquêtes et le reporting réglementaire', ar: 'تسريع التحقيقات والتقارير التنظيمية' },
    lead: {
      en: 'Move from detection to documented decisions within a unified environment.',
      fr: 'Passez de la détection à des décisions documentées dans un environnement unifié.',
      ar: 'انتقلوا من الكشف إلى قرارات موثقة ضمن بيئة موحدة.',
    },
    body: {
      en: 'Consolidate alerts, customer profiles, transaction histories, screening results and supporting evidence into structured investigation workflows. Enable compliance teams to document decisions, maintain audit trails and prepare regulatory reports for authorized review and submission.',
      fr: "Rassemblez alertes, profils clients, historiques de transactions, résultats de filtrage et pièces justificatives dans des parcours d'enquête structurés. Permettez à vos équipes conformité de documenter leurs décisions, de conserver des pistes d'audit et de préparer les déclarations réglementaires pour validation et transmission par les personnes habilitées.",
      ar: 'اجمعوا التنبيهات وملفات العملاء وسجلات المعاملات ونتائج الفحص والأدلة الداعمة في مسارات تحقيق منظمة. مكّنوا فرق الامتثال من توثيق القرارات والحفاظ على مسارات التدقيق وإعداد التقارير التنظيمية للمراجعة والتقديم من قبل الأشخاص المخوّلين.',
    },
  },
  {
    id: 'adapt',
    title: { en: 'Adapt compliance without rebuilding your infrastructure', fr: 'Adapter la conformité sans reconstruire votre infrastructure', ar: 'تكييف الامتثال دون إعادة بناء بنيتكم التحتية' },
    lead: {
      en: 'Make your technology adapt to your regulatory environment, not the other way around.',
      fr: "C'est votre technologie qui s'adapte à votre environnement réglementaire, et non l'inverse.",
      ar: 'اجعلوا تقنيتكم تتكيف مع بيئتكم التنظيمية، لا العكس.',
    },
    body: {
      en: 'Configure monitoring scenarios, risk thresholds, screening policies and operational workflows according to applicable regulations, internal policies and institutional risk appetite. Through Pan-Studio™, authorized teams can create and test detection rules using natural language before activating them.',
      fr: "Configurez scénarios de surveillance, seuils de risque, politiques de filtrage et processus opérationnels selon la réglementation applicable, vos politiques internes et votre appétit pour le risque. Avec Pan-Studio™, les équipes habilitées créent et testent des règles de détection en langage naturel avant de les activer.",
      ar: 'هيّئوا سيناريوهات المراقبة وعتبات المخاطر وسياسات الفحص ومسارات العمل التشغيلية وفقًا للأنظمة المعمول بها والسياسات الداخلية ومستوى تقبل المؤسسة للمخاطر. عبر Pan-Studio™، يمكن للفرق المخوّلة إنشاء قواعد الكشف واختبارها باللغة الطبيعية قبل تفعيلها.',
    },
  },
  {
    id: 'scale',
    title: { en: 'Scale across markets with confidence', fr: 'Se déployer sur de nouveaux marchés en toute confiance', ar: 'التوسع عبر الأسواق بثقة' },
    lead: {
      en: 'Expand into new jurisdictions without multiplying operational complexity.',
      fr: 'Ouvrez de nouvelles juridictions sans multiplier la complexité opérationnelle.',
      ar: 'توسعوا في ولايات قضائية جديدة دون مضاعفة التعقيد التشغيلي.',
    },
    body: {
      en: 'Support multiple entities, currencies, payment channels and regulatory environments through a unified infrastructure. Maintain entity-level data separation, configurable controls and authorized group-level oversight while adapting to local regulatory and operational requirements.',
      fr: "Gérez plusieurs entités, devises, canaux de paiement et environnements réglementaires sur une infrastructure unifiée. Conservez la séparation des données par entité, des contrôles configurables et une supervision de groupe autorisée, tout en vous adaptant aux exigences réglementaires et opérationnelles locales.",
      ar: 'ادعموا كيانات وعملات وقنوات دفع وبيئات تنظيمية متعددة عبر بنية تحتية موحدة. حافظوا على فصل البيانات على مستوى كل كيان وضوابط قابلة للتهيئة وإشراف مخوّل على مستوى المجموعة، مع التكيف مع المتطلبات التنظيمية والتشغيلية المحلية.',
    },
  },
  {
    id: 'control',
    title: { en: 'Maintain control over your data and intelligence', fr: 'Garder la maîtrise de vos données et de votre intelligence', ar: 'الحفاظ على السيطرة على بياناتكم واستخباراتكم' },
    lead: {
      en: 'Collaborate without compromising institutional autonomy.',
      fr: 'Collaborez sans compromettre votre autonomie.',
      ar: 'تعاونوا دون المساس باستقلالية مؤسستكم.',
    },
    body: {
      en: 'Determine what intelligence is shared, with whom and for how long. Retain control over institutional data, access permissions and deployment preferences through an infrastructure designed to support confidentiality, data sovereignty and responsible collaboration.',
      fr: "Décidez quelles informations sont partagées, avec qui et pour combien de temps. Gardez la maîtrise de vos données, des droits d'accès et de vos choix de déploiement grâce à une infrastructure conçue pour la confidentialité, la souveraineté des données et une collaboration responsable.",
      ar: 'حددوا ما يُشارك من استخبارات ومع من ولأي مدة. احتفظوا بالسيطرة على بيانات المؤسسة وصلاحيات الوصول وتفضيلات النشر عبر بنية تحتية مصممة لدعم السرية وسيادة البيانات والتعاون المسؤول.',
    },
  },
  {
    id: 'cost',
    title: { en: 'Reduce the cost of financial crime prevention', fr: 'Réduire le coût de la prévention de la criminalité financière', ar: 'خفض تكلفة الوقاية من الجرائم المالية' },
    lead: {
      en: 'Consolidate capabilities without multiplying technology investments.',
      fr: 'Regroupez vos capacités sans multiplier les investissements technologiques.',
      ar: 'وحّدوا القدرات دون مضاعفة الاستثمارات التقنية.',
    },
    body: {
      en: 'Bring identity verification, AML screening, transaction monitoring, fraud intelligence and investigations into one infrastructure. Reduce integration complexity, fragmented workflows and duplicated operational effort while supporting sustainable institutional growth.',
      fr: "Réunissez vérification d'identité, filtrage LCB-FT, surveillance des transactions, intelligence anti-fraude et enquêtes dans une seule infrastructure. Réduisez la complexité d'intégration, les processus fragmentés et les efforts opérationnels en double, tout en soutenant une croissance durable.",
      ar: 'اجمعوا التحقق من الهوية وفحص مكافحة غسل الأموال ومراقبة المعاملات واستخبارات الاحتيال والتحقيقات في بنية تحتية واحدة. قللوا تعقيد التكامل وتجزؤ مسارات العمل وازدواجية الجهد التشغيلي مع دعم نمو مستدام للمؤسسة.',
    },
  },
]
