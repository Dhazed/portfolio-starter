// UI copy and case studies. English is the default; Italian mirrors the same facts.
(function (root) {
  'use strict';
  const ui = {
    en: {
      'skip': 'Skip to content',
      'nav.menu': 'Menu',
      'nav.label': 'Main navigation',
      'nav.work': 'Work',
      'nav.expertise': 'Expertise',
      'nav.experience': 'Experience',
      'nav.about': 'About',
      'cta.contact': 'Get in touch',
      'cta.work': 'Explore my work',
      'lang.group': 'Language',
      'hero.eyebrow': 'SOFTWARE ENGINEER / TECHNICAL LEAD',
      'hero.line1': 'Software.',
      'hero.line2': 'Systems.',
      'hero.line3': 'People.',
      'hero.description': 'I build scalable digital platforms, enterprise applications and cross-platform mobile experiences — combining hands-on engineering, architectural thinking and technical leadership.',
      'hero.meta.place': 'Full Remote',
      'hero.meta.scope': 'Working across web, mobile & enterprise',
      'hero.figure': 'FIG. 01  /  HARMONIC FIELD',
      'hero.figure.orbital': 'FIG. 01  /  ORBITAL STRUCTURE',
      'hero.figure.flow': 'FIG. 01  /  VECTOR FIELD',
      'hero.figure.wave': 'FIG. 01  /  WAVE INTERFERENCE',
      'hero.figure.chaos': 'FIG. 01  /  LORENZ ATTRACTOR',
      'hero.model.label': 'Geometry',
      'hero.model.harmonic': 'Harmonic',
      'hero.model.orbital': 'Orbital',
      'hero.model.flow': 'Flow',
      'hero.model.wave': 'Wave',
      'hero.model.chaos': 'Chaos',
      'hero.hint': 'Move to interact · Click to perturb',
      'hero.hintTouch': 'Tap to perturb',
      'hero.activateLabel': 'Activate animation',
      'hero.reset': 'Reset',
      'hero.pauseLabel': 'Pause animation',
      'hero.resetLabel': 'Reset interaction',
      'hero.telemetry.system': 'System',
      'hero.telemetry.seed': 'Seed',
      'hero.telemetry.phase': 'Phase',
      'hero.telemetry.energy': 'Energy',
      'hero.telemetry.state': 'State',
      'hero.telemetry.input': 'Input',
      'hero.state.running': 'Running',
      'hero.state.perturbed': 'Perturbed',
      'hero.state.recovering': 'Recovering',
      'hero.state.paused': 'Manually paused',
      'hero.state.reduced': 'Reduced motion',
      'hero.input.idle': 'Idle',
      'hero.input.pointer': 'Pointer',
      'hero.input.touch': 'Touch',
      'hero.input.impulse': 'Impulse',
      'work.eyebrow': '01 / SELECTED WORK',
      'work.line1': 'Complex problems.',
      'work.line2': 'Practical solutions.',
      'work.intro': 'Selected projects across digital identity, industrial systems, retail, healthcare and applied AI. Each case study focuses on my contribution and the technical challenges.',
      'filters.label': 'Filter projects',
      'filters.all': 'All work',
      'filters.enterprise': 'Enterprise',
      'filters.mobile': 'Mobile',
      'filters.personal': 'Personal & AI',
      'expertise.eyebrow': '02 / EXPERTISE',
      'expertise.line1': 'From architecture',
      'expertise.line2': 'to delivery.',
      'expertise.intro': 'My core focus is frontend and mobile engineering, backed by practical experience across the full software lifecycle.',
      'experience.eyebrow': '03 / EXPERIENCE',
      'experience.line1': 'A career built',
      'experience.line2': 'across domains.',
      'experience.intro': 'Enterprise engineering, freelance consultancy and teaching, with a foundation in computer and telecommunications engineering.',
      'about.eyebrow': '04 / ABOUT & RESEARCH',
      'about.line1': 'Curiosity is part',
      'about.line2': 'of the engineering.',
      'about.p1': 'I started with computer and telecommunications engineering, then moved into building software products for real-world environments. My work spans digital identity, industrial systems, travel technology, retail and healthcare.',
      'about.p2': 'I enjoy turning complex requirements into maintainable software, connecting technical decisions to user needs and helping teams deliver together.',
      'about.edu.index': 'EDUCATION / 2013–2017',
      'about.edu.title': 'BSc in Computer and Telecommunications Engineering',
      'about.edu.place': 'Kore University of Enna, Italy',
      'about.cert.index': 'CERTIFICATION / 2023',
      'about.cert.text': 'Certification obtained in 2023.',
      'about.pub.index': 'PUBLICATION / 2018',
      'about.pub.link': 'Read the publication',
      'contact.eyebrow': '05 / CONTACT',
      'contact.line1': "Let's build something",
      'contact.line2': 'that matters.',
      'contact.text': 'Interested in discussing technical roles, challenging projects or engineering collaboration?',
      'contact.empty': 'Contact details will be added before publication.',
      'contact.email': 'Email me ↗',
      'contact.linkedin': 'LinkedIn ↗',
      'contact.github': 'GitHub ↗',
      'contact.cv': 'Download CV ↓',
      'footer.tagline': 'Designed around engineering, not decoration.',
      'footer.top': 'Back to top',
      'case.back': 'Selected work',
      'case.stack': 'Stack',
      'case.challenge': 'The challenge',
      'case.contribution': 'My contribution',
      'case.architecture': 'Technical architecture',
      'case.decisions': 'Engineering decisions',
      'case.related': 'Related work',
      'case.previous': 'Previous',
      'case.next': 'Next',
      'case.pager': 'More projects',
      'case.reference': 'Project reference ↗',
      'case.note': 'Case study based on documented responsibilities. Project illustrations are conceptual, not product screenshots.',
      'case.demo': 'Interactive study',
      'case.missing': 'This case study is not published.',
      'case.metaTitle': '{title} | {name}',
      'case.metaTitleAnon': '{title} | Software Engineer & Technical Lead',
      'project.view': 'View case study ↗',
      'project.viewLabel': 'View case study: {title}',
      'project.code': 'PROJECT / {n}',
      'project.conceptual': 'Conceptual study',
      'meta.title': 'Software Engineer & Technical Lead | Portfolio',
      'meta.titleNamed': '{name} | Software Engineer & Technical Lead',
      'meta.description': 'Software engineer and technical lead working across frontend architecture, enterprise platforms and mobile engineering.',
      'profile.placeholder': 'YOUR NAME'
    },
    it: {
      'skip': 'Vai al contenuto',
      'nav.menu': 'Menu',
      'nav.label': 'Navigazione principale',
      'nav.work': 'Lavori',
      'nav.expertise': 'Competenze',
      'nav.experience': 'Esperienza',
      'nav.about': 'Profilo',
      'cta.contact': 'Contattami',
      'cta.work': 'Esplora i lavori',
      'lang.group': 'Lingua',
      'hero.eyebrow': 'INGEGNERE SOFTWARE / LEAD TECNICO',
      'hero.line1': 'Software.',
      'hero.line2': 'Sistemi.',
      'hero.line3': 'Persone.',
      'hero.description': 'Realizzo piattaforme digitali scalabili, applicazioni enterprise ed esperienze mobile cross-platform — unendo ingegneria pratica, pensiero architetturale e leadership tecnica.',
      'hero.meta.place': 'Full remote',
      'hero.meta.scope': 'Tra web, mobile ed enterprise',
      'hero.figure': 'FIG. 01  /  CAMPO ARMONICO',
      'hero.figure.orbital': 'FIG. 01  /  STRUTTURA ORBITALE',
      'hero.figure.flow': 'FIG. 01  /  CAMPO VETTORIALE',
      'hero.figure.wave': 'FIG. 01  /  INTERFERENZA',
      'hero.figure.chaos': 'FIG. 01  /  ATTRATTORE DI LORENZ',
      'hero.model.label': 'Geometria',
      'hero.model.harmonic': 'Armonico',
      'hero.model.orbital': 'Orbitale',
      'hero.model.flow': 'Flusso',
      'hero.model.wave': 'Onda',
      'hero.model.chaos': 'Caos',
      'hero.hint': 'Muovi per interagire · Clicca per perturbare',
      'hero.hintTouch': 'Tocca per perturbare',
      'hero.activateLabel': "Attiva l'animazione",
      'hero.reset': 'Reimposta',
      'hero.pauseLabel': "Metti in pausa l'animazione",
      'hero.resetLabel': "Reimposta l'interazione",
      'hero.telemetry.system': 'Sistema',
      'hero.telemetry.seed': 'Seme',
      'hero.telemetry.phase': 'Fase',
      'hero.telemetry.energy': 'Energia',
      'hero.telemetry.state': 'Stato',
      'hero.telemetry.input': 'Ingresso',
      'hero.state.running': 'In esecuzione',
      'hero.state.perturbed': 'Perturbato',
      'hero.state.recovering': 'Recupero',
      'hero.state.paused': 'In pausa manuale',
      'hero.state.reduced': 'Movimento ridotto',
      'hero.input.idle': 'Inattivo',
      'hero.input.pointer': 'Puntatore',
      'hero.input.touch': 'Tocco',
      'hero.input.impulse': 'Impulso',
      'work.eyebrow': '01 / LAVORI SELEZIONATI',
      'work.line1': 'Problemi complessi.',
      'work.line2': 'Soluzioni concrete.',
      'work.intro': 'Progetti selezionati tra identità digitale, sistemi industriali, retail, sanità e AI applicata. Ogni case study si concentra sul mio contributo e sulle sfide tecniche.',
      'filters.label': 'Filtra i progetti',
      'filters.all': 'Tutti i lavori',
      'filters.enterprise': 'Enterprise',
      'filters.mobile': 'Mobile',
      'filters.personal': 'Personali e AI',
      'expertise.eyebrow': '02 / COMPETENZE',
      'expertise.line1': "Dall'architettura",
      'expertise.line2': 'alla consegna.',
      'expertise.intro': "Il mio focus principale è l'ingegneria frontend e mobile, con esperienza pratica su tutto il ciclo di vita del software.",
      'experience.eyebrow': '03 / ESPERIENZA',
      'experience.line1': 'Una carriera costruita',
      'experience.line2': 'tra più ambiti.',
      'experience.intro': 'Ingegneria enterprise, consulenza freelance e didattica, con una base in ingegneria informatica e delle telecomunicazioni.',
      'about.eyebrow': '04 / PROFILO E RICERCA',
      'about.line1': 'La curiosità fa parte',
      'about.line2': "dell'ingegneria.",
      'about.p1': "Ho iniziato con l'ingegneria informatica e delle telecomunicazioni, poi sono passato a costruire prodotti software per contesti reali. Il mio lavoro abbraccia identità digitale, sistemi industriali, travel technology, retail e sanità.",
      'about.p2': 'Mi piace trasformare requisiti complessi in software manutenibile, collegare le scelte tecniche ai bisogni di chi lo usa e aiutare i team a consegnare insieme.',
      'about.edu.index': 'FORMAZIONE / 2013–2017',
      'about.edu.title': 'Laurea in Ingegneria Informatica e delle Telecomunicazioni',
      'about.edu.place': 'Università Kore di Enna, Italia',
      'about.cert.index': 'CERTIFICAZIONE / 2023',
      'about.cert.text': 'Certificazione ottenuta nel 2023.',
      'about.pub.index': 'PUBBLICAZIONE / 2018',
      'about.pub.link': 'Leggi la pubblicazione',
      'contact.eyebrow': '05 / CONTATTI',
      'contact.line1': 'Costruiamo qualcosa',
      'contact.line2': 'che conti.',
      'contact.text': 'Vuoi parlare di ruoli tecnici, progetti impegnativi o di una collaborazione ingegneristica?',
      'contact.empty': 'I recapiti saranno aggiunti prima della pubblicazione.',
      'contact.email': 'Scrivimi ↗',
      'contact.linkedin': 'LinkedIn ↗',
      'contact.github': 'GitHub ↗',
      'contact.cv': 'Scarica il CV ↓',
      'footer.tagline': "Progettato intorno all'ingegneria, non alla decorazione.",
      'footer.top': 'Torna su',
      'case.back': 'Lavori selezionati',
      'case.stack': 'Tecnologie',
      'case.challenge': 'La sfida',
      'case.contribution': 'Il mio contributo',
      'case.architecture': 'Architettura tecnica',
      'case.decisions': 'Decisioni di ingegneria',
      'case.related': 'Lavori collegati',
      'case.previous': 'Precedente',
      'case.next': 'Successivo',
      'case.pager': 'Altri progetti',
      'case.reference': 'Riferimento del progetto ↗',
      'case.note': 'Case study basato sulle responsabilità documentate. Le illustrazioni dei progetti sono concettuali, non screenshot di prodotto.',
      'case.demo': 'Studio interattivo',
      'case.missing': 'Questo case study non è pubblicato.',
      'case.metaTitle': '{title} | {name}',
      'case.metaTitleAnon': '{title} | Ingegnere software e lead tecnico',
      'project.view': 'Vedi il case study ↗',
      'project.viewLabel': 'Vedi il case study: {title}',
      'project.code': 'PROGETTO / {n}',
      'project.conceptual': 'Studio concettuale',
      'meta.title': 'Ingegnere software e lead tecnico | Portfolio',
      'meta.titleNamed': '{name} | Ingegnere software e lead tecnico',
      'meta.description': 'Ingegnere software e lead tecnico, tra architettura frontend, piattaforme enterprise e ingegneria mobile.',
      'profile.placeholder': 'IL TUO NOME'
    }
  };

  const projects = [
    {
  "id": "identity",
  "category": [
    "enterprise"
  ],
  "tags": [
    "Angular",
    "TypeScript",
    "Component engineering"
  ],
  "visual": "identity",
  "en": {
    "label": "ENTERPRISE / CONSULTING",
    "title": "Enterprise application engineering",
    "summary": "Frontend development and reusable components across enterprise applications.",
    "role": "Independent Software Consultant · 2024–2026",
    "challenge": "Work within a multi-project enterprise development environment.",
    "contribution": [
      "Frontend application development.",
      "Reusable component engineering and collaboration with technical teams."
    ],
    "architecture": "General frontend engineering and application integration.",
    "decisions": [
      "Client and product-specific details are withheld."
    ]
  },
  "it": {
    "label": "ENTERPRISE / CONSULENZA",
    "title": "Ingegneria applicativa enterprise",
    "summary": "Sviluppo frontend e componenti riutilizzabili in applicazioni enterprise.",
    "role": "Consulente software indipendente · 2024–2026",
    "challenge": "Operare in un contesto enterprise multiprogetto.",
    "contribution": [
      "Sviluppo applicativo frontend.",
      "Componenti riutilizzabili e collaborazione con team tecnici."
    ],
    "architecture": "Ingegneria frontend e integrazione applicativa a livello generale.",
    "decisions": [
      "I dettagli specifici del cliente e dei prodotti non sono divulgati."
    ]
  }
},
    {
      id: 'industry',
      category: ['enterprise'],
      tags: ['Angular', 'NgRx', 'OPC UA', 'Nebular', 'Leaflet'],
      visual: 'industry',
      en: {
        label: 'INDUSTRY 4.0 / REAL-TIME',
        title: 'Industrial monitoring & control',
        summary: 'Customizable dashboards connecting virtual plant layouts to physical machinery through OPC UA.',
        role: 'Front-End Engineer · January – July 2021',
        challenge: 'Allow industrial users to construct their own machine layouts and monitor physical devices in real time.',
        contribution: [
          'Built frontend architecture and complex state management with NgRx.',
          'Developed drag-and-drop layout tools, reusable components and configurable machine properties.',
          'Integrated live machine state, alerts, node binding and reporting interfaces.'
        ],
        architecture: 'Angular, NgRx, Nebular and Tailwind CSS; integrated with a NestJS, Redis, MongoDB and AWS-backed platform.',
        decisions: [
          'Machine layouts are built by the user, so the frontend includes drag-and-drop editing and configurable machine properties.',
          'Live state, alerts, node binding and reporting are held in NgRx.',
          'The virtual plant layout is connected to physical machinery through OPC UA.'
        ]
      },
      it: {
        label: 'INDUSTRY 4.0 / TEMPO REALE',
        title: 'Monitoraggio e controllo industriale',
        summary: 'Dashboard personalizzabili che collegano i layout virtuali di impianto ai macchinari fisici tramite OPC UA.',
        role: 'Ingegnere front-end · gennaio – luglio 2021',
        challenge: 'Permettere a utenti industriali di costruire i propri layout macchina e di monitorare i dispositivi fisici in tempo reale.',
        contribution: [
          "Ho costruito l'architettura frontend e la gestione di stato complessa con NgRx.",
          'Ho sviluppato strumenti di layout drag-and-drop, componenti riutilizzabili e proprietà macchina configurabili.',
          'Ho integrato stato macchina in tempo reale, avvisi, binding dei nodi e interfacce di report.'
        ],
        architecture: 'Angular, NgRx, Nebular e Tailwind CSS; integrazione con una piattaforma basata su NestJS, Redis, MongoDB e AWS.',
        decisions: [
          'I layout macchina sono costruiti dall’utente, quindi il frontend include editing drag-and-drop e proprietà macchina configurabili.',
          'Stato in tempo reale, avvisi, binding dei nodi e report sono gestiti con NgRx.',
          'Il layout virtuale di impianto è collegato ai macchinari fisici tramite OPC UA.'
        ]
      }
    },
    {
      id: 'retail',
      category: ['mobile', 'enterprise'],
      tags: ['Angular', 'Ionic', 'Cordova', 'Salesforce', 'REST'],
      visual: 'mobile',
      en: {
        label: 'RETAIL / B2C & B2B',
        title: 'Carrefour mobile applications',
        summary: 'Customer-facing shopping and loyalty applications alongside internal order tracking tools.',
        role: 'Mobile Application Engineer · September 2021 – March 2022',
        challenge: 'Support shopping, loyalty and store operations across hybrid mobile applications and variable network conditions.',
        contribution: [
          'Acted as sole mobile developer in a compact cross-functional team.',
          'Implemented offline loyalty card barcode support and hybrid navigation between native screens and webviews.',
          'Built custom messaging bridges and integrated native permissions, GPS and order-tracking workflows.'
        ],
        architecture: 'Angular 8, Ionic 4, Cordova, Salesforce and REST API integrations for iOS and Android.',
        decisions: [
          'The loyalty-card barcode works offline, so shopping and loyalty survive variable networks.',
          'Navigation is hybrid, between native screens and webviews, with messaging bridges for permissions, GPS and order tracking.',
          'The iOS and Android applications use Angular, Ionic, Cordova, Salesforce and REST APIs.'
        ]
      },
      it: {
        label: 'RETAIL / B2C E B2B',
        title: 'Applicazioni mobile Carrefour',
        summary: 'Applicazioni di shopping e loyalty rivolte ai clienti, insieme a strumenti interni per il tracciamento degli ordini.',
        role: 'Ingegnere applicazioni mobile · settembre 2021 – marzo 2022',
        challenge: 'Supportare shopping, loyalty e operazioni di punto vendita su applicazioni mobile ibride e con condizioni di rete variabili.',
        contribution: [
          "Sono stato l'unico sviluppatore mobile in un team cross-funzionale compatto.",
          'Ho implementato il supporto offline del barcode della carta loyalty e la navigazione ibrida tra schermate native e webview.',
          'Ho costruito bridge di messaggistica dedicati e integrato permessi nativi, GPS e flussi di tracciamento ordini.'
        ],
        architecture: 'Angular 8, Ionic 4, Cordova, Salesforce e integrazioni REST API per iOS e Android.',
        decisions: [
          'Il barcode della carta loyalty funziona offline, così shopping e loyalty reggono reti variabili.',
          'La navigazione è ibrida, tra schermate native e webview, con bridge di messaggistica per permessi, GPS e tracciamento ordini.',
          'Le applicazioni per iOS e Android usano Angular, Ionic, Cordova, Salesforce e API REST.'
        ]
      }
    },
    {
      id: 'health',
      category: ['mobile', 'enterprise'],
      tags: ['Angular', 'Ionic', 'Capacitor', 'NgRx', 'WebSocket'],
      visual: 'health',
      en: {
        label: 'HEALTHCARE / WEB & MOBILE',
        title: 'Pediatric clinic management',
        summary: 'Neoped / Neostar: clinic administration and cross-platform communication for doctors and patients.',
        role: 'Mobile Application Engineer · September 2022 – June 2023',
        challenge: 'Support distinct clinical workflows, real-time communication and a white-label mobile experience.',
        contribution: [
          'Led mobile development and contributed to frontend architecture.',
          'Developed chat, appointment scheduling, prescription workflows and notifications.',
          'Customized Ionic components using Shadow DOM techniques and implemented role-based views and multi-build theming.'
        ],
        architecture: 'Angular, Ionic, Capacitor, NgRx, Tailwind CSS and a WebSocket API; integrated with NestJS microservices.',
        decisions: [
          'Clinical workflows are separated with role-based views and multi-build white-label theming.',
          'Chat, appointments, prescriptions and notifications use a WebSocket API for real-time communication.',
          'Ionic components were customized with Shadow DOM techniques.'
        ]
      },
      it: {
        label: 'SANITÀ / WEB E MOBILE',
        title: 'Gestione di clinica pediatrica',
        summary: 'Neoped / Neostar: amministrazione della clinica e comunicazione cross-platform per medici e pazienti.',
        role: 'Ingegnere applicazioni mobile · settembre 2022 – giugno 2023',
        challenge: "Supportare flussi clinici distinti, comunicazione in tempo reale e un'esperienza mobile white-label.",
        contribution: [
          "Ho guidato lo sviluppo mobile e contribuito all'architettura frontend.",
          'Ho sviluppato chat, pianificazione degli appuntamenti, flussi di prescrizione e notifiche.',
          'Ho personalizzato componenti Ionic con tecniche Shadow DOM e implementato viste per ruolo e theming multi-build.'
        ],
        architecture: "Angular, Ionic, Capacitor, NgRx, Tailwind CSS e un'API WebSocket; integrazione con microservizi NestJS.",
        decisions: [
          'I flussi clinici sono separati con viste per ruolo e theming white-label multi-build.',
          'Chat, appuntamenti, prescrizioni e notifiche usano un’API WebSocket per la comunicazione in tempo reale.',
          'I componenti Ionic sono stati personalizzati con tecniche Shadow DOM.'
        ]
      }
    },
    {
      id: 'autocat',
      category: ['personal'],
      tags: ['Angular', 'Node.js', 'Python', 'FFmpeg', 'MySQL'],
      visual: 'video',
      url: 'https://autocat.video',
      en: {
        label: 'PERSONAL PROJECT / VIDEO',
        title: 'AUTOCaT',
        summary: 'A web application for automatic video splitting based on scene-change detection.',
        role: 'Creator · January 2023',
        challenge: 'Automate the repetitive task of splitting a video into segments using scene-change detection.',
        contribution: [
          'Designed and developed the personal web application.',
          'Worked on a Python/Tornado backend and a subsequent Node.js/Express/Strapi version.',
          'Set up the server environment using Debian, NGINX, PM2 and Git hooks.'
        ],
        architecture: 'Angular 15, FFmpeg, MySQL and Python or Node.js backend depending on version.',
        decisions: [
          'Cuts follow scene-change detection, in place of splitting the video by hand.',
          'The backend was first Python and Tornado, then Node.js, Express and Strapi.',
          'Processing runs through FFmpeg and MySQL, on a server with Debian, NGINX, PM2 and Git hooks.'
        ]
      },
      it: {
        label: 'PROGETTO PERSONALE / VIDEO',
        title: 'AUTOCaT',
        summary: 'Applicazione web per la suddivisione automatica dei video in base al rilevamento dei cambi scena.',
        role: 'Autore · gennaio 2023',
        challenge: 'Automatizzare il compito ripetitivo di dividere un video in segmenti usando il rilevamento dei cambi scena.',
        contribution: [
          "Ho progettato e sviluppato l'applicazione web personale.",
          'Ho lavorato a un backend Python/Tornado e a una versione successiva in Node.js/Express/Strapi.',
          "Ho configurato l'ambiente server con Debian, NGINX, PM2 e Git hook."
        ],
        architecture: 'Angular 15, FFmpeg, MySQL e backend Python o Node.js a seconda della versione.',
        decisions: [
          'I tagli seguono il rilevamento dei cambi scena, al posto della suddivisione manuale del video.',
          'Il backend è stato prima Python e Tornado, poi Node.js, Express e Strapi.',
          'L’elaborazione passa da FFmpeg e MySQL, su un server con Debian, NGINX, PM2 e Git hook.'
        ]
      }
    },
    {
      id: 'ai',
      category: ['personal'],
      tags: ['OpenAI LLM', 'Haystack', 'Custom data'],
      visual: 'ai',
      url: 'https://www.linkedin.com/feed/update/urn:li:activity:7165666404313034752/',
      en: {
        label: 'APPLIED AI / R&D',
        title: 'MastroGPT',
        summary: 'Testing and development for an LLM-based circuit generation and simulation research project.',
        role: 'Tester-Developer · February – April 2024',
        challenge: 'Explore customized LLM outputs for circuit generation and simulation.',
        contribution: [
          'Participated as tester-developer in the Nuvolaris MastroGPT project.',
          'Worked with LLM responses based on customized data using Haystack.',
          'Contributed to research and development around personalized circuit-generation and simulation outputs.'
        ],
        architecture: 'OpenAI ChatGPT-3.5-turbo and Haystack.',
        decisions: [
          'The work was testing and development of LLM outputs for circuit generation and simulation.',
          'Responses were based on customized data through Haystack.',
          'The model named for this project is OpenAI ChatGPT-3.5-turbo.'
        ]
      },
      it: {
        label: 'AI APPLICATA / R&S',
        title: 'MastroGPT',
        summary: 'Test e sviluppo per un progetto di ricerca su generazione e simulazione di circuiti basato su LLM.',
        role: 'Tester-sviluppatore · febbraio – aprile 2024',
        challenge: 'Esplorare output LLM personalizzati per la generazione e la simulazione di circuiti.',
        contribution: [
          'Ho partecipato come tester-sviluppatore al progetto Nuvolaris MastroGPT.',
          'Ho lavorato con risposte di LLM basate su dati personalizzati, usando Haystack.',
          'Ho contribuito alla ricerca e sviluppo su output personalizzati per generazione e simulazione di circuiti.'
        ],
        architecture: 'OpenAI ChatGPT-3.5-turbo e Haystack.',
        decisions: [
          'Il contributo è stato di test e sviluppo di output LLM per la generazione e la simulazione di circuiti.',
          'Le risposte si basano su dati personalizzati, tramite Haystack.',
          'Il modello indicato per questo progetto è OpenAI ChatGPT-3.5-turbo.'
        ]
      }
    }
  ];

  const roles = [
    {
      en: {date: 'Sep 2024 – Jun 2026', title: 'Front-End Engineer', org: 'Digital Solutions Company', description: 'Frontend development in an enterprise environment.'},
      it: {date: 'set 2024 – giu 2026', title: 'Ingegnere front-end', org: 'Digital Solutions Company', description: 'Sviluppo frontend in ambiente enterprise.'}
    },
    {
      en: {date: 'May 2024 – Aug 2024', title: 'Web Architecture & Backend Development Instructor', org: 'Steve Jobs Academy · Catania', description: 'Taught JavaScript, Node.js, Express.js, APIs and middleware for server-side web development.'},
      it: {date: 'mag 2024 – ago 2024', title: 'Docente di architettura web e sviluppo backend', org: 'Steve Jobs Academy · Catania', description: 'Ho insegnato JavaScript, Node.js, Express.js, API e middleware per lo sviluppo web lato server.'}
    },
    {
      en: {date: 'Sep 2022 – Jun 2023', title: 'Mobile Application Engineer', org: 'Neoped / Neostar project', description: 'Led mobile development for a pediatric clinic management platform.'},
      it: {date: 'set 2022 – giu 2023', title: 'Ingegnere applicazioni mobile', org: 'Progetto Neoped / Neostar', description: 'Ho guidato lo sviluppo mobile di una piattaforma di gestione per clinica pediatrica.'}
    },
    {
      en: {date: 'Sep 2021 – Mar 2022', title: 'Mobile Application Engineer', org: 'Carrefour applications project', description: 'Developed and maintained official B2C and B2B mobile applications.'},
      it: {date: 'set 2021 – mar 2022', title: 'Ingegnere applicazioni mobile', org: 'Progetto applicazioni Carrefour', description: 'Ho sviluppato e mantenuto le applicazioni mobile ufficiali B2C e B2B.'}
    },
    {
      en: {date: 'Feb 2021 – Present', title: 'Freelance IT Engineer', org: 'Selected consultancy projects', description: 'Technical leadership and Scrum facilitation for Leonardo / Bit2Win; CTO and development responsibilities for MYCA; web and mobile projects for Meedox, RTM and Psicologia.io.'},
      it: {date: 'feb 2021 – in corso', title: 'Ingegnere informatico freelance', org: 'Progetti di consulenza selezionati', description: 'Leadership tecnica e facilitazione Scrum per Leonardo / Bit2Win; responsabilità di CTO e sviluppo per MYCA; progetti web e mobile per Meedox, RTM e Psicologia.io.'}
    },
    {
      en: {date: 'Jan 2021 – Jul 2021', title: 'Front-End Engineer', org: 'DVCI / Industry 4.0 project', description: 'Industrial dashboards, modular components and real-time machine monitoring.'},
      it: {date: 'gen 2021 – lug 2021', title: 'Ingegnere front-end', org: 'Progetto DVCI / Industry 4.0', description: 'Dashboard industriali, componenti modulari e monitoraggio macchine in tempo reale.'}
    },
    {
      en: {date: 'Oct 2018 – Feb 2021', title: 'Senior Full Stack Web Developer', org: 'OTO Travel Technology · Catania', description: 'Angular, PHP, databases, team leadership, project management, Scrum, DevOps and code review. Consultancy for Costa Crociere and Welcome Travel Group during overlapping periods.'},
      it: {date: 'ott 2018 – feb 2021', title: 'Sviluppatore web full stack senior', org: 'OTO Travel Technology · Catania', description: 'Angular, PHP, database, leadership di team, gestione di progetto, Scrum, DevOps e revisione del codice. Consulenza per Costa Crociere e Welcome Travel Group in periodi sovrapposti.'}
    },
    {
      en: {date: 'Oct 2017 – Oct 2018', title: 'Full Stack Developer', org: 'Reply S.p.A. · Milan', description: 'Enterprise development for UniCredit Business Integrated Solution in the risk management area, using Java EE, Spring, Oracle and Angular.'},
      it: {date: 'ott 2017 – ott 2018', title: 'Sviluppatore full stack', org: 'Reply S.p.A. · Milano', description: "Sviluppo enterprise per UniCredit Business Integrated Solution nell'area risk management, con Java EE, Spring, Oracle e Angular."}
    }
  ];

  const disciplines = [
    {
      id: 'frontend',
      visual: 'parametric',
      links: [
        {type: 'project', id: 'identity'},
        {type: 'project', id: 'industry'}
      ],
      en: {
        title: 'Frontend Architecture',
        text: 'Modular web applications, complex state, reusable UI systems and internationalized experiences.',
        meta: 'Technologies',
        related: 'Related work',
        figure: 'FIG. 02  /  PARAMETRIC GEOMETRY',
        technologies: ['Angular', 'TypeScript', 'NgRx', 'Vue', 'React', 'Tailwind CSS']
      },
      it: {
        title: 'Architettura frontend',
        text: 'Applicazioni web modulari, stato complesso, sistemi UI riutilizzabili ed esperienze internazionalizzate.',
        meta: 'Tecnologie',
        related: 'Lavori collegati',
        figure: 'FIG. 02  /  GEOMETRIA PARAMETRICA',
        technologies: ['Angular', 'TypeScript', 'NgRx', 'Vue', 'React', 'Tailwind CSS']
      }
    },
    {
      id: 'mobile',
      visual: 'signal',
      links: [
        {type: 'project', id: 'retail'},
        {type: 'project', id: 'health'}
      ],
      en: {
        title: 'Mobile Engineering',
        text: 'Hybrid apps, native integrations, offline workflows and real-time communication.',
        meta: 'Technologies',
        related: 'Related work',
        figure: 'FIG. 03  /  SIGNAL PROPAGATION',
        technologies: ['Ionic', 'Capacitor', 'Cordova', 'Android / iOS']
      },
      it: {
        title: 'Ingegneria mobile',
        text: 'App ibride, integrazioni native, flussi offline e comunicazione in tempo reale.',
        meta: 'Tecnologie',
        related: 'Lavori collegati',
        figure: 'FIG. 03  /  PROPAGAZIONE DEL SEGNALE',
        technologies: ['Ionic', 'Capacitor', 'Cordova', 'Android / iOS']
      }
    },
    {
      id: 'systems',
      visual: 'field',
      links: [
        {type: 'project', id: 'autocat'},
        {type: 'project', id: 'industry'}
      ],
      en: {
        title: 'Systems & Infrastructure',
        text: 'API integration, server-side development and collaboration across infrastructure and delivery pipelines.',
        meta: 'Technologies',
        related: 'Related work',
        figure: 'FIG. 04  /  COMPUTATIONAL FIELD',
        technologies: ['Node.js', 'NestJS', 'PHP', 'REST', 'WebSocket', 'Docker', 'GitLab CI/CD']
      },
      it: {
        title: 'Sistemi e infrastruttura',
        text: 'Integrazione di API, sviluppo lato server e collaborazione su infrastruttura e pipeline di rilascio.',
        meta: 'Tecnologie',
        related: 'Lavori collegati',
        figure: 'FIG. 04  /  CAMPO COMPUTAZIONALE',
        technologies: ['Node.js', 'NestJS', 'PHP', 'REST', 'WebSocket', 'Docker', 'GitLab CI/CD']
      }
    },
    {
      id: 'leadership',
      visual: 'recursive',
      links: [
        {type: 'project', id: 'identity'},
        {type: 'project', id: 'health'}
      ],
      en: {
        title: 'Technical Leadership',
        text: 'Technical coordination, Agile facilitation, code review, mentoring and hands-on delivery.',
        meta: 'Practice',
        related: 'Related work',
        figure: 'FIG. 05  /  RECURSIVE STRUCTURES',
        technologies: ['Scrum', 'SAFe', 'Jira', 'Mentoring', 'Code review']
      },
      it: {
        title: 'Leadership tecnica',
        text: 'Coordinamento tecnico, facilitazione Agile, revisione del codice, mentoring e consegna diretta.',
        meta: 'Pratica',
        related: 'Lavori collegati',
        figure: 'FIG. 05  /  STRUTTURE RICORSIVE',
        technologies: ['Scrum', 'SAFe', 'Jira', 'Mentoring', 'Revisione del codice']
      }
    },
    {
      id: 'research',
      visual: 'clock',
      links: [
        {type: 'project', id: 'ai'},
        {type: 'url', href: 'https://doi.org/10.3390/en11040739', en: 'FPGA energy study, 2018', it: 'Studio energetico su FPGA, 2018'}
      ],
      en: {
        title: 'Research & Engineering',
        text: 'Published work on FPGA partial reconfiguration, plus testing and development for customized LLM outputs used in circuit generation and simulation.',
        meta: 'Technologies',
        related: 'Related work',
        figure: 'FIG. 06  /  RECURSIVE CLOCK',
        technologies: ['FPGA', 'OpenAI LLM', 'Haystack']
      },
      it: {
        title: 'Ricerca e ingegneria',
        text: 'Un lavoro pubblicato sulla riconfigurazione parziale di FPGA, oltre a test e sviluppo di output LLM personalizzati per la generazione e la simulazione di circuiti.',
        meta: 'Tecnologie',
        related: 'Lavori collegati',
        figure: 'FIG. 06  /  CLOCK RICORSIVO',
        technologies: ['FPGA', 'OpenAI LLM', 'Haystack']
      }
    }
  ];


  // V2 editorial taxonomy. Categories describe project context, not employment status.
  const updates = {
  "hero.eyebrow": [
    "INDEPENDENT SOFTWARE ENGINEER & CONSULTANT",
    "INGEGNERE SOFTWARE INDIPENDENTE E CONSULENTE"
  ],
  "hero.line1": [
    "From first",
    "Dai principi"
  ],
  "hero.line2": [
    "principles to",
    "ai sistemi"
  ],
  "hero.line3": [
    "working systems.",
    "operativi."
  ],
  "hero.description": [
    "I design, build and integrate software systems across infrastructure, applications and physical devices.",
    "Progetto, sviluppo e integro sistemi software: dalle infrastrutture alle applicazioni, fino ai dispositivi fisici."
  ],
  "hero.meta.scope": [
    "Infrastructure / Applications / Devices",
    "Infrastrutture / Applicazioni / Dispositivi"
  ],
  "work.line1": [
    "Selected projects.",
    "Progetti selezionati."
  ],
  "work.line2": [
    "Engineering in practice.",
    "Ingegneria applicata."
  ],
  "work.intro": [
    "Professional commissions, independent products and research. Explore the problem, constraints, implementation and my contribution.",
    "Commesse professionali, prodotti indipendenti e ricerca. Esplora il problema, i vincoli, la realizzazione e il mio contributo."
  ],
  "filters.all": [
    "All projects",
    "Tutti i progetti"
  ],
  "filters.featured": [
    "Featured",
    "In evidenza"
  ],
  "filters.freelance": [
    "Freelance & startup",
    "Freelance e startup"
  ],
  "filters.independent": [
    "Independent",
    "Indipendenti"
  ],
  "filters.academic": [
    "Academic",
    "Universitari"
  ],
  "filters.personal": [
    "Research",
    "Ricerca"
  ],
  "expertise.line1": [
    "Engineering",
    "Ingegneria"
  ],
  "expertise.line2": [
    "across the stack.",
    "su più livelli."
  ],
  "expertise.intro": [
    "Architecture, implementation and integration across software, operating environments and devices.",
    "Architettura, implementazione e integrazione tra software, ambienti operativi e dispositivi."
  ],
  "experience.line1": [
    "Professional",
    "Percorso"
  ],
  "experience.line2": [
    "practice.",
    "professionale."
  ],
  "about.line1": [
    "Research &",
    "Ricerca e"
  ],
  "about.line2": [
    "education.",
    "formazione."
  ],
  "about.p1": [
    "My background is in computer and telecommunications engineering, with published research on FPGA reconfiguration and practical work in embedded systems and software.",
    "La mia formazione è in ingegneria informatica e delle telecomunicazioni, con ricerca pubblicata sulla riconfigurazione FPGA ed esperienza pratica nei sistemi embedded e nel software."
  ],
  "about.p2": [
    "I have taught backend development and web architecture alongside my professional engineering and consulting work.",
    "Ho insegnato sviluppo backend e architetture web parallelamente all'attività di ingegneria e consulenza."
  ],
  "contact.line1": [
    "Discuss a",
    "Parliamo di un"
  ],
  "contact.line2": [
    "technical project.",
    "progetto tecnico."
  ],
  "contact.text": [
    "For software engineering roles, development and technical consulting.",
    "Per ruoli di ingegneria software, sviluppo e consulenza tecnica."
  ],
  "footer.tagline": [
    "Independent software engineering.",
    "Ingegneria software indipendente."
  ],
  "meta.title": [
    "Independent Software Engineer & Consultant | Portfolio",
    "Ingegnere software indipendente e consulente | Portfolio"
  ],
  "meta.titleNamed": [
    "{name} | Independent Software Engineer & Consultant",
    "{name} | Ingegnere software indipendente e consulente"
  ],
  "case.metaTitleAnon": [
    "{title} | Independent Software Engineer & Consultant",
    "{title} | Ingegnere software indipendente e consulente"
  ],
  "meta.description": [
    "Independent software engineer and consultant: infrastructure, application architecture, web and mobile engineering.",
    "Ingegnere software indipendente e consulente: infrastrutture, architettura applicativa, web e mobile."
  ],
  "method.label": [
    "Engineering process",
    "Processo ingegneristico"
  ],
  "method.1": [
    "Understand",
    "Comprendere"
  ],
  "method.2": [
    "Model",
    "Modellare"
  ],
  "method.3": [
    "Design",
    "Progettare"
  ],
  "method.4": [
    "Implement",
    "Realizzare"
  ],
  "method.5": [
    "Validate",
    "Validare"
  ],
  "method.6": [
    "Operate",
    "Rendere operativo"
  ],
  "case.note": [
    "Original conceptual diagrams, not client screenshots. Responsibilities are described at a general level.",
    "Diagrammi concettuali originali, non screenshot dei clienti. Le responsabilità sono descritte a livello generale."
  ],
  "project.conceptual": [
    "Conceptual reconstruction",
    "Ricostruzione concettuale"
  ]
};
  for(const [key, values] of Object.entries(updates)){ui.en[key]=values[0];ui.it[key]=values[1];}
  const added=[
  {
    "id": "myca",
    "category": [
      "featured",
      "freelance"
    ],
    "tags": [
      "Debian",
      "NGINX",
      "Postfix",
      "Dovecot",
      "Angular",
      "Strapi",
      "MongoDB",
      "PM2"
    ],
    "visual": "infrastructure",
    "en": {
      "label": "STARTUP / SYSTEM ENGINEERING",
      "title": "MYCA — From server to application",
      "summary": "An interconnected digital environment, from Linux and mail services to a custom web application.",
      "role": "CTO · Full-stack engineering · DevOps",
      "challenge": "Limited startup resources, direct control and customization motivated a self-managed environment instead of exclusively managed services.",
      "contribution": [
        "Selected a Debian VPS and configured services from the command line.",
        "Set up NGINX, mail infrastructure and mailboxes associated with Linux users.",
        "Developed Strapi services, MongoDB persistence and an Angular SSR frontend with custom UI/UX.",
        "Coordinated development and delivery."
      ],
      "architecture": "Debian VPS, NGINX, Postfix, Dovecot, Strapi, MongoDB, Angular SSR, Git hooks and PM2.",
      "decisions": [
        "Self-management traded operational responsibility for cost control and customization.",
        "A headless CMS separated content management from frontend presentation.",
        "The project required learning and integrating a complete server environment."
      ]
    },
    "it": {
      "label": "STARTUP / INGEGNERIA DEI SISTEMI",
      "title": "MYCA — Dal server all’applicazione",
      "summary": "Un ambiente digitale integrato, da Linux e dai servizi di posta all’applicazione web personalizzata.",
      "role": "CTO · Full stack · DevOps",
      "challenge": "Risorse limitate, controllo e personalizzazione hanno motivato la scelta di un ambiente autogestito.",
      "contribution": [
        "Ho scelto una VPS Debian e configurato i servizi da terminale.",
        "Ho configurato NGINX, la posta e le caselle associate agli utenti Linux.",
        "Ho sviluppato servizi Strapi, persistenza MongoDB e frontend Angular SSR con UI/UX personalizzata.",
        "Ho coordinato sviluppo e delivery."
      ],
      "architecture": "VPS Debian, NGINX, Postfix, Dovecot, Strapi, MongoDB, Angular SSR, Git hooks e PM2.",
      "decisions": [
        "L’autogestione comportava responsabilità operative in cambio di controllo sui costi e personalizzazione.",
        "Un CMS headless separava i contenuti dal frontend.",
        "Il progetto ha richiesto di apprendere e integrare un intero ambiente server."
      ]
    }
  },
  {
    "id": "energy",
    "category": [
      "featured",
      "academic"
    ],
    "tags": [
      "Embedded systems",
      "IoT",
      "Load shedding"
    ],
    "visual": "energy",
    "en": {
      "label": "ACADEMIC / EMBEDDED CONTROL",
      "title": "Adaptive energy control",
      "summary": "An academic prototype for monitoring individual outlets and managing total power demand.",
      "role": "University engineering project",
      "challenge": "Monitor consumption at outlet level and avoid exceeding a user-defined power threshold.",
      "contribution": [
        "Monitored individual outlet consumption.",
        "Designed load disconnection according to configurable priorities.",
        "Explored reducing lighting intensity as an alternative."
      ],
      "architecture": "Connected outlet modules, per-outlet measurements and priority-based control.",
      "decisions": [
        "A configurable power limit defines the objective.",
        "Priority determines which load may be disconnected first.",
        "The interactive model uses synthetic values, not original measurements."
      ]
    },
    "it": {
      "label": "UNIVERSITÀ / CONTROLLO EMBEDDED",
      "title": "Controllo energetico adattivo",
      "summary": "Prototipo universitario per monitorare le singole prese e gestire la potenza complessiva.",
      "role": "Progetto universitario",
      "challenge": "Monitorare i consumi delle prese ed evitare il superamento della soglia impostata dall’utente.",
      "contribution": [
        "Monitoraggio dei consumi per singola presa.",
        "Logica di distacco dei carichi secondo priorità configurabili.",
        "Studio della riduzione dell’intensità luminosa come alternativa."
      ],
      "architecture": "Moduli collegati alle prese, misure per singola utenza e controllo per priorità.",
      "decisions": [
        "Una soglia configurabile definisce l’obiettivo.",
        "La priorità determina quale carico scollegare per primo.",
        "Il modello interattivo usa valori sintetici, non misure originali."
      ]
    }
  },
  {
    "id": "travel",
    "category": [
      "featured",
      "enterprise"
    ],
    "tags": [
      "Angular",
      "PHP",
      "MySQL",
      "MariaDB",
      "Scrum"
    ],
    "visual": "travel",
    "en": {
      "label": "ENTERPRISE / TRAVEL",
      "title": "OTO — Travel technology",
      "summary": "Booking interfaces, travel partner portals and agency management software.",
      "role": "Senior Full Stack Developer · Team Lead · 2018–2021",
      "challenge": "Support customer-facing and agency-facing travel products with different operational needs.",
      "contribution": [
        "Developed the Carnival Italy frontend.",
        "Maintained and implemented features for CostaExtra and Welcome Travel Group.",
        "Started an internal agency CMS for vouchers, flights, buses and itineraries."
      ],
      "architecture": "Angular, PHP and relational databases; project coordination, DevOps and code review.",
      "decisions": [
        "Maintain existing systems while introducing features.",
        "Model travel services and itineraries for agency operations."
      ]
    },
    "it": {
      "label": "ENTERPRISE / TURISMO",
      "title": "OTO — Sistemi per il turismo",
      "summary": "Interfacce di prenotazione, portali per partner e software gestionale per agenzie.",
      "role": "Senior Full Stack Developer · Team Lead · 2018–2021",
      "challenge": "Supportare prodotti per clienti e agenzie con esigenze operative differenti.",
      "contribution": [
        "Ho sviluppato il frontend di Carnival Italia.",
        "Ho mantenuto e sviluppato funzionalità per CostaExtra e Welcome Travel Group.",
        "Ho avviato un CMS interno per agenzie, voucher, voli, bus e itinerari."
      ],
      "architecture": "Angular, PHP e database relazionali; coordinamento, DevOps e code review.",
      "decisions": [
        "Mantenere sistemi esistenti introducendo funzionalità.",
        "Modellare servizi e itinerari per le agenzie."
      ]
    },
    "url": "https://www.crocierecarnival.it/"
  },
  {
    "id": "metallens",
    "category": [
      "independent"
    ],
    "tags": [
      "Rust",
      "Tauri",
      "React",
      "Linux"
    ],
    "visual": "hardware",
    "en": {
      "label": "INDEPENDENT / PROTOTYPE",
      "title": "MetalLens",
      "summary": "Personal prototype for hardware diagnostics and system inventory.",
      "role": "Independent project · Prototype",
      "challenge": "Explore hardware information independently of a conventional installed operating system.",
      "contribution": [
        "Developed a desktop prototype.",
        "Explored hardware inventory and Linux integration."
      ],
      "architecture": "Rust, Tauri and React; Linux-oriented hardware access.",
      "decisions": [
        "Separate hardware access from the interface.",
        "A bootable product is an intended direction, not a released feature."
      ]
    },
    "it": {
      "label": "INDIPENDENTE / PROTOTIPO",
      "title": "MetalLens",
      "summary": "Prototipo personale per diagnostica e inventario hardware.",
      "role": "Progetto indipendente · Prototipo",
      "challenge": "Esplorare le informazioni hardware indipendentemente da un sistema operativo convenzionale installato.",
      "contribution": [
        "Sviluppo di un prototipo desktop.",
        "Sperimentazione sull’inventario hardware e integrazione Linux."
      ],
      "architecture": "Rust, Tauri e React; accesso hardware orientato a Linux.",
      "decisions": [
        "Separare accesso hardware e interfaccia.",
        "Il prodotto avviabile è un obiettivo, non una funzionalità rilasciata."
      ]
    }
  },
  {
    "id": "concurrent",
    "category": [
      "academic"
    ],
    "tags": [
      "C",
      "Sockets",
      "Threads",
      "Semaphores"
    ],
    "visual": "network",
    "en": {
      "label": "ACADEMIC / OPERATING SYSTEMS",
      "title": "Concurrent chat server",
      "summary": "Text chat client/server exercise in C.",
      "role": "University project",
      "challenge": "Explore concurrent network communication.",
      "contribution": [
        "Implemented a socket-based chat exercise.",
        "Worked with threads and semaphores."
      ],
      "architecture": "C, client/server sockets and synchronization primitives.",
      "decisions": [
        "Coordinate concurrent execution."
      ]
    },
    "it": {
      "label": "UNIVERSITÀ / SISTEMI OPERATIVI",
      "title": "Server chat concorrente",
      "summary": "Esercizio di chat testuale client/server in C.",
      "role": "Progetto universitario",
      "challenge": "Esplorare la comunicazione di rete concorrente.",
      "contribution": [
        "Ho implementato una chat basata su socket.",
        "Ho lavorato con thread e semafori."
      ],
      "architecture": "C, socket client/server e primitive di sincronizzazione.",
      "decisions": [
        "Coordinare l’esecuzione concorrente."
      ]
    }
  },
  {
    "id": "fpga",
    "category": [
      "personal",
      "academic"
    ],
    "tags": [
      "FPGA",
      "Partial reconfiguration",
      "IoT"
    ],
    "visual": "hardware",
    "en": {
      "label": "RESEARCH / PUBLICATION",
      "title": "FPGA energy efficiency",
      "summary": "Published research on energy efficiency of dynamic partial reconfiguration.",
      "role": "Research · 2018",
      "challenge": "Investigate when reconfigurable hardware can yield energy savings in complex IoT computing tasks.",
      "contribution": [
        "Contributed to the published study."
      ],
      "architecture": "Dynamic partial reconfiguration of field-programmable gate arrays.",
      "decisions": [
        "Evaluate energy efficiency under different operating conditions."
      ]
    },
    "it": {
      "label": "RICERCA / PUBBLICAZIONE",
      "title": "Efficienza energetica FPGA",
      "summary": "Ricerca pubblicata sull’efficienza energetica della riconfigurazione dinamica parziale.",
      "role": "Ricerca · 2018",
      "challenge": "Studiare quando l’hardware riconfigurabile possa ridurre i consumi in compiti IoT complessi.",
      "contribution": [
        "Contributo allo studio pubblicato."
      ],
      "architecture": "Riconfigurazione dinamica parziale delle FPGA.",
      "decisions": [
        "Valutare l’efficienza energetica in condizioni operative diverse."
      ]
    },
    "url": "https://doi.org/10.3390/en11040739"
  },
  {
    "id": "leonardo",
    "category": [
      "enterprise",
      "freelance"
    ],
    "tags": [
      "React",
      "Python",
      "Docker",
      "Scrum"
    ],
    "visual": "network",
    "en": {
      "label": "ENTERPRISE / CONSULTING",
      "title": "Leonardo / Bit2Win",
      "summary": "Customization of an enterprise platform for Leonardo.",
      "role": "Technical Lead · Scrum Master",
      "challenge": "Adapt an existing platform to client-specific needs.",
      "contribution": [
        "Technical coordination and Scrum facilitation."
      ],
      "architecture": "React frontend, Python backend and Docker infrastructure.",
      "decisions": [
        "Work within an existing platform and coordinate delivery."
      ]
    },
    "it": {
      "label": "ENTERPRISE / CONSULENZA",
      "title": "Leonardo / Bit2Win",
      "summary": "Personalizzazione di una piattaforma enterprise per Leonardo.",
      "role": "Tech Lead · Scrum Master",
      "challenge": "Adattare una piattaforma esistente alle esigenze del cliente.",
      "contribution": [
        "Coordinamento tecnico e facilitazione Scrum."
      ],
      "architecture": "Frontend React, backend Python e infrastruttura Docker.",
      "decisions": [
        "Operare su una piattaforma esistente e coordinare la delivery."
      ]
    }
  },
  {
    "id": "meedox",
    "category": [
      "freelance",
      "mobile"
    ],
    "tags": [
      "Ionic",
      "Capacitor",
      "Angular",
      "React",
      "NgRx"
    ],
    "visual": "health",
    "en": {
      "label": "FREELANCE / DIGITAL HEALTH",
      "title": "Meedox",
      "summary": "Mobile and frontend development in digital health.",
      "role": "Freelance developer",
      "challenge": "Contribute to software for the medical domain.",
      "contribution": [
        "Mobile and frontend development."
      ],
      "architecture": "Ionic, Capacitor, Angular/React, NgRx/Redux and Tailwind CSS.",
      "decisions": [
        "Work across mobile and web application layers."
      ]
    },
    "it": {
      "label": "FREELANCE / SANITÀ DIGITALE",
      "title": "Meedox",
      "summary": "Sviluppo mobile e frontend in ambito medicale.",
      "role": "Sviluppatore freelance",
      "challenge": "Contribuire a software in ambito medicale.",
      "contribution": [
        "Sviluppo mobile e frontend."
      ],
      "architecture": "Ionic, Capacitor, Angular/React, NgRx/Redux e Tailwind CSS.",
      "decisions": [
        "Operare sui livelli applicativi mobile e web."
      ]
    }
  },
  {
    "id": "rtm",
    "category": [
      "freelance",
      "mobile"
    ],
    "tags": [
      "Vue",
      "Ionic",
      "Capacitor",
      "Laravel",
      "api.video"
    ],
    "visual": "video",
    "en": {
      "label": "FREELANCE / MEDIA",
      "title": "RTM streaming application",
      "summary": "Cross-platform application for video streaming.",
      "role": "PM · Team Lead · Developer",
      "challenge": "Deliver a media application across web and mobile.",
      "contribution": [
        "Project management and team coordination.",
        "Web and mobile application development."
      ],
      "architecture": "Vue, Vite, Ionic, Capacitor, Laravel, MySQL and external video services.",
      "decisions": [
        "Integrate external video services."
      ]
    },
    "it": {
      "label": "FREELANCE / MEDIA",
      "title": "Applicazione streaming RTM",
      "summary": "Applicazione cross-platform per lo streaming video.",
      "role": "PM · Team Lead · Developer",
      "challenge": "Realizzare un’applicazione media su web e mobile.",
      "contribution": [
        "Gestione progetto e coordinamento del team.",
        "Sviluppo applicativo web e mobile."
      ],
      "architecture": "Vue, Vite, Ionic, Capacitor, Laravel, MySQL e servizi video esterni.",
      "decisions": [
        "Integrare servizi video esterni."
      ]
    }
  },
  {
    "id": "psicologia",
    "category": [
      "freelance",
      "mobile"
    ],
    "tags": [
      "Vue",
      "Ionic",
      "Capacitor",
      "Laravel",
      "Drupal API"
    ],
    "visual": "mobile",
    "en": {
      "label": "FREELANCE / DIGITAL HEALTH",
      "title": "Psicologia.io",
      "summary": "Mobile application with payments and API integrations.",
      "role": "PM · Team Lead · Mobile Developer",
      "challenge": "Integrate mobile workflows with external payment and content services.",
      "contribution": [
        "Project management and team coordination.",
        "Mobile development and API integration."
      ],
      "architecture": "Vue, Vite, Ionic, Capacitor, Laravel, MySQL, Drupal API, Apple Pay and Google Pay.",
      "decisions": [
        "Integrate external services with the mobile experience."
      ]
    },
    "it": {
      "label": "FREELANCE / SANITÀ DIGITALE",
      "title": "Psicologia.io",
      "summary": "Applicazione mobile con pagamenti e integrazioni API.",
      "role": "PM · Team Lead · Mobile Developer",
      "challenge": "Integrare flussi mobile con servizi esterni di pagamento e contenuti.",
      "contribution": [
        "Gestione progetto e coordinamento del team.",
        "Sviluppo mobile e integrazione API."
      ],
      "architecture": "Vue, Vite, Ionic, Capacitor, Laravel, MySQL, Drupal API, Apple Pay e Google Pay.",
      "decisions": [
        "Integrare i servizi esterni nell’esperienza mobile."
      ]
    }
  },
  {
    "id": "cami",
    "category": [
      "freelance"
    ],
    "tags": [
      "Service digitization"
    ],
    "visual": "network",
    "en": {
      "label": "CONSULTING / HEALTH & FITNESS",
      "title": "C.A.M.I.",
      "summary": "Digitization of fitness and health services.",
      "role": "Technical Director · 2020",
      "challenge": "Support digitization of an integrated motor activity center.",
      "contribution": [
        "Technical direction for service digitization."
      ],
      "architecture": "Digital service workflows.",
      "decisions": [
        "Align digitization with the needs of the center."
      ]
    },
    "it": {
      "label": "CONSULENZA / SALUTE E FITNESS",
      "title": "C.A.M.I.",
      "summary": "Digitalizzazione dei servizi fitness e salute.",
      "role": "Direttore tecnico · 2020",
      "challenge": "Supportare la digitalizzazione di un centro di attività motoria integrata.",
      "contribution": [
        "Direzione tecnica della digitalizzazione dei servizi."
      ],
      "architecture": "Flussi di servizio digitali.",
      "decisions": [
        "Allineare la digitalizzazione alle esigenze del centro."
      ]
    }
  },
  {
    "id": "banking",
    "category": [
      "enterprise"
    ],
    "tags": [
      "Java EE",
      "Spring",
      "Oracle",
      "Angular"
    ],
    "visual": "network",
    "en": {
      "label": "ENTERPRISE / BANKING",
      "title": "Reply / banking software",
      "summary": "Full-stack enterprise development in risk management.",
      "role": "Full Stack Developer · 2017–2018",
      "challenge": "Contribute to banking software in a structured enterprise context.",
      "contribution": [
        "Full-stack application development."
      ],
      "architecture": "Java EE, Spring, Spring Boot, Oracle, WebSphere and Angular.",
      "decisions": [
        "Work within enterprise application and deployment constraints."
      ]
    },
    "it": {
      "label": "ENTERPRISE / BANCARIO",
      "title": "Reply / software bancario",
      "summary": "Sviluppo enterprise full stack nell’area risk management.",
      "role": "Full Stack Developer · 2017–2018",
      "challenge": "Contribuire a software bancario in un contesto enterprise strutturato.",
      "contribution": [
        "Sviluppo applicativo full stack."
      ],
      "architecture": "Java EE, Spring, Spring Boot, Oracle, WebSphere e Angular.",
      "decisions": [
        "Operare entro i vincoli applicativi e di distribuzione enterprise."
      ]
    }
  }
];
  const original=Object.fromEntries(projects.map(p=>[p.id,p]));
  original.industry.category=['featured','enterprise'];
  original.industry.en.title='DVCI — Visual modeling for industrial plants';
  original.industry.it.title='DVCI — Modellazione visuale di impianti';
  original.industry.en.decisions=['Configurable layouts represent physical machinery as reusable visual components.','Machine state, alerts and reporting are integrated with the frontend; OPC UA connects the platform to physical machinery.','An editor separates configuration from operational monitoring.'];
  original.industry.it.decisions=['Layout configurabili rappresentano macchinari fisici come componenti visuali riutilizzabili.','Stato macchina, notifiche e report sono integrati nel frontend; OPC UA collega la piattaforma ai macchinari.','Un editor separa la configurazione dal monitoraggio operativo.'];
  original.retail.category=['featured','enterprise','mobile'];
  original.retail.en.contribution.push('Worked on native permission handling and the integration of device capabilities with the hybrid application.');
  original.retail.it.contribution.push('Ho lavorato sulla gestione dei permessi nativi e sull’integrazione delle funzionalità del dispositivo nell’app ibrida.');
  original.health.category=['freelance','mobile'];
  original.autocat.category=['independent'];
  original.ai.category=['personal'];
  original.ai.en.role='Tester-Developer · 2024 · Alpha experiment';
  original.ai.it.role='Tester-sviluppatore · 2024 · Esperimento alpha';
  original.ai.en.summary='An alpha experiment for LLM-assisted circuit generation and simulation using the existing Nuvolaris framework.';
  original.ai.it.summary='Esperimento alpha di generazione e simulazione di circuiti assistita da LLM, usando il framework Nuvolaris preesistente.';
  original.ai.en.decisions=['Used the existing Nuvolaris framework as a starting point.','Explored customized LLM output for circuit generation.','The experiment was discontinued; the alpha is not a released product.'];
  original.ai.it.decisions=['Ho utilizzato il framework Nuvolaris preesistente come punto di partenza.','Ho esplorato output LLM personalizzati per generare circuiti.','La sperimentazione è stata interrotta; l’alpha non è un prodotto rilasciato.'];
  delete original.ai.url;
  const byId={...original,...Object.fromEntries(added.map(p=>[p.id,p]))};
  projects.splice(0,projects.length,...['myca','industry','retail','energy','travel','identity','health','leonardo','banking','meedox','rtm','psicologia','cami','metallens','autocat','concurrent','fpga','ai'].map(id=>byId[id]));
  roles[0].en={date:'2024 – 2026',title:'Independent Software Consultant',org:'Enterprise consulting',description:'Frontend application development and reusable component engineering.'};
  roles[0].it={date:'2024 – 2026',title:'Consulente software indipendente',org:'Consulenza enterprise',description:'Sviluppo applicativo frontend e componenti riutilizzabili.'};
  disciplines.find(d=>d.id==='systems').links.unshift({type:'project',id:'myca'});
  disciplines.find(d=>d.id==='leadership').links.unshift({type:'project',id:'leonardo'});
  disciplines.find(d=>d.id==='research').links.unshift({type:'project',id:'energy'});
  const studioCopy = {
  "hero.eyebrow": [
    "INDEPENDENT SOFTWARE ENGINEER & CONSULTANT",
    "INGEGNERE SOFTWARE INDIPENDENTE E CONSULENTE"
  ],
  "hero.line1": [
    "Engineering",
    "Ingegneria"
  ],
  "hero.line2": [
    "software from",
    "software, dalle"
  ],
  "hero.line3": [
    "the ground up.",
    "fondamenta."
  ],
  "hero.description": [
    "Since 2017, I’ve built web and mobile applications, designed frontend architectures and led development teams. I also work on Linux servers and industrial interfaces.",
    "Dal 2017 sviluppo applicazioni web e mobile, progetto architetture frontend e coordino team di sviluppo. Mi occupo anche di server Linux e interfacce industriali."
  ],
  "hero.meta.scope": [
    "Infrastructure / Applications / Devices",
    "Infrastrutture / Applicazioni / Dispositivi"
  ],
  "nav.work": [
    "Projects",
    "Progetti"
  ],
  "nav.expertise": [
    "Practice",
    "Competenze"
  ],
  "nav.about": [
    "Research",
    "Ricerca"
  ],
  "nav.lab": [
    "Lab",
    "Lab"
  ],
  "work.eyebrow": [
    "01 / SELECTED ENGINEERING",
    "01 / INGEGNERIA APPLICATA"
  ],
  "work.line1": [
    "The work.",
    "I progetti."
  ],
  "work.line2": [
    "From constraints to systems.",
    "Dai vincoli ai sistemi."
  ],
  "work.intro": [
    "Five projects, five different engineering problems. Each case documents the context, technical contribution and decisions.",
    "Cinque progetti, cinque problemi ingegneristici diversi. Ogni caso racconta contesto, contributo tecnico e decisioni."
  ],
  "archive.label": [
    "02 / PROJECT INDEX",
    "02 / ARCHIVIO PROGETTI"
  ],
  "archive.title": [
    "Project index.",
    "Archivio dei progetti."
  ],
  "archive.intro": [
    "Professional commissions, independent products, academic work and research. Filter by context or search by name and technology.",
    "Commesse professionali, prodotti indipendenti, progetti universitari e ricerca. Filtra per contesto o cerca per nome e tecnologia."
  ],
  "archive.search": [
    "Search projects or technologies",
    "Cerca progetti o tecnologie"
  ],
  "archive.name": [
    "Project / scope",
    "Progetto / ambito"
  ],
  "archive.role": [
    "Role / contribution",
    "Ruolo / contributo"
  ],
  "archive.expand": [
    "Show all {total} projects",
    "Mostra tutti i {total} progetti"
  ],
  "archive.collapse": [
    "Show fewer projects",
    "Mostra meno progetti"
  ],
  "archive.none": [
    "No matching projects.",
    "Nessun progetto corrispondente."
  ],
  "lab.label": [
    "03 / ENGINEERING LAB",
    "03 / LABORATORIO"
  ],
  "lab.title": [
    "Models that do something.",
    "Modelli che fanno qualcosa."
  ],
  "lab.intro": [
    "Change a parameter, observe the output, understand the dependency. These are original, simplified demonstrations, not client applications.",
    "Modifica un parametro, osserva il risultato, comprendi la dipendenza. Dimostrazioni originali e semplificate, non applicazioni dei clienti."
  ],
  "lab.energy": [
    "Energy control",
    "Controllo energetico"
  ],
  "lab.energy.text": [
    "Change the available power and load priorities. Observe which outlets are disconnected.",
    "Modifica la potenza disponibile e le priorità. Osserva quali prese vengono scollegate."
  ],
  "lab.industry": [
    "Industrial layout",
    "Layout industriale"
  ],
  "lab.industry.text": [
    "Compose a virtual line, bind machine components to simulated nodes and monitor their state.",
    "Componi una linea virtuale, associa i componenti a nodi simulati e osserva lo stato."
  ],
  "lab.infrastructure": [
    "Service dependencies",
    "Dipendenze dei servizi"
  ],
  "lab.infrastructure.text": [
    "Interrupt a service and trace which requests fail in a simplified server environment.",
    "Interrompi un servizio e osserva quali richieste falliscono in un ambiente server semplificato."
  ],
  "lab.open": [
    "Open experiment ↗",
    "Apri esperimento ↗"
  ],
  "expertise.eyebrow": [
    "04 / ENGINEERING PRACTICE",
    "04 / COMPETENZE"
  ],
  "expertise.line1": [
    "What I work on.",
    "Gli ambiti"
  ],
  "expertise.intro": [
    "System boundaries, application architecture, native integration, infrastructure and technical coordination.",
    "Confini di sistema, architetture applicative, integrazione nativa, infrastrutture e coordinamento tecnico."
  ],
  "experience.eyebrow": [
    "05 / PROFESSIONAL RECORD",
    "05 / PERCORSO PROFESSIONALE"
  ],
  "experience.line1": [
    "Experience",
    "Esperienza"
  ],
  "experience.line2": [
    "& consulting.",
    "e consulenza."
  ],
  "experience.intro": [
    "Enterprise work, independent commissions and teaching since 2017.",
    "Esperienze enterprise, commesse indipendenti e docenza dal 2017."
  ],
  "about.eyebrow": [
    "06 / RESEARCH & EDUCATION",
    "06 / RICERCA E FORMAZIONE"
  ],
  "contact.eyebrow": [
    "07 / CONTACT",
    "07 / CONTATTI"
  ],
  "method.label": [
    "THE ENGINEERING PROCESS",
    "IL PROCESSO INGEGNERISTICO"
  ],
  "method.1.text": [
    "Requirements and constraints",
    "Requisiti e vincoli"
  ],
  "method.2.text": [
    "States and boundaries",
    "Stati e confini"
  ],
  "method.3.text": [
    "Architecture and trade-offs",
    "Architettura e compromessi"
  ],
  "method.4.text": [
    "Code and integration",
    "Codice e integrazione"
  ],
  "method.5.text": [
    "Testing and behavior",
    "Test e comportamento"
  ],
  "method.6.text": [
    "Deployment and evolution",
    "Rilascio ed evoluzione"
  ],
  "case.challenge": [
    "Problem & constraints",
    "Problema e vincoli"
  ],
  "case.contribution": [
    "Implementation & responsibility",
    "Realizzazione e responsabilità"
  ],
  "case.architecture": [
    "System architecture",
    "Architettura del sistema"
  ],
  "case.decisions": [
    "Engineering decisions",
    "Decisioni ingegneristiche"
  ],
  "case.note": [
    "Original conceptual reconstruction. No proprietary screenshots, code or production data.",
    "Ricostruzione concettuale originale. Nessuno screenshot, codice o dato di produzione proprietario."
  ],
  "profile.placeholder": [
    "ENGINEERING / PORTFOLIO",
    "INGEGNERIA / PORTFOLIO"
  ]
};
  for(const [key, values] of Object.entries(studioCopy)){ui.en[key]=values[0];ui.it[key]=values[1];}
  const workIndex = Object.fromEntries(projects.map(p=>[p.id,p]));
  workIndex.myca.en.title='MYCA / An entire digital ecosystem';
  workIndex.myca.it.title='MYCA / Un intero ecosistema digitale';
  workIndex.myca.en.summary='A startup needed more than a website: web services, mail, data and applications had to coexist on a self-managed Linux environment.';
  workIndex.myca.it.summary='Una startup aveva bisogno di più di un sito: servizi web, posta, dati e applicazioni dovevano convivere in un ambiente Linux autogestito.';
  workIndex.industry.en.title='DVCI / Making machinery configurable';
  workIndex.industry.it.title='DVCI / Modellare le macchine';
  workIndex.industry.en.summary='A visual editor for configuring industrial environments, mapping machine components to OPC UA nodes and monitoring live states.';
  workIndex.industry.it.summary='Un editor visuale per configurare ambienti industriali, associare componenti a nodi OPC UA e monitorare gli stati in tempo reale.';
  workIndex.energy.en.title='Adaptive energy control';
  workIndex.energy.it.title='Controllo energetico adattivo';
  workIndex.health.en.label='FREELANCE / HEALTHCARE';
  workIndex.health.it.label='FREELANCE / SANITÀ';
  ui.en['expertise.line2']='Engineering disciplines.';
  ui.it['expertise.line2']='dell’ingegneria.';
  // Detailed engineering narratives, with an explicit documentation boundary.
  const narrativeCopy={
  "myca": {
    "en": {
      "context": "MYCA was a startup and creative agency for which I worked as CTO, project coordinator and hands-on engineer. The challenge extended beyond frontend development: application services, data, website content and email needed to coexist. Budget and control mattered, and I deliberately chose a self-managed Debian VPS to learn and assemble the infrastructure rather than relying exclusively on managed products.",
      "steps": [
        {
          "title": "Infrastructure as a foundation",
          "text": "I configured Debian from the command line, including NGINX as the entry point, UFW for firewall management and the application runtime. Working directly on the server meant adapting services to the startup while taking responsibility for their operation."
        },
        {
          "title": "Mail as an independent service",
          "text": "Postfix and Dovecot handled the mail side of the environment. Mailboxes were associated with Linux users. This required understanding the distinction between receiving messages, exposing mailbox access and managing accounts."
        },
        {
          "title": "Application and data layers",
          "text": "I used a headless Strapi backend with custom API functionality, MongoDB persistence and an Angular SSR frontend. Separating content and API concerns from presentation made it possible to design the user experience independently. I worked on custom UI/UX."
        },
        {
          "title": "Delivery and operation",
          "text": "Git hooks and PM2 supported application deployment and process management; NGINX routed requests to the hosted services. I coordinated the project while continuing to implement and configure its technical components."
        }
      ],
      "value": "The central trade-off was control versus operational responsibility. Building the environment directly reduced dependence on managed platforms and increased configurability, but made server configuration, service dependencies and maintainability part of the work. The project connects backend development, Linux operations, UX and technical coordination.",
      "scope": "The diagram reconstructs service relationships, not the original network configuration. No availability, cost savings or security performance figures are claimed.",
      "diagram": "Follow the orange route from web entry through NGINX to Angular and Strapi. MongoDB, mail delivery and mailbox access are distinct services in the Debian environment."
    },
    "it": {
      "context": "MYCA era una startup e agenzia creativa per cui ho ricoperto il ruolo di CTO, coordinatore di progetto e sviluppatore operativo. La sfida andava oltre il frontend: servizi applicativi, dati, contenuti web e posta dovevano convivere. Costi e controllo erano importanti; ho scelto intenzionalmente una VPS Debian autogestita per imparare a costruire l’infrastruttura.",
      "steps": [
        {
          "title": "L’infrastruttura come fondamento",
          "text": "Ho configurato Debian da terminale, includendo NGINX come punto di ingresso, UFW per il firewall e l’ambiente di esecuzione applicativo. Lavorare direttamente sul server mi permetteva di adattare i servizi alle esigenze della startup, assumendomi però la responsabilità del loro funzionamento."
        },
        {
          "title": "La posta come servizio indipendente",
          "text": "Postfix e Dovecot gestivano la posta. Le caselle erano associate agli utenti Linux. Occorreva distinguere ricezione dei messaggi, accesso alle caselle e gestione degli account."
        },
        {
          "title": "Applicazione e dati",
          "text": "Ho utilizzato un backend headless Strapi con API personalizzate, persistenza MongoDB e frontend Angular SSR. Separare contenuti e API dalla presentazione permetteva di progettare l’esperienza utente indipendentemente dal backend. Mi sono occupato della UI/UX personalizzata."
        },
        {
          "title": "Rilascio e operatività",
          "text": "Git hooks e PM2 supportavano il rilascio applicativo e la gestione dei processi; NGINX instradava le richieste verso i servizi ospitati. Ho coordinato il progetto continuando a implementarne e configurarne i componenti tecnici."
        }
      ],
      "value": "Il compromesso centrale era controllo contro responsabilità operativa. Costruire direttamente l’ambiente limitava la dipendenza da piattaforme gestite e aumentava la configurabilità, ma rendeva configurazione, dipendenze fra servizi e manutenibilità parte del lavoro. Un’esperienza che unisce backend, operatività Linux, UX e coordinamento tecnico.",
      "scope": "Il diagramma ricostruisce le relazioni tra servizi, non la configurazione originale della rete. Non vengono dichiarate metriche di disponibilità, risparmio o sicurezza.",
      "diagram": "Segui il percorso arancione dall’ingresso web, attraverso NGINX, verso Angular e Strapi. MongoDB, consegna della posta e accesso alle caselle sono servizi distinti nell’ambiente Debian."
    }
  },
  "industry": {
    "en": {
      "context": "DVCI was an Industry 4.0 platform organized around industrial environments and the machinery contained in them. Between January and July 2021 I worked on frontend architecture and application behavior. Operators needed an interface configurable around their own physical installations, rather than a fixed dashboard designed for one machine.",
      "steps": [
        {
          "title": "From physical equipment to visual components",
          "text": "I developed frontend logic for composing environments and production lines. Machine representations could be positioned and configured through reusable visual components and drag-and-drop interaction. The design included distinct creation, editing and viewing flows, configurable properties and templates."
        },
        {
          "title": "Connecting the model to the plant",
          "text": "The value of the virtual layout was the link to physical equipment through OPC UA. Visual components were associated with machine or sensor nodes. Their represented states could change as live information arrived. The editable representation and real-time machine state had to be distinguished."
        },
        {
          "title": "Configuration and live state",
          "text": "I used Angular and NgRx for complex application state. Configurable components, node associations, alert states, permissions and interface modes made state management especially important. A user editing an environment needed different behavior from an operator monitoring it."
        },
        {
          "title": "Operational analysis",
          "text": "Reporting complemented the environment editor with charts, configurable data sources and analytical views. I worked on frontend interfaces for reporting and alerts as well as monitoring."
        }
      ],
      "value": "The core engineering problem was mapping a physical system to a configurable software model. A motor icon is not useful by itself: its configuration, binding, current state and permitted interactions determine whether the interface can represent the plant. This connects editable structures with live information.",
      "scope": "The layout is an original reconstruction inspired by the documented interaction flows. The original drag-and-drop screen is unavailable; the nodes and states in the lab are simulated.",
      "diagram": "The component library supplies machine types. An editable line arranges them; an inspector associates components with nodes. A change in the simulated signal updates the visual state."
    },
    "it": {
      "context": "DVCI era una piattaforma Industry 4.0 organizzata intorno agli ambienti industriali e ai macchinari presenti al loro interno. Tra gennaio e luglio 2021 ho lavorato all’architettura frontend e al comportamento applicativo. Gli operatori avevano bisogno di un’interfaccia configurabile intorno al proprio impianto fisico, anziché una dashboard fissa pensata per un solo macchinario.",
      "steps": [
        {
          "title": "Dai macchinari ai componenti visuali",
          "text": "Ho sviluppato la logica frontend per comporre ambienti e linee produttive. Le rappresentazioni dei macchinari potevano essere posizionate e configurate tramite componenti visuali riutilizzabili e interazione drag-and-drop. Il design prevedeva flussi distinti di creazione, modifica e visualizzazione, proprietà configurabili e template."
        },
        {
          "title": "Collegare il modello all’impianto",
          "text": "Il valore del layout virtuale nasceva dal collegamento alle apparecchiature fisiche attraverso OPC UA. I componenti visuali venivano associati a nodi relativi a macchine o sensori; lo stato rappresentato poteva aggiornarsi all’arrivo dei dati. La rappresentazione modificabile andava distinta dallo stato in tempo reale."
        },
        {
          "title": "Configurazione e stato live",
          "text": "Ho utilizzato Angular e NgRx per gestire lo stato applicativo complesso. Componenti configurabili, associazioni ai nodi, alert, permessi e modalità dell’interfaccia rendevano centrale lo state management. L’utente che modificava un ambiente aveva esigenze diverse da chi lo monitorava."
        },
        {
          "title": "Analisi operativa",
          "text": "La reportistica completava l’editor degli ambienti con grafici, sorgenti dati configurabili e viste analitiche. Ho lavorato alle interfacce frontend per report, alert e monitoraggio."
        }
      ],
      "value": "Il problema centrale era tradurre un sistema fisico in un modello software configurabile. L’icona di un motore non basta: configurazione, associazione, stato e interazioni consentite determinano se l’interfaccia rappresenta davvero l’impianto. Un caso di integrazione fra strutture modificabili e dati live.",
      "scope": "Il layout è una ricostruzione originale ispirata ai flussi documentati. La schermata originale del drag-and-drop non è disponibile; nodi e stati del laboratorio sono simulati.",
      "diagram": "La libreria fornisce i tipi di macchinari. La linea configurabile li dispone; l’inspector associa i componenti ai nodi. Una variazione del segnale simulato modifica lo stato visualizzato."
    }
  },
  "retail": {
    "en": {
      "context": "During the Carrefour assignment I was the sole mobile developer in a small cross-functional team. The work covered customer shopping and loyalty applications and an internal application for store operations. Unlike a responsive website, these applications needed to interact with native capabilities and account for changing connectivity and permissions.",
      "steps": [
        {
          "title": "Two operating contexts",
          "text": "Customer-facing functions included shopping and loyalty, while store-facing workflows supported order tracking on handheld devices. The assignment required reasoning about consumer devices as well as operational hardware used by employees."
        },
        {
          "title": "The native–web boundary",
          "text": "The application combined Ionic and Angular with Cordova and native WebView integration. I worked on messaging between web and native contexts and hardware-dependent capabilities, including camera access, GPS, permissions and push notifications. The bridge was important because a JavaScript interface alone could not substitute for operating-system behavior."
        },
        {
          "title": "Permission lifecycle",
          "text": "A permission is not simply a Boolean: an application may need to ask the user, handle refusal, explain why a capability is needed and return from native settings. I worked on native permission management and tested the feature in December 2021. Different operating systems and iOS store constraints mattered."
        },
        {
          "title": "Offline behavior and service integration",
          "text": "The loyalty barcode could be used offline, avoiding a live request for that workflow. I integrated Salesforce REST services and worked on the mobile order-tracking flow. Device integration, offline behavior and API state had to be considered together."
        }
      ],
      "value": "Hybrid architecture provides a shared development layer, but native behavior still requires explicit handling and testing. Network changes, native permission state, hardware compatibility, WebView messages and store constraints all form part of the engineering problem.",
      "scope": "Client recordings are not included. Plugin integration is described without claiming ownership of the original Cordova plugin code or a specific store approval outcome.",
      "diagram": "The figure traces the shared hybrid UI through the Cordova bridge into Android and iOS, separating shared application behavior from platform-specific permissions and hardware capabilities."
    },
    "it": {
      "context": "Durante la commessa Carrefour ero l’unico sviluppatore mobile in un piccolo team multidisciplinare. Il lavoro riguardava le applicazioni cliente per acquisti e fidelizzazione e un’app interna per le operazioni nei punti vendita. A differenza di un sito responsive, queste app dovevano interagire con funzionalità native e considerare variazioni di connettività e permessi.",
      "steps": [
        {
          "title": "Due contesti operativi",
          "text": "Le funzionalità B2C riguardavano acquisti e fidelizzazione, mentre i flussi destinati ai dipendenti supportavano il tracciamento degli ordini su palmari. La commessa richiedeva di ragionare sui dispositivi consumer e sull’hardware operativo dei punti vendita."
        },
        {
          "title": "Il confine nativo–web",
          "text": "L’applicazione univa Ionic e Angular a Cordova e all’integrazione con WebView native. Ho lavorato sullo scambio di messaggi tra contesti web e nativi e sulle funzionalità dipendenti dall’hardware: fotocamera, GPS, permessi e notifiche push. L’interfaccia JavaScript da sola non poteva sostituire il comportamento del sistema operativo."
        },
        {
          "title": "Ciclo di vita dei permessi",
          "text": "Un permesso non è semplicemente un valore booleano: l’app può doverlo richiedere, gestire il rifiuto, spiegarne il motivo e rientrare dalle impostazioni native. Ho lavorato alla gestione dei permessi e testato la feature a dicembre 2021. Occorreva considerare i diversi sistemi operativi e i vincoli dello store iOS."
        },
        {
          "title": "Offline e integrazione dei servizi",
          "text": "Il codice a barre della carta fedeltà era utilizzabile offline, evitando una dipendenza da una richiesta di rete per quel flusso. Ho integrato servizi REST Salesforce e lavorato sul tracciamento mobile degli ordini. Integrazione con il dispositivo, offline e stato delle API dovevano essere considerati insieme."
        }
      ],
      "value": "Un’architettura ibrida offre uno strato di sviluppo condiviso, ma richiede comunque gestione e test espliciti del comportamento nativo. Rete, permessi, compatibilità hardware, messaggi WebView e vincoli degli store fanno parte del problema ingegneristico.",
      "scope": "Non vengono pubblicate registrazioni delle app cliente. Non attribuisco a me la paternità del codice originale dei plugin Cordova o esiti specifici di approvazione negli store.",
      "diagram": "La figura segue la UI ibrida attraverso il bridge Cordova verso Android e iOS, distinguendo comportamento applicativo, permessi e funzionalità hardware."
    }
  },
  "energy": {
    "en": {
      "context": "The academic energy-control project explored how connected modules could monitor individual outlets in a room or house and react when combined demand exceeded a user-defined limit. It joined measurement, communication and control logic in a cyber-physical prototype.",
      "steps": [
        {
          "title": "Measurement",
          "text": "Each outlet was treated as a distinct source of consumption. Measuring separately makes it possible to identify the contribution of individual devices rather than only the total."
        },
        {
          "title": "Define the objective",
          "text": "The user could set the maximum total power. Comparing combined demand with the threshold determines whether the system needs to act."
        },
        {
          "title": "Priority-based intervention",
          "text": "Control could disconnect outlets according to a priority order or reduce lighting intensity. Not all loads have equal importance, and not every intervention needs a complete disconnection."
        },
        {
          "title": "Observe the response",
          "text": "The educational experiment below reconstructs load shedding. Adjust synthetic loads, assign priorities and reduce allowed power. The model calculates connected outlets and total demand; it does not model real relay timing, mains safety or the original circuitry."
        }
      ],
      "value": "The system needs an observation, an objective, a policy and a response; a dashboard alone would only expose the observation. This project translates a physical problem into software and embedded control logic.",
      "scope": "Original component specifications and measurements are unavailable. The lab uses synthetic wattages and simplified rules, not original firmware or wiring instructions.",
      "diagram": "The controller compares a power limit with demand. Orange marks indicate intervention, and each outlet reports modeled connected power."
    },
    "it": {
      "context": "Il progetto universitario studiava come moduli connessi potessero misurare il consumo delle singole prese di una stanza o abitazione e reagire quando la domanda complessiva superava una soglia impostata dall’utente. Riuniva misura, comunicazione e controllo in un prototipo cyber-fisico.",
      "steps": [
        {
          "title": "Misurazione",
          "text": "Ogni presa era una sorgente di consumo distinta. Misurare separatamente i carichi permette di conoscere il contributo dei singoli dispositivi, anziché soltanto il totale."
        },
        {
          "title": "Definire l’obiettivo",
          "text": "L’utente poteva impostare la potenza massima. Il confronto tra domanda aggregata e soglia determinava quando intervenire."
        },
        {
          "title": "Intervento per priorità",
          "text": "Il controllo poteva scollegare le prese secondo un ordine di priorità oppure ridurre l’intensità luminosa. Non tutti i carichi hanno la stessa importanza e non tutti gli interventi richiedono un distacco completo."
        },
        {
          "title": "Osservare la risposta",
          "text": "L’esperimento ricostruisce il distacco dei carichi: modifica i consumi sintetici, assegna le priorità e riduci la potenza disponibile. Il modello calcola quali prese restano collegate e il totale risultante; non simula tempi dei relè, sicurezza della rete elettrica o circuito originale."
        }
      ],
      "value": "Servono un’osservazione, un obiettivo, una politica e una risposta; una dashboard mostrerebbe soltanto l’osservazione. Il progetto traduce un problema fisico in software e logica embedded.",
      "scope": "Non sono disponibili specifiche originali dei componenti o misurazioni. Il laboratorio usa potenze sintetiche e regole semplificate, non il firmware originale né istruzioni di cablaggio.",
      "diagram": "Il controller confronta il limite di potenza con la domanda. I segni arancioni indicano l’intervento e ogni presa mostra la potenza connessa nel modello."
    }
  },
  "travel": {
    "en": {
      "context": "OTO Travel Technology was my main professional context between October 2018 and February 2021. My work covered public travel websites, B2B partner applications and the beginning of an internal agency management system. Costa Crociere and Welcome Travel Group were consultancy assignments within OTO, not separate employers.",
      "steps": [
        {
          "title": "Carnival Italy",
          "text": "I worked on the frontend of the Italian Carnival cruise website. This was the customer-facing part of the travel ecosystem. The public website is included as a project reference, not as a claim about its present implementation."
        },
        {
          "title": "CostaExtra",
          "text": "I maintained existing software and implemented new features. New functionality had to fit into the current product, existing interfaces and operational workflows rather than starting from a clean slate."
        },
        {
          "title": "Welcome Travel Group",
          "text": "I contributed to maintenance and feature development in the same OTO context. Work on existing travel systems involved understanding domain-specific behavior and evolving the software without replacing its whole foundation."
        },
        {
          "title": "Internal agency CMS",
          "text": "I began developing an internal system intended to let agencies manage vouchers, flights, bus transfers and holiday itineraries. The challenge was representing a trip as distinct services, each with its own information, rather than as one undifferentiated booking."
        },
        {
          "title": "Engineering and coordination",
          "text": "My role also included senior full-stack development, team leadership, project management, Scrum, DevOps and code review. The environment spanned AngularJS, Angular 9, PHP middleware and MySQL/MariaDB."
        }
      ],
      "value": "This experience covers different points in the product lifecycle: public interfaces, ongoing development of existing B2B software and the early stages of an operational system. It also combined delivery with technical coordination and review.",
      "scope": "The original agency CMS was in development during my contribution. Its current name, final features and present deployment are not asserted; the public Carnival site may differ from the version I contributed to.",
      "diagram": "The diagram distinguishes public and partner interfaces from the agency workflow, then illustrates a trip assembled from vouchers, flights, transfers and stays."
    },
    "it": {
      "context": "OTO Travel Technology è stato il mio contesto professionale principale tra ottobre 2018 e febbraio 2021. Il lavoro riguardava siti turistici pubblici, applicazioni B2B e l’avvio di un gestionale interno per agenzie. Costa Crociere e Welcome Travel Group erano commesse di consulenza nell’ambito di OTO, non datori di lavoro separati.",
      "steps": [
        {
          "title": "Carnival Italia",
          "text": "Ho lavorato al frontend del sito italiano delle crociere Carnival. Era la parte dell’ecosistema rivolta al cliente finale. Il sito pubblico è inserito come riferimento, senza attribuirmi la sua implementazione attuale."
        },
        {
          "title": "CostaExtra",
          "text": "Mi sono occupato della manutenzione del software esistente e dello sviluppo di nuove funzionalità. Le feature dovevano integrarsi nel prodotto, nelle interfacce e nei flussi operativi già presenti."
        },
        {
          "title": "Welcome Travel Group",
          "text": "Ho contribuito alla manutenzione e allo sviluppo di funzionalità, sempre nel contesto OTO. Evolvere sistemi esistenti richiedeva di comprenderne i comportamenti di dominio senza sostituire l’intera base applicativa."
        },
        {
          "title": "Gestionale interno per agenzie",
          "text": "Ho avviato lo sviluppo di un sistema interno pensato per gestire voucher, voli, trasferimenti in bus e itinerari di vacanza. La sfida era rappresentare il viaggio come composizione di servizi distinti, ognuno con informazioni proprie, anziché come una prenotazione indistinta."
        },
        {
          "title": "Ingegneria e coordinamento",
          "text": "Il ruolo comprendeva sviluppo full stack senior, leadership tecnica, gestione progetto, Scrum, DevOps e code review. Lo stack comprendeva AngularJS, Angular 9, middleware PHP e MySQL/MariaDB."
        }
      ],
      "value": "L’esperienza riguarda momenti diversi del ciclo di vita: interfacce pubbliche, evoluzione di software B2B esistente e avvio di un sistema operativo per le agenzie. Univa sviluppo, coordinamento tecnico e revisione del codice.",
      "scope": "Il gestionale era in sviluppo durante il mio contributo: non vengono attribuiti nome attuale, funzionalità finali o deployment corrente. Il sito Carnival pubblico può differire dalla versione a cui ho contribuito.",
      "diagram": "Il diagramma distingue interfacce pubbliche e per i partner dal flusso gestionale, illustrando un viaggio composto da voucher, voli, trasferimenti e soggiorni."
    }
  },
  "health": {
    "en": {
      "context": "Neoped / Neostar was a third-party healthcare commission undertaken as an independent consultant between September 2022 and June 2023. I led mobile development and contributed to frontend architecture for a pediatric clinic environment connecting medical professionals and patients.",
      "steps": [
        {
          "title": "Clinical workflows",
          "text": "I developed functionality around messaging, file exchange, appointment calendars, prescriptions and notifications. These are related flows, but each has a different user action and data context."
        },
        {
          "title": "Real-time communication",
          "text": "WebSocket integration supported real-time communication, particularly chat. Angular and NgRx provided application structure and state management. The mobile app integrated with the wider NestJS backend environment."
        },
        {
          "title": "White-label builds",
          "text": "I worked on multiple builds and white-label configuration, including role-based views and custom styling. Customizing Ionic components through Shadow DOM techniques helped adapt the UI while retaining a shared component library."
        },
        {
          "title": "Cross-platform delivery",
          "text": "Ionic, Angular and Capacitor formed the mobile stack. Leading mobile development meant coordinating application architecture with the wider product."
        }
      ],
      "value": "A health application combines several interaction models: asynchronous records, appointment scheduling, communication and access roles. The challenge is to make them coherent while preserving distinctions between user contexts and build configurations.",
      "scope": "This was a client commission, not my own healthcare product. No patient information, clinical data or regulatory certification claims are included.",
      "diagram": "The figure represents the clinic–patient relationship, with messaging, scheduling and prescription workflows connected by the application layer."
    },
    "it": {
      "context": "Neoped / Neostar era una commessa sanitaria per terzi svolta come consulente indipendente tra settembre 2022 e giugno 2023. Ho guidato lo sviluppo mobile e contribuito all’architettura frontend di un ambiente per la clinica pediatrica che collegava professionisti sanitari e pazienti.",
      "steps": [
        {
          "title": "Flussi clinici",
          "text": "Ho sviluppato funzionalità di messaggistica, scambio di file, calendari per appuntamenti, prescrizioni e notifiche. Sono flussi correlati, ma ciascuno ha azioni e contesti dati distinti."
        },
        {
          "title": "Comunicazione in tempo reale",
          "text": "L’integrazione WebSocket supportava la comunicazione in tempo reale, in particolare la chat. Angular e NgRx fornivano struttura applicativa e gestione dello stato. L’app si integrava nell’ambiente backend NestJS."
        },
        {
          "title": "Build white-label",
          "text": "Ho lavorato su build multiple e configurazioni white-label, con viste basate sui ruoli e personalizzazione grafica. Intervenire sui componenti Ionic attraverso Shadow DOM permetteva di adattare la UI mantenendo una libreria condivisa."
        },
        {
          "title": "Sviluppo cross-platform",
          "text": "Ionic, Angular e Capacitor costituivano lo stack mobile. Guidare lo sviluppo mobile significava coordinarne l’architettura con il resto del prodotto."
        }
      ],
      "value": "Un’app sanitaria riunisce modelli diversi: dati e documenti asincroni, appuntamenti, comunicazione e ruoli di accesso. La sfida è renderli coerenti mantenendo le distinzioni tra utenti e configurazioni di build.",
      "scope": "Era una commessa cliente, non un mio prodotto sanitario. Non vengono pubblicati dati dei pazienti, schermate o dichiarazioni di certificazione normativa.",
      "diagram": "La figura rappresenta la relazione clinica–paziente, con messaggistica, appuntamenti e prescrizioni collegati attraverso il livello applicativo."
    }
  },
  "autocat": {
    "en": {
      "context": "AUTOCaT was an independent web application developed in January 2023 to automate dividing video into clips. Scene changes supplied candidate segmentation points instead of requiring a user to manually specify every cut.",
      "steps": [
        {
          "title": "Processing pipeline",
          "text": "FFmpeg handled video processing. Scene changes supplied candidate segmentation points; the web interface exposed the processing flow."
        },
        {
          "title": "Backend evolution",
          "text": "The first backend used Python and Tornado. A subsequent version used Node.js, Express and Strapi, with MySQL for persistence. These were successive versions of the same product."
        },
        {
          "title": "Deployment",
          "text": "I developed the Angular 15 frontend and set up Debian hosting, NGINX, PM2 and Git hooks."
        }
      ],
      "value": "Video processing, backend orchestration and a usable interface are distinct engineering layers. AUTOCaT required integrating them into a single workflow.",
      "scope": "No accuracy, speed or usage metrics are claimed. Current service availability has not been verified.",
      "diagram": "The frame strip represents sequential input; candidate transitions correspond to cut positions along the timeline."
    },
    "it": {
      "context": "AUTOCaT era un’applicazione web indipendente sviluppata nel gennaio 2023 per automatizzare la suddivisione di video in clip. I cambi di scena fornivano punti candidati alla segmentazione anziché dover indicare manualmente ogni taglio.",
      "steps": [
        {
          "title": "Pipeline di elaborazione",
          "text": "FFmpeg gestiva l’elaborazione video. I cambi di scena fornivano i punti candidati al taglio; l’interfaccia web esponeva il flusso."
        },
        {
          "title": "Evoluzione backend",
          "text": "La prima versione backend era basata su Python e Tornado. Una versione successiva utilizzava Node.js, Express e Strapi, con MySQL per la persistenza. Erano versioni successive dello stesso prodotto."
        },
        {
          "title": "Deployment",
          "text": "Ho sviluppato il frontend Angular 15 e configurato hosting Debian, NGINX, PM2 e Git hooks."
        }
      ],
      "value": "Elaborazione media, orchestrazione backend e interfaccia sono livelli ingegneristici distinti. AUTOCaT richiedeva di integrarli in un unico flusso.",
      "scope": "Non vengono dichiarate metriche di precisione, velocità o utilizzo. La disponibilità attuale del servizio non è verificata.",
      "diagram": "La sequenza di fotogrammi rappresenta l’input; i cambi di scena candidati corrispondono ai punti di taglio sulla timeline."
    }
  },
  "ai": {
    "en": {
      "context": "MastroGPT was an alpha-stage experiment from February to April 2024 in LLM-assisted circuit generation and simulation. I participated as a tester-developer, starting from the existing Nuvolaris starter framework.",
      "steps": [
        {
          "title": "Grounding the model",
          "text": "The experiment used OpenAI GPT-3.5-turbo with Haystack to work with customized data and investigate circuit-oriented outputs."
        },
        {
          "title": "Generation and simulation",
          "text": "The intended flow connected a user request, customized model context and output related to circuit generation and simulation. I tested and contributed to the alpha behavior."
        },
        {
          "title": "Prototype boundary",
          "text": "A functioning alpha was reached, but development was discontinued. It remains an experiment, not a production system."
        }
      ],
      "value": "A language-model response is not proof that a circuit is valid or behaves correctly. Generation and validation are separate engineering tasks.",
      "scope": "The Nuvolaris starter and external circuit software are not presented as my original work. No accuracy or reliability benchmark is available.",
      "diagram": "The diagram separates customized input context, model-generated circuit-oriented output and simulation or validation."
    },
    "it": {
      "context": "MastroGPT era un esperimento alpha tra febbraio e aprile 2024 sulla generazione e simulazione di circuiti assistita da LLM. Ho partecipato come tester-sviluppatore partendo dallo starter Nuvolaris esistente.",
      "steps": [
        {
          "title": "Contesto del modello",
          "text": "L’esperimento usava OpenAI GPT-3.5-turbo con Haystack per lavorare su dati personalizzati e investigare output orientati ai circuiti."
        },
        {
          "title": "Generazione e simulazione",
          "text": "Il flusso collegava richiesta dell’utente, contesto personalizzato e output relativo alla generazione e simulazione di circuiti. Ho testato e contribuito al comportamento alpha."
        },
        {
          "title": "Perimetro del prototipo",
          "text": "È stata raggiunta un’alpha funzionante, ma lo sviluppo è stato interrotto. Resta un esperimento, non un sistema di produzione."
        }
      ],
      "value": "La risposta di un LLM non dimostra da sola la correttezza o il funzionamento del circuito. Generazione e validazione sono operazioni diverse.",
      "scope": "Lo starter Nuvolaris e il software circuitale esterno non sono presentati come miei lavori originali. Non sono disponibili benchmark di precisione o affidabilità.",
      "diagram": "La figura separa il contesto di input personalizzato, l’output generato e la simulazione o validazione."
    }
  },
  "metallens": {
    "en": {
      "context": "MetalLens is an independent hardware-inventory and diagnostics prototype. Its longer-term concept is a bootable Linux USB diagnostic environment independent of the installed operating system. The implementation so far is a desktop prototype using Tauri, Rust and React.",
      "steps": [
        {
          "title": "Hardware access",
          "text": "The Linux inventory work reads system information from /proc, /sys and a limited set of commands. It is read-only inspection, not direct control of hardware."
        },
        {
          "title": "Application boundary",
          "text": "Rust handles system-facing operations while React exposes the results. Tauri connects the desktop interface to the native implementation."
        },
        {
          "title": "Current milestone",
          "text": "Linux inventory is the implemented direction; Windows behavior is mocked. The bootable USB environment is a future goal rather than a completed feature."
        }
      ],
      "value": "A diagnostic application must separate observed hardware information from its presentation and the operating environment required to collect it.",
      "scope": "The project is private and experimental; the repository and internal implementation are not published here.",
      "diagram": "The visual shows hardware and system interfaces feeding a local inventory layer and desktop UI."
    },
    "it": {
      "context": "MetalLens è un prototipo indipendente per inventario e diagnostica hardware. Il concetto a lungo termine è un ambiente diagnostico Linux avviabile da USB, indipendente dal sistema operativo installato. L’implementazione attuale è un prototipo desktop con Tauri, Rust e React.",
      "steps": [
        {
          "title": "Accesso hardware",
          "text": "L’inventario Linux legge informazioni da /proc, /sys e da un insieme limitato di comandi. Si tratta di ispezione in sola lettura, non controllo diretto."
        },
        {
          "title": "Confine applicativo",
          "text": "Rust gestisce le operazioni vicine al sistema, React presenta i risultati e Tauri collega la UI desktop all’implementazione nativa."
        },
        {
          "title": "Milestone attuale",
          "text": "L’inventario Linux è la direzione implementata; Windows è simulato. L’ambiente avviabile da USB resta un obiettivo futuro."
        }
      ],
      "value": "Un’app diagnostica deve separare informazioni hardware osservate, presentazione e ambiente operativo necessario per raccoglierle.",
      "scope": "Il progetto è privato e sperimentale; repository e implementazione interna non sono pubblicati qui.",
      "diagram": "La figura mostra hardware e interfacce di sistema che alimentano un livello di inventario locale e la UI desktop."
    }
  },
  "identity": {
    "en": {
      "context": "Professional enterprise consulting from September 2024 to June 2026, involving frontend development across several applications.",
      "steps": [
        {
          "title": "Application engineering",
          "text": "I worked with reusable components, application architecture and collaboration with technical teams."
        }
      ],
      "value": "Maintaining consistency across multiple applications is an important architectural and delivery concern.",
      "scope": "Client, product names and implementation details remain confidential.",
      "diagram": "The visual is an abstract representation of shared application modules."
    },
    "it": {
      "context": "Consulenza enterprise da settembre 2024 a giugno 2026, con sviluppo frontend su più applicazioni.",
      "steps": [
        {
          "title": "Ingegneria applicativa",
          "text": "Ho lavorato su componenti riutilizzabili, architettura applicativa e collaborazione con team tecnici."
        }
      ],
      "value": "Mantenere coerenza tra più applicazioni è una questione di architettura e delivery.",
      "scope": "Nomi del cliente, prodotti e dettagli implementativi restano riservati.",
      "diagram": "La figura rappresenta in modo astratto moduli applicativi condivisi."
    }
  },
  "leonardo": {
    "en": {
      "context": "Enterprise freelance commission for a client-specific customization of the Bit2Win platform for Leonardo.",
      "steps": [
        {
          "title": "Technical leadership",
          "text": "My role combined technical coordination with Scrum facilitation within an existing platform context. The project stack included React, Python and Docker."
        }
      ],
      "value": "Customization requires coordination between existing platform constraints and client requirements.",
      "scope": "The specific configuration and business rules of the customization are not documented here.",
      "diagram": "The illustration represents adapting a platform within an enterprise delivery process."
    },
    "it": {
      "context": "Commessa enterprise freelance per una personalizzazione Bit2Win destinata a Leonardo.",
      "steps": [
        {
          "title": "Leadership tecnica",
          "text": "Il ruolo univa coordinamento tecnico e facilitazione Scrum nel contesto di una piattaforma esistente. Lo stack comprendeva React, Python e Docker."
        }
      ],
      "value": "Personalizzare una piattaforma enterprise richiede di coordinare vincoli esistenti e requisiti del cliente.",
      "scope": "Configurazione e regole di business specifiche non sono documentate qui.",
      "diagram": "La figura rappresenta l’adattamento di una piattaforma in una delivery enterprise."
    }
  },
  "banking": {
    "en": {
      "context": "My first professional assignment at Reply, between October 2017 and October 2018, involved banking software in risk management.",
      "steps": [
        {
          "title": "Enterprise stack",
          "text": "I worked across Java EE, Spring, Spring Boot, Oracle, WebSphere, Angular 2 and the existing proprietary XFrame environment."
        }
      ],
      "value": "The experience introduced full-stack development within an established enterprise software environment.",
      "scope": "Specific banking workflows, data and proprietary implementation are omitted.",
      "diagram": "The visual separates application, service and persistence layers."
    },
    "it": {
      "context": "Il primo incarico professionale in Reply, tra ottobre 2017 e ottobre 2018, riguardava software bancario nell’ambito risk management.",
      "steps": [
        {
          "title": "Stack enterprise",
          "text": "Ho lavorato con Java EE, Spring, Spring Boot, Oracle, WebSphere, Angular 2 e l’ambiente proprietario XFrame esistente."
        }
      ],
      "value": "L’esperienza mi ha introdotto allo sviluppo full stack in un ambiente enterprise consolidato.",
      "scope": "Flussi bancari specifici, dati e implementazioni proprietarie non vengono riportati.",
      "diagram": "La figura distingue applicazione, servizi e persistenza."
    }
  },
  "meedox": {
    "en": {
      "context": "Meedox was a third-party digital health commission in my freelance activity.",
      "steps": [
        {
          "title": "Mobile and frontend contribution",
          "text": "The work involved Ionic, Capacitor, Angular/React, NgRx/Redux and Tailwind CSS across mobile and frontend development."
        }
      ],
      "value": "The focus was application and state-management work in a medical product context.",
      "scope": "The exact features I implemented are not yet documented in detail.",
      "diagram": "The visual represents digital health application layers, not a product screenshot."
    },
    "it": {
      "context": "Meedox era una commessa di sanità digitale per terzi nella mia attività freelance.",
      "steps": [
        {
          "title": "Contributo mobile e frontend",
          "text": "Il lavoro comprendeva Ionic, Capacitor, Angular/React, NgRx/Redux e Tailwind CSS nello sviluppo mobile e frontend."
        }
      ],
      "value": "Il focus era lo sviluppo applicativo e la gestione dello stato in un contesto medicale.",
      "scope": "Le specifiche funzionalità implementate direttamente non sono ancora documentate nel dettaglio.",
      "diagram": "La figura rappresenta livelli applicativi in ambito sanitario, non una schermata del prodotto."
    }
  },
  "rtm": {
    "en": {
      "context": "RTM (Radio Trasmissioni Modica) was a freelance video-streaming commission for a media organization.",
      "steps": [
        {
          "title": "Cross-platform application",
          "text": "The web and mobile stack included Vue, Vite, Ionic 6 and Capacitor; Laravel 9 and MySQL supported the backend side."
        },
        {
          "title": "Media integration",
          "text": "The architecture involved api.video and bunny.net. My responsibilities included project management, team leadership and application development."
        }
      ],
      "value": "The project brought together media services, cross-platform delivery and project coordination.",
      "scope": "Specific streaming protocols, audience figures and production performance are not documented.",
      "diagram": "The visual illustrates media delivery and the client application boundary."
    },
    "it": {
      "context": "RTM (Radio Trasmissioni Modica) era una commessa freelance di video streaming per una realtà media.",
      "steps": [
        {
          "title": "Applicazione cross-platform",
          "text": "Lo stack web e mobile comprendeva Vue, Vite, Ionic 6 e Capacitor; Laravel 9 e MySQL supportavano il backend."
        },
        {
          "title": "Integrazione media",
          "text": "L’architettura coinvolgeva api.video e bunny.net. Le mie responsabilità comprendevano gestione progetto, team leadership e sviluppo applicativo."
        }
      ],
      "value": "Il progetto univa servizi media, delivery cross-platform e coordinamento.",
      "scope": "Protocolli specifici, dati di pubblico e prestazioni in produzione non sono documentati.",
      "diagram": "La figura illustra il flusso media e il confine dell’app client."
    }
  },
  "psicologia": {
    "en": {
      "context": "Psicologia.io was a third-party mobile application commission within my independent consulting work.",
      "steps": [
        {
          "title": "Mobile platform",
          "text": "I worked with Vue, Vite, Ionic 6 and Capacitor, alongside Laravel 9 and MySQL."
        },
        {
          "title": "External integrations",
          "text": "The project involved a Drupal API and payment integrations including Apple Pay and Google Pay. My responsibilities included project management, team leadership and mobile development."
        }
      ],
      "value": "A mobile application must integrate platform-dependent payment capabilities with external content and backend services.",
      "scope": "Specific payment flows and clinical features are not disclosed.",
      "diagram": "The visual separates the application, payment provider and external service layers."
    },
    "it": {
      "context": "Psicologia.io era una commessa mobile per terzi nell’ambito della consulenza indipendente.",
      "steps": [
        {
          "title": "Piattaforma mobile",
          "text": "Ho lavorato con Vue, Vite, Ionic 6 e Capacitor, insieme a Laravel 9 e MySQL."
        },
        {
          "title": "Integrazioni esterne",
          "text": "Il progetto coinvolgeva API Drupal e integrazioni di pagamento tra cui Apple Pay e Google Pay. Le mie responsabilità comprendevano gestione progetto, team leadership e sviluppo mobile."
        }
      ],
      "value": "Un’app mobile deve integrare capacità di pagamento dipendenti dalla piattaforma con servizi backend e contenuti esterni.",
      "scope": "Non vengono riportati flussi specifici di pagamento o funzionalità cliniche.",
      "diagram": "La figura distingue app, servizi di pagamento e servizi esterni."
    }
  },
  "cami": {
    "en": {
      "context": "C.A.M.I. was a health and fitness digitization initiative in 2020 in which I acted as technical engineering director.",
      "steps": [
        {
          "title": "Technical direction",
          "text": "The work focused on digitization in an integrated motor-activity context."
        }
      ],
      "value": "The project connected the needs of a physical service organization with technical planning.",
      "scope": "The precise feature set and technology stack have not been documented.",
      "diagram": "The figure is a conceptual view of digital service coordination."
    },
    "it": {
      "context": "C.A.M.I. era un’iniziativa di digitalizzazione in ambito salute e fitness nel 2020, in cui ho ricoperto il ruolo di direttore tecnico ingegneristico.",
      "steps": [
        {
          "title": "Direzione tecnica",
          "text": "Il lavoro riguardava la digitalizzazione in un contesto di attività motoria integrata."
        }
      ],
      "value": "Il progetto collegava esigenze di un servizio fisico e pianificazione tecnica.",
      "scope": "Funzionalità specifiche e stack non sono documentati.",
      "diagram": "La figura rappresenta concettualmente il coordinamento dei servizi digitali."
    }
  },
  "concurrent": {
    "en": {
      "context": "An operating systems course project focused on implementing a textual chat using C.",
      "steps": [
        {
          "title": "Network communication",
          "text": "The exercise used a client/server socket architecture for exchanging messages."
        },
        {
          "title": "Concurrency",
          "text": "Threads and semaphores were used to work with concurrent execution and synchronization."
        }
      ],
      "value": "The project explored system concepts beneath conventional application frameworks: connections, execution units and synchronization.",
      "scope": "Original source code and exact protocol specifications are unavailable.",
      "diagram": "The visual illustrates clients connected to a server and coordinated execution."
    },
    "it": {
      "context": "Progetto universitario del corso di sistemi operativi dedicato all’implementazione di una chat testuale in C.",
      "steps": [
        {
          "title": "Comunicazione di rete",
          "text": "L’esercizio utilizzava un’architettura client/server basata su socket per lo scambio dei messaggi."
        },
        {
          "title": "Concorrenza",
          "text": "Thread e semafori erano utilizzati per lavorare con esecuzione concorrente e sincronizzazione."
        }
      ],
      "value": "Il progetto esplorava concetti di sistema al di sotto dei framework applicativi: connessioni di rete, unità di esecuzione e sincronizzazione.",
      "scope": "Non sono disponibili sorgenti originali o specifiche esatte del protocollo.",
      "diagram": "La figura illustra client collegati a un server ed esecuzione coordinata."
    }
  },
  "fpga": {
    "en": {
      "context": "Research published in Energies in 2018: Energy Efficiency Evaluation of Dynamic Partial Reconfiguration in Field Programmable Gate Arrays.",
      "steps": [
        {
          "title": "Research question",
          "text": "The study evaluated energy efficiency of dynamic partial reconfiguration in FPGA-based hardware acceleration for IoT contexts."
        },
        {
          "title": "Scientific reference",
          "text": "The paper is the authoritative source for methodology, measurements and conclusions. Read it via the DOI below."
        }
      ],
      "value": "Partial reconfiguration makes hardware configuration a variable in system design. Energy efficiency depends on costs and benefits of reconfiguring hardware for a workload.",
      "scope": "This page does not claim individual ownership of all research tasks or introduce additional numerical results.",
      "diagram": "The figure illustrates fixed and reconfigurable logic regions, not the original experimental device."
    },
    "it": {
      "context": "Ricerca pubblicata su Energies nel 2018: Energy Efficiency Evaluation of Dynamic Partial Reconfiguration in Field Programmable Gate Arrays.",
      "steps": [
        {
          "title": "Domanda di ricerca",
          "text": "Lo studio valutava l’efficienza energetica della riconfigurazione dinamica parziale nell’accelerazione hardware FPGA per contesti IoT."
        },
        {
          "title": "Riferimento scientifico",
          "text": "L’articolo è la fonte per metodologia, misure e conclusioni. È consultabile tramite il DOI riportato sotto."
        }
      ],
      "value": "La riconfigurazione parziale rende la configurazione hardware una variabile della progettazione. L’efficienza energetica dipende dai costi e benefici della riconfigurazione rispetto al carico.",
      "scope": "La pagina non attribuisce al singolo autore la totalità dei compiti di ricerca né introduce risultati numerici ulteriori.",
      "diagram": "La figura illustra regioni logiche fisse e riconfigurabili, non il dispositivo sperimentale originale."
    }
  }
};
  const explanatoryCopy={
  "hero.explain.harmonic": [
    "The superposition of sinusoidal functions generates complex geometric shapes from simple mathematical rules.",
    "La sovrapposizione di funzioni sinusoidali genera forme geometriche complesse a partire da semplici regole matematiche."
  ],
  "hero.explain.orbital": [
    "Animated elliptical trajectories explore eccentricity, rotation and motion along parametric paths.",
    "Traiettorie ellittiche animate esplorano eccentricità, rotazione e movimento lungo percorsi parametrici."
  ],
  "hero.explain.flow": [
    "A set of trajectories reveals the behavior of a numerically computed vector field.",
    "Un insieme di traiettorie rende visibile il comportamento di un campo di direzioni calcolato numericamente."
  ],
  "hero.explain.wave": [
    "Interference fringes visualize phase differences associated with waves from multiple sources.",
    "Le frange di interferenza visualizzano le differenze di fase associate alle onde provenienti da più sorgenti."
  ],
  "hero.explain.chaos": [
    "The Lorenz attractor shows how deterministic equations can produce complex trajectories sensitive to perturbations.",
    "L’attrattore di Lorenz mostra come un sistema di equazioni deterministiche possa produrre traiettorie complesse e sensibili alle perturbazioni."
  ],
  "hero.explain.connection": [
    "An exploration of mathematics through code, driven by curiosity about how mathematical models behave and how we can interact with them visually.",
    "Un’esplorazione della matematica attraverso il codice, nata dalla curiosità di osservare e manipolare visivamente il comportamento dei modelli matematici."
  ],
  "hero.hint": [
    "Move the mouse · Click to perturb",
    "Muovi il mouse · Clicca per perturbare"
  ],
  "hero.hintTouch": [
    "Tap the figure to perturb it",
    "Tocca la figura per perturbarla"
  ],
  "case.context": [
    "Context & scope",
    "Contesto e perimetro"
  ],
  "case.workflow": [
    "Engineering walkthrough",
    "Percorso di realizzazione"
  ],
  "case.value": [
    "Engineering perspective",
    "Valore ingegneristico"
  ],
  "case.scope": [
    "Documentation boundary",
    "Perimetro della documentazione"
  ],
  "case.diagram": [
    "Reading the diagram",
    "Come leggere il diagramma"
  ],
  "case.try": [
    "Explore the interactive model ↘",
    "Esplora il modello interattivo ↘"
  ]
};
  for(const [key, values] of Object.entries(explanatoryCopy)){ui.en[key]=values[0];ui.it[key]=values[1];}
  for(const project of projects){project.en.detail=narrativeCopy[project.id].en;project.it.detail=narrativeCopy[project.id].it;}
  // MYCA and the independently reproduced personal VPS infrastructure.
  Object.assign(projects.find(p=>p.id==='myca'), {
  "tags": [
    "Debian",
    "NGINX",
    "PHP-FPM",
    "MariaDB",
    "WordPress",
    "WooCommerce",
    "Angular",
    "Node.js",
    "Strapi",
    "MongoDB",
    "PM2",
    "systemd",
    "OVHcloud",
    "TLS",
    "SSH",
    "UFW",
    "Fail2ban",
    "Postfix",
    "Dovecot",
    "OpenDKIM"
  ],
  "en": {
    "label": "STARTUP / SYSTEM ENGINEERING",
    "title": "MYCA / An entire digital ecosystem",
    "summary": "From a self-managed startup infrastructure to a personal OVHcloud VPS: web hosting, e-commerce, full-stack applications, mail and Linux service administration.",
    "role": "CTO · Full-stack engineering · DevOps",
    "challenge": "Design and operate a multi-service Linux environment with control over costs, deployment, access and application configuration, without relying exclusively on managed hosting.",
    "contribution": [
      "Configured Debian VPS environments independently, entirely through the command line.",
      "Configured NGINX virtual hosts, domains, document roots, static hosting, Node.js reverse proxy and HTTPS redirects.",
      "Deployed Angular and Strapi applications; integrated PHP-FPM, MariaDB, WordPress and WooCommerce in the VPS work.",
      "Managed application processes with PM2 and systemd; configured SSH, Linux users and groups, administrative privileges, UFW and Fail2ban.",
      "Configured Postfix, Dovecot and OpenDKIM, including Linux-user-associated mailboxes in the MYCA environment.",
      "Managed shell deployments, application directories, service lifecycle and troubleshooting using logs and system tools; coordinated MYCA development and delivery."
    ],
    "architecture": "Self-managed Debian VPS hosting. NGINX serves static content and routes Node.js applications; PHP-FPM and MariaDB support WordPress/WooCommerce. PM2 and systemd manage application processes. Mail services use Postfix, Dovecot and OpenDKIM. MYCA also involved Angular SSR, custom Strapi APIs, MongoDB and Git hooks. OVHcloud is the hosting context for the personal VPS.",
    "decisions": [
      "Self-managed hosting traded operational responsibility for cost control, direct configuration and the opportunity to learn the complete stack.",
      "Separate virtual hosts, document roots and reverse-proxy routes allow different application runtimes to coexist.",
      "PHP-FPM and Node.js require distinct execution models; persistent services and application processes have distinct lifecycle requirements.",
      "TLS, operating-system identities, firewall rules and access protection are infrastructure concerns, not frontend features.",
      "Rebuilding the environment on a personal VPS demonstrates repeatable system administration rather than a one-off application deployment."
    ],
    "detail": {
      "context": "MYCA was a startup and creative agency where I worked as CTO, project coordinator and hands-on engineer. I chose to build a self-managed Debian server environment instead of relying exclusively on managed hosting, both to contain startup costs and to gain direct control and practical knowledge of the complete system. I later reproduced this kind of infrastructure on my own OVHcloud VPS, configuring it entirely through the command line to host websites, an e-commerce installation and full-stack applications with different runtimes.",
      "steps": [
        {
          "title": "Linux foundation and access",
          "text": "I configured Debian from the shell, managing SSH access, Linux users and groups, administrative privileges and application directory structure. UFW provided firewall management and Fail2ban protected access against repeated failed attempts. These were system administration tasks, distinct from application development."
        },
        {
          "title": "Virtual hosts, routing and HTTPS",
          "text": "I configured NGINX virtual hosts for domains and document roots. Static frontends were served directly, while reverse-proxy rules forwarded requests to Node.js services. TLS certificates and HTTP-to-HTTPS redirects formed the encrypted web entry point. The separation of routing from execution allowed different applications to coexist on one host."
        },
        {
          "title": "PHP and e-commerce runtime",
          "text": "In the broader VPS work, I integrated NGINX with PHP-FPM and MariaDB to run WordPress and WooCommerce. Unlike a static site, a PHP application needs an execution service and a database. This required managing the relationships between the web server, PHP runtime and persistent data rather than treating WordPress as a preconfigured hosting product."
        },
        {
          "title": "JavaScript applications and process lifecycle",
          "text": "I deployed Angular frontends and Node.js/Strapi backends. PM2 managed application processes, with systemd used for startup. In MYCA, the application stack also included Angular SSR, custom Strapi API functionality and MongoDB, with custom UI/UX work. The server had to accommodate multiple application types rather than a single runtime."
        },
        {
          "title": "Mail infrastructure and domain identity",
          "text": "I configured Postfix, Dovecot and OpenDKIM. Postfix handles SMTP delivery, Dovecot exposes mailbox access and OpenDKIM supports signing messages for domain authentication. In the MYCA environment, mailboxes were associated with Linux users. Receiving mail, reading mail and authenticating outgoing messages are related but separate responsibilities."
        },
        {
          "title": "Deployment and troubleshooting",
          "text": "I performed deployments directly from the shell, organized application directories, managed service lifecycles and diagnosed issues through logs and system tools. Git hooks were part of the MYCA delivery setup. The operational work did not end when the frontend was published: the infrastructure and applications needed to remain manageable together."
        },
        {
          "title": "Reproduction on an independent VPS",
          "text": "I repeated the infrastructure work on my own OVHcloud Debian VPS, bringing together website hosting, e-commerce and JavaScript applications. This personal implementation is distinct from the MYCA client environment. It demonstrates the ability to configure and operate an entire server independently across different technology stacks."
        }
      ],
      "value": "The engineering value is not simply deploying a website. It is integrating different execution environments, data stores, access controls, mail protocols and service lifecycles on a self-managed operating system. The central trade-off is control and flexibility versus responsibility for configuration, maintenance and troubleshooting. Reproducing the environment independently turns that experience into a reusable technical capability.",
      "scope": "This case combines the MYCA professional experience with the subsequent personal VPS implementation. The illustration shows a conceptual synthesis of documented services across both environments, not an exact production topology or a claim that every service ran together in MYCA. No domains, IP addresses, credentials or performance metrics are published.",
      "diagram": "The web path splits after NGINX into static Angular delivery, Node.js/Strapi with its data layer, and PHP-FPM with WordPress/WooCommerce and MariaDB. The mail path is separate: Postfix, Dovecot and OpenDKIM. SSH, Linux identities, UFW, Fail2ban, TLS and systemd belong to the surrounding infrastructure and operations layer."
    }
  },
  "it": {
    "label": "STARTUP / INGEGNERIA DEI SISTEMI",
    "title": "MYCA / Un intero ecosistema digitale",
    "summary": "Dall’infrastruttura autogestita di una startup alla mia VPS OVHcloud: hosting web, e-commerce, applicazioni full stack, posta e amministrazione Linux.",
    "role": "CTO · Full stack · DevOps",
    "challenge": "Progettare e gestire un ambiente Linux multiservizio mantenendo controllo su costi, deployment, accessi e configurazione applicativa, senza dipendere esclusivamente da hosting gestiti.",
    "contribution": [
      "Ho configurato autonomamente ambienti VPS Debian, interamente da riga di comando.",
      "Ho configurato virtual host NGINX, domini, document root, hosting statico, reverse proxy Node.js e redirect HTTPS.",
      "Ho pubblicato applicazioni Angular e Strapi; nel lavoro sulle VPS ho integrato PHP-FPM, MariaDB, WordPress e WooCommerce.",
      "Ho gestito i processi con PM2 e systemd; configurato SSH, utenti e gruppi Linux, privilegi amministrativi, UFW e Fail2ban.",
      "Ho configurato Postfix, Dovecot e OpenDKIM, con caselle associate agli utenti Linux nell’ambiente MYCA.",
      "Ho gestito deploy da shell, directory applicative, servizi e troubleshooting tramite log e strumenti di sistema; ho coordinato sviluppo e delivery di MYCA."
    ],
    "architecture": "Hosting autogestito su VPS Debian. NGINX serve contenuti statici e instrada le applicazioni Node.js; PHP-FPM e MariaDB supportano WordPress/WooCommerce. PM2 e systemd gestiscono i processi applicativi. I servizi email utilizzano Postfix, Dovecot e OpenDKIM. MYCA comprendeva anche Angular SSR, API Strapi personalizzate, MongoDB e Git hooks. OVHcloud è il contesto di hosting della VPS personale.",
    "decisions": [
      "L’autogestione comportava responsabilità operative in cambio di controllo sui costi, configurabilità e apprendimento dell’intero stack.",
      "Virtual host, document root e percorsi reverse proxy distinti consentono la convivenza di runtime differenti.",
      "PHP-FPM e Node.js richiedono modelli di esecuzione distinti; servizi persistenti e processi applicativi hanno esigenze di gestione differenti.",
      "TLS, identità del sistema operativo, firewall e protezione degli accessi riguardano l’infrastruttura, non il frontend.",
      "Riprodurre l’ambiente su una VPS personale dimostra una capacità di amministrazione replicabile, non un singolo deployment."
    ],
    "detail": {
      "context": "MYCA era una startup e agenzia creativa in cui ho ricoperto il ruolo di CTO, coordinatore di progetto e sviluppatore operativo. Ho scelto di costruire un ambiente server Debian autogestito anziché affidarmi esclusivamente a hosting gestiti, sia per contenere i costi della startup sia per acquisire controllo e conoscenza pratica dell’intero sistema. Ho poi riprodotto questo tipo di infrastruttura sulla mia VPS OVHcloud, configurandola interamente da riga di comando per ospitare siti, un e-commerce e applicazioni full stack con runtime differenti.",
      "steps": [
        {
          "title": "Fondamenti Linux e accessi",
          "text": "Ho configurato Debian da shell, gestendo accessi SSH, utenti e gruppi Linux, privilegi amministrativi e organizzazione delle directory applicative. UFW gestiva il firewall e Fail2ban proteggeva gli accessi dai tentativi falliti ripetuti. Si tratta di attività di amministrazione del sistema, distinte dallo sviluppo applicativo."
        },
        {
          "title": "Virtual host, instradamento e HTTPS",
          "text": "Ho configurato i virtual host NGINX associando domini e document root. I frontend statici venivano serviti direttamente, mentre le regole di reverse proxy inoltravano le richieste ai servizi Node.js. Certificati TLS e reindirizzamenti HTTP verso HTTPS costituivano il punto di accesso web cifrato. Separare instradamento ed esecuzione consentiva la convivenza di applicazioni diverse sullo stesso host."
        },
        {
          "title": "Runtime PHP ed e-commerce",
          "text": "Nel più ampio lavoro sulle VPS ho integrato NGINX con PHP-FPM e MariaDB per eseguire WordPress e WooCommerce. A differenza di un sito statico, un’applicazione PHP richiede un servizio di esecuzione e un database. Ho quindi gestito le relazioni fra web server, runtime PHP e persistenza, senza affidarmi a un hosting WordPress preconfigurato."
        },
        {
          "title": "Applicazioni JavaScript e ciclo di vita dei processi",
          "text": "Ho pubblicato frontend Angular e backend Node.js/Strapi. PM2 gestiva i processi applicativi, con avvio mediante systemd. In MYCA lo stack comprendeva anche Angular SSR, API Strapi personalizzate e MongoDB, oltre alla UI/UX custom. Il server doveva accogliere tipologie applicative differenti, non un solo runtime."
        },
        {
          "title": "Infrastruttura email e identità del dominio",
          "text": "Ho configurato Postfix, Dovecot e OpenDKIM. Postfix gestisce la consegna SMTP, Dovecot l’accesso alle caselle e OpenDKIM supporta la firma dei messaggi per l’autenticazione del dominio. Nell’ambiente MYCA le caselle erano associate agli utenti Linux. Ricevere, leggere e autenticare la posta in uscita sono responsabilità correlate ma distinte."
        },
        {
          "title": "Deployment e troubleshooting",
          "text": "Ho effettuato deploy direttamente da shell, organizzato le directory applicative, gestito il ciclo di vita dei servizi e diagnosticato problemi tramite log e strumenti di sistema. I Git hooks facevano parte del setup di delivery MYCA. Il lavoro operativo non terminava con la pubblicazione del frontend: infrastruttura e applicazioni dovevano restare gestibili insieme."
        },
        {
          "title": "Replica su una VPS indipendente",
          "text": "Ho ripetuto il lavoro infrastrutturale sulla mia VPS Debian OVHcloud, riunendo hosting di siti, e-commerce e applicazioni JavaScript. L’implementazione personale è distinta dall’ambiente cliente MYCA. Dimostra la capacità di configurare e gestire autonomamente un intero server con stack tecnologici differenti."
        }
      ],
      "value": "Il valore ingegneristico non consiste semplicemente nel pubblicare un sito, ma nell’integrare ambienti di esecuzione, persistenze, controlli di accesso, protocolli di posta e cicli di vita dei servizi su un sistema operativo autogestito. Il compromesso centrale è controllo e flessibilità in cambio di responsabilità su configurazione, manutenzione e troubleshooting. La replica indipendente rende l’esperienza una competenza tecnica riutilizzabile.",
      "scope": "Il case study riunisce l’esperienza professionale MYCA e la successiva implementazione sulla VPS personale. L’illustrazione sintetizza concettualmente i servizi documentati nei due ambienti: non è una topologia di produzione esatta né implica che tutti i servizi fossero presenti contemporaneamente in MYCA. Non sono pubblicati domini, IP, credenziali o metriche prestazionali.",
      "diagram": "Dopo NGINX il percorso web si divide fra frontend Angular statici, Node.js/Strapi con il relativo livello dati e PHP-FPM con WordPress/WooCommerce e MariaDB. Il percorso della posta è separato: Postfix, Dovecot e OpenDKIM. SSH, identità Linux, UFW, Fail2ban, TLS e systemd appartengono al livello infrastrutturale e operativo."
    }
  }
});
  // Connect the personal VPS case to its actual hosted application.
  const hostedAutocat = projects.find(p=>p.id==='autocat');
  const hostedMyca = projects.find(p=>p.id==='myca');
  const mycaHosting = {
  "en": {
    "architecture": "Self-managed Debian VPS hosting. NGINX serves static content and routes Node.js applications; PHP-FPM and MariaDB support WordPress/WooCommerce. PM2 and systemd manage application processes. Mail services use Postfix, Dovecot and OpenDKIM. MYCA also involved Angular SSR, custom Strapi APIs, MongoDB and Git hooks. OVHcloud is the hosting context for the personal VPS. The personal VPS hosts AUTOCaT and its dedicated Strapi backend.",
    "step": "I repeated the infrastructure work on my own OVHcloud Debian VPS, bringing together website hosting, e-commerce and JavaScript applications. This personal implementation is distinct from the MYCA client environment. It demonstrates the ability to configure and operate an entire server independently across different technology stacks. A concrete example is AUTOCaT: the video segmentation application and its dedicated Strapi backend run on this personal VPS."
  },
  "it": {
    "architecture": "Hosting autogestito su VPS Debian. NGINX serve contenuti statici e instrada le applicazioni Node.js; PHP-FPM e MariaDB supportano WordPress/WooCommerce. PM2 e systemd gestiscono i processi applicativi. I servizi email utilizzano Postfix, Dovecot e OpenDKIM. MYCA comprendeva anche Angular SSR, API Strapi personalizzate, MongoDB e Git hooks. OVHcloud è il contesto di hosting della VPS personale. La VPS personale ospita AUTOCaT e il suo backend Strapi dedicato.",
    "step": "Ho ripetuto il lavoro infrastrutturale sulla mia VPS Debian OVHcloud, riunendo hosting di siti, e-commerce e applicazioni JavaScript. L’implementazione personale è distinta dall’ambiente cliente MYCA. Dimostra la capacità di configurare e gestire autonomamente un intero server con stack tecnologici differenti. Un esempio concreto è AUTOCaT: l’applicazione di segmentazione video e il suo backend Strapi dedicato girano su questa VPS personale."
  }
};
  const autocatHosting = {
  "en": {
    "architecture": "Angular 15, FFmpeg, MySQL and Python or Node.js backend depending on version. AUTOCaT and its dedicated Strapi backend run on my self-managed Debian VPS at OVHcloud.",
    "step": "I developed the Angular 15 frontend and set up Debian hosting, NGINX, PM2 and Git hooks. AUTOCaT and its dedicated Strapi backend run on my own OVHcloud VPS, configured entirely from the command line.",
    "scope": "No accuracy, speed or usage metrics are claimed. Hosting is described from my direct knowledge; public availability has not been independently checked."
  },
  "it": {
    "architecture": "Angular 15, FFmpeg, MySQL e backend Python o Node.js a seconda della versione. AUTOCaT e il suo backend Strapi dedicato girano sulla mia VPS Debian OVHcloud autogestita.",
    "step": "Ho sviluppato il frontend Angular 15 e configurato hosting Debian, NGINX, PM2 e Git hooks. AUTOCaT e il suo backend Strapi dedicato girano sulla mia VPS OVHcloud, configurata interamente da riga di comando.",
    "scope": "Non vengono dichiarate metriche di precisione, velocità o utilizzo. L’hosting è descritto sulla base della mia esperienza diretta; la disponibilità pubblica non è stata verificata indipendentemente."
  }
};
  for(const lang of ['en','it']){
    hostedMyca[lang].architecture=mycaHosting[lang].architecture;
    hostedMyca[lang].detail.steps[6].text=mycaHosting[lang].step;
    hostedAutocat[lang].architecture=autocatHosting[lang].architecture;
    hostedAutocat[lang].detail.steps[2].text=autocatHosting[lang].step;
    hostedAutocat[lang].detail.scope=autocatHosting[lang].scope;
  }
  if(!hostedAutocat.tags.includes('OVHcloud'))hostedAutocat.tags.push('OVHcloud');
  ui.en['hero.explain.title'] = "Living Geometry — A computational playground";
  ui.it['hero.explain.title'] = "Living Geometry — Un laboratorio computazionale";
  const equationLabels = {
  "hero.math.title": [
    "Model equations",
    "Equazioni del modello"
  ],
  "hero.math.parameters": [
    "Live parameters",
    "Parametri in tempo reale"
  ],
  "hero.math.disturbance": [
    "Pointer deformation + click waves",
    "Deformazione del puntatore + onde al clic"
  ],
  "hero.math.help": [
    "Parameter guide",
    "Guida ai parametri"
  ],
  "hero.math.note": [
    "The equations define the model; the numbers are actual rendering parameters. A is the pointer-push amplitude, σᴅ its spread, p the pointer relative to the center, N the number of active click waves, R the latest wave radius and B its amplitude. The maximum displacement is measured across rendered samples, after the displacement cap. Lengths are in canvas pixels, not physical measurements. Orbital values refer to the highlighted ellipse. For the flow equation, q, p and the vortex centers are normalized by the field scale, and J rotates a vector by 90°.",
    "Le equazioni definiscono il modello; i numeri sono i parametri effettivi del rendering. A è l’ampiezza della spinta del puntatore, σᴅ la sua estensione, p la posizione del puntatore rispetto al centro, N il numero di onde attive, R il raggio dell’ultima onda e B la sua ampiezza. Lo spostamento massimo è misurato sui punti disegnati, dopo l’applicazione del limite. Le lunghezze sono in pixel del canvas, non misure fisiche. Per Orbital i valori si riferiscono all’ellisse evidenziata. Nel campo vettoriale, q, p e i centri dei vortici sono normalizzati rispetto alla scala del campo e J ruota un vettore di 90°."
  ]
};
  for(const [key, values] of Object.entries(equationLabels)){ui.en[key]=values[0];ui.it[key]=values[1];}
  root.PORTFOLIO_COPY = {ui, projects, roles, disciplines};
})(typeof window !== 'undefined' ? window : globalThis);
