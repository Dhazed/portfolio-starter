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
      id: 'identity',
      category: ['enterprise'],
      tags: ['Angular', 'TypeScript', 'Reactive Forms', 'Tailwind CSS', 'OIDC'],
      visual: 'identity',
      en: {
        label: 'ENTERPRISE / DIGITAL IDENTITY',
        title: 'Digital onboarding platform',
        summary: 'Modular B2B workflows for identity verification, document automation and secure onboarding.',
        role: 'Front-End Engineer · September 2024 – June 2026',
        challenge: 'Build a configurable platform for different clients, languages and device contexts while supporting complex identity and document workflows.',
        contribution: [
          'Led frontend development of modular onboarding workflows and configurable UI components.',
          'Integrated OCR, face matching, digital signatures, QR acquisition and desktop-to-mobile transitions.',
          'Implemented dynamic forms, permission-based visibility, localization and white-label theming.'
        ],
        architecture: 'Angular v16–20, reactive forms, proprietary UI kit, Tailwind CSS and integration with CI/CD and backend teams.',
        decisions: [
          'The interface is organized as modular, configurable workflows so different clients, languages and devices can share one platform.',
          'Dynamic forms, permission-based visibility, localization and white-label theming live in the frontend.',
          'OCR, face matching, digital signatures, QR acquisition and desktop-to-mobile handoff are integrated into the onboarding flow.'
        ]
      },
      it: {
        label: 'ENTERPRISE / IDENTITÀ DIGITALE',
        title: 'Piattaforma di onboarding digitale',
        summary: "Flussi B2B modulari per verifica dell'identità, automazione documentale e onboarding sicuro.",
        role: 'Ingegnere front-end · settembre 2024 – giugno 2026',
        challenge: 'Costruire una piattaforma configurabile per clienti, lingue e contesti dispositivo diversi, sostenendo flussi complessi di identità e documenti.',
        contribution: [
          'Ho guidato lo sviluppo frontend di flussi di onboarding modulari e di componenti UI configurabili.',
          'Ho integrato OCR, face matching, firme digitali, acquisizione QR e passaggi da desktop a mobile.',
          'Ho implementato form dinamici, visibilità basata sui permessi, localizzazione e theming white-label.'
        ],
        architecture: 'Angular v16–20, reactive forms, UI kit proprietario, Tailwind CSS e integrazione con CI/CD e i team backend.',
        decisions: [
          'L’interfaccia è organizzata in flussi modulari e configurabili, così clienti, lingue e dispositivi diversi condividono una piattaforma.',
          'Form dinamici, visibilità basata sui permessi, localizzazione e theming white-label stanno nel frontend.',
          'OCR, face matching, firme digitali, acquisizione QR e il passaggio da desktop a mobile sono integrati nel flusso di onboarding.'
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
      en: {date: 'Sep 2024 – Jun 2026', title: 'Front-End Engineer', org: 'Digital Solutions Company', description: 'Enterprise identity, onboarding and document automation; contribution to more than 20 frontend projects.'},
      it: {date: 'set 2024 – giu 2026', title: 'Ingegnere front-end', org: 'Digital Solutions Company', description: 'Identità enterprise, onboarding e automazione documentale; contributo a più di 20 progetti frontend.'}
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

  root.PORTFOLIO_COPY = {ui, projects, roles, disciplines};
})(typeof window !== 'undefined' ? window : globalThis);
