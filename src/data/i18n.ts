import { Lang } from '../types';

export interface UIStrings {
  brand: string;
  nav: {
    ide: string;
    studio3d: string;
    terminal: string;
    vault: string;
    api: string;
    aiBuildBtn: string;
  };
  hero: {
    kicker: string;
    title: string;
    subtitle: string;
    ctaIde: string;
    ctaAi: string;
    ctaTerminal: string;
    metrics: {
      commands: string;
      languages: string;
      render: string;
      mentor: string;
    };
    collapseHero: string;
    expandHero: string;
  };
  toolbar: {
    languageLabel: string;
    codeLangLabel: string;
    syncCodeLang: string;
    presetLabel: string;
    preset3D: string;
    presetBackend: string;
    presetUzbek: string;
  };
  ide: {
    filesTitle: string;
    newFile: string;
    newFilePlaceholder: string;
    create: string;
    runPreview: string;
    runBackend: string;
    explainAi: string;
    copyCode: string;
    copied: string;
    downloadProject: string;
    previewTab: string;
    consoleTab: string;
    viewport3dTab: string;
    lines: string;
    emptyFile: string;
  };
  terminal: {
    title: string;
    placeholder: string;
    run: string;
    clear: string;
    teachMe: string;
    quickCommands: string;
    personaTermux: string;
    personaKali: string;
    personaUzb: string;
  };
  ai: {
    title: string;
    modes: {
      architect: string;
      tutorWcode: string;
      tutorTerminal: string;
      explainCode: string;
      apiHelper: string;
    };
    promptPlaceholder: string;
    send: string;
    build3dBtn: string;
    include3d: string;
    generating: string;
    applyToWcode: string;
    applied: string;
    runCmd: string;
    quickPrompts: string[];
  };
  vault: {
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    totalShowing: string;
    runInTerminal: string;
    insertToEditor: string;
    copy: string;
    emptyResult: string;
    resetFilter: string;
    categories: Record<string, string>;
  };
  apiPanel: {
    title: string;
    subtitle: string;
    createLabel: string;
    createPlaceholder: string;
    generateKey: string;
    autoConnectBtn: string;
    autoConnectedMsg: string;
    testEndpoint: string;
    activeKeys: string;
    endpointsTitle: string;
    snippetJs: string;
    snippetPy: string;
  };
  studio3d: {
    title: string;
    presetLabel: string;
    finishLabel: string;
    explodeLabel: string;
    speedLabel: string;
    wireframe: string;
    hideControls: string;
    showControls: string;
    injectCode: string;
    injectedMsg: string;
    presets: Record<string, string>;
    finishes: Record<string, string>;
  };
}

