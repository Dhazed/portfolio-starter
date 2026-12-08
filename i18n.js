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
    "I build and integrate software systems, from Linux infrastructure and application architecture to mobile devices and industrial interfaces. Independent consulting, hands-on development and technical leadership since 2017.",
    "Progetto e integro sistemi software: dall’infrastruttura Linux all’architettura applicativa, dai dispositivi mobili alle interfacce industriali. Consulenza indipendente, sviluppo e coordinamento tecnico dal 2017."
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
    "Work by context.",
    "Progetti per contesto."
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
  root.PORTFOLIO_COPY = {ui, projects, roles, disciplines};
})(typeof window !== 'undefined' ? window : globalThis);
