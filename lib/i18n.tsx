import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'

export type Language = 'en' | 'zh-TW' | 'ja'

const translations = {
  en: {
    language: 'Language',
    mainNavigation: 'Main navigation',
    navSolutions: 'Solutions',
    navAbout: 'About us',
    navHow: 'How we work',
    navContact: 'Contact',
    homeLabel: 'Xenon home',
    footerDescription: 'Business process insights, digital solutions and dependable IT support.',
    contactXenon: 'Contact Xenon',
    homeTitle: 'Xenon | Business Process and Digital Solutions Consultancy',
    homeDescription: 'Xenon analyzes client workflows and creates custom IT solutions that improve accuracy and efficiency, reduce cost and time, enable digital transformation and provide dependable IT support.',
    homeHeroFirst: 'Better workflows. Smarter systems.',
    homeHeroSecond: 'Measurable impact.',
    homeIntro: 'Xenon investigates how your business works, then designs and delivers digital solutions that improve accuracy, efficiency and performance.',
    exploreSolutions: 'Explore our solutions',
    homeSolutionsTitle: 'Digital solutions built around how your business works',
    homeSolutionsIntro: 'We combine process analysis, digital strategy and reliable technical support to remove operational friction and build lasting value.',
    workflowTitle: 'Workflow analysis and custom IT solutions',
    transformationTitle: 'Digital transformation strategy',
    supportTitle: 'IT support and managed services',
    workflowAlt: 'Business process analysis using charts and documents',
    heroTeamAlt: 'A consulting team working together around a table',
    transformationAlt: 'Team planning a digital transformation program',
    supportAlt: 'Modern IT infrastructure and support systems',
    impactTitle: 'A practical route from process to progress',
    impactIntro: 'We identify bottlenecks, map opportunities and create tailored systems that reduce costs and turnaround time while improving accuracy and efficiency.',
    startConversation: 'Start a conversation',
    aboutTitle: 'About Us | Xenon',
    aboutEyebrow: 'About Xenon',
    aboutHero: 'We turn complex workflows into practical progress',
    purpose: 'Our purpose',
    purposeTitle: 'Make work faster, clearer and more reliable',
    purposeText: 'We investigate how organizations operate, identify friction and create digital solutions around real needs.',
    expertise: 'Our expertise',
    expertiseTitle: 'Business understanding meets technical delivery',
    expertiseText: 'Process consulting, custom software, digital transformation and long-term IT support work together in one partnership.',
    servicesTitle: 'Solutions | Xenon',
    servicesEyebrow: 'Solutions',
    servicesHero: 'Technology shaped around your business',
    exploreWorkflow: 'Explore workflow solutions',
    exploreTransformation: 'Explore transformation',
    exploreSupport: 'Explore IT support',
    howTitle: 'How We Work | Xenon',
    howEyebrow: 'How we work',
    howHero: 'From operational insight to measurable results',
    investigate: 'Investigate',
    investigateText: 'Understand people, processes, systems and performance gaps.',
    design: 'Design',
    designText: 'Shape a tailored solution that improves accuracy and efficiency.',
    deliver: 'Deliver and support',
    deliverText: 'Implement, train, measure and continuously improve the solution.',
    contactTitle: 'Contact | Xenon',
    contactEyebrow: 'Contact Xenon',
    contactHero: "Let's improve the way your business works",
    contactIntro: 'Tell us about your process, challenge or current system.',
    emailXenon: 'Email Xenon',
    backHome: 'Back to home',
    workflowPageTitle: 'Workflow Analysis | Xenon',
    workflowEyebrow: 'Custom IT solutions',
    workflowHero: 'Workflow analysis that reveals where change matters',
    mapProcess: 'Map the process',
    mapProcessText: 'Document tasks, responsibilities, systems and handoffs.',
    removeFriction: 'Remove friction',
    removeFrictionText: 'Replace manual work and disconnected tools with tailored solutions.',
    improveOutcomes: 'Improve outcomes',
    improveOutcomesText: 'Measure accuracy, speed, cost and team productivity.',
    transformationPageTitle: 'Digital Transformation | Xenon',
    transformationEyebrow: 'Digital transformation',
    transformationHero: 'Modernize systems without disrupting operations',
    digitalStrategy: 'Digital strategy',
    digitalStrategyText: 'Align technology priorities with business goals.',
    connectedSystems: 'Connected systems',
    connectedSystemsText: 'Integrate data, applications and operational workflows.',
    changeDelivery: 'Change delivery',
    changeDeliveryText: 'Introduce new tools through practical adoption and support.',
    supportPageTitle: 'IT Support | Xenon',
    supportEyebrow: 'IT support',
    supportHero: 'Reliable support for systems and people',
    helpdesk: 'Responsive helpdesk',
    helpdeskText: 'Resolve everyday technical issues quickly and clearly.',
    maintenance: 'System maintenance',
    maintenanceText: 'Protect uptime, security and dependable performance.',
    managedServices: 'Managed services',
    managedServicesText: 'Give your team ongoing technical and strategic support.',
  },
  'zh-TW': {
    language: '語言',
    mainNavigation: '主要導覽',
    navSolutions: '解決方案', navAbout: '關於我們', navHow: '合作方式', navContact: '聯絡我們',
    homeLabel: 'Xenon 首頁', footerDescription: '深入了解業務流程，提供數位解決方案與可靠的 IT 支援。', contactXenon: '聯絡 Xenon',
    homeTitle: 'Xenon｜業務流程與數位解決方案顧問',
    homeDescription: 'Xenon 分析客戶工作流程並打造客製 IT 解決方案，提升準確度與效率、降低成本與時間，推動數位轉型並提供可靠的 IT 支援。',
    homeHeroFirst: '流程更順暢，系統更聰明。', homeHeroSecond: '成效看得見。',
    homeIntro: 'Xenon 深入了解您的業務運作，設計並交付數位解決方案，提升準確度、效率與績效。',
    exploreSolutions: '探索解決方案', homeSolutionsTitle: '配合您的業務運作打造數位解決方案',
    homeSolutionsIntro: '結合流程分析、數位策略與可靠技術支援，排除營運阻礙並創造長遠價值。',
    workflowTitle: '工作流程分析與客製 IT 解決方案', transformationTitle: '數位轉型策略', supportTitle: 'IT 支援與代管服務',
    workflowAlt: '使用圖表與文件進行業務流程分析', transformationAlt: '團隊規劃數位轉型專案', supportAlt: '現代 IT 基礎架構與支援系統',
    heroTeamAlt: '顧問團隊圍桌共同討論工作',
    impactTitle: '從流程洞察到業務進展的務實路徑',
    impactIntro: '找出瓶頸、掌握機會並打造量身系統，在提升準確度與效率的同時降低成本及作業時間。',
    startConversation: '開始洽談', aboutTitle: '關於我們｜Xenon', aboutEyebrow: '關於 Xenon',
    aboutHero: '將複雜流程化為切實進展', purpose: '我們的宗旨', purposeTitle: '讓工作更快速、更清晰、更可靠',
    purposeText: '深入了解組織的運作方式，找出阻礙，並依據實際需求打造數位解決方案。',
    expertise: '專業領域', expertiseTitle: '結合商業理解與技術實踐',
    expertiseText: '流程顧問、客製軟體、數位轉型與長期 IT 支援，整合為完整的合作服務。',
    servicesTitle: '解決方案｜Xenon', servicesEyebrow: '解決方案', servicesHero: '為您的業務量身打造科技方案',
    exploreWorkflow: '探索流程解決方案', exploreTransformation: '探索轉型方案', exploreSupport: '探索 IT 支援',
    howTitle: '合作方式｜Xenon', howEyebrow: '合作方式', howHero: '從營運洞察到可衡量的成果',
    investigate: '深入了解', investigateText: '了解人員、流程、系統與績效落差。',
    design: '設計方案', designText: '打造量身解決方案，提升準確度與效率。',
    deliver: '交付與支援', deliverText: '導入、培訓、衡量成效，並持續改善方案。',
    contactTitle: '聯絡我們｜Xenon', contactEyebrow: '聯絡 Xenon',
    contactHero: '一起改善您的業務運作方式', contactIntro: '告訴我們您的流程、挑戰或現有系統。', emailXenon: '寄送電子郵件給 Xenon', backHome: '返回首頁',
    workflowPageTitle: '工作流程分析｜Xenon', workflowEyebrow: '客製 IT 解決方案',
    workflowHero: '透過流程分析，找出真正需要改變之處', mapProcess: '梳理流程',
    mapProcessText: '記錄工作、職責、系統與交接環節。', removeFriction: '排除阻礙',
    removeFrictionText: '以量身解決方案取代人工操作與零散工具。', improveOutcomes: '改善成果',
    improveOutcomesText: '衡量準確度、速度、成本與團隊生產力。',
    transformationPageTitle: '數位轉型｜Xenon', transformationEyebrow: '數位轉型',
    transformationHero: '現代化系統，同時維持營運順暢', digitalStrategy: '數位策略',
    digitalStrategyText: '讓科技優先事項與業務目標一致。', connectedSystems: '系統串聯',
    connectedSystemsText: '整合資料、應用程式與營運流程。', changeDelivery: '落實變革',
    changeDeliveryText: '透過務實導入與支援，逐步採用新工具。',
    supportPageTitle: 'IT 支援｜Xenon', supportEyebrow: 'IT 支援',
    supportHero: '為系統與團隊提供可靠支援', helpdesk: '即時服務台',
    helpdeskText: '迅速清楚地處理日常技術問題。', maintenance: '系統維護',
    maintenanceText: '維持系統穩定、安全與可靠效能。', managedServices: '代管服務',
    managedServicesText: '為團隊提供持續的技術與策略支援。',
  },
  ja: {
    language: '言語',
    mainNavigation: 'メインナビゲーション',
    navSolutions: 'ソリューション', navAbout: '会社概要', navHow: '導入の流れ', navContact: 'お問い合わせ',
    homeLabel: 'Xenon ホーム', footerDescription: '業務プロセスの分析、デジタルソリューション、信頼できる IT サポート。', contactXenon: 'Xenon に問い合わせる',
    homeTitle: 'Xenon | 業務プロセス・デジタルソリューションコンサルティング',
    homeDescription: 'Xenon は業務フローを分析し、正確性と効率を高め、コストと時間を削減する IT ソリューションを提供します。',
    homeHeroFirst: '業務フローを改善し、システムをスマートに。', homeHeroSecond: '成果を見える形に。',
    homeIntro: 'Xenon は業務の仕組みを把握し、正確性、効率、パフォーマンスを高めるデジタルソリューションを設計・提供します。',
    exploreSolutions: 'ソリューションを見る', homeSolutionsTitle: '業務に合わせて構築するデジタルソリューション',
    homeSolutionsIntro: 'プロセス分析、デジタル戦略、信頼できる技術サポートを組み合わせ、業務上の課題を解消して長期的な価値を生み出します。',
    workflowTitle: '業務フロー分析とカスタム IT ソリューション', transformationTitle: 'デジタルトランスフォーメーション戦略', supportTitle: 'IT サポートとマネージドサービス',
    workflowAlt: '図表や書類を使った業務プロセス分析', transformationAlt: 'デジタルトランスフォーメーションを計画するチーム', supportAlt: '最新の IT インフラとサポートシステム',
    heroTeamAlt: 'テーブルを囲んで協力するコンサルティングチーム',
    impactTitle: 'プロセスの把握から成果につなげる実践的な道筋',
    impactIntro: 'ボトルネックと機会を見極め、正確性と効率を高めながらコストと処理時間を削減するシステムを構築します。',
    startConversation: '相談する', aboutTitle: '会社概要 | Xenon', aboutEyebrow: 'Xenon について',
    aboutHero: '複雑な業務フローを着実な改善へ', purpose: '私たちの使命', purposeTitle: '仕事をより速く、明確に、確実に',
    purposeText: '組織の業務を調査して課題を特定し、実際のニーズに沿ったデジタルソリューションを構築します。',
    expertise: '専門分野', expertiseTitle: 'ビジネス理解と技術力をひとつに',
    expertiseText: '業務プロセスコンサルティング、カスタムソフトウェア、デジタル変革、長期的な IT サポートを一貫して提供します。',
    servicesTitle: 'ソリューション | Xenon', servicesEyebrow: 'ソリューション', servicesHero: 'ビジネスに合わせたテクノロジー',
    exploreWorkflow: '業務フローソリューションを見る', exploreTransformation: '変革ソリューションを見る', exploreSupport: 'IT サポートを見る',
    howTitle: '導入の流れ | Xenon', howEyebrow: '導入の流れ', howHero: '業務の洞察から測定可能な成果へ',
    investigate: '調査', investigateText: '人、プロセス、システム、パフォーマンスの課題を把握します。',
    design: '設計', designText: '正確性と効率を高める最適なソリューションを設計します。',
    deliver: '導入とサポート', deliverText: '導入、トレーニング、効果測定を行い、継続的に改善します。',
    contactTitle: 'お問い合わせ | Xenon', contactEyebrow: 'Xenon へのお問い合わせ',
    contactHero: 'ビジネスの進め方を一緒に改善しましょう', contactIntro: '業務プロセスや課題、現在のシステムについてお聞かせください。', emailXenon: 'Xenon にメールする', backHome: 'ホームに戻る',
    workflowPageTitle: '業務フロー分析 | Xenon', workflowEyebrow: 'カスタム IT ソリューション',
    workflowHero: '変革すべきポイントを明らかにする業務フロー分析', mapProcess: 'プロセスを可視化',
    mapProcessText: 'タスク、責任、システム、引き継ぎを整理します。', removeFriction: '業務の摩擦を解消',
    removeFrictionText: '手作業や分断されたツールを最適なソリューションに置き換えます。', improveOutcomes: '成果を向上',
    improveOutcomesText: '正確性、速度、コスト、チームの生産性を測定します。',
    transformationPageTitle: 'デジタルトランスフォーメーション | Xenon', transformationEyebrow: 'デジタルトランスフォーメーション',
    transformationHero: '業務を止めずにシステムを近代化', digitalStrategy: 'デジタル戦略',
    digitalStrategyText: 'テクノロジーの優先事項をビジネス目標に合わせます。', connectedSystems: 'システム連携',
    connectedSystemsText: 'データ、アプリケーション、業務フローを統合します。', changeDelivery: '変革の実行',
    changeDeliveryText: '実践的な導入とサポートで新しいツールを定着させます。',
    supportPageTitle: 'IT サポート | Xenon', supportEyebrow: 'IT サポート',
    supportHero: 'システムと人を支える確かなサポート', helpdesk: '迅速なヘルプデスク',
    helpdeskText: '日常的な技術課題を迅速かつ明確に解決します。', maintenance: 'システム保守',
    maintenanceText: '稼働率、セキュリティ、安定したパフォーマンスを維持します。', managedServices: 'マネージドサービス',
    managedServicesText: '技術面と戦略面からチームを継続的に支援します。',
  },
} as const

type TranslationKey = keyof typeof translations.en

type I18nContextValue = {
  language: Language
  setLanguage: (language: Language) => void
  t: (key: TranslationKey) => string
}

const I18nContext = createContext<I18nContextValue | null>(null)
const storageKey = 'xenon-language'

export function I18nProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('en')

  useEffect(() => {
    const savedLanguage = window.localStorage.getItem(storageKey)
    if (savedLanguage === 'zh-TW' || savedLanguage === 'ja' || savedLanguage === 'en') {
      setLanguage(savedLanguage)
    }
  }, [])

  useEffect(() => {
    window.localStorage.setItem(storageKey, language)
    document.documentElement.lang = language
  }, [language])

  const value: I18nContextValue = {
    language,
    setLanguage,
    t: (key) => translations[language][key],
  }

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

export function useI18n() {
  const context = useContext(I18nContext)
  if (!context) throw new Error('useI18n must be used within I18nProvider')
  return context
}