export const UI_TEXT: Record<Lang, UIStrings> = {
  uz: {
    brand: 'W.Code Studio',
    nav: {
      ide: 'W.Code IDE',
      studio3d: '3D Grafika',
      terminal: 'Terminal',
      vault: '1000+ Kodlar',
      api: 'API Kalitlar',
      aiBuildBtn: 'AI Loyiha Yaratish',
    },
    hero: {
      kicker: 'Uch tilda yagona dasturlash muhiti · UZ · RU · EN',
      title: 'W.Code, 3D AI Arxitektor va Termux / Kali Terminal',
      subtitle:
        'HTML, CSS, JS, Python va backend kodlarni uch tilda yozing, 16K darajadagi 3D web saytlarni AI bilan quring, API kalitlarni avtomatik ulang va 1,080+ terminal buyruqlarini o‘rganing.',
      ctaIde: 'W.Code Ochish',
      ctaAi: 'AI Bilan 3D Sayt Qurish',
      ctaTerminal: 'Termux / Kali Terminal',
      metrics: {
        commands: '1,080+ Terminal va Kodlar',
        languages: '3 Til: UZ / RU / EN',
        render: 'Real-vaqt 3D WebGL',
        mentor: 'AI Ustoz & Avto-API',
      },
      collapseHero: 'Studio panelini kengaytirish',
      expandHero: 'Taqdimotni ko‘rish',
    },
    toolbar: {
      languageLabel: 'Interfeys tili',
      codeLangLabel: 'Kod shablon tili',
      syncCodeLang: 'Kodni tilga moslash',
      presetLabel: 'Loyiha andozasi',
      preset3D: '3D Web + Backend',
      presetBackend: 'Python + Express API',
      presetUzbek: 'O‘zbekcha Kod & Termux',
    },
    ide: {
      filesTitle: 'Loyiha fayllari',
      newFile: 'Yangi fayl',
      newFilePlaceholder: 'masalan: app.py',
      create: 'Yaratish',
      runPreview: 'Saytni Ishga Tushirish',
      runBackend: 'Python / JS Tekshirish',
      explainAi: 'AI Tushuntirsin',
      copyCode: 'Nusxalash',
      copied: 'Nusxalandi',
      downloadProject: 'JSON Eksport',
      previewTab: 'Jonli Sayt',
      consoleTab: 'Backend Chiqish',
      viewport3dTab: '3D Sahna',
      lines: 'qator',
      emptyFile: 'Fayl bo‘sh. Kod yozing yoki 1000+ kodlar bazasidan qo‘shing.',
    },
    terminal: {
      title: 'Termux & Kali Linux Pro Terminal',
      placeholder: 'Buyruq yozing (masalan: yordam, ls, neofetch, python3 my.py, nmap)...',
      run: 'Bajarish',
      clear: 'Tozalash',
      teachMe: 'Terminalni O‘rgat',
      quickCommands: 'Tezkor buyruqlar',
      personaTermux: 'Termux',
      personaKali: 'Kali Linux',
      personaUzb: 'O‘zb Shell',
    },
    ai: {
      title: 'AI Arxitektor va Ustoz',
      modes: {
        architect: '3D Sayt Qurish',
        tutorWcode: 'W.Code O‘rgatish',
        tutorTerminal: 'Terminal O‘rgatish',
        explainCode: 'Kodni Tushuntirish',
        apiHelper: 'API Ulash',
      },
      promptPlaceholder: 'Nima yaratamiz yoki o‘rganamiz? (O‘zbek, Rus, Ingliz tilida yozing)...',
      send: 'Yuborish',
      build3dBtn: 'To‘liq 3D Loyiha Yarat',
      include3d: '3D WebGL grafika bilan',
      generating: 'AI ishlamoqda...',
      applyToWcode: 'W.Code ga Qo‘llash',
      applied: 'W.Code ga Yuklandi',
      runCmd: 'Terminalda Bajarish',
      quickPrompts: [
        'Zamonaviy 3D kiber-kosmos portfolio web saytini yaratib ber',
        'W.Code da index.html, style.css, index.js va my.py qanday bog‘lanadi?',
        'Termux va Kali Linux dagi eng muhim 10 ta buyruqni o‘rgat',
        'Mening saytimga API kalit ulab backenddan ma’lumot olib ber',
      ],
    },
    vault: {
      title: '1,080+ Uch Tilli Kodlar va Terminal Buyruqlari',
      subtitle:
        'Termux, Kali Linux, Python, Node.js, HTML5 3D, SQL, Tarmoq va O‘zbekcha terminal buyruqlari — qidiring, nusxalang yoki bir klikda ishga tushiring.',
      searchPlaceholder: 'Buyruq, kod yoki mavzuni qidiring (nmap, python, 3d, yordam, fetch)...',
      totalShowing: 'Ko‘rsatilmoqda',
      runInTerminal: 'Terminalda Ishga Tushir',
      insertToEditor: 'W.Code ga Qo‘shish',
      copy: 'Nusxalash',
      emptyResult: 'Bu so‘rov bo‘yicha kod topilmadi.',
      resetFilter: 'Filtrni tozalash',
      categories: {
        all: 'Barchasi (1,080+)',
        termux: 'Termux',
        kali: 'Kali Linux',
        linux: 'Linux Bash',
        python: 'Python',
        nodejs: 'Node & Express',
        html3d: 'HTML & 3D WebGL',
        css: 'CSS & Animatsiya',
        git: 'Git & DevOps',
        sql: 'SQL Ma’lumotlar',
        network: 'Tarmoq & Xavfsizlik',
        uzbek_cli: 'O‘zbekcha Kod/CLI',
        ai_api: 'API & AI Ulash',
      },
    },
    apiPanel: {
      title: 'Loyiha API Kalitlari va Avtomatik Ulash',
      subtitle:
        'W.Code dagi saytingiz va Python backend uchun xavfsiz loyiha API kalitini yarating va index.js hamda my.py fayllariga avtomatik ulang.',
      createLabel: 'Yangi loyiha kaliti nomi',
      createPlaceholder: 'Masalan: Mening 3D Do‘konim API',
      generateKey: 'API Kalit Yaratish',
      autoConnectBtn: 'W.Code ga Avtomatik Ulash',
      autoConnectedMsg: 'API kalit .env, index.js va my.py fayllariga muvaffaqiyatli ulandi!',
      testEndpoint: 'Jonli API ni Sinash',
      activeKeys: 'Faol Loyiha Kalitlari',
      endpointsTitle: 'Ulangan Backend Endpointlar',
      snippetJs: 'JavaScript (index.js) ulanish kodi',
      snippetPy: 'Python (my.py) ulanish kodi',
    },
    studio3d: {
      title: '3D PBR Grafika Studiyasi',
      presetLabel: '3D Model',
      finishLabel: 'Material',
      explodeLabel: 'Qismlarga Ajratish',
      speedLabel: 'Aylanish Tezligi',
      wireframe: 'Karkas (Wireframe)',
      hideControls: 'Boshqaruvni Yashirish',
      showControls: '3D Boshqaruv',
      injectCode: '3D Kodni W.Code ga Yozish',
      injectedMsg: 'To‘liq Three.js 3D sahna index.html va index.js ga yozildi!',
      presets: {
        'quantum-core': 'Kvant Yadro',
        'cyber-city': 'Kiber Arxitektura',
        'orbital-prism': 'Orbital Prizma',
        'neural-lattice': 'Neyron Panjara',
      },
      finishes: {
        obsidian: 'Obsidian Shisha',
        titanium: 'Sayqallangan Titan',
        sapphire: 'Safir Kristall',
      },
    },
  },

  ru: {
    brand: 'W.Code Studio',
    nav: {
      ide: 'W.Code IDE',
      studio3d: '3D Графика',
      terminal: 'Терминал',
      vault: '1000+ Кодов',
      api: 'API Ключи',
      aiBuildBtn: 'Создать с AI',
    },
    hero: {
      kicker: 'Единая трехъязычная среда разработки · UZ · RU · EN',
      title: 'W.Code, 3D AI Архитектор и Терминал Termux / Kali',
      subtitle:
        'Пишите HTML, CSS, JS, Python и backend-код на трех языках, создавайте 3D-сайты с помощью AI, автоматически подключайте API-ключи и осваивайте 1,080+ команд терминала.',
      ctaIde: 'Открыть W.Code',
      ctaAi: 'Создать 3D Сайт',
      ctaTerminal: 'Termux / Kali Терминал',
      metrics: {
        commands: '1,080+ Команд и Кодов',
        languages: '3 Языка: UZ / RU / EN',
        render: '3D WebGL в реальном времени',
        mentor: 'AI Наставник и Авто-API',
      },
      collapseHero: 'Развернуть рабочую зону',
      expandHero: 'Показать обзор',
    },
    toolbar: {
      languageLabel: 'Язык интерфейса',
      codeLangLabel: 'Язык кода',
      syncCodeLang: 'Адаптировать код',
      presetLabel: 'Шаблон проекта',
      preset3D: '3D Web + Backend',
      presetBackend: 'Python + Express API',
      presetUzbek: 'Узбекский Код & Termux',
    },
    ide: {
      filesTitle: 'Файлы проекта',
      newFile: 'Новый файл',
      newFilePlaceholder: 'например: app.py',
      create: 'Создать',
      runPreview: 'Запустить Сайт',
      runBackend: 'Проверить Python / JS',
      explainAi: 'Объяснить с AI',
      copyCode: 'Копировать',
      copied: 'Скопировано',
      downloadProject: 'Экспорт JSON',
      previewTab: 'Предпросмотр',
      consoleTab: 'Вывод Backend',
      viewport3dTab: '3D Сцена',
      lines: 'строк',
      emptyFile: 'Файл пуст. Введите код или вставьте из базы 1000+ команд.',
    },
    terminal: {
      title: 'Терминал Termux & Kali Linux Pro',
      placeholder: 'Введите команду (например: помощь, ls, neofetch, python3 my.py, nmap)...',
      run: 'Выполнить',
      clear: 'Очистить',
      teachMe: 'Обучить Терминалу',
      quickCommands: 'Быстрые команды',
      personaTermux: 'Termux',
      personaKali: 'Kali Linux',
      personaUzb: 'Uzb Shell',
    },
    ai: {
      title: 'AI Архитектор и Наставник',
      modes: {
        architect: 'Создать 3D Сайт',
        tutorWcode: 'Обучение W.Code',
        tutorTerminal: 'Обучение Терминалу',
        explainCode: 'Разбор Кода',
        apiHelper: 'Подключить API',
      },
      promptPlaceholder: 'Что создадим или изучим? (Пишите на Узбекском, Русском или Английском)...',
      send: 'Отправить',
      build3dBtn: 'Сгенерировать 3D Проект',
      include3d: 'С 3D WebGL графикой',
      generating: 'AI генерирует...',
      applyToWcode: 'Применить в W.Code',
      applied: 'Загружено в W.Code',
      runCmd: 'Запустить в Терминале',
      quickPrompts: [
        'Создай современный 3D кибер-портфолио веб-сайт с анимацией',
        'Объясни, как связаны index.html, style.css, index.js и my.py в W.Code',
        'Научи 10 главным командам Termux и Kali Linux с примерами',
        'Подключи API-ключ к моему сайту и получи реальные данные с сервера',
      ],
    },
    vault: {
      title: '1,080+ Трехъязычных Кодов и Команд Терминала',
      subtitle:
        'Termux, Kali Linux, Python, Node.js, HTML5 3D, SQL, Сеть и узбекские команды терминала — ищите, копируйте или запускайте в один клик.',
      searchPlaceholder: 'Поиск команды, кода или темы (nmap, python, 3d, помощь, fetch)...',
      totalShowing: 'Показано',
      runInTerminal: 'Запустить в Терминале',
      insertToEditor: 'Вставить в W.Code',
      copy: 'Копировать',
      emptyResult: 'По вашему запросу ничего не найдено.',
      resetFilter: 'Сбросить фильтр',
      categories: {
        all: 'Все (1,080+)',
        termux: 'Termux',
        kali: 'Kali Linux',
        linux: 'Linux Bash',
        python: 'Python',
        nodejs: 'Node & Express',
        html3d: 'HTML & 3D WebGL',
        css: 'CSS & Анимация',
        git: 'Git & DevOps',
        sql: 'SQL Базы',
        network: 'Сеть и Защита',
        uzbek_cli: 'Узбекский CLI/Код',
        ai_api: 'API & AI Мосты',
      },
    },
    apiPanel: {
      title: 'API Ключи Проекта и Авто-Подключение',
      subtitle:
        'Создайте защищенный API-ключ для вашего сайта в W.Code и Python backend и автоматически встройте его в index.js и my.py.',
      createLabel: 'Название ключа проекта',
      createPlaceholder: 'Например: Мой 3D Магазин API',
      generateKey: 'Создать API Ключ',
      autoConnectBtn: 'Авто-Подключить к W.Code',
      autoConnectedMsg: 'API-ключ успешно встроен в .env, index.js и my.py!',
      testEndpoint: 'Проверить Живой API',
      activeKeys: 'Активные Ключи Проекта',
      endpointsTitle: 'Подключенные Backend Эндпоинты',
      snippetJs: 'Код подключения JavaScript (index.js)',
      snippetPy: 'Код подключения Python (my.py)',
    },
    studio3d: {
      title: 'Студия 3D PBR Графики',
      presetLabel: '3D Модель',
      finishLabel: 'Материал',
      explodeLabel: 'Разборка слоев',
      speedLabel: 'Скорость вращения',
      wireframe: 'Каркас (Wireframe)',
      hideControls: 'Скрыть панель',
      showControls: '3D Настройки',
      injectCode: 'Встроить 3D Код в W.Code',
      injectedMsg: 'Полная 3D-сцена Three.js записана в index.html и index.js!',
      presets: {
        'quantum-core': 'Квантовое Ядро',
        'cyber-city': 'Кибер Архитектура',
        'orbital-prism': 'Орбитальная Призма',
        'neural-lattice': 'Нейронная Решетка',
      },
      finishes: {
        obsidian: 'Обсидиан Стекло',
        titanium: 'Матовый Титан',
        sapphire: 'Сапфир Кристалл',
      },
    },
  },

  en: {
    brand: 'W.Code Studio',
    nav: {
      ide: 'W.Code IDE',
      studio3d: '3D Studio',
      terminal: 'Terminal',
      vault: '1000+ Codes',
      api: 'API Keys',
      aiBuildBtn: 'AI Build',
    },
    hero: {
      kicker: 'Trilingual Full-Stack Coding Workspace · UZ · RU · EN',
      title: 'W.Code, 3D AI Architect & Termux / Kali Terminal',
      subtitle:
        'Write HTML, CSS, JS, Python, and backend code in three languages, generate interactive 3D websites with AI, auto-wire API keys, and master 1,080+ terminal commands.',
      ctaIde: 'Open W.Code',
      ctaAi: 'Build 3D Site with AI',
      ctaTerminal: 'Termux / Kali Terminal',
      metrics: {
        commands: '1,080+ Commands & Recipes',
        languages: '3 Languages: UZ / RU / EN',
        render: 'Real-Time 3D WebGL',
        mentor: 'AI Mentor & Auto-API',
      },
      collapseHero: 'Expand workspace',
      expandHero: 'Show overview',
    },
    toolbar: {
      languageLabel: 'Interface language',
      codeLangLabel: 'Code template language',
      syncCodeLang: 'Translate starter code',
      presetLabel: 'Project preset',
      preset3D: '3D Web + Backend',
      presetBackend: 'Python + Express API',
      presetUzbek: 'Uzbek Code & Termux',
    },
    ide: {
      filesTitle: 'Project Files',
      newFile: 'New File',
      newFilePlaceholder: 'e.g. app.py',
      create: 'Create',
      runPreview: 'Run Website',
      runBackend: 'Check Python / JS',
      explainAi: 'Explain with AI',
      copyCode: 'Copy',
      copied: 'Copied',
      downloadProject: 'Export JSON',
      previewTab: 'Live Preview',
      consoleTab: 'Backend Output',
      viewport3dTab: '3D Scene',
      lines: 'lines',
      emptyFile: 'File is empty. Start typing or insert from the 1,000+ code vault.',
    },
    terminal: {
      title: 'Termux & Kali Linux Pro Terminal',
      placeholder: 'Type a command (e.g. help, yordam, ls, neofetch, python3 my.py, nmap)...',
      run: 'Run',
      clear: 'Clear',
      teachMe: 'Teach Terminal',
      quickCommands: 'Quick commands',
      personaTermux: 'Termux',
      personaKali: 'Kali Linux',
      personaUzb: 'Uzb Shell',
    },
    ai: {
      title: 'AI Architect & Mentor',
      modes: {
        architect: 'Build 3D Site',
        tutorWcode: 'Learn W.Code',
        tutorTerminal: 'Learn Terminal',
        explainCode: 'Explain Code',
        apiHelper: 'Connect API',
      },
      promptPlaceholder: 'What should we build or learn? (Write in Uzbek, Russian, or English)...',
      send: 'Send',
      build3dBtn: 'Generate Full 3D Project',
      include3d: 'Include 3D WebGL graphics',
      generating: 'AI is building...',
      applyToWcode: 'Apply to W.Code',
      applied: 'Applied to W.Code',
      runCmd: 'Run in Terminal',
      quickPrompts: [
        'Build a modern 3D cyber-architecture portfolio website with animation',
        'Explain how index.html, style.css, index.js, and my.py connect in W.Code',
        'Teach me the top 10 Termux and Kali Linux commands with examples',
        'Connect an API key to my site and fetch live JSON from the backend',
      ],
    },
    vault: {
      title: '1,080+ Trilingual Code & Terminal Command Vault',
      subtitle:
        'Termux, Kali Linux, Python, Node.js, HTML5 3D, SQL, Networking, and Uzbek CLI commands — search, copy, or execute in one click.',
      searchPlaceholder: 'Search commands, snippets, or topics (nmap, python, 3d, yordam, fetch)...',
      totalShowing: 'Showing',
      runInTerminal: 'Run in Terminal',
      insertToEditor: 'Insert to W.Code',
      copy: 'Copy',
      emptyResult: 'No commands matched your filter.',
      resetFilter: 'Reset filter',
      categories: {
        all: 'All (1,080+)',
        termux: 'Termux',
        kali: 'Kali Linux',
        linux: 'Linux Bash',
        python: 'Python',
        nodejs: 'Node & Express',
        html3d: 'HTML & 3D WebGL',
        css: 'CSS & Motion',
        git: 'Git & DevOps',
        sql: 'SQL Databases',
        network: 'Network & Sec',
        uzbek_cli: 'Uzbek CLI/Code',
        ai_api: 'API & AI Bridges',
      },
    },
    apiPanel: {
      title: 'Project API Keys & Auto-Connector',
      subtitle:
        'Generate a sandboxed project API key for your W.Code site and Python backend, and automatically wire it into index.js and my.py.',
      createLabel: 'New project key label',
      createPlaceholder: 'e.g. My 3D Storefront API',
      generateKey: 'Generate API Key',
      autoConnectBtn: 'Auto-Connect to W.Code',
      autoConnectedMsg: 'API key automatically wired into .env, index.js, and my.py!',
      testEndpoint: 'Test Live Endpoint',
      activeKeys: 'Active Project Keys',
      endpointsTitle: 'Wired Backend Endpoints',
      snippetJs: 'JavaScript (index.js) connection snippet',
      snippetPy: 'Python (my.py) connection snippet',
    },
    studio3d: {
      title: '3D PBR Graphics Studio',
      presetLabel: '3D Model',
      finishLabel: 'Material',
      explodeLabel: 'Exploded View',
      speedLabel: 'Rotation Speed',
      wireframe: 'Wireframe',
      hideControls: 'Hide Controls',
      showControls: '3D Controls',
      injectCode: 'Inject 3D Code into W.Code',
      injectedMsg: 'Full Three.js 3D scene written to index.html and index.js!',
      presets: {
        'quantum-core': 'Quantum Core',
        'cyber-city': 'Cyber Architecture',
        'orbital-prism': 'Orbital Prism',
        'neural-lattice': 'Neural Lattice',
      },
      finishes: {
        obsidian: 'Obsidian Glass',
        titanium: 'Brushed Titanium',
        sapphire: 'Sapphire Crystal',
      },
    },
  },
};
