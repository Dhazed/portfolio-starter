// English is the default. Keep the two languages aligned within each record.
(() => {
  'use strict';

  const ui = {
    "en": {
      "skip": "Skip to content",
      "nav.menu": "Menu",
      "nav.label": "Main navigation",
      "nav.work": "Projects",
      "nav.expertise": "Expertise",
      "nav.experience": "Experience",
      "nav.about": "Education",
      "cta.work": "Explore projects",
      "lang.group": "Language",
      "hero.eyebrow": "Independent Engineer — Software, Systems & Applied Research",
      "hero.line1": "From first",
      "hero.line2": "principles to",
      "hero.line3": "working systems.",
      "hero.description": "I’m a computer and telecommunications engineer. Since 2017 I’ve designed software, run Linux servers and led development teams. My work also includes teaching backend development and publishing research on FPGA energy use.",
      "hero.meta.place": "Full Remote",
      "hero.figure": "FIG. 01  /  HARMONIC FIELD",
      "hero.figure.orbital": "FIG. 01  /  ORBITAL STRUCTURE",
      "hero.figure.flow": "FIG. 01  /  VECTOR FIELD",
      "hero.figure.wave": "FIG. 01  /  WAVE INTERFERENCE",
      "hero.figure.chaos": "FIG. 01  /  LORENZ ATTRACTOR",
      "hero.model.label": "Geometry",
      "hero.model.harmonic": "Harmonic",
      "hero.model.orbital": "Orbital",
      "hero.model.flow": "Flow",
      "hero.model.wave": "Wave",
      "hero.model.chaos": "Chaos",
      "hero.hint": "Move the mouse · Click to perturb",
      "hero.hintTouch": "Tap the figure to perturb it",
      "hero.activateLabel": "Activate animation",
      "hero.reset": "Reset",
      "hero.pauseLabel": "Pause animation",
      "hero.resetLabel": "Reset interaction",
      "hero.telemetry.system": "System",
      "hero.telemetry.seed": "Seed",
      "hero.telemetry.phase": "Phase",
      "hero.telemetry.energy": "Energy",
      "hero.telemetry.state": "State",
      "hero.telemetry.input": "Input",
      "hero.state.running": "Running",
      "hero.state.perturbed": "Perturbed",
      "hero.state.recovering": "Recovering",
      "hero.state.paused": "Manually paused",
      "hero.state.reduced": "Reduced motion",
      "hero.input.idle": "Idle",
      "hero.input.pointer": "Pointer",
      "hero.input.touch": "Touch",
      "hero.input.impulse": "Impulse",
      "work.eyebrow": "01 / Selected work",
      "work.line1": "Software",
      "work.line2": "in practice.",
      "work.intro": "How do you roll out a fix across multiple applications? What happens when a loyalty card needs to work without a signal? These projects started with practical questions.",
      "filters.label": "Filter projects",
      "filters.all": "All projects",
      "filters.enterprise": "Enterprise",
      "filters.mobile": "Mobile",
      "filters.personal": "Research",
      "expertise.eyebrow": "05 / Expertise",
      "expertise.line1": "Technical expertise.",
      "expertise.intro": "Select a field for examples of my work, the tools I used and links to the projects.",
      "experience.eyebrow": "06 / Professional experience",
      "experience.line1": "Experience",
      "experience.line2": "& teaching.",
      "experience.intro": "My first assignment was in banking. By the time I took responsibility for the frontend across two teams, I’d moved into independent consulting and taught two classes.",
      "about.eyebrow": "07 / Education",
      "about.line1": "Education &",
      "about.line2": "credentials.",
      "about.p1": "I grew up tinkering with computers, but I nearly went into aeronautical engineering. I ended up studying computing and telecommunications almost by chance.",
      "about.edu.index": "EDUCATION / 2013–2017 · L-08",
      "about.edu.title": "BSc in Computer and Telecommunications Engineering",
      "about.edu.place": "Kore University of Enna, Italy",
      "about.cert.index": "CERTIFICATION / 2023",
      "about.cert.text": "Agile team facilitation, iteration planning and retrospectives.",
      "about.pub.index": "PUBLICATION / 2018",
      "about.pub.link": "Read the publication",
      "contact.eyebrow": "08 / Contact",
      "contact.line1": "Discuss a",
      "contact.line2": "technical project.",
      "contact.text": "For software engineering roles, development and technical consulting.",
      "contact.email": "Email me ↗",
      "contact.linkedin": "LinkedIn ↗",
      "contact.cv": "Download CV ↓",
      "footer.tagline": "Software, systems & applied research",
      "footer.top": "Back to top",
      "case.back": "Selected work",
      "case.stack": "Stack",
      "case.challenge": "Problem & constraints",
      "case.contribution": "My contribution",
      "case.architecture": "System architecture",
      "case.decisions": "Engineering decisions",
      "case.related": "Related work",
      "case.previous": "Previous",
      "case.next": "Next",
      "case.pager": "More projects",
      "case.reference": "Project reference ↗",
      "case.note": "Original conceptual reconstruction. No proprietary screenshots, code or production data.",
      "case.demo": "Interactive model",
      "case.missing": "This case study is not published.",
      "case.metaTitle": "{title} | {name}",
      "case.metaTitleAnon": "{title} | Independent Engineer",
      "project.view": "Read the case study ↗",
      "project.viewLabel": "Read the case study for {title}",
      "project.code": "PROJECT / {n}",
      "project.conceptual": "Conceptual reconstruction",
      "meta.title": "Independent Engineer — Software, Systems & Applied Research",
      "meta.titleNamed": "{name} | Independent Engineer — Software, Systems & Applied Research",
      "meta.description": "Digital identity at Infocert, mobile apps for Carrefour, backend teaching at Steve Jobs Academy and applied research on FPGAs.",
      "profile.placeholder": "ENGINEERING / PORTFOLIO",
      "filters.freelance": "Freelance & startup",
      "filters.independent": "Independent",
      "filters.academic": "Academic",
      "method.label": "Engineering principles",
      "method.1": "Understand the problem",
      "method.2": "Don’t reinvent the wheel",
      "method.3": "Build a model",
      "method.4": "Test assumptions",
      "method.5": "Cross disciplines",
      "method.6": "Know the team",
      "nav.lab": "Lab",
      "archive.label": "04 / All projects",
      "archive.title": "Project archive.",
      "archive.intro": "Search by client, technology or topic across all 18 projects.",
      "archive.search": "Search projects or technologies",
      "archive.name": "Project / scope",
      "archive.role": "Role / contribution",
      "archive.expand": "Show all {total} projects",
      "archive.collapse": "Show fewer projects",
      "archive.none": "No matching projects.",
      "lab.label": "03 / Engineering lab",
      "lab.title": "Run the experiments.",
      "lab.intro": "Change the available power, assemble a production line or stop a service. The simulations use sample data.",
      "lab.energy": "Energy control",
      "lab.energy.text": "Change the available power and load priorities. Observe which outlets are disconnected.",
      "lab.industry": "Industrial layout",
      "lab.industry.text": "Compose a virtual line, bind machine components to simulated nodes and monitor their state.",
      "lab.infrastructure": "Service dependencies",
      "lab.infrastructure.text": "Interrupt a service and trace which requests fail in a simplified server environment.",
      "lab.open": "Open experiment ↗",
      "method.1.text": "I start with the people who will use the system and the constraints they face.",
      "method.2.text": "Unless it’s square. I check what already works before building my own solution.",
      "method.3.text": "When precision matters, I use maths and simulations to predict how a system will behave.",
      "method.4.text": "When a measurement contradicts my model, I want to know which assumption to revisit.",
      "method.5.text": "I like projects that make me learn a field I’ve never worked in.",
      "method.6.text": "Knowing what each person can do helps me decide when to step in and when to delegate.",
      "hero.explain.harmonic": "The superposition of sinusoidal functions generates complex geometric shapes from simple mathematical rules.",
      "hero.explain.orbital": "Animated elliptical trajectories explore eccentricity, rotation and motion along parametric paths.",
      "hero.explain.flow": "A set of trajectories reveals the behavior of a numerically computed vector field.",
      "hero.explain.wave": "Interference fringes visualize phase differences associated with waves from multiple sources.",
      "hero.explain.chaos": "The Lorenz attractor shows how deterministic equations can produce complex trajectories sensitive to perturbations.",
      "hero.explain.connection": "Sometimes I write code just to see an equation take shape. Pick a model and see how it responds.",
      "case.context": "Context",
      "case.workflow": "How it works",
      "case.value": "Engineering perspective",
      "case.scope": "Project scope",
      "case.diagram": "Reading the diagram",
      "case.preview": "Try the demo ↗",
      "case.technical": "Architecture, decisions and implementation",
      "case.try": "Explore the interactive model ↘",
      "hero.explain.title": "Living Geometry",
      "nav.research": "Research",
      "nav.archive": "Archive",
      "hero.motivation": "My favourite moment is watching a system do exactly what I predicted on paper.",
      "cta.research": "Applied research",
      "research.label": "02 / Applied research",
      "research.title": "From model to measurement.",
      "research.intro": "Two questions about energy. One led to a published study, the other to a tabletop model with working lights.",
      "research.back": "Applied research",
      "archive.back": "Project archive",
      "case.rethink": "What I would do differently today",
      "case.results": "Experimental results",
      "research.fpga": "Compared with static hardware",
      "research.energy": "From model to prototype",
      "research.fpga.note": "For the configuration studied, the model predicts an energy saving after more than 0.663 ms of inactivity.",
      "research.energy.note": "The model house ran on a MultiF24 board using C code I adapted from Simulink’s output.",
      "hero.teaching": "Teaching at Steve Jobs Academy",
      "teaching.label": "Instructor · Two classes",
      "teaching.course": "Group projects",
      "project.stores": "App stores",
      "about.languages": "Languages · self-assessment",
      "about.native": "Italian · native language",
      "about.other": "English C2 · French A2 in reading, listening and writing, A1 in speaking.",
      "about.diploma": "Socio-pedagogical high school diploma · 2013",
      "about.events": "Conferences · Catania",
      "about.coderful": "I attended the frontend edition in June 2024 and the backend edition in January 2025. For the latter I also submitted a talk proposal.",
      "case.openWork": "Explore this project",
      "assignments": "Consulting assignments",
      "case.areas": "Responsibilities",
      "case.maintenance": "Security, upgrades and releases",
      "case.maintenanceSteps": "Engineering work"
    },
    "it": {
      "skip": "Vai al contenuto",
      "nav.menu": "Menu",
      "nav.label": "Navigazione principale",
      "nav.work": "Progetti",
      "nav.expertise": "Competenze",
      "nav.experience": "Esperienza",
      "nav.about": "Formazione",
      "cta.work": "Esplora i progetti",
      "lang.group": "Lingua",
      "hero.eyebrow": "Ingegnere indipendente — Software, sistemi e ricerca applicata",
      "hero.line1": "Dai principi",
      "hero.line2": "fondamentali",
      "hero.line3": "ai sistemi reali.",
      "hero.description": "Sono un ingegnere informatico e delle telecomunicazioni. Dal 2017 progetto software, gestisco server Linux e guido team di sviluppo. Nel mio percorso ci sono anche la docenza di sviluppo backend e una ricerca pubblicata sul consumo energetico delle FPGA.",
      "hero.meta.place": "Full remote",
      "hero.figure": "FIG. 01  /  CAMPO ARMONICO",
      "hero.figure.orbital": "FIG. 01  /  STRUTTURA ORBITALE",
      "hero.figure.flow": "FIG. 01  /  CAMPO VETTORIALE",
      "hero.figure.wave": "FIG. 01  /  INTERFERENZA",
      "hero.figure.chaos": "FIG. 01  /  ATTRATTORE DI LORENZ",
      "hero.model.label": "Geometria",
      "hero.model.harmonic": "Armonico",
      "hero.model.orbital": "Orbitale",
      "hero.model.flow": "Flusso",
      "hero.model.wave": "Onda",
      "hero.model.chaos": "Caos",
      "hero.hint": "Muovi il mouse · Clicca per perturbare",
      "hero.hintTouch": "Tocca la figura per perturbarla",
      "hero.activateLabel": "Attiva l'animazione",
      "hero.reset": "Reimposta",
      "hero.pauseLabel": "Metti in pausa l'animazione",
      "hero.resetLabel": "Reimposta l'interazione",
      "hero.telemetry.system": "Sistema",
      "hero.telemetry.seed": "Seme",
      "hero.telemetry.phase": "Fase",
      "hero.telemetry.energy": "Energia",
      "hero.telemetry.state": "Stato",
      "hero.telemetry.input": "Ingresso",
      "hero.state.running": "In esecuzione",
      "hero.state.perturbed": "Perturbato",
      "hero.state.recovering": "Recupero",
      "hero.state.paused": "In pausa manuale",
      "hero.state.reduced": "Movimento ridotto",
      "hero.input.idle": "Inattivo",
      "hero.input.pointer": "Puntatore",
      "hero.input.touch": "Tocco",
      "hero.input.impulse": "Impulso",
      "work.eyebrow": "01 / Progetti in evidenza",
      "work.line1": "Software",
      "work.line2": "sul campo.",
      "work.intro": "Come si distribuisce una correzione a più applicazioni? Come si mostra la carta fedeltà se alla cassa manca la rete? Sono due dei problemi che ho affrontato.",
      "filters.label": "Filtra i progetti",
      "filters.all": "Tutti i progetti",
      "filters.enterprise": "Enterprise",
      "filters.mobile": "Mobile",
      "filters.personal": "Ricerca",
      "expertise.eyebrow": "05 / Competenze",
      "expertise.line1": "Competenze tecniche.",
      "expertise.intro": "Scegli un ambito per vedere i progetti, gli strumenti che ho usato e le app pubblicate.",
      "experience.eyebrow": "06 / Percorso professionale",
      "experience.line1": "Esperienza",
      "experience.line2": "e docenza.",
      "experience.intro": "Dal primo incarico nel settore bancario alla responsabilità del frontend di due team. Nel mezzo, il passaggio alla consulenza indipendente e due classi di studenti da seguire.",
      "about.eyebrow": "07 / Formazione",
      "about.line1": "Formazione e",
      "about.line2": "certificazioni.",
      "about.p1": "Da piccolo passavo ore al computer, ma volevo studiare ingegneria aeronautica. Sono arrivato all’informatica e alle telecomunicazioni quasi per caso.",
      "about.edu.index": "FORMAZIONE / 2013–2017 · L-08",
      "about.edu.title": "Laurea in Ingegneria Informatica e delle Telecomunicazioni",
      "about.edu.place": "Università Kore di Enna, Italia",
      "about.cert.index": "CERTIFICAZIONE / 2023",
      "about.cert.text": "Facilitazione dei team Agile, pianificazione delle iterazioni e retrospettive.",
      "about.pub.index": "PUBBLICAZIONE / 2018",
      "about.pub.link": "Leggi la pubblicazione",
      "contact.eyebrow": "08 / Contatti",
      "contact.line1": "Parliamo di un",
      "contact.line2": "progetto tecnico.",
      "contact.text": "Per ruoli di ingegneria software, sviluppo e consulenza tecnica.",
      "contact.email": "Scrivimi ↗",
      "contact.linkedin": "LinkedIn ↗",
      "contact.cv": "Scarica il CV ↓",
      "footer.tagline": "Software, sistemi e ricerca applicata",
      "footer.top": "Torna su",
      "case.back": "Lavori selezionati",
      "case.stack": "Tecnologie",
      "case.challenge": "Problema e vincoli",
      "case.contribution": "Il mio contributo",
      "case.architecture": "Architettura del sistema",
      "case.decisions": "Decisioni ingegneristiche",
      "case.related": "Lavori collegati",
      "case.previous": "Precedente",
      "case.next": "Successivo",
      "case.pager": "Altri progetti",
      "case.reference": "Riferimento del progetto ↗",
      "case.note": "Ricostruzione concettuale originale. Nessuno screenshot, codice o dato di produzione proprietario.",
      "case.demo": "Modello interattivo",
      "case.missing": "Questo case study non è pubblicato.",
      "case.metaTitle": "{title} | {name}",
      "case.metaTitleAnon": "{title} | Ingegnere indipendente",
      "project.view": "Leggi il progetto ↗",
      "project.viewLabel": "Leggi il progetto {title}",
      "project.code": "PROGETTO / {n}",
      "project.conceptual": "Ricostruzione concettuale",
      "meta.title": "Ingegnere indipendente — Software, sistemi e ricerca applicata",
      "meta.titleNamed": "{name} | Ingegnere indipendente — Software, sistemi e ricerca applicata",
      "meta.description": "Identità digitale per Infocert, app mobile per Carrefour, docenza di sviluppo backend alla Steve Jobs Academy e ricerca applicata sulle FPGA.",
      "profile.placeholder": "INGEGNERIA / PORTFOLIO",
      "filters.freelance": "Freelance e startup",
      "filters.independent": "Indipendenti",
      "filters.academic": "Universitari",
      "method.label": "I miei principi",
      "method.1": "Capire il problema",
      "method.2": "Non reinventare la ruota",
      "method.3": "Costruire un modello",
      "method.4": "Verificare le ipotesi",
      "method.5": "Cambiare prospettiva",
      "method.6": "Conoscere il team",
      "nav.lab": "Lab",
      "archive.label": "04 / Tutti i progetti",
      "archive.title": "Archivio dei progetti.",
      "archive.intro": "Cerca per cliente, tecnologia o argomento tra tutti i 18 progetti.",
      "archive.search": "Cerca progetti o tecnologie",
      "archive.name": "Progetto / ambito",
      "archive.role": "Ruolo / contributo",
      "archive.expand": "Mostra tutti i {total} progetti",
      "archive.collapse": "Mostra meno progetti",
      "archive.none": "Nessun progetto corrispondente.",
      "lab.label": "03 / Laboratorio",
      "lab.title": "Prova i modelli.",
      "lab.intro": "Cambia la potenza disponibile, componi una linea di produzione o arresta un servizio. Le simulazioni usano dati di esempio.",
      "lab.energy": "Controllo energetico",
      "lab.energy.text": "Modifica la potenza disponibile e le priorità. Osserva quali prese vengono scollegate.",
      "lab.industry": "Layout industriale",
      "lab.industry.text": "Componi una linea virtuale, associa i componenti a nodi simulati e osserva lo stato.",
      "lab.infrastructure": "Dipendenze dei servizi",
      "lab.infrastructure.text": "Interrompi un servizio e osserva quali richieste falliscono in un ambiente server semplificato.",
      "lab.open": "Apri esperimento ↗",
      "method.1.text": "Parto da chi userà il sistema e dai vincoli con cui deve fare i conti.",
      "method.2.text": "A meno che non sia quadrata. Prima di costruire qualcosa, cerco chi ha già risolto il problema.",
      "method.3.text": "Quando serve precisione, uso matematica e simulazioni per prevedere come si comporterà il sistema.",
      "method.4.text": "Se una misura smentisce il modello, voglio capire quale ipotesi devo rivedere.",
      "method.5.text": "Mi piacciono i progetti che mi costringono a studiare una disciplina nuova.",
      "method.6.text": "Prima di delegare cerco di capire cosa sa fare ogni persona e dove può servire il mio aiuto.",
      "hero.explain.harmonic": "La sovrapposizione di funzioni sinusoidali genera forme geometriche complesse a partire da semplici regole matematiche.",
      "hero.explain.orbital": "Traiettorie ellittiche animate esplorano eccentricità, rotazione e movimento lungo percorsi parametrici.",
      "hero.explain.flow": "Un insieme di traiettorie rende visibile il comportamento di un campo di direzioni calcolato numericamente.",
      "hero.explain.wave": "Le frange di interferenza visualizzano le differenze di fase associate alle onde provenienti da più sorgenti.",
      "hero.explain.chaos": "L’attrattore di Lorenz mostra come un sistema di equazioni deterministiche possa produrre traiettorie complesse e sensibili alle perturbazioni.",
      "hero.explain.connection": "A volte scrivo codice per il gusto di vedere un’equazione prendere forma. Scegli un modello e osserva come reagisce.",
      "case.context": "Contesto",
      "case.workflow": "Come funziona",
      "case.value": "Considerazioni tecniche",
      "case.scope": "Ambito del progetto",
      "case.diagram": "Come leggere il diagramma",
      "case.preview": "Prova la demo ↗",
      "case.technical": "Architettura, scelte e sviluppo",
      "case.try": "Esplora il modello interattivo ↘",
      "hero.explain.title": "Living Geometry",
      "nav.research": "Ricerca",
      "nav.archive": "Archivio",
      "hero.motivation": "Il momento che preferisco è vedere un sistema fare esattamente quello che avevo previsto sulla carta.",
      "cta.research": "Ricerca applicata",
      "research.label": "02 / Ricerca applicata",
      "research.title": "Dal modello alla misura.",
      "research.intro": "Due domande sull’energia. Una è diventata una pubblicazione scientifica, l’altra un plastico con le luci funzionanti.",
      "research.back": "Ricerca applicata",
      "archive.back": "Archivio dei progetti",
      "case.rethink": "Cosa farei diversamente oggi",
      "case.results": "Risultati sperimentali",
      "research.fpga": "Confronto con l’hardware statico",
      "research.energy": "Dal modello al prototipo",
      "research.fpga.note": "Oltre 0,663 ms di inattività, il modello prevede un risparmio energetico nella configurazione studiata.",
      "research.energy.note": "Il codice C generato da Simulink, adattato alla scheda MultiF24, controllava il plastico.",
      "hero.teaching": "Docenza alla Steve Jobs Academy",
      "teaching.label": "Docente · Due classi",
      "teaching.course": "Progetti di gruppo",
      "project.stores": "App negli store",
      "about.languages": "Lingue · autovalutazione",
      "about.native": "Italiano · madrelingua",
      "about.other": "Inglese C2 · Francese A2 in lettura, ascolto e scrittura, A1 nel parlato.",
      "about.diploma": "Diploma socio-pedagogico · 2013",
      "about.events": "Conferenze · Catania",
      "about.coderful": "Ho partecipato all’edizione frontend di giugno 2024 e a quella backend di gennaio 2025. Per la seconda ho anche inviato una proposta di intervento.",
      "case.openWork": "Vai al progetto",
      "assignments": "Incarichi di consulenza",
      "case.areas": "Responsabilità",
      "case.maintenance": "Sicurezza, aggiornamenti e rilasci",
      "case.maintenanceSteps": "Interventi tecnici"
    }
  };

  const projects = [
    {
      "id": "identity",
      "category": [
        "featured",
        "enterprise"
      ],
      "tags": [
        "Frontend architecture",
        "Application security",
        "Dependency management",
        "Release automation"
      ],
      "visual": "identity",
      "en": {
        "label": "Innovation / Identity",
        "title": "Infocert / Digital identity",
        "summary": "As the sole frontend engineer for two teams and roughly 20 projects, I made the technical decisions and wrote the code. I also addressed external audit findings and worked with DevOps to automate releases.",
        "role": "Front-End Engineer · 2024 – 2026",
        "teams": [
          {
            "title": "Innovation / Demo portal",
            "work": [
              "I rebuilt the frontend of the portal where customers can try Infocert services, from registration to digital signatures.",
              "The form builder I developed lets people tailor fields and validation rules to the service they want to demonstrate."
            ]
          },
          {
            "title": "Identity / SPID and digital identity",
            "work": [
              "My remit included the web frontend for SPID, Italy’s public digital identity system, and other identity services, including passwordless sign-in.",
              "During the rebrand I made colours, logos, copy and tooltips configurable so the same product could carry each customer’s visual identity."
            ]
          }
        ],
        "architecture": "Some applications needed a new frontend architecture. Others needed targeted upgrades. I chose where to start in each project and coordinated the work with backend engineers.",
        "decisions": [
          "When an application needed a single function, I weighed the cost of maintaining it against the cost of adopting another library.",
          "For shared code, DevOps and I chose versioned packages so each application could specify the release it needed."
        ],
        "detail": {
          "context": "To resolve some external audit findings, I started with the compiled code delivered to the browser and traced the behaviour back to its source. When a library was no longer maintained, I replaced it or rewrote the function the application needed.",
          "diagram": "The two teams appear above the responsibilities I held across both.",
          "steps": [
            {
              "title": "From finding to fix",
              "text": "Fixes involved both application code and browser security policies. The right change depended on which component produced the behaviour flagged by the audit."
            },
            {
              "title": "Upgrading applications",
              "text": "The projects started on different framework versions. I planned migrations around the libraries each application used and their compatibility."
            },
            {
              "title": "Publishing shared libraries",
              "text": "DevOps and I set up a dedicated repository for shared libraries and automated publication of new releases."
            }
          ],
          "value": "When several applications use the same library, fixing it is only part of the job. Each maintainer needs to know which release contains the change and have a way to adopt it.",
          "scope": "I directed and implemented the frontend work. I collaborated directly with backend engineers on service integration and with DevOps on package distribution."
        }
      },
      "it": {
        "label": "Innovation / Identity",
        "title": "Infocert / Identità digitale",
        "summary": "Ero l’unico ingegnere frontend di due team. Su circa 20 progetti decidevo come far evolvere le applicazioni, scrivevo il codice e risolvevo i problemi segnalati dagli audit esterni. Con DevOps ho automatizzato il rilascio delle librerie.",
        "role": "Front-End Engineer · 2024 – 2026",
        "teams": [
          {
            "title": "Innovation / Portale demo",
            "work": [
              "Ho ricostruito il frontend del portale in cui i clienti possono provare i servizi di Infocert, dalla registrazione alla firma digitale.",
              "Con l’editor di moduli che ho sviluppato, chi configura una demo può adattare campi e regole di validazione al servizio da presentare."
            ]
          },
          {
            "title": "Identity / SPID e identità digitale",
            "work": [
              "Per SPID e i servizi di identità digitale ero responsabile del frontend web, comprese le interfacce di accesso senza password.",
              "Durante il rebranding ho reso configurabili colori, loghi, testi e suggerimenti. Lo stesso prodotto poteva così adottare l’identità visiva di clienti diversi."
            ]
          }
        ],
        "architecture": "Alcune applicazioni richiedevano una revisione dell’intera architettura frontend. Altre avevano bisogno di aggiornamenti mirati. Per ciascun progetto stabilivo con quali componenti iniziare e coordinavo gli interventi con il backend.",
        "decisions": [
          "Se di una libreria serviva una sola funzione, il costo di mantenere quel codice entrava nel confronto con una dipendenza alternativa.",
          "Per il codice condiviso ho scelto con DevOps di distribuire pacchetti versionati, così ogni progetto poteva indicare la versione da usare."
        ],
        "detail": {
          "context": "Per risolvere alcuni rilievi degli audit esterni partivo dal codice compilato che il browser riceveva. Da lì risalivo alla libreria responsabile. Quando il pacchetto non era più mantenuto, lo sostituivo oppure riscrivevo la funzione che serviva all’applicazione.",
          "diagram": "In alto i due team, in basso le responsabilità che seguivo per entrambi.",
          "steps": [
            {
              "title": "Dal rilievo alla correzione",
              "text": "Le correzioni riguardavano sia il codice sia le regole di sicurezza del browser. La scelta dipendeva dal componente che generava il comportamento segnalato."
            },
            {
              "title": "Aggiornare le applicazioni",
              "text": "I progetti partivano da versioni diverse del framework. Per pianificare le migrazioni tenevo conto delle librerie usate da ciascuna applicazione e della loro compatibilità."
            },
            {
              "title": "Distribuire le librerie",
              "text": "Con DevOps ho creato un repository dedicato alle librerie condivise e configurato la pubblicazione automatica delle nuove versioni."
            }
          ],
          "value": "Se più applicazioni usano una libreria, correggerla è solo una parte del lavoro. Chi gestisce ogni applicazione deve anche sapere quale versione contiene la modifica e poterla adottare.",
          "scope": "La direzione tecnica e l’implementazione del frontend erano affidate a me. Per l’integrazione dei servizi lavoravo direttamente con il backend, per la distribuzione dei pacchetti con DevOps."
        },
        "tags": [
          "Architettura frontend",
          "Sicurezza applicativa",
          "Gestione dipendenze",
          "Automazione rilasci"
        ]
      }
    },
    {
      "id": "industry",
      "category": [
        "featured",
        "enterprise"
      ],
      "tags": [
        "Angular",
        "NgRx",
        "OPC UA",
        "Nebular",
        "Leaflet",
        "Tailwind CSS"
      ],
      "visual": "industry",
      "en": {
        "label": "INDUSTRY 4.0 / REAL-TIME",
        "title": "DVCI / Making machinery configurable",
        "summary": "How do you put a production line on a screen? In the DVCI editor, operators arrange machines, link them to OPC UA nodes and monitor them in real time.",
        "role": "Front-End Engineer · January – July 2021",
        "challenge": "Allow industrial users to construct their own machine layouts and monitor physical devices in real time.",
        "contribution": [
          "I designed the Angular frontend and modelled the state of the editor and machines in NgRx.",
          "Operators build a line by dragging the components I developed into place and configuring their properties.",
          "The links between components and nodes drive status indicators, alerts and reports."
        ],
        "architecture": "Angular, NgRx, Nebular and Tailwind CSS; integrated with a NestJS, Redis, MongoDB and AWS-backed platform.",
        "decisions": [
          "Configurable layouts represent physical machinery as reusable visual components.",
          "Machine state, alerts and reporting are integrated with the frontend; OPC UA connects the platform to physical machinery.",
          "An editor separates configuration from operational monitoring."
        ],
        "detail": {
          "context": "Two factories can use the same machines in different arrangements. DVCI let operators recreate their own production lines on screen.",
          "steps": [
            {
              "title": "From physical equipment to visual components",
              "text": "Operators could drag machines into position, configure names, icons and direction, and reuse existing templates."
            },
            {
              "title": "Connecting the model to the plant",
              "text": "Each component could be linked to an OPC UA node. Data from a machine or sensor updated the corresponding indicator on screen."
            },
            {
              "title": "Configuration and live state",
              "text": "I kept layout data separate from live machine readings in NgRx. User permissions determined who could edit a layout or monitor the line."
            },
            {
              "title": "Operational analysis",
              "text": "I built charts with configurable data sources for reports. Alerts flagged status changes during monitoring."
            }
          ],
          "value": "When an operator moves a motor on the diagram, the real motor keeps running. The sensor link needs to stay intact even as the layout changes.",
          "scope": "The diagram and demo use simulated machine states and nodes.",
          "diagram": "The component library supplies machine types. An editable line arranges them; an inspector associates components with nodes. A change in the simulated signal updates the visual state."
        }
      },
      "it": {
        "label": "INDUSTRY 4.0 / TEMPO REALE",
        "title": "DVCI / Modellare le macchine",
        "summary": "Come si porta una linea di produzione su uno schermo? Nell’editor di DVCI gli operatori dispongono i macchinari, li collegano ai nodi OPC UA e ne seguono lo stato in tempo reale.",
        "role": "Ingegnere front-end · gennaio – luglio 2021",
        "challenge": "Permettere a utenti industriali di costruire i propri layout macchina e di monitorare i dispositivi fisici in tempo reale.",
        "contribution": [
          "Ho progettato il frontend Angular e organizzato in NgRx lo stato dell’editor e dei macchinari.",
          "Per comporre una linea, l’operatore trascina i componenti che ho sviluppato e ne configura le proprietà.",
          "Il collegamento fra componenti e nodi alimenta gli indicatori di stato, gli avvisi e i report."
        ],
        "architecture": "Angular, NgRx, Nebular e Tailwind CSS; integrazione con una piattaforma basata su NestJS, Redis, MongoDB e AWS.",
        "decisions": [
          "Layout configurabili rappresentano macchinari fisici come componenti visuali riutilizzabili.",
          "Stato macchina, notifiche e report sono integrati nel frontend; OPC UA collega la piattaforma ai macchinari.",
          "Un editor separa la configurazione dal monitoraggio operativo."
        ],
        "detail": {
          "context": "Due stabilimenti possono usare gli stessi tipi di macchine e disporle in modo diverso. Con DVCI gli operatori potevano ricostruire sullo schermo la propria linea di produzione.",
          "steps": [
            {
              "title": "Dai macchinari ai componenti visuali",
              "text": "Gli operatori potevano trascinare i macchinari, configurarne nome, icona e direzione e riutilizzare i modelli già creati."
            },
            {
              "title": "Collegare il modello all’impianto",
              "text": "Ogni componente poteva essere associato a un nodo OPC UA. All’arrivo dei dati di una macchina o di un sensore cambiava anche il suo stato a schermo."
            },
            {
              "title": "Configurazione e stato live",
              "text": "In NgRx tenevo distinti i dati che descrivevano la linea e quelli che arrivavano dai macchinari. Le modalità di modifica e monitoraggio dipendevano dai permessi dell’utente."
            },
            {
              "title": "Analisi operativa",
              "text": "Per i report ho sviluppato grafici con sorgenti dati configurabili. Gli avvisi segnalavano i cambiamenti di stato durante il monitoraggio."
            }
          ],
          "value": "Se un operatore sposta un motore sul disegno, il motore reale continua a girare. Il collegamento al sensore deve rimanere valido anche mentre cambia la disposizione sullo schermo.",
          "scope": "Lo schema e la demo usano nodi e stati macchina simulati.",
          "diagram": "La libreria fornisce i tipi di macchinari. La linea configurabile li dispone; l’inspector associa i componenti ai nodi. Una variazione del segnale simulato modifica lo stato visualizzato."
        }
      }
    },
    {
      "id": "retail",
      "category": [
        "featured",
        "enterprise",
        "mobile"
      ],
      "tags": [
        "Angular",
        "Ionic",
        "Cordova",
        "Salesforce",
        "REST"
      ],
      "visual": "mobile",
      "en": {
        "label": "RETAIL / B2C & B2B",
        "title": "Carrefour mobile applications",
        "summary": "At checkout, a loyalty card has to work even when the phone loses signal. I made the barcode available offline and built the order tracking features used by store staff.",
        "role": "Mobile Application Engineer · September 2021 – March 2022",
        "challenge": "Decide which information should live on the device and which operations need a response from store systems.",
        "contribution": [
          "For online shopping, I connected native screens to web pages embedded in the app.",
          "A messaging bridge I built with Cordova let those pages communicate with the device.",
          "My work also covered permissions, location services and order tracking integrations."
        ],
        "architecture": "Angular 8, Ionic 4, Cordova, Salesforce and REST API integrations for iOS and Android.",
        "decisions": [
          "The barcode needs to remain available even if the phone cannot reach the server.",
          "Embedded web pages communicate with native code when they need device features."
        ],
        "detail": {
          "context": "A customer in the checkout queue needs the loyalty card immediately. A member of staff looking up an order on a handheld needs current data. Both may be dealing with poor reception.",
          "steps": [
            {
              "title": "Two operating contexts",
              "text": "I worked with two types of devices, customer phones for shopping and loyalty cards and store handhelds for orders."
            },
            {
              "title": "The native–web boundary",
              "text": "Shopping pages opened inside a WebView. The Cordova bridge exchanged messages with the native side of the app."
            },
            {
              "title": "Permission lifecycle",
              "text": "Camera and GPS access required handling denied permissions and the return from system settings. I tested how permissions behaved on iOS and Android."
            },
            {
              "title": "Offline behavior and service integration",
              "text": "The phone could display the barcode offline. For order tracking I integrated Salesforce REST services."
            }
          ],
          "value": "The decisive question at checkout was simple. If the phone loses signal right now, what still works? That is why the loyalty barcode had to be available on the device.",
          "scope": "The diagrams show how I connected native features and web content in the hybrid apps.",
          "diagram": "The figure traces the shared hybrid UI through the Cordova bridge into Android and iOS, separating shared application behavior from platform-specific permissions and hardware capabilities."
        },
        "storeNote": "These links open the current Carrefour Italia customer app. My work in 2021–2022 also covered internal apps for store staff."
      },
      "it": {
        "label": "RETAIL / B2C E B2B",
        "title": "Applicazioni mobile Carrefour",
        "summary": "Alla cassa, la carta fedeltà deve funzionare anche quando il telefono perde il segnale. Per Carrefour ho reso disponibile il codice a barre offline e sviluppato le funzioni che il personale usa per seguire gli ordini.",
        "role": "Ingegnere applicazioni mobile · settembre 2021 – marzo 2022",
        "challenge": "Decidere quali informazioni rendere disponibili sul dispositivo e quali richiedere ai sistemi del negozio.",
        "contribution": [
          "Per la spesa online ho collegato le schermate native alle pagine web integrate nell’app.",
          "Un canale di messaggistica che ho sviluppato con Cordova permetteva alle pagine di comunicare con il dispositivo.",
          "Seguivo anche la gestione dei permessi, la geolocalizzazione e l’integrazione con i servizi degli ordini."
        ],
        "architecture": "Angular 8, Ionic 4, Cordova, Salesforce e integrazioni REST API per iOS e Android.",
        "decisions": [
          "Il codice a barre deve essere disponibile anche quando il telefono non riesce a contattare il server.",
          "Le pagine web integrate comunicano con il codice nativo quando serve una funzione del dispositivo."
        ],
        "detail": {
          "context": "Una persona in fila alla cassa deve mostrare subito la carta. Un addetto che cerca un ordine sul palmare ha bisogno di dati aggiornati. La connessione in negozio può essere debole in entrambi i casi.",
          "steps": [
            {
              "title": "Due contesti operativi",
              "text": "Seguivo due tipi di dispositivi, gli smartphone dei clienti per la spesa e la carta fedeltà e i palmari del personale per gli ordini."
            },
            {
              "title": "Il confine nativo–web",
              "text": "Le pagine della spesa si aprivano nella WebView. Il collegamento con Cordova permetteva di scambiare messaggi con la parte nativa dell’app."
            },
            {
              "title": "Ciclo di vita dei permessi",
              "text": "Per fotocamera e GPS occorreva gestire anche un rifiuto del permesso e il ritorno dalle impostazioni. Ho verificato il comportamento su iOS e Android."
            },
            {
              "title": "Offline e integrazione dei servizi",
              "text": "Alla cassa il telefono poteva mostrare il codice a barre offline. Per gli ordini ho integrato i servizi REST di Salesforce."
            }
          ],
          "value": "La domanda utile alla cassa era molto concreta. Se il telefono perde la rete proprio adesso, quali funzioni restano disponibili? Da lì è nata la scelta di tenere il codice a barre sul dispositivo.",
          "scope": "I diagrammi illustrano il collegamento tra funzioni native e contenuti web nelle app ibride.",
          "diagram": "La figura segue la UI ibrida attraverso il bridge Cordova verso Android e iOS, distinguendo comportamento applicativo, permessi e funzionalità hardware."
        },
        "storeNote": "I link portano all’app Carrefour Italia per i clienti. Il mio lavoro risale al 2021–2022 e comprendeva anche le app interne per i punti vendita."
      },
      "stores": {
        "ios": "https://apps.apple.com/it/app/carrefour-italia/id1496016087",
        "android": "https://play.google.com/store/apps/details?id=it.carrefour.mycarrefour&hl=it"
      }
    },
    {
      "id": "leonardo",
      "category": [
        "featured",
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
        "summary": "Leonardo needed to adapt an existing platform, Bit2Win. My role combined technical leadership with team coordination.",
        "role": "Technical Lead · Scrum Master",
        "contribution": [
          "As Tech Lead I coordinated the changes needed to meet Leonardo’s requirements.",
          "As Scrum Master I helped the team plan and review its work."
        ],
        "brief": "The team worked on an existing platform with a React frontend, a Python backend and Docker infrastructure."
      },
      "it": {
        "label": "ENTERPRISE / CONSULENZA",
        "title": "Leonardo / Bit2Win",
        "summary": "Per Leonardo il punto di partenza era una piattaforma già in uso, Bit2Win. Il mio incarico univa guida tecnica e coordinamento del team.",
        "role": "Tech Lead · Scrum Master",
        "contribution": [
          "Come Tech Lead ho coordinato le modifiche necessarie per adattare la piattaforma ai requisiti di Leonardo.",
          "Da Scrum Master seguivo con il team la pianificazione e la revisione del lavoro."
        ],
        "brief": "Il team lavorava su una piattaforma esistente con frontend React, backend Python e infrastruttura Docker."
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
        "title": "OTO / Travel systems",
        "summary": "A passenger books a single trip. An agency may need to manage flights, transfers and vouchers for that same booking. At OTO I worked on both sides.",
        "role": "Senior Full Stack Developer · Team Lead · 2018–2021",
        "challenge": "Support customer-facing and agency-facing travel products with different operational needs.",
        "contribution": [
          "My work on Carnival Italia focused on the customer-facing frontend.",
          "For CostaExtra and Welcome Travel Group I maintained existing portals and added features.",
          "I started development of an internal system for organising the services in each itinerary."
        ],
        "architecture": "Angular, PHP and relational databases; project coordination, DevOps and code review.",
        "decisions": [
          "Maintain existing systems while introducing features.",
          "Model travel services and itineraries for agency operations."
        ],
        "detail": {
          "context": "A public site presents the trip to the traveller. An agency portal also needs to let staff work with the individual services. My role at OTO covered both needs.",
          "steps": [
            {
              "title": "Carnival Italy",
              "text": "I developed customer-facing pages for the Italian Carnival website."
            },
            {
              "title": "CostaExtra",
              "text": "New portal features had to fit the tasks that travel agents already performed every day."
            },
            {
              "title": "Welcome Travel Group",
              "text": "My consulting work through OTO covered portal maintenance and new features."
            },
            {
              "title": "Internal agency CMS",
              "text": "A flight, a bus transfer and a voucher need different information. The system I started building had to bring them together in one itinerary."
            },
            {
              "title": "Engineering and coordination",
              "text": "I coordinated the team and code reviews. Development covered AngularJS, Angular 9, PHP middleware, MySQL and MariaDB."
            }
          ],
          "value": "An itinerary is easier to model from the perspective of the person building it. Each service in a booking carries its own information.",
          "scope": "I worked on the early stages of the agency system. The public Carnival site may have changed since then.",
          "diagram": "The diagram distinguishes public and partner interfaces from the agency workflow, then illustrates a trip assembled from vouchers, flights, transfers and stays."
        }
      },
      "it": {
        "label": "ENTERPRISE / TURISMO",
        "title": "OTO / Sistemi per il turismo",
        "summary": "Per chi prenota, una crociera è un viaggio solo. Per un’agenzia può includere voli, trasferimenti e voucher. In OTO ho lavorato sia ai siti per i viaggiatori sia agli strumenti per le agenzie.",
        "role": "Senior Full Stack Developer · Team Lead · 2018–2021",
        "challenge": "Supportare prodotti per clienti e agenzie con esigenze operative differenti.",
        "contribution": [
          "Il frontend di Carnival Italia era la parte del mio lavoro rivolta ai viaggiatori.",
          "Per CostaExtra e Welcome Travel Group seguivo la manutenzione e lo sviluppo di nuove funzioni.",
          "Ho avviato lo sviluppo di un gestionale interno per organizzare i servizi di ciascun itinerario."
        ],
        "architecture": "Angular, PHP e database relazionali; coordinamento, DevOps e code review.",
        "decisions": [
          "Mantenere sistemi esistenti introducendo funzionalità.",
          "Modellare servizi e itinerari per le agenzie."
        ],
        "detail": {
          "context": "Un sito pubblico presenta il viaggio al cliente. Il portale di un’agenzia deve anche consentire a chi lo organizza di lavorare sui singoli servizi. Il mio lavoro in OTO copriva entrambe le esigenze.",
          "steps": [
            {
              "title": "Carnival Italia",
              "text": "Per il sito italiano di Carnival seguivo lo sviluppo delle pagine rivolte ai viaggiatori."
            },
            {
              "title": "CostaExtra",
              "text": "Le nuove funzioni del portale dovevano inserirsi nelle operazioni che le agenzie svolgevano già ogni giorno."
            },
            {
              "title": "Welcome Travel Group",
              "text": "La manutenzione del portale e lo sviluppo di nuove funzioni facevano parte della consulenza svolta tramite OTO."
            },
            {
              "title": "Gestionale interno per agenzie",
              "text": "Un volo, un trasferimento in bus e un voucher richiedono dati diversi. Il gestionale che ho iniziato a sviluppare doveva riunirli nello stesso itinerario."
            },
            {
              "title": "Ingegneria e coordinamento",
              "text": "Coordinavo il team e le revisioni del codice. Lo sviluppo comprendeva AngularJS e Angular 9, middleware PHP e database MySQL e MariaDB."
            }
          ],
          "value": "Per modellare un itinerario conviene partire da ciò che serve a chi lo compone. Una prenotazione può includere più servizi e ciascuno porta con sé informazioni diverse.",
          "scope": "Il mio contributo al gestionale riguarda la fase iniziale. Il sito pubblico di Carnival può essere cambiato da allora.",
          "diagram": "Il diagramma distingue interfacce pubbliche e per i partner dal flusso gestionale, illustrando un viaggio composto da voucher, voli, trasferimenti e soggiorni."
        }
      },
      "url": "https://www.crocierecarnival.it/"
    },
    {
      "id": "myca",
      "category": [
        "featured",
        "freelance"
      ],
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
      "visual": "infrastructure",
      "en": {
        "label": "STARTUP / SYSTEM ENGINEERING",
        "title": "MYCA / Running an agency’s infrastructure",
        "summary": "What does it take to run your own sites, applications and email? As CTO of MYCA I was responsible for the code and the server it ran on. Later I put that experience to use on my own VPS.",
        "role": "CTO · Project Manager · Team Lead · Full stack · DevOps",
        "challenge": "Keep web and mail services running on a limited budget while retaining control over releases and maintenance.",
        "contribution": [
          "I configured the Debian server from the shell, including users, SSH access and the firewall.",
          "My application work covered full-stack development, team coordination and releases.",
          "I also ran the agency’s email service, from mailboxes to message signing."
        ],
        "architecture": "At MYCA I used Angular SSR, custom Strapi APIs, MongoDB and Git hooks. On my own VPS, NGINX also serves PHP applications through PHP-FPM, with MariaDB for WordPress and WooCommerce. AUTOCaT and its dedicated Strapi backend run there too.",
        "decisions": [
          "Running Debian myself gave me control over costs and a way to learn how the services interacted.",
          "NGINX handled domains. PM2 and systemd managed application processes.",
          "Separating delivery, mailbox access and message signing made it easier to trace a fault."
        ],
        "detail": {
          "context": "I wanted to be able to trace a request from a domain name to the process serving it. I configured the server from the command line and took responsibility for both the application code and its operation after release.",
          "steps": [
            {
              "title": "Linux foundation and access",
              "text": "From the Debian shell I configured SSH access, users, groups, permissions and application directories. I also used UFW and Fail2ban."
            },
            {
              "title": "Virtual hosts, routing and HTTPS",
              "text": "Each domain had a virtual host. NGINX served static files or forwarded requests to Node.js. I also managed TLS certificates and HTTPS redirects."
            },
            {
              "title": "PHP and e-commerce runtime",
              "text": "On my own VPS I connected NGINX to PHP-FPM and MariaDB to run WordPress and WooCommerce."
            },
            {
              "title": "JavaScript applications and process lifecycle",
              "text": "MYCA used server-rendered Angular, custom Strapi APIs and MongoDB. PM2 managed Node.js processes and systemd handled startup."
            },
            {
              "title": "Mail infrastructure and domain identity",
              "text": "At MYCA each mailbox belonged to a Linux user. Postfix handled delivery, Dovecot provided mailbox access and OpenDKIM signed outgoing messages."
            },
            {
              "title": "Deployment and troubleshooting",
              "text": "I used the shell and Git hooks for releases. When an application stopped responding, I traced requests through server and service logs."
            },
            {
              "title": "Reproduction on an independent VPS",
              "text": "My Debian VPS on OVHcloud hosts websites, an online shop and JavaScript applications including AUTOCaT and its Strapi backend."
            }
          ],
          "value": "Today I’d compare a VPS with managed services, including AWS. I’d count the time spent on updates, diagnostics and maintenance alongside the hosting bill, evaluating email and application hosting separately.",
          "scope": "The diagram combines two distinct environments, MYCA’s server and my personal OVHcloud VPS.",
          "diagram": "Follow web traffic through NGINX to Angular, Strapi or WordPress. Postfix, Dovecot and OpenDKIM handle email separately."
        }
      },
      "it": {
        "label": "STARTUP / INGEGNERIA DEI SISTEMI",
        "title": "MYCA / L’infrastruttura di un’agenzia",
        "summary": "Quanto lavoro richiede gestire in proprio siti, applicazioni e posta? Come CTO di MYCA me ne occupavo dal codice fino al server. In seguito ho ripreso quel lavoro sulla mia VPS personale.",
        "role": "CTO · Project Manager · Team Lead · Full stack · DevOps",
        "challenge": "Far convivere servizi web e posta con un budget limitato, mantenendo il controllo sui rilasci e sulla manutenzione.",
        "contribution": [
          "La configurazione del server Debian partiva dalla shell, con utenti, accessi SSH e firewall.",
          "Per le applicazioni seguivo lo sviluppo full stack, il coordinamento del team e i rilasci.",
          "Anche la posta dell’agenzia era sotto la mia responsabilità, dalle caselle alla firma dei messaggi."
        ],
        "architecture": "Per MYCA ho usato Angular SSR, API Strapi personalizzate, MongoDB e Git hook. Sulla mia VPS, NGINX serve anche applicazioni PHP tramite PHP-FPM e MariaDB per WordPress e WooCommerce. Qui girano anche AUTOCaT e il suo backend Strapi dedicato.",
        "decisions": [
          "Gestire Debian in autonomia mi permetteva di controllare i costi e capire come interagivano i servizi.",
          "NGINX gestiva i domini. PM2 e systemd si occupavano dei processi applicativi.",
          "Tenere separati consegna, accesso alle caselle e firma della posta aiutava a individuare l’origine di un problema."
        ],
        "detail": {
          "context": "Dovevo poter seguire una richiesta dal dominio fino al processo che la serviva. Ho configurato il server da riga di comando e mi sono occupato sia del codice sia di quello che succedeva dopo il rilascio.",
          "steps": [
            {
              "title": "Fondamenti Linux e accessi",
              "text": "Da shell ho configurato accessi SSH, utenti, gruppi, permessi e directory applicative su Debian. Per la gestione degli accessi usavo anche UFW e Fail2ban."
            },
            {
              "title": "Virtual host, instradamento e HTTPS",
              "text": "Ogni dominio aveva un virtual host. NGINX serviva i file statici o inoltrava le richieste a Node.js. Gestivo anche i certificati TLS e i reindirizzamenti verso HTTPS."
            },
            {
              "title": "Runtime PHP ed e-commerce",
              "text": "Sulla mia VPS ho collegato NGINX a PHP-FPM e MariaDB per eseguire WordPress e WooCommerce."
            },
            {
              "title": "Applicazioni JavaScript e ciclo di vita dei processi",
              "text": "Per MYCA usavo Angular con rendering lato server, API personalizzate in Strapi e MongoDB. PM2 gestiva i processi Node.js e systemd il loro avvio."
            },
            {
              "title": "Infrastruttura email e identità del dominio",
              "text": "In MYCA le caselle erano associate agli utenti Linux. Postfix gestiva la consegna, Dovecot l’accesso e OpenDKIM la firma dei messaggi."
            },
            {
              "title": "Deployment e troubleshooting",
              "text": "Per i rilasci usavo la shell e i Git hook. Quando un’applicazione non rispondeva, seguivo la richiesta nei log del server e dei singoli servizi."
            },
            {
              "title": "Replica su una VPS indipendente",
              "text": "Sulla mia VPS Debian in OVHcloud convivono siti, un negozio online e applicazioni JavaScript, tra cui AUTOCaT con il suo backend Strapi."
            }
          ],
          "value": "Oggi confronterei il costo di una VPS con quello dei servizi gestiti, anche su AWS. Nel conto metterei le ore dedicate ad aggiornamenti, diagnosi e manutenzione, valutando separatamente la posta e le applicazioni.",
          "scope": "Il diagramma riunisce due ambienti distinti, quello di MYCA e la mia VPS personale su OVHcloud.",
          "diagram": "Segui le richieste web da NGINX ad Angular, Strapi o WordPress. Postfix, Dovecot e OpenDKIM gestiscono la posta su un percorso separato."
        }
      }
    },
    {
      "id": "fpga",
      "category": [
        "research",
        "personal",
        "academic"
      ],
      "tags": [
        "FPGA",
        "ZedBoard",
        "Zynq-7000",
        "Partial reconfiguration",
        "IoT"
      ],
      "visual": "hardware",
      "en": {
        "label": "Energies / 2018",
        "title": "When does reconfiguring an FPGA save energy?",
        "summary": "Replacing an idle video filter with an empty module saves power. Reconfiguring the chip costs energy too. I measured both effects to find out how long the filter had to stay idle.",
        "role": "Experimental research · Co-author",
        "challenge": "Estimate the break-even time for partial reconfiguration and distinguish that saving from the benefit of moving work from a processor to dedicated hardware.",
        "contribution": [
          "I built the experiment on a ZedBoard and ran three video filters in both software and hardware.",
          "The power measurements let me estimate the minimum idle time needed to recover the energy cost of reconfiguration."
        ],
        "architecture": "The Zynq-7000 combines an ARM processor and programmable logic. Only the image filter occupies the reconfigurable region. The surrounding video pipeline stays in place.",
        "decisions": [
          "The same board ran three filters, posterisation, Sobel edge detection and FAST corner detection.",
          "The first comparison is between software and hardware. The second isolates the cost of reconfiguration relative to static hardware."
        ],
        "detail": {
          "context": "When a filter stops processing frames, its circuitry still occupies part of the FPGA. What if we could temporarily replace just that region while leaving the rest of the design in place?",
          "diagram": "The highlighted part of the chip can hold a video filter or an empty module. The grid illustrates the principle of partial reconfiguration.",
          "steps": [
            {
              "title": "Compare the same operation",
              "text": "For each filter I compared processing time and power draw on the processor and in programmable logic."
            },
            {
              "title": "Measure the cost of switching",
              "text": "Measurements covered filtering, idle periods and reconfiguration. Each point on the power curves is the average of 15 runs."
            },
            {
              "title": "Find the break-even point",
              "text": "The variable is the length of the idle period. Reconfiguration pays off once the energy saved during that interval exceeds the cost of switching configurations."
            }
          ],
          "value": "For posterisation, hardware filtering used 96.6% less energy than the software implementation in this experiment. In the separate comparison with static hardware, the model estimated a net gain for idle periods longer than 0.663 ms.",
          "scope": "These results apply to the experimental setup described in our jointly published study in Energies, 11(4), 739 (2018). See Table 2 and Equation 13."
        }
      },
      "it": {
        "label": "Energies / 2018",
        "title": "Quando conviene riconfigurare una FPGA?",
        "summary": "Sostituire un filtro video inattivo con un modulo vuoto riduce la potenza assorbita. Anche la riconfigurazione consuma energia. Ho misurato i due effetti per capire quanto dovesse durare la pausa.",
        "role": "Ricerca sperimentale · Coautore",
        "challenge": "Calcolare quanto deve durare l’inattività perché la riconfigurazione convenga e distinguere questo vantaggio da quello di eseguire il filtro su hardware dedicato.",
        "contribution": [
          "Su ZedBoard ho realizzato il sistema sperimentale e provato tre filtri video sia in software sia in hardware.",
          "Dalle misure di potenza ho ricavato la durata minima della pausa necessaria per recuperare il costo della riconfigurazione."
        ],
        "architecture": "Lo Zynq-7000 riunisce un processore ARM e una parte di logica programmabile. Solo il filtro occupa la regione riconfigurabile. Il resto della catena di elaborazione rimane al suo posto.",
        "decisions": [
          "La stessa piattaforma eseguiva tre filtri, la posterizzazione, il rilevamento dei contorni con Sobel e quello degli angoli con FAST.",
          "Il primo confronto riguarda software e hardware. Il secondo isola il costo della riconfigurazione rispetto all’hardware statico."
        ],
        "detail": {
          "context": "Quando il filtro smette di elaborare fotogrammi, il suo circuito occupa ancora parte della FPGA. Cosa succede se si sostituisce temporaneamente solo quella porzione lasciando intatto il resto del progetto?",
          "diagram": "La regione evidenziata può ospitare il filtro o un modulo vuoto. La griglia illustra il principio della riconfigurazione parziale.",
          "steps": [
            {
              "title": "Confrontare la stessa operazione",
              "text": "Per ogni filtro ho confrontato il tempo di elaborazione e la potenza assorbita sul processore e sulla logica programmabile."
            },
            {
              "title": "Misurare il costo del passaggio",
              "text": "Le misure coprivano filtraggio, pause e riconfigurazione. Ogni punto delle curve di potenza rappresenta la media di 15 ripetizioni."
            },
            {
              "title": "Trovare il punto di pareggio",
              "text": "La variabile è la durata della pausa. La riconfigurazione conviene quando l’energia risparmiata durante l’inattività supera quella spesa per cambiare configurazione."
            }
          ],
          "value": "Nel test di posterizzazione il filtro hardware ha consumato il 96,6% di energia in meno della versione software. Nel confronto separato con l’hardware statico, il modello ha stimato un vantaggio per pause superiori a 0,663 ms.",
          "scope": "I risultati valgono per la configurazione sperimentale dello studio che abbiamo pubblicato su Energies, 11(4), 739 (2018). Vedi tabella 2 ed equazione 13."
        }
      },
      "url": "https://doi.org/10.3390/en11040739"
    },
    {
      "id": "energy",
      "category": [
        "research",
        "academic",
        "personal"
      ],
      "tags": [
        "MATLAB",
        "Simulink",
        "C",
        "MultiF24",
        "Embedded systems",
        "Load shedding",
        "IoT"
      ],
      "visual": "energy",
      "en": {
        "label": "University project / Embedded control",
        "title": "Which appliance should switch off first?",
        "summary": "When the model house exceeded its power limit, LEDs on paper appliances switched off. Their order depended on the priorities set in the model.",
        "role": "Embedded software · University prototype",
        "challenge": "Keep demand within a power limit while respecting the priorities assigned to the appliances.",
        "contribution": [
          "I wrote the control software on top of the MultiF24’s existing firmware, adapting C code generated from my MATLAB and Simulink model.",
          "The LEDs on the model I built made each decision by the controller visible."
        ],
        "architecture": "The MultiF24 board already had its base firmware. I wrote the application logic that evaluates demand and switches loads according to priority.",
        "decisions": [
          "The simulation gave me a prediction to check against the behaviour of the board.",
          "An LED for each load made the effect of a priority change visible."
        ],
        "detail": {
          "context": "The interesting part was taking a rule from a simulation and watching it switch a light on the model. Two appliances could draw the same power but have very different priorities.",
          "diagram": "The controller compares a power limit with demand. Orange marks indicate intervention, and each outlet reports modeled connected power.",
          "steps": [
            {
              "title": "Model the load",
              "text": "The Simulink model adds up the demand from each appliance and compares it with the power limit."
            },
            {
              "title": "Run the controller",
              "text": "The MultiF24 already had base firmware. I adapted the generated C code to run the controller on the board."
            },
            {
              "title": "Watch the lights",
              "text": "LEDs on the paper appliances let me compare the board’s decisions with the simulation’s predictions."
            }
          ],
          "value": "A power reading tells you how much the system draws. To decide what to switch off, the controller also needs to know which appliances matter most.",
          "scope": "The browser demo recreates the decision rule with sample data. The original prototype ran on a physical board."
        }
      },
      "it": {
        "label": "Università / Sistemi embedded",
        "title": "Quale elettrodomestico spegnere per primo?",
        "summary": "Quando la casa in miniatura superava il limite di potenza, sugli elettrodomestici di carta si spegnevano i LED. L’ordine dipendeva dalle priorità impostate nel modello.",
        "role": "Sviluppo software embedded · Prototipo universitario",
        "challenge": "Mantenere la potenza richiesta entro un limite rispettando le priorità assegnate agli elettrodomestici.",
        "contribution": [
          "Sulla MultiF24 era già presente il firmware di base. Ho scritto tutto il software di controllo, dal modello in MATLAB e Simulink all’adattamento del codice C generato.",
          "Sul plastico che ho costruito, i LED rendevano visibile ogni decisione del controllore."
        ],
        "architecture": "La scheda MultiF24 disponeva già del firmware di base. Ho scritto il software applicativo che valuta la potenza richiesta e gestisce i carichi secondo le priorità.",
        "decisions": [
          "La simulazione forniva una previsione da confrontare con il comportamento della scheda.",
          "Un LED per ogni carico rendeva visibile l’effetto di un cambio di priorità."
        ],
        "detail": {
          "context": "La parte più interessante era passare da una regola in una simulazione a una luce che si spegneva sul plastico. A parità di potenza, due elettrodomestici potevano avere priorità molto diverse.",
          "diagram": "Il controller confronta il limite di potenza con la domanda. I segni arancioni indicano l’intervento e ogni presa mostra la potenza connessa nel modello.",
          "steps": [
            {
              "title": "Modellare i carichi",
              "text": "In Simulink il modello somma le potenze richieste dagli apparecchi e confronta il totale con la soglia impostata."
            },
            {
              "title": "Eseguire il controllo sulla scheda",
              "text": "La MultiF24 aveva già un firmware di base. Per eseguire la logica di controllo sulla scheda ho adattato il codice C generato dal modello."
            },
            {
              "title": "Osservare le luci",
              "text": "I LED sugli elettrodomestici di carta mi permettevano di confrontare le decisioni della scheda con quelle previste dalla simulazione."
            }
          ],
          "value": "La misura della potenza dice quanto assorbe il sistema. Per scegliere cosa spegnere serve anche sapere quali apparecchi hanno la precedenza.",
          "scope": "La demo nel browser riproduce la logica di controllo con dati di esempio. Il prototipo originale funzionava su una scheda fisica."
        }
      }
    },
    {
      "id": "health",
      "category": [
        "freelance",
        "mobile"
      ],
      "tags": [
        "Angular",
        "Ionic",
        "Capacitor",
        "NgRx",
        "WebSocket",
        "NestJS",
        "MySQL",
        "MongoDB",
        "Tailwind CSS"
      ],
      "visual": "health",
      "en": {
        "label": "FREELANCE / HEALTHCARE",
        "title": "Neoped / Neostar · Paediatric care",
        "summary": "In 2022–2023 Neostar was the app doctors and patients used for messages, appointments and prescriptions. Neoped was the clinic’s web dashboard.",
        "role": "Mobile Application Engineer · September 2022 – June 2023",
        "challenge": "Support distinct clinical workflows, real-time communication and a white-label mobile experience.",
        "contribution": [
          "I led mobile development and contributed to the web platform’s frontend architecture.",
          "My work on the app covered chat with attachments, scheduling, prescriptions and notifications.",
          "To support multiple clients I customised Ionic components through Shadow DOM and prepared builds with different themes."
        ],
        "architecture": "Angular, Ionic, Capacitor, NgRx and Tailwind CSS. All API traffic used WebSocket. The backend used NestJS microservices, Redis, MySQL and MongoDB.",
        "decisions": [
          "Clinical workflows are separated with role-based views and multi-build white-label theming.",
          "Chat, appointments, prescriptions and notifications use a WebSocket API for real-time communication.",
          "Ionic components were customized with Shadow DOM techniques."
        ],
        "detail": {
          "context": "A prescription, a message and an appointment involve the same people but have different timing and access rules. The app needed to reflect those differences for doctors and patients.",
          "steps": [
            {
              "title": "Clinical workflows",
              "text": "Doctors and patients could exchange messages and attachments. The calendar accounted for availability and notifications covered updates and appointments."
            },
            {
              "title": "Real-time communication",
              "text": "The APIs used WebSocket, including for chat. I managed the Angular application’s state with NgRx."
            },
            {
              "title": "White-label builds",
              "text": "Each customer build carried its own theme. The user’s role determined which screens and actions were available."
            },
            {
              "title": "Cross-platform delivery",
              "text": "I customised the internals of Ionic components through Shadow DOM for use on both iOS and Android."
            }
          ],
          "value": "Branding and permissions are independent. A doctor and a patient can see the same clinic logo and have access to different functions.",
          "scope": "The diagram illustrates application roles and message flows using fictional examples.",
          "diagram": "The figure represents the clinic–patient relationship, with messaging, scheduling and prescription workflows connected by the application layer."
        }
      },
      "it": {
        "label": "FREELANCE / SANITÀ",
        "title": "Neoped / Neostar · Pediatria",
        "summary": "Tra il 2022 e il 2023 Neostar era l’app per medici e pazienti, con messaggi, appuntamenti e prescrizioni. Neoped era il gestionale web della clinica.",
        "role": "Ingegnere applicazioni mobile · settembre 2022 – giugno 2023",
        "challenge": "Supportare flussi clinici distinti, comunicazione in tempo reale e un'esperienza mobile white-label.",
        "contribution": [
          "Ho guidato lo sviluppo mobile e contribuito all’architettura frontend della piattaforma web.",
          "Il lavoro sull’app comprendeva chat con allegati, agenda, prescrizioni e notifiche.",
          "Per adattare l’app a più clienti ho personalizzato i componenti Ionic tramite Shadow DOM e preparato build con temi diversi."
        ],
        "architecture": "Angular, Ionic, Capacitor, NgRx e Tailwind CSS. Tutte le chiamate API passavano da WebSocket. Il backend usava microservizi NestJS, Redis, MySQL e MongoDB.",
        "decisions": [
          "I flussi clinici sono separati con viste per ruolo e theming white-label multi-build.",
          "Chat, appuntamenti, prescrizioni e notifiche usano un’API WebSocket per la comunicazione in tempo reale.",
          "I componenti Ionic sono stati personalizzati con tecniche Shadow DOM."
        ],
        "detail": {
          "context": "Una prescrizione, un messaggio e un appuntamento coinvolgono le stesse persone, ma hanno tempi e regole di accesso diversi. L’app doveva rispettare queste differenze per medici e pazienti.",
          "steps": [
            {
              "title": "Flussi clinici",
              "text": "Medici e pazienti potevano scambiarsi messaggi e allegati. L’agenda teneva conto delle disponibilità e le notifiche segnalavano aggiornamenti e appuntamenti."
            },
            {
              "title": "Comunicazione in tempo reale",
              "text": "Le API usavano WebSocket anche per la chat. Con NgRx gestivo lo stato dell’applicazione Angular."
            },
            {
              "title": "Build white-label",
              "text": "Le build dedicate ai clienti cambiavano il tema grafico. Il ruolo della persona determinava invece quali viste e azioni fossero disponibili."
            },
            {
              "title": "Sviluppo cross-platform",
              "text": "Per riutilizzare i componenti Ionic su iOS e Android ho personalizzato l’aspetto degli elementi interni tramite Shadow DOM."
            }
          ],
          "value": "Il marchio della clinica e i permessi di chi usa l’app sono due scelte indipendenti. Un medico e un paziente possono vedere lo stesso logo e avere accesso a funzioni diverse.",
          "scope": "Lo schema illustra i ruoli e i flussi di comunicazione senza dati dei pazienti.",
          "diagram": "La figura rappresenta la relazione clinica–paziente, con messaggistica, appuntamenti e prescrizioni collegati attraverso il livello applicativo."
        }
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
        "title": "Reply / UniCredit risk management",
        "summary": "UniCredit risk management software was my first full-stack project at Reply.",
        "role": "Full Stack Developer · 2017–2018",
        "contribution": [
          "I built interfaces in Angular 2, HTML5 and CSS3 and worked on Java EE, Spring and Spring Boot services."
        ],
        "brief": "The application used UniCredit’s XFrame and XFrame2 frameworks, Oracle Database and the WebSphere application server."
      },
      "it": {
        "label": "ENTERPRISE / BANCARIO",
        "title": "Reply / Gestione del rischio per UniCredit",
        "summary": "Il software per la gestione del rischio di UniCredit è stato il mio primo progetto full stack in Reply.",
        "role": "Full Stack Developer · 2017–2018",
        "contribution": [
          "Sul frontend sviluppavo interfacce con Angular 2, HTML5 e CSS3. Sul server lavoravo con Java EE, Spring e Spring Boot."
        ],
        "brief": "L’applicazione utilizzava i framework proprietari XFrame e XFrame2, Oracle Database e il server applicativo WebSphere."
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
        "Push notifications",
        "Angular",
        "React",
        "NgRx",
        "Tailwind CSS"
      ],
      "visual": "health",
      "en": {
        "label": "FREELANCE / DIGITAL HEALTH",
        "title": "Meedox / Medication reminders",
        "summary": "How many tablets are left in the medicine cabinet? When is the next dose due? I built the Meedox screens for checking supplies and following a treatment schedule on a phone.",
        "role": "Mobile & Frontend Developer",
        "contribution": [
          "I built the medicine cabinet and treatment screens in Ionic and used Capacitor to connect reminders to the phone’s native push notifications.",
          "My web and mobile frontend work used Angular and React, with NgRx and Redux for state management and Tailwind CSS for styling."
        ],
        "brief": "Caregivers can switch to a family member’s profile, find a document in their history and review the day’s treatment schedule. The medicine cabinet shows supplies on hand. The calendar lists medicines and scheduled times.",
        "storeNote": "Google Play shows the current app. This case describes my work on an earlier version."
      },
      "it": {
        "label": "FREELANCE / SANITÀ DIGITALE",
        "title": "Meedox / Farmaci e promemoria",
        "summary": "Quante compresse restano nell’armadietto? Quando è prevista la prossima dose? Per Meedox ho sviluppato le schermate che permettono di controllare le scorte e seguire le terapie dal telefono.",
        "role": "Sviluppatore mobile e frontend",
        "contribution": [
          "Le schermate dell’armadietto e delle terapie erano realizzate in Ionic. Con Capacitor ho collegato i promemoria alle notifiche push del telefono.",
          "Sul frontend web e mobile lavoravo con Angular e React. Per lo stato delle interfacce usavo NgRx e Redux, per lo stile Tailwind CSS."
        ],
        "brief": "Chi si prende cura di un familiare può consultare il suo profilo, ritrovare un documento nello storico e controllare le terapie del giorno. L’armadietto mostra le scorte disponibili. Il calendario riunisce i farmaci e gli orari delle assunzioni.",
        "storeNote": "Google Play mostra l’app attuale. Il mio contributo riguarda una versione precedente."
      },
      "stores": {
        "android": "https://play.google.com/store/apps/details?id=com.meedox.caregivers&hl=it"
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
        "api.video",
        "bunny.net",
        "Vite",
        "Laravel",
        "MySQL"
      ],
      "visual": "video",
      "en": {
        "label": "FREELANCE / MEDIA",
        "title": "RTM Play",
        "summary": "Radio Trasmissioni Modica broadcasts live and on demand. I led the RTM Play team and developed the web and mobile clients.",
        "role": "Project Manager · Team Lead · Web & Mobile Developer",
        "contribution": [
          "I built the client with Vue, Vite, Ionic 6 and Capacitor.",
          "For streaming, I worked with the api.video SDK and bunny.net alongside a Laravel 9 and MySQL backend."
        ],
        "brief": "Viewers can tune in to the live broadcast or pick an event, interview or programme to watch on demand."
      },
      "it": {
        "label": "FREELANCE / MEDIA",
        "title": "RTM Play",
        "summary": "Le dirette e le repliche di Radio Trasmissioni Modica si possono seguire dal web e dal telefono. Per RTM Play ho coordinato il team e sviluppato entrambe le versioni.",
        "role": "Project Manager · Team Lead · Sviluppatore web e mobile",
        "contribution": [
          "Il client che ho sviluppato usava Vue, Vite, Ionic 6 e Capacitor.",
          "Per integrare lo streaming ho lavorato con l’SDK di api.video e con bunny.net. Il backend usava Laravel 9 e MySQL."
        ],
        "brief": "Chi apre l’app può seguire la diretta oppure scegliere un evento, un’intervista o una trasmissione da rivedere."
      },
      "stores": {
        "ios": "https://apps.apple.com/it/app/rtm-play/id6479198606",
        "android": "https://play.google.com/store/apps/details?id=com.brandificio.rtmplay"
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
        "Drupal API",
        "Apple Pay",
        "Google Pay",
        "Vite",
        "Laravel",
        "MySQL"
      ],
      "visual": "mobile",
      "en": {
        "label": "FREELANCE / PROFESSIONAL EDUCATION",
        "title": "Psicologia.io",
        "summary": "I led the mobile team for Psicologia.io. The app let psychologists attend seminars and replay recorded lessons on their phones.",
        "role": "Project Manager · Team Lead · Mobile Developer",
        "contribution": [
          "I managed the project and developed the client with Vue, Vite, Ionic 6 and Capacitor.",
          "I integrated the Drupal API for content and Apple Pay and Google Pay for payments. The backend used Laravel 9 and MySQL."
        ],
        "brief": "The app had to bring together content from Drupal and two different payment services, one for each mobile platform."
      },
      "it": {
        "label": "FREELANCE / FORMAZIONE PROFESSIONALE",
        "title": "Psicologia.io",
        "summary": "Per Psicologia.io guidavo il team mobile. L’app permetteva agli psicologi di seguire seminari e rivedere lezioni registrate dal telefono.",
        "role": "Project Manager · Team Lead · Sviluppatore mobile",
        "contribution": [
          "Alla gestione del progetto affiancavo lo sviluppo del client con Vue, Vite, Ionic 6 e Capacitor.",
          "Per i contenuti ho integrato le API di Drupal, per i pagamenti Apple Pay e Google Pay. Il backend usava Laravel 9 e MySQL."
        ],
        "brief": "L’app doveva riunire i contenuti di Drupal e due servizi di pagamento diversi, uno per ciascuna piattaforma mobile."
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
        "summary": "In 2020 the Centro Attività Motoria Integrata worked on digitising its services.",
        "role": "Technical Director · April – December 2020",
        "contribution": [
          "As technical director I was responsible for the project’s technology decisions."
        ],
        "brief": "C.A.M.I. a.s.d. brings together physical activity and health services."
      },
      "it": {
        "label": "CONSULENZA / SALUTE E FITNESS",
        "title": "C.A.M.I.",
        "summary": "Nel 2020 il Centro Attività Motoria Integrata ha avviato un progetto per digitalizzare i propri servizi.",
        "role": "Direttore tecnico · aprile – dicembre 2020",
        "contribution": [
          "Come direttore tecnico ero il referente per le scelte tecnologiche del progetto."
        ],
        "brief": "C.A.M.I. a.s.d. riunisce attività dedicate al movimento e alla salute."
      }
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
        "summary": "What can Linux tell you about the hardware it runs on? MetalLens is my desktop prototype for exploring that inventory.",
        "role": "Independent project · Prototype",
        "challenge": "Explore hardware information independently of a conventional installed operating system.",
        "contribution": [
          "I built the Linux inventory component in Rust and connected it to the React interface through Tauri."
        ],
        "architecture": "Rust, Tauri and React; Linux-oriented hardware access.",
        "decisions": [
          "Separate hardware access from the interface.",
          "A bootable product is an intended direction, not a released feature."
        ],
        "detail": {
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
          "value": "Keeping data collection separate from display lets me work on the interface with simulated data. The prototype reads actual hardware on Linux.",
          "scope": "The project is private and experimental; the repository and internal implementation are not published here.",
          "diagram": "The visual shows hardware and system interfaces feeding a local inventory layer and desktop UI."
        }
      },
      "it": {
        "label": "INDIPENDENTE / PROTOTIPO",
        "title": "MetalLens",
        "summary": "Quali informazioni sull’hardware si possono ricavare direttamente da Linux? MetalLens è il mio prototipo desktop per esplorarle.",
        "role": "Progetto indipendente · Prototipo",
        "challenge": "Esplorare le informazioni hardware indipendentemente da un sistema operativo convenzionale installato.",
        "contribution": [
          "Con Rust ho realizzato la parte che raccoglie i dati su Linux. Tauri la collega all’interfaccia React."
        ],
        "architecture": "Rust, Tauri e React; accesso hardware orientato a Linux.",
        "decisions": [
          "Separare accesso hardware e interfaccia.",
          "Il prodotto avviabile è un obiettivo, non una funzionalità rilasciata."
        ],
        "detail": {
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
          "value": "Separare la raccolta dei dati dalla loro visualizzazione mi permette di lavorare sull’interfaccia anche con dati simulati. Nel prototipo la lettura effettiva dell’hardware avviene su Linux.",
          "scope": "Il progetto è privato e sperimentale; repository e implementazione interna non sono pubblicati qui.",
          "diagram": "La figura mostra hardware e interfacce di sistema che alimentano un livello di inventario locale e la UI desktop."
        }
      }
    },
    {
      "id": "autocat",
      "category": [
        "independent"
      ],
      "tags": [
        "Angular",
        "Node.js",
        "Python",
        "FFmpeg",
        "MySQL",
        "OVHcloud"
      ],
      "visual": "video",
      "url": "https://autocat.video",
      "en": {
        "label": "PERSONAL PROJECT / VIDEO",
        "title": "AUTOCaT",
        "summary": "A scene change can mark a useful place to cut a video. My app uses FFmpeg to detect those points and split the footage into clips.",
        "role": "Creator · January 2023",
        "challenge": "Automate the repetitive task of splitting a video into segments using scene-change detection.",
        "contribution": [
          "I built the project in my spare time, including the Angular frontend, two generations of the backend and the Debian hosting environment."
        ],
        "architecture": "Angular 15, FFmpeg, MySQL and Python or Node.js backend depending on version. AUTOCaT and its dedicated Strapi backend run on my self-managed Debian VPS at OVHcloud.",
        "decisions": [
          "Cuts follow scene-change detection, in place of splitting the video by hand.",
          "The backend was first Python and Tornado, then Node.js, Express and Strapi.",
          "Processing runs through FFmpeg and MySQL, on a server with Debian, NGINX, PM2 and Git hooks."
        ],
        "detail": {
          "context": "This spare-time project started with a practical question. How much editing can software handle when the video itself provides clues about scene changes?",
          "steps": [
            {
              "title": "Processing pipeline",
              "text": "FFmpeg detects scene changes. The application uses those points to split the video."
            },
            {
              "title": "Backend evolution",
              "text": "The first version used Python and Tornado. For the second I moved to Node.js, Express and Strapi."
            },
            {
              "title": "Deployment",
              "text": "The Angular 15 frontend and Strapi backend run on my Debian VPS with NGINX, PM2 and Git hooks."
            }
          ],
          "value": "A scene change suggests a cut. Deciding where a meaningful sequence begins and ends is still an editorial choice.",
          "scope": "The two backend stacks represent successive versions of the same application.",
          "diagram": "The frame strip represents sequential input; candidate transitions correspond to cut positions along the timeline."
        }
      },
      "it": {
        "label": "PROGETTO PERSONALE / VIDEO",
        "title": "AUTOCaT",
        "summary": "Un cambio di scena può indicare dove tagliare un video. In AUTOCaT uso FFmpeg per individuare questi punti e dividere il filmato in clip.",
        "role": "Autore · gennaio 2023",
        "challenge": "Automatizzare il compito ripetitivo di dividere un video in segmenti usando il rilevamento dei cambi scena.",
        "contribution": [
          "Il progetto è nato nel tempo libero. Mi sono occupato del frontend Angular, delle due versioni del backend e del server Debian."
        ],
        "architecture": "Angular 15, FFmpeg, MySQL e backend Python o Node.js a seconda della versione. AUTOCaT e il suo backend Strapi dedicato girano sulla mia VPS Debian OVHcloud autogestita.",
        "decisions": [
          "I tagli seguono il rilevamento dei cambi scena, al posto della suddivisione manuale del video.",
          "Il backend è stato prima Python e Tornado, poi Node.js, Express e Strapi.",
          "L’elaborazione passa da FFmpeg e MySQL, su un server con Debian, NGINX, PM2 e Git hook."
        ],
        "detail": {
          "context": "Il progetto è nato nel tempo libero da una domanda pratica. Quanta parte del lavoro di taglio si può affidare al software se il video contiene già indizi sui cambi di scena?",
          "steps": [
            {
              "title": "Pipeline di elaborazione",
              "text": "FFmpeg individua i cambi di scena. L’applicazione usa quei punti per suddividere il filmato."
            },
            {
              "title": "Evoluzione backend",
              "text": "La prima versione usava Python e Tornado. Per la seconda sono passato a Node.js, Express e Strapi."
            },
            {
              "title": "Deployment",
              "text": "Il frontend Angular 15 e il backend Strapi girano sulla mia VPS Debian con NGINX, PM2 e Git hook."
            }
          ],
          "value": "Un cambio di scena indica un punto di taglio possibile. La scelta di dove inizia e finisce una sequenza significativa resta una decisione di montaggio.",
          "scope": "Le due architetture backend corrispondono a versioni successive della stessa applicazione.",
          "diagram": "La sequenza di fotogrammi rappresenta l’input; i cambi di scena candidati corrispondono ai punti di taglio sulla timeline."
        }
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
        "summary": "What happens when several users send messages at once? I built a text chat in C to explore how threads share resources.",
        "role": "University project",
        "challenge": "Explore concurrent network communication.",
        "contribution": [
          "I used sockets for client–server messaging and semaphores to coordinate access to shared resources."
        ],
        "architecture": "C, client/server sockets and synchronization primitives.",
        "decisions": [
          "Coordinate concurrent execution."
        ],
        "detail": {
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
          "value": "Two clients can send messages at the same instant. The exercise was to decide when threads could run in parallel and when one had to wait for another.",
          "scope": "Original source code and exact protocol specifications are unavailable.",
          "diagram": "The visual illustrates clients connected to a server and coordinated execution."
        }
      },
      "it": {
        "label": "UNIVERSITÀ / SISTEMI OPERATIVI",
        "title": "Server chat concorrente",
        "summary": "Cosa succede quando più utenti scrivono nello stesso momento? Una chat testuale in C è stata il mio banco di prova per la sincronizzazione tra thread.",
        "role": "Progetto universitario",
        "challenge": "Esplorare la comunicazione di rete concorrente.",
        "contribution": [
          "Per scambiare messaggi tra client e server ho usato i socket. I semafori regolavano l’accesso dei thread alle risorse condivise."
        ],
        "architecture": "C, socket client/server e primitive di sincronizzazione.",
        "decisions": [
          "Coordinare l’esecuzione concorrente."
        ],
        "detail": {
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
          "value": "Due client possono inviare messaggi nello stesso istante. Il punto dell’esercizio era decidere quando i thread potevano procedere in parallelo e quando uno doveva aspettare l’altro.",
          "scope": "Non sono disponibili sorgenti originali o specifiche esatte del protocollo.",
          "diagram": "La figura illustra client collegati a un server ed esecuzione coordinata."
        }
      }
    },
    {
      "id": "ai",
      "category": [
        "personal"
      ],
      "tags": [
        "OpenAI LLM",
        "Haystack",
        "Custom data"
      ],
      "visual": "ai",
      "en": {
        "label": "APPLIED AI / R&D",
        "title": "MastroGPT",
        "summary": "MastroGPT was a Nuvolaris prototype exploring how a language model could help generate and simulate circuits.",
        "role": "Tester and developer · Feb – Apr 2024 · Alpha",
        "challenge": "Explore customized LLM outputs for circuit generation and simulation.",
        "contribution": [
          "As a tester and developer I used Haystack to supply custom data and examine how it affected the model’s responses about circuits."
        ],
        "architecture": "OpenAI ChatGPT-3.5-turbo and Haystack.",
        "decisions": [
          "I based the experiment on the existing Nuvolaris project.",
          "The prototype reached alpha. Development stopped before release."
        ],
        "detail": {
          "context": "The experiment explored how supplying additional data could steer the model towards generating and simulating circuits.",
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
          "scope": "My work covered testing and tailoring the model’s responses.",
          "diagram": "The diagram separates customized input context, model-generated circuit-oriented output and simulation or validation."
        }
      },
      "it": {
        "label": "AI APPLICATA / R&S",
        "title": "MastroGPT",
        "summary": "MastroGPT era un prototipo di Nuvolaris per esplorare la generazione e la simulazione di circuiti con un modello linguistico.",
        "role": "Tester e sviluppatore · feb – apr 2024 · Alpha",
        "challenge": "Esplorare output LLM personalizzati per la generazione e la simulazione di circuiti.",
        "contribution": [
          "Come tester e sviluppatore ho usato Haystack per fornire al modello dati specifici e studiare come cambiavano le risposte relative ai circuiti."
        ],
        "architecture": "OpenAI ChatGPT-3.5-turbo e Haystack.",
        "decisions": [
          "Per l’esperimento sono partito dal progetto esistente di Nuvolaris.",
          "Il prototipo è arrivato alla fase alpha. Lo sviluppo si è fermato prima del rilascio."
        ],
        "detail": {
          "context": "L’esperimento studiava come utilizzare dati specifici per orientare le risposte del modello verso la generazione e la simulazione di circuiti.",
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
          "scope": "Il mio contributo riguardava i test e la personalizzazione delle risposte del modello.",
          "diagram": "La figura separa il contesto di input personalizzato, l’output generato e la simulazione o validazione."
        }
      }
    }
  ];

  const roles = [
    {
      "project": "identity",
      "en": {
        "date": "2024 – 2026",
        "title": "Front-End Engineer",
        "org": "Infocert · Innovation / Identity",
        "description": "I was the sole frontend engineer across roughly 20 projects. I set the direction for both teams and carried out the work, from revising application architecture to resolving security audit findings."
      },
      "it": {
        "date": "2024 – 2026",
        "title": "Front-End Engineer",
        "org": "Infocert · Innovation / Identity",
        "description": "Ero l’unico referente frontend per circa 20 progetti. Indicavo ai due team quali interventi realizzare e li seguivo in prima persona, dalla revisione dell’architettura alla risoluzione dei rilievi di sicurezza."
      }
    },
    {
      "en": {
        "date": "May 2024 – Aug 2024",
        "title": "Web Architecture & Backend Development",
        "org": "ITS Steve Jobs Academy",
        "description": "What happens between an HTTP request and the response a client receives? In my server-side JavaScript classes we traced a request through Express middleware and routes.",
        "workshop": "In Catania and Palermo, each group built a Node.js backend with a REST API. Students implemented the four CRUD operations to create, read, update and delete records."
      },
      "it": {
        "date": "mag 2024 – ago 2024",
        "title": "Architetture web e sviluppo backend",
        "org": "ITS Steve Jobs Academy",
        "description": "Che cosa succede tra una richiesta HTTP e la risposta che riceve il client? Nelle lezioni di JavaScript lato server abbiamo seguito il percorso della richiesta attraverso middleware e rotte di Express.",
        "workshop": "A Catania e a Palermo, ogni gruppo ha sviluppato un backend in Node.js con un’API REST. Gli studenti hanno implementato le quattro operazioni CRUD per creare, leggere, modificare ed eliminare dati."
      },
      "teaching": true
    },
    {
      "en": {
        "date": "Sep 2022 – Jun 2023",
        "title": "Mobile Application Engineer",
        "org": "Neoped / Neostar",
        "description": "I led mobile development for Neostar and contributed to the frontend architecture of Neoped on the web."
      },
      "it": {
        "date": "set 2022 – giu 2023",
        "title": "Ingegnere applicazioni mobile",
        "org": "Neoped / Neostar",
        "description": "La mia responsabilità principale era lo sviluppo mobile di Neostar. Sul versante web ho contribuito all’architettura frontend di Neoped."
      },
      "project": "health"
    },
    {
      "en": {
        "date": "Sep 2021 – Mar 2022",
        "title": "Mobile Application Engineer",
        "org": "Carrefour · B2C & B2B",
        "description": "As the team’s sole mobile developer, I maintained both the customer app and the internal apps used on store handhelds."
      },
      "it": {
        "date": "set 2021 – mar 2022",
        "title": "Ingegnere applicazioni mobile",
        "org": "Carrefour · B2C e B2B",
        "description": "Ero l’unico sviluppatore mobile del team. Seguivo sia l’app per i clienti sia quelle interne per i palmari dei punti vendita."
      },
      "project": "retail"
    },
    {
      "en": {
        "date": "Feb 2021 – Present",
        "title": "Freelance IT Engineer",
        "org": "Independent consulting",
        "description": "My assignments ranged from managing the RTM Play and Psicologia.io mobile teams to technical leadership on Leonardo / Bit2Win and responsibility for MYCA’s applications and servers."
      },
      "it": {
        "date": "feb 2021 – in corso",
        "title": "Ingegnere informatico freelance",
        "org": "Consulenza indipendente",
        "description": "Gli incarichi spaziano dal coordinamento dei team mobile di RTM Play e Psicologia.io alla guida tecnica per Leonardo / Bit2Win e alla gestione di applicazioni e server per MYCA."
      }
    },
    {
      "en": {
        "date": "Jan 2021 – Jul 2021",
        "title": "Front-End Engineer",
        "org": "DVCI / Industry 4.0 project",
        "description": "My remit covered the industrial dashboard’s frontend architecture, from the production line editor to live monitoring."
      },
      "it": {
        "date": "gen 2021 – lug 2021",
        "title": "Ingegnere front-end",
        "org": "Progetto DVCI / Industry 4.0",
        "description": "Il mio compito era progettare il frontend della dashboard industriale, dall’editor delle linee di produzione al monitoraggio in tempo reale."
      },
      "project": "industry"
    },
    {
      "en": {
        "date": "Oct 2018 – Feb 2021",
        "title": "Senior Full Stack Web Developer",
        "org": "OTO Travel Technology · Catania",
        "description": "Alongside full-stack development, I reviewed code, planned projects and coordinated the team as Scrum Master.",
        "assignments": [
          "Costa Crociere · Catania · Oct 2018 – Oct 2019",
          "Welcome Travel Group · Milan · Oct 2019 – Jan 2020"
        ]
      },
      "it": {
        "date": "ott 2018 – feb 2021",
        "title": "Sviluppatore web full stack senior",
        "org": "OTO Travel Technology · Catania",
        "description": "Accanto allo sviluppo full stack seguivo la revisione del codice, la pianificazione dei progetti e il coordinamento del team come Scrum Master.",
        "assignments": [
          "Costa Crociere · Catania · ott 2018 – ott 2019",
          "Welcome Travel Group · Milano · ott 2019 – gen 2020"
        ]
      },
      "project": "travel"
    },
    {
      "en": {
        "date": "Oct 2017 – Oct 2018",
        "title": "Full Stack Developer",
        "org": "Reply S.p.A. · Milan",
        "description": "My first assignment was in risk management at UniCredit Business Integrated Solution, working on the frontend and Java services.",
        "assignments": [
          "UniCredit Services · Milan · Oct 2017 – Oct 2018"
        ]
      },
      "it": {
        "date": "ott 2017 – ott 2018",
        "title": "Sviluppatore full stack",
        "org": "Reply S.p.A. · Milano",
        "description": "Il mio primo incarico riguardava il software per la gestione del rischio di UniCredit Business Integrated Solution. Lavoravo sia sul frontend sia sui servizi Java.",
        "assignments": [
          "UniCredit Services · Milano · ott 2017 – ott 2018"
        ]
      },
      "project": "banking"
    }
  ];

  const disciplines = [
    {
      "id": "frontend",
      "visual": "parametric",
      "links": [
        {
          "type": "project",
          "id": "identity"
        },
        {
          "type": "project",
          "id": "industry"
        }
      ],
      "en": {
        "title": "Frontend Architecture",
        "text": "An upgrade can affect several applications. Across migrations from Angular 14 to Angular 21, for example, shared library compatibility shaped the order of the work. I also work with browser Content Security Policy (CSP).",
        "meta": "Technologies",
        "related": "Related work",
        "figure": "FIG. 02  /  PARAMETRIC GEOMETRY",
        "technologies": [
          "Angular",
          "TypeScript",
          "NgRx",
          "Vue",
          "React",
          "Tailwind CSS"
        ]
      },
      "it": {
        "title": "Architettura frontend",
        "text": "Un aggiornamento può coinvolgere molte applicazioni. Nelle migrazioni da Angular 14 ad Angular 21, per esempio, la compatibilità delle librerie condivise condizionava l’ordine degli interventi. Tra le mie competenze rientra anche la gestione delle Content Security Policy (CSP).",
        "meta": "Tecnologie",
        "related": "Lavori collegati",
        "figure": "FIG. 02  /  GEOMETRIA PARAMETRICA",
        "technologies": [
          "Angular",
          "TypeScript",
          "NgRx",
          "Vue",
          "React",
          "Tailwind CSS"
        ]
      }
    },
    {
      "id": "mobile",
      "visual": "signal",
      "links": [
        {
          "type": "project",
          "id": "retail"
        },
        {
          "type": "project",
          "id": "meedox"
        },
        {
          "type": "project",
          "id": "rtm"
        },
        {
          "type": "project",
          "id": "health"
        },
        {
          "type": "project",
          "id": "psicologia"
        }
      ],
      "en": {
        "title": "Mobile Engineering",
        "text": "At Carrefour, the loyalty card had to work without a signal. In Meedox, reminders had to reach caregivers beyond the app screen. Both projects involved connecting web interfaces to native phone features.",
        "meta": "Technologies",
        "related": "Related work",
        "figure": "FIG. 03  /  SIGNAL PROPAGATION",
        "technologies": [
          "Ionic",
          "Capacitor",
          "Cordova",
          "Android / iOS",
          "Vue",
          "Angular"
        ]
      },
      "it": {
        "title": "Ingegneria mobile",
        "text": "Alla cassa di Carrefour la carta fedeltà doveva funzionare anche senza rete. In Meedox i promemoria dovevano raggiungere chi segue la terapia anche fuori dall’app. In entrambi i casi ho integrato l’interfaccia web con le funzioni native del telefono.",
        "meta": "Tecnologie",
        "related": "Lavori collegati",
        "figure": "FIG. 03  /  PROPAGAZIONE DEL SEGNALE",
        "technologies": [
          "Ionic",
          "Capacitor",
          "Cordova",
          "Android / iOS",
          "Vue",
          "Angular"
        ]
      }
    },
    {
      "id": "systems",
      "visual": "field",
      "links": [
        {
          "type": "project",
          "id": "myca"
        },
        {
          "type": "project",
          "id": "autocat"
        },
        {
          "type": "project",
          "id": "industry"
        }
      ],
      "en": {
        "title": "Backend & infrastructure",
        "text": "I follow a request from the browser through NGINX to the application, then use service logs to find where it failed.",
        "meta": "Technologies",
        "related": "Related work",
        "figure": "FIG. 04  /  COMPUTATIONAL FIELD",
        "technologies": [
          "Node.js",
          "NestJS",
          "PHP",
          "REST",
          "WebSocket",
          "Docker",
          "GitLab CI/CD"
        ]
      },
      "it": {
        "title": "Backend e infrastruttura",
        "text": "Seguo il percorso di una richiesta dal browser all’applicazione attraverso NGINX. Se qualcosa si interrompe, uso i log dei servizi per risalire al guasto.",
        "meta": "Tecnologie",
        "related": "Lavori collegati",
        "figure": "FIG. 04  /  CAMPO COMPUTAZIONALE",
        "technologies": [
          "Node.js",
          "NestJS",
          "PHP",
          "REST",
          "WebSocket",
          "Docker",
          "GitLab CI/CD"
        ]
      }
    },
    {
      "id": "leadership",
      "visual": "recursive",
      "links": [
        {
          "type": "project",
          "id": "leonardo"
        },
        {
          "type": "project",
          "id": "identity"
        },
        {
          "type": "project",
          "id": "health"
        }
      ],
      "en": {
        "title": "Technical Leadership",
        "text": "I combine technical coordination and code review with hands-on development. How much guidance I give depends on the person and the task.",
        "meta": "Practice",
        "related": "Related work",
        "figure": "FIG. 05  /  RECURSIVE STRUCTURES",
        "technologies": [
          "Scrum",
          "SAFe",
          "Jira",
          "Mentoring",
          "Code review"
        ]
      },
      "it": {
        "title": "Leadership tecnica",
        "text": "Affianco al coordinamento tecnico la revisione del codice e lo sviluppo. Decido quanto intervenire in base al compito e alla preparazione di chi lo affronta.",
        "meta": "Pratica",
        "related": "Lavori collegati",
        "figure": "FIG. 05  /  STRUTTURE RICORSIVE",
        "technologies": [
          "Scrum",
          "SAFe",
          "Jira",
          "Mentoring",
          "Revisione del codice"
        ]
      }
    },
    {
      "id": "research",
      "visual": "clock",
      "links": [
        {
          "type": "project",
          "id": "fpga"
        },
        {
          "type": "project",
          "id": "energy"
        }
      ],
      "en": {
        "title": "Research & Engineering",
        "text": "I use models to predict behaviour and experiments to test it. My training included analogue and digital circuits, signal analysis and network simulation with OMNeT++.",
        "meta": "Technologies",
        "related": "Related work",
        "figure": "FIG. 06  /  RECURSIVE CLOCK",
        "technologies": [
          "FPGA",
          "ZedBoard",
          "MATLAB",
          "Simulink",
          "C",
          "Vivado",
          "VHDL",
          "Verilog"
        ]
      },
      "it": {
        "title": "Ricerca e ingegneria",
        "text": "Uso i modelli per prevedere un comportamento e gli esperimenti per verificarlo. Nella mia formazione ho studiato circuiti analogici e digitali, analisi dei segnali e simulazione di reti con OMNeT++.",
        "meta": "Tecnologie",
        "related": "Lavori collegati",
        "figure": "FIG. 06  /  CLOCK RICORSIVO",
        "technologies": [
          "FPGA",
          "ZedBoard",
          "MATLAB",
          "Simulink",
          "C",
          "Vivado",
          "VHDL",
          "Verilog"
        ]
      }
    }
  ];

  const root = typeof window === "undefined" ? globalThis : window;
  root.PORTFOLIO_COPY = {ui, projects, roles, disciplines};
})();
