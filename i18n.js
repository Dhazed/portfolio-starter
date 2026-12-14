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
      "hero.description": "I’m a computer and telecommunications engineer. Since 2017, I’ve developed web and mobile applications, managed Linux servers and led teams. I’ve also taught backend development and published research on FPGAs.",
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
      "experience.intro": "I started in banking, worked on travel and retail products and went on to take responsibility for the frontend across two teams at Infocert.",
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
      "lab.intro": "Change a power limit, build a production line or stop a service. I built these simplified simulations with sample data.",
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
      "method.4.text": "I compare my predictions with measurements. When they disagree, I want to know why.",
      "method.5.text": "I like projects that make me learn a field I’ve never worked in.",
      "method.6.text": "I learn what each person can do, then decide when to step in and when to delegate.",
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
      "research.energy.note": "I adapted the C code generated by Simulink and ran it on the MultiF24 board.",
      "hero.teaching": "Teaching at Steve Jobs Academy",
      "teaching.label": "Instructor · Two classes",
      "teaching.course": "Group projects",
      "project.stores": "App stores",
      "about.languages": "Languages · self-assessment",
      "about.native": "Italian · native language",
      "about.other": "English C2 · French A2 in reading, listening and writing, A1 in speaking.",
      "about.diploma": "Socio-pedagogical high school diploma · 2013",
      "about.events": "Conferences · Catania",
      "about.coderful": "I attended the frontend edition in June 2024 and the backend edition in January 2025, where I also submitted a talk proposal.",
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
      "hero.description": "Sono un ingegnere informatico e delle telecomunicazioni. Dal 2017 sviluppo applicazioni web e mobile, gestisco server Linux e coordino team. Ho anche insegnato sviluppo backend e pubblicato una ricerca sulle FPGA.",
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
      "experience.intro": "Dal software bancario al turismo e alla grande distribuzione, fino alla responsabilità del frontend per due team di Infocert.",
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
      "lab.intro": "Cambia la potenza disponibile, componi una linea di produzione o arresta un servizio. Ho costruito queste simulazioni con dati di esempio.",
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
      "method.4.text": "Confronto le previsioni con le misure. Se i conti non tornano, voglio capire perché.",
      "method.5.text": "Mi piacciono i progetti che mi costringono a studiare una disciplina nuova.",
      "method.6.text": "Cerco di capire cosa sa fare ogni persona. Affianco quando serve, delego quando posso.",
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
      "research.energy.note": "Ho adattato il codice C generato da Simulink e l’ho eseguito sulla scheda MultiF24.",
      "hero.teaching": "Docenza alla Steve Jobs Academy",
      "teaching.label": "Docente · Due classi",
      "teaching.course": "Progetti di gruppo",
      "project.stores": "App negli store",
      "about.languages": "Lingue · autovalutazione",
      "about.native": "Italiano · madrelingua",
      "about.other": "Inglese C2 · Francese A2 in lettura, ascolto e scrittura, A1 nel parlato.",
      "about.diploma": "Diploma socio-pedagogico · 2013",
      "about.events": "Conferenze · Catania",
      "about.coderful": "Ho partecipato alle edizioni frontend di giugno 2024 e backend di gennaio 2025. Per la seconda ho anche presentato una proposta di intervento.",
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
          "When a dependency lost support, I weighed replacing the library against rewriting just the function the application needed.",
          "For shared libraries, the DevOps team and I automated the publication of versioned packages."
        ],
        "detail": {
          "context": "An external audit can flag a problem in the code a browser receives. The hard part of my job was tracing that behaviour back to the component responsible and deciding where to fix it, even when it came from a library.",
          "diagram": "The two product teams shared three areas of frontend work. I was responsible for architecture, application security and library releases across both teams.",
          "steps": [
            {
              "title": "From finding to fix",
              "text": "Examining the compiled code helped me distinguish application code from dependencies. That told me which component to fix and where to adjust browser security policies."
            },
            {
              "title": "Upgrading applications",
              "text": "The projects started on different framework versions. I planned migrations around the libraries each application used and their compatibility."
            },
            {
              "title": "Publishing shared libraries",
              "text": "Working with DevOps, I moved shared code into a dedicated repository and automated the publication of new packages. Applications could then specify the version they needed."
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
          "Per una dipendenza senza più manutenzione valutavo se sostituire la libreria o riscrivere la sola funzione necessaria.",
          "Per le librerie condivise, il team DevOps e io abbiamo automatizzato la pubblicazione di pacchetti versionati."
        ],
        "detail": {
          "context": "Un audit esterno può segnalare un problema nel codice che arriva al browser. La parte più impegnativa del mio lavoro era risalire al componente responsabile e decidere dove intervenire, anche quando il codice proveniva da una libreria.",
          "diagram": "Le due aree di prodotto condividevano tre responsabilità frontend. Per entrambe seguivo l’architettura, la sicurezza applicativa e il rilascio delle librerie.",
          "steps": [
            {
              "title": "Dal rilievo alla correzione",
              "text": "L’analisi del codice compilato mi permetteva di distinguere il codice applicativo da quello delle dipendenze. Con questa informazione potevo correggere il componente interessato e adeguare le regole di sicurezza del browser."
            },
            {
              "title": "Aggiornare le applicazioni",
              "text": "I progetti partivano da versioni diverse del framework. Per pianificare le migrazioni tenevo conto delle librerie usate da ciascuna applicazione e della loro compatibilità."
            },
            {
              "title": "Distribuire le librerie",
              "text": "Insieme a DevOps ho organizzato il codice condiviso in un repository dedicato e configurato la pubblicazione automatica delle nuove versioni. Le applicazioni potevano così indicare quale versione usare."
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
        "summary": "I built a drag-and-drop editor that lets operators arrange machines on a virtual line, connect them to OPC UA nodes and monitor their status in real time.",
        "role": "Front-End Engineer · January – July 2021",
        "challenge": "Allow industrial users to construct their own machine layouts and monitor physical devices in real time.",
        "contribution": [
          "Built frontend architecture and complex state management with NgRx.",
          "Developed drag-and-drop layout tools, reusable components and configurable machine properties.",
          "Integrated live machine state, alerts, node binding and reporting interfaces."
        ],
        "architecture": "Angular, NgRx, Nebular and Tailwind CSS; integrated with a NestJS, Redis, MongoDB and AWS-backed platform.",
        "decisions": [
          "Configurable layouts represent physical machinery as reusable visual components.",
          "Machine state, alerts and reporting are integrated with the frontend; OPC UA connects the platform to physical machinery.",
          "An editor separates configuration from operational monitoring."
        ],
        "detail": {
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
          "scope": "The diagram and demo use simulated machine states and nodes.",
          "diagram": "The component library supplies machine types. An editable line arranges them; an inspector associates components with nodes. A change in the simulated signal updates the visual state."
        }
      },
      "it": {
        "label": "INDUSTRY 4.0 / TEMPO REALE",
        "title": "DVCI / Modellare le macchine",
        "summary": "Ho sviluppato un editor con cui gli operatori dispongono i macchinari sulla linea, li collegano ai nodi OPC UA e ne seguono lo stato in tempo reale.",
        "role": "Ingegnere front-end · gennaio – luglio 2021",
        "challenge": "Permettere a utenti industriali di costruire i propri layout macchina e di monitorare i dispositivi fisici in tempo reale.",
        "contribution": [
          "Ho costruito l'architettura frontend e la gestione di stato complessa con NgRx.",
          "Ho sviluppato strumenti di layout drag-and-drop, componenti riutilizzabili e proprietà macchina configurabili.",
          "Ho integrato stato macchina in tempo reale, avvisi, binding dei nodi e interfacce di report."
        ],
        "architecture": "Angular, NgRx, Nebular e Tailwind CSS; integrazione con una piattaforma basata su NestJS, Redis, MongoDB e AWS.",
        "decisions": [
          "Layout configurabili rappresentano macchinari fisici come componenti visuali riutilizzabili.",
          "Stato macchina, notifiche e report sono integrati nel frontend; OPC UA collega la piattaforma ai macchinari.",
          "Un editor separa la configurazione dal monitoraggio operativo."
        ],
        "detail": {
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
        "summary": "I made the loyalty barcode available offline so customers could use it at checkout even without a signal. I also worked on the order tracking app for store staff.",
        "role": "Mobile Application Engineer · September 2021 – March 2022",
        "challenge": "Support shopping, loyalty and store operations across hybrid mobile applications and variable network conditions.",
        "contribution": [
          "Acted as sole mobile developer in a compact cross-functional team.",
          "Implemented offline loyalty card barcode support and hybrid navigation between native screens and webviews.",
          "Built custom messaging bridges and integrated native permissions, GPS and order-tracking workflows."
        ],
        "architecture": "Angular 8, Ionic 4, Cordova, Salesforce and REST API integrations for iOS and Android.",
        "decisions": [
          "The loyalty-card barcode works offline, so shopping and loyalty survive variable networks.",
          "Navigation is hybrid, between native screens and webviews, with messaging bridges for permissions, GPS and order tracking.",
          "The iOS and Android applications use Angular, Ionic, Cordova, Salesforce and REST APIs."
        ],
        "detail": {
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
          "scope": "The diagrams show how I connected native features and web content in the hybrid apps.",
          "diagram": "The figure traces the shared hybrid UI through the Cordova bridge into Android and iOS, separating shared application behavior from platform-specific permissions and hardware capabilities."
        }
      },
      "it": {
        "label": "RETAIL / B2C E B2B",
        "title": "Applicazioni mobile Carrefour",
        "summary": "Ho fatto in modo che alla cassa si potesse mostrare il codice a barre della carta fedeltà anche senza rete. Ho lavorato anche all’app interna con cui il personale segue gli ordini.",
        "role": "Ingegnere applicazioni mobile · settembre 2021 – marzo 2022",
        "challenge": "Supportare shopping, loyalty e operazioni di punto vendita su applicazioni mobile ibride e con condizioni di rete variabili.",
        "contribution": [
          "Sono stato l'unico sviluppatore mobile in un team cross-funzionale compatto.",
          "Ho implementato il supporto offline del barcode della carta loyalty e la navigazione ibrida tra schermate native e webview.",
          "Ho costruito bridge di messaggistica dedicati e integrato permessi nativi, GPS e flussi di tracciamento ordini."
        ],
        "architecture": "Angular 8, Ionic 4, Cordova, Salesforce e integrazioni REST API per iOS e Android.",
        "decisions": [
          "Il barcode della carta loyalty funziona offline, così shopping e loyalty reggono reti variabili.",
          "La navigazione è ibrida, tra schermate native e webview, con bridge di messaggistica per permessi, GPS e tracciamento ordini.",
          "Le applicazioni per iOS e Android usano Angular, Ionic, Cordova, Salesforce e API REST."
        ],
        "detail": {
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
          "scope": "I diagrammi illustrano il collegamento tra funzioni native e contenuti web nelle app ibride.",
          "diagram": "La figura segue la UI ibrida attraverso il bridge Cordova verso Android e iOS, distinguendo comportamento applicativo, permessi e funzionalità hardware."
        }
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
        "summary": "I coordinated the customisation of Bit2Win for Leonardo.",
        "role": "Technical Lead · Scrum Master",
        "contribution": [
          "As Tech Lead, I coordinated the technical work required to adapt the platform to the client’s needs.",
          "As Scrum Master, I facilitated the team’s planning and reviews."
        ],
        "brief": "The team worked on an existing platform with a React frontend, a Python backend and Docker infrastructure."
      },
      "it": {
        "label": "ENTERPRISE / CONSULENZA",
        "title": "Leonardo / Bit2Win",
        "summary": "Ho coordinato la personalizzazione di Bit2Win per Leonardo.",
        "role": "Tech Lead · Scrum Master",
        "contribution": [
          "Come responsabile tecnico ho coordinato gli interventi necessari per adattare la piattaforma ai requisiti del cliente.",
          "Come Scrum Master ho facilitato la pianificazione e le revisioni del lavoro del team."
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
        "summary": "I built the Carnival Italia frontend, extended CostaExtra and Welcome Travel Group portals and started an agency management system. I also led the team and reviewed code.",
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
        ],
        "detail": {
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
          "scope": "The CMS was still in development when I worked on it. The public website has evolved since my assignment.",
          "diagram": "The diagram distinguishes public and partner interfaces from the agency workflow, then illustrates a trip assembled from vouchers, flights, transfers and stays."
        }
      },
      "it": {
        "label": "ENTERPRISE / TURISMO",
        "title": "OTO / Sistemi per il turismo",
        "summary": "Ho sviluppato il frontend di Carnival Italia, esteso i portali CostaExtra e Welcome Travel Group e avviato un gestionale per agenzie. Ho anche guidato il team e rivisto il codice.",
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
        ],
        "detail": {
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
          "scope": "Ho seguito il gestionale nella sua fase iniziale. Il sito pubblico può differire dalla versione a cui ho lavorato.",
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
        "summary": "As CTO, I ran the agency’s applications and email on Debian. I later repeated the work on a separate OVHcloud VPS for websites, a shop and full-stack applications.",
        "role": "CTO · Project Manager · Team Lead · Full stack · DevOps",
        "challenge": "Keep web and mail services running on a limited budget while retaining control over releases and maintenance.",
        "contribution": [
          "Configured Debian, Linux user accounts, SSH and firewall rules from the command line.",
          "Deployed Angular and Strapi behind NGINX and managed processes with PM2 and systemd.",
          "Set up mailboxes, mail delivery and DKIM signing for MYCA. I also coordinated development and releases."
        ],
        "architecture": "At MYCA I used Angular SSR, custom Strapi APIs, MongoDB and Git hooks. On my own VPS, NGINX also serves PHP applications through PHP-FPM, with MariaDB for WordPress and WooCommerce. AUTOCaT and its dedicated Strapi backend run there too.",
        "decisions": [
          "I chose to manage Debian myself so I could control costs and learn how all the services fit together.",
          "I separated domain routing from application processes. NGINX handles incoming requests, while PM2 and systemd manage the Node.js processes.",
          "I treated email delivery, mailbox access and domain signing as separate services so I could diagnose each one."
        ],
        "detail": {
          "context": "I wanted to be able to trace a request from a domain name to the process serving it. I configured the server from the command line and took responsibility for both the application code and its operation after release.",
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
              "text": "I repeated the infrastructure work on my own OVHcloud Debian VPS, bringing together website hosting, e-commerce and JavaScript applications. This personal implementation is distinct from the MYCA client environment. It demonstrates the ability to configure and operate an entire server independently across different technology stacks. A concrete example is AUTOCaT: the video segmentation application and its dedicated Strapi backend run on this personal VPS."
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
        "summary": "Come CTO ho gestito le applicazioni e la posta dell’agenzia su Debian. Ho poi ripetuto il lavoro su una VPS personale OVHcloud per siti, un e-commerce e applicazioni full stack.",
        "role": "CTO · Project Manager · Team Lead · Full stack · DevOps",
        "challenge": "Far convivere servizi web e posta con un budget limitato, mantenendo il controllo sui rilasci e sulla manutenzione.",
        "contribution": [
          "Ho configurato Debian, gli utenti Linux, SSH e il firewall da riga di comando.",
          "Ho pubblicato Angular e Strapi dietro NGINX e gestito i processi con PM2 e systemd.",
          "Per MYCA ho configurato caselle di posta, invio e firma DKIM. Ho anche coordinato sviluppo e rilasci."
        ],
        "architecture": "Per MYCA ho usato Angular SSR, API Strapi personalizzate, MongoDB e Git hook. Sulla mia VPS, NGINX serve anche applicazioni PHP tramite PHP-FPM e MariaDB per WordPress e WooCommerce. Qui girano anche AUTOCaT e il suo backend Strapi dedicato.",
        "decisions": [
          "Ho scelto di gestire Debian in autonomia per controllare i costi e imparare come interagivano i servizi.",
          "Ho separato la gestione dei domini dai processi applicativi. NGINX riceve le richieste, PM2 e systemd gestiscono i processi Node.js.",
          "Ho tenuto distinti consegna della posta, accesso alle caselle e firma del dominio per poter diagnosticare i problemi di ciascun servizio."
        ],
        "detail": {
          "context": "Dovevo poter seguire una richiesta dal dominio fino al processo che la serviva. Ho configurato il server da riga di comando e mi sono occupato sia del codice sia di quello che succedeva dopo il rilascio.",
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
              "text": "Ho ripetuto il lavoro infrastrutturale sulla mia VPS Debian OVHcloud, riunendo hosting di siti, e-commerce e applicazioni JavaScript. L’implementazione personale è distinta dall’ambiente cliente MYCA. Dimostra la capacità di configurare e gestire autonomamente un intero server con stack tecnologici differenti. Un esempio concreto è AUTOCaT: l’applicazione di segmentazione video e il suo backend Strapi dedicato girano su questa VPS personale."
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
          "I implemented the video processing experiment on a ZedBoard and tested three filters in software and hardware.",
          "I measured power consumption, analysed the results and used the measurements to estimate the minimum idle time."
        ],
        "architecture": "The Zynq-7000 combines an ARM processor and programmable logic. Only the image filter occupies the reconfigurable region. The surrounding video pipeline stays in place.",
        "decisions": [
          "I tested posterisation, Sobel edge detection and FAST corner detection on the same platform.",
          "I compared software with hardware first, then compared static and reconfigurable hardware separately."
        ],
        "detail": {
          "context": "When a filter stops processing frames, its circuitry still occupies part of the FPGA. What if we could temporarily replace just that region while leaving the rest of the design in place?",
          "diagram": "The highlighted part of the chip can hold a video filter or an empty module. The grid illustrates the principle of partial reconfiguration.",
          "steps": [
            {
              "title": "Compare the same operation",
              "text": "I ran each filter on the processor and in programmable logic. For each implementation, I considered both processing time and power draw."
            },
            {
              "title": "Measure the cost of switching",
              "text": "I recorded the power used while the filter was active, idle and being replaced. The power traces report averages over 15 repetitions at each time point."
            },
            {
              "title": "Find the break-even point",
              "text": "I treated the idle interval as a variable. The energy saved during that interval must exceed the extra energy required to swap configurations."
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
          "Ho realizzato il sistema sperimentale su ZedBoard e provato tre filtri video sia in software sia in hardware.",
          "Ho misurato la potenza assorbita, analizzato i dati e usato le misure per stimare il tempo minimo di inattività."
        ],
        "architecture": "Lo Zynq-7000 riunisce un processore ARM e una parte di logica programmabile. Solo il filtro occupa la regione riconfigurabile. Il resto della catena di elaborazione rimane al suo posto.",
        "decisions": [
          "Ho provato sulla stessa piattaforma la posterizzazione, il rilevamento dei contorni con Sobel e quello degli angoli con FAST.",
          "Ho confrontato prima software e hardware, poi le due architetture hardware, statica e riconfigurabile."
        ],
        "detail": {
          "context": "Quando il filtro smette di elaborare fotogrammi, il suo circuito occupa ancora parte della FPGA. Cosa succede se si sostituisce temporaneamente solo quella porzione lasciando intatto il resto del progetto?",
          "diagram": "La regione evidenziata può ospitare il filtro o un modulo vuoto. La griglia illustra il principio della riconfigurazione parziale.",
          "steps": [
            {
              "title": "Confrontare la stessa operazione",
              "text": "Ho eseguito ciascun filtro sul processore e sulla logica programmabile. Per ciascuna implementazione ho considerato sia il tempo di elaborazione sia la potenza assorbita."
            },
            {
              "title": "Misurare il costo del passaggio",
              "text": "Ho misurato la potenza durante il filtraggio, le pause e la riconfigurazione. Ogni punto delle curve di potenza rappresenta la media di 15 ripetizioni."
            },
            {
              "title": "Trovare il punto di pareggio",
              "text": "Ho lasciato il tempo di inattività come variabile. Il risparmio di energia durante la pausa deve superare il costo energetico del cambio di configurazione."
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
        "summary": "I wrote the control software for a model home. When demand exceeded the power limit, LEDs on paper appliances showed which loads stayed on.",
        "role": "Embedded software · University prototype",
        "challenge": "Keep demand within a power limit while respecting the priorities assigned to the appliances.",
        "contribution": [
          "I built the control model in MATLAB and Simulink, then adapted the generated C code and deployed it on a MultiF24 board.",
          "I made a physical model with paper appliances and LED lights to show the controller’s decisions."
        ],
        "architecture": "The MultiF24 board already had its base firmware. I wrote the application logic that evaluates demand and switches loads according to priority.",
        "decisions": [
          "I modelled the behaviour before adapting the generated code for the board.",
          "I used LEDs so that the effect of a priority change was visible on the model."
        ],
        "detail": {
          "context": "The interesting part was taking a rule from a simulation and watching it switch a light on the model. Two appliances could draw the same power but have very different priorities.",
          "diagram": "The controller compares a power limit with demand. Orange marks indicate intervention, and each outlet reports modeled connected power.",
          "steps": [
            {
              "title": "Model the load",
              "text": "In Simulink I combined the demand of the connected appliances and compared it with the chosen power limit."
            },
            {
              "title": "Run the controller",
              "text": "I adapted the generated C code to the board and implemented the priority rules on top of the existing firmware."
            },
            {
              "title": "Watch the lights",
              "text": "I used paper models of appliances and lights. The LEDs let me compare the physical response with the behaviour I expected from the model."
            }
          ],
          "value": "A power reading tells you how much the system draws. To decide what to switch off, the controller also needs to know which appliances matter most.",
          "scope": "The browser demo recreates the decision rule with sample data. The original prototype ran on a physical board."
        }
      },
      "it": {
        "label": "Università / Sistemi embedded",
        "title": "Quale elettrodomestico spegnere per primo?",
        "summary": "Ho scritto il software di controllo di una casa in miniatura. Quando la richiesta superava il limite di potenza, i LED sugli elettrodomestici di carta mostravano quali restavano accesi.",
        "role": "Sviluppo software embedded · Prototipo universitario",
        "challenge": "Mantenere la potenza richiesta entro un limite rispettando le priorità assegnate agli elettrodomestici.",
        "contribution": [
          "Ho costruito il modello di controllo in MATLAB e Simulink, poi ho adattato il codice C generato e l’ho caricato sulla scheda MultiF24.",
          "Ho realizzato un plastico con elettrodomestici di carta e luci a LED per rendere visibili le decisioni del sistema."
        ],
        "architecture": "La scheda MultiF24 disponeva già del firmware di base. Ho scritto il software applicativo che valuta la potenza richiesta e gestisce i carichi secondo le priorità.",
        "decisions": [
          "Ho modellato il comportamento prima di adattare il codice generato alla scheda.",
          "Ho usato i LED per vedere sul plastico l’effetto di un cambio di priorità."
        ],
        "detail": {
          "context": "La parte più interessante era passare da una regola in una simulazione a una luce che si spegneva sul plastico. A parità di potenza, due elettrodomestici potevano avere priorità molto diverse.",
          "diagram": "Il controller confronta il limite di potenza con la domanda. I segni arancioni indicano l’intervento e ogni presa mostra la potenza connessa nel modello.",
          "steps": [
            {
              "title": "Modellare i carichi",
              "text": "In Simulink ho sommato le potenze richieste dagli apparecchi collegati e confrontato il totale con la soglia impostata."
            },
            {
              "title": "Eseguire il controllo sulla scheda",
              "text": "Ho adattato il codice C generato alla scheda e implementato la logica delle priorità sopra il firmware esistente."
            },
            {
              "title": "Osservare le luci",
              "text": "Ho riprodotto elettrodomestici e luci in carta. I LED mi permettevano di confrontare la risposta del plastico con quella che mi aspettavo dal modello."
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
        "summary": "I led development of Neostar for doctors and patients and contributed to the web dashboard for the clinic, Neoped.",
        "role": "Mobile Application Engineer · September 2022 – June 2023",
        "challenge": "Support distinct clinical workflows, real-time communication and a white-label mobile experience.",
        "contribution": [
          "Led mobile development and contributed to frontend architecture.",
          "Developed chat, appointment scheduling, prescription workflows and notifications.",
          "Customized Ionic components using Shadow DOM techniques and implemented role-based views and multi-build theming."
        ],
        "architecture": "Angular, Ionic, Capacitor, NgRx and Tailwind CSS. All API traffic used WebSocket. The backend used NestJS microservices, Redis, MySQL and MongoDB.",
        "decisions": [
          "Clinical workflows are separated with role-based views and multi-build white-label theming.",
          "Chat, appointments, prescriptions and notifications use a WebSocket API for real-time communication.",
          "Ionic components were customized with Shadow DOM techniques."
        ],
        "detail": {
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
          "scope": "The diagram illustrates application roles and message flows using fictional examples.",
          "diagram": "The figure represents the clinic–patient relationship, with messaging, scheduling and prescription workflows connected by the application layer."
        }
      },
      "it": {
        "label": "FREELANCE / SANITÀ",
        "title": "Neoped / Neostar · Pediatria",
        "summary": "Ho guidato lo sviluppo di Neostar per medici e pazienti e contribuito alla dashboard web della clinica, Neoped.",
        "role": "Ingegnere applicazioni mobile · settembre 2022 – giugno 2023",
        "challenge": "Supportare flussi clinici distinti, comunicazione in tempo reale e un'esperienza mobile white-label.",
        "contribution": [
          "Ho guidato lo sviluppo mobile e contribuito all'architettura frontend.",
          "Ho sviluppato chat, pianificazione degli appuntamenti, flussi di prescrizione e notifiche.",
          "Ho personalizzato componenti Ionic con tecniche Shadow DOM e implementato viste per ruolo e theming multi-build."
        ],
        "architecture": "Angular, Ionic, Capacitor, NgRx e Tailwind CSS. Tutte le chiamate API passavano da WebSocket. Il backend usava microservizi NestJS, Redis, MySQL e MongoDB.",
        "decisions": [
          "I flussi clinici sono separati con viste per ruolo e theming white-label multi-build.",
          "Chat, appuntamenti, prescrizioni e notifiche usano un’API WebSocket per la comunicazione in tempo reale.",
          "I componenti Ionic sono stati personalizzati con tecniche Shadow DOM."
        ],
        "detail": {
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
        "summary": "I started my career at Reply, developing risk management software for UniCredit.",
        "role": "Full Stack Developer · 2017–2018",
        "contribution": [
          "I developed interfaces in Angular 2, HTML5 and CSS3.",
          "On the server side I worked with Java EE, Spring and Spring Boot."
        ],
        "brief": "The application used UniCredit’s XFrame and XFrame2 frameworks, Oracle Database and the WebSphere application server."
      },
      "it": {
        "label": "ENTERPRISE / BANCARIO",
        "title": "Reply / Gestione del rischio per UniCredit",
        "summary": "Ho iniziato il mio percorso in Reply, sviluppando software per la gestione del rischio di UniCredit.",
        "role": "Full Stack Developer · 2017–2018",
        "contribution": [
          "Ho sviluppato interfacce in Angular 2, HTML5 e CSS3.",
          "Sul server ho lavorato con Java EE, Spring e Spring Boot."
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
        "Angular",
        "React",
        "NgRx",
        "Tailwind CSS"
      ],
      "visual": "health",
      "en": {
        "label": "FREELANCE / DIGITAL HEALTH",
        "title": "Meedox",
        "summary": "I developed mobile and web interfaces for Meedox, a healthcare project.",
        "role": "Mobile & Frontend Developer",
        "contribution": [
          "I worked on application state with NgRx and Redux and styled components with Tailwind CSS."
        ],
        "brief": "The project combined Angular and React interfaces with a mobile application built using Ionic and Capacitor."
      },
      "it": {
        "label": "FREELANCE / SANITÀ DIGITALE",
        "title": "Meedox",
        "summary": "Ho sviluppato interfacce mobile e web per Meedox, un progetto in ambito sanitario.",
        "role": "Sviluppatore mobile e frontend",
        "contribution": [
          "Ho lavorato alla gestione dello stato con NgRx e Redux e allo stile dei componenti con Tailwind CSS."
        ],
        "brief": "Il progetto comprendeva interfacce in Angular e React e un’app mobile realizzata con Ionic e Capacitor."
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
        "summary": "I coordinated the web and mobile team for RTM Play, the streaming service from Radio Trasmissioni Modica.",
        "role": "Project Manager · Team Lead · Web & Mobile Developer",
        "contribution": [
          "I managed the project and developed the web and mobile client using Vue, Vite, Ionic 6 and Capacitor.",
          "I worked on video integration with the api.video SDK and bunny.net alongside a Laravel 9 and MySQL backend."
        ],
        "brief": "Viewers can tune in to the live broadcast or pick an event, interview or programme to watch on demand."
      },
      "it": {
        "label": "FREELANCE / MEDIA",
        "title": "RTM Play",
        "summary": "Ho coordinato il team web e mobile di RTM Play, il servizio di streaming di Radio Trasmissioni Modica.",
        "role": "Project Manager · Team Lead · Sviluppatore web e mobile",
        "contribution": [
          "Ho gestito il progetto e sviluppato il client web e mobile con Vue, Vite, Ionic 6 e Capacitor.",
          "Per lo streaming ho lavorato con l’SDK di api.video e con bunny.net. Il backend usava Laravel 9 e MySQL."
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
        "summary": "I led the mobile team for a training app where psychologists can follow seminars and watch recorded lessons.",
        "role": "Project Manager · Team Lead · Mobile Developer",
        "contribution": [
          "I managed the project and developed the mobile client with Vue, Vite, Ionic 6 and Capacitor.",
          "I integrated the Drupal API, Apple Pay and Google Pay. The backend used Laravel 9 and MySQL."
        ],
        "brief": "The app had to bring together content from Drupal and two different payment services, one for each mobile platform."
      },
      "it": {
        "label": "FREELANCE / FORMAZIONE PROFESSIONALE",
        "title": "Psicologia.io",
        "summary": "Ho guidato il team mobile di un’app che permette agli psicologi di seguire seminari e rivedere lezioni registrate.",
        "role": "Project Manager · Team Lead · Sviluppatore mobile",
        "contribution": [
          "Ho gestito il progetto e sviluppato il client mobile con Vue, Vite, Ionic 6 e Capacitor.",
          "Ho integrato le API di Drupal, Apple Pay e Google Pay. Il backend usava Laravel 9 e MySQL."
        ],
        "brief": "L’app doveva riunire i contenuti di Drupal e due servizi di pagamento diversi, uno per ciascuna piattaforma mobile."
      },
      "stores": {
        "ios": "https://apps.apple.com/app/id6502703546",
        "android": "https://play.google.com/store/apps/details?id=io.psicologia.app"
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
        "summary": "I was technical director for C.A.M.I. a.s.d. in 2020.",
        "role": "Technical Director · April – December 2020",
        "contribution": [
          "I directed the technical work to digitise the centre’s services."
        ],
        "brief": "The Centro Attività Motoria Integrata combined physical activity and health services."
      },
      "it": {
        "label": "CONSULENZA / SALUTE E FITNESS",
        "title": "C.A.M.I.",
        "summary": "Nel 2020 ho ricoperto il ruolo di direttore tecnico per C.A.M.I. a.s.d.",
        "role": "Direttore tecnico · aprile – dicembre 2020",
        "contribution": [
          "Ho guidato il lavoro tecnico per digitalizzare i servizi del centro."
        ],
        "brief": "Il Centro Attività Motoria Integrata riuniva servizi dedicati all’attività fisica e alla salute."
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
        "summary": "I built a desktop prototype that reads hardware information from Linux and displays it in a React interface.",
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
          "value": "A diagnostic application must separate observed hardware information from its presentation and the operating environment required to collect it.",
          "scope": "The project is private and experimental; the repository and internal implementation are not published here.",
          "diagram": "The visual shows hardware and system interfaces feeding a local inventory layer and desktop UI."
        }
      },
      "it": {
        "label": "INDIPENDENTE / PROTOTIPO",
        "title": "MetalLens",
        "summary": "Ho creato un prototipo desktop che legge le informazioni sull’hardware da Linux e le presenta in un’interfaccia React.",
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
          "value": "Un’app diagnostica deve separare informazioni hardware osservate, presentazione e ambiente operativo necessario per raccoglierle.",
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
        "summary": "I built a web app that detects scene changes with FFmpeg and uses them to split videos into clips.",
        "role": "Creator · January 2023",
        "challenge": "Automate the repetitive task of splitting a video into segments using scene-change detection.",
        "contribution": [
          "Designed and developed the personal web application.",
          "Worked on a Python/Tornado backend and a subsequent Node.js/Express/Strapi version.",
          "Set up the server environment using Debian, NGINX, PM2 and Git hooks."
        ],
        "architecture": "Angular 15, FFmpeg, MySQL and Python or Node.js backend depending on version. AUTOCaT and its dedicated Strapi backend run on my self-managed Debian VPS at OVHcloud.",
        "decisions": [
          "Cuts follow scene-change detection, in place of splitting the video by hand.",
          "The backend was first Python and Tornado, then Node.js, Express and Strapi.",
          "Processing runs through FFmpeg and MySQL, on a server with Debian, NGINX, PM2 and Git hooks."
        ],
        "detail": {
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
              "text": "I developed the Angular 15 frontend and set up Debian hosting, NGINX, PM2 and Git hooks. AUTOCaT and its dedicated Strapi backend run on my own OVHcloud VPS, configured entirely from the command line."
            }
          ],
          "value": "Video processing, backend orchestration and a usable interface are distinct engineering layers. AUTOCaT required integrating them into a single workflow.",
          "scope": "The two backend stacks represent successive versions of the same application.",
          "diagram": "The frame strip represents sequential input; candidate transitions correspond to cut positions along the timeline."
        }
      },
      "it": {
        "label": "PROGETTO PERSONALE / VIDEO",
        "title": "AUTOCaT",
        "summary": "Ho creato un’applicazione web che rileva i cambi di scena con FFmpeg e li usa per suddividere un video in clip.",
        "role": "Autore · gennaio 2023",
        "challenge": "Automatizzare il compito ripetitivo di dividere un video in segmenti usando il rilevamento dei cambi scena.",
        "contribution": [
          "Ho progettato e sviluppato l'applicazione web personale.",
          "Ho lavorato a un backend Python/Tornado e a una versione successiva in Node.js/Express/Strapi.",
          "Ho configurato l'ambiente server con Debian, NGINX, PM2 e Git hook."
        ],
        "architecture": "Angular 15, FFmpeg, MySQL e backend Python o Node.js a seconda della versione. AUTOCaT e il suo backend Strapi dedicato girano sulla mia VPS Debian OVHcloud autogestita.",
        "decisions": [
          "I tagli seguono il rilevamento dei cambi scena, al posto della suddivisione manuale del video.",
          "Il backend è stato prima Python e Tornado, poi Node.js, Express e Strapi.",
          "L’elaborazione passa da FFmpeg e MySQL, su un server con Debian, NGINX, PM2 e Git hook."
        ],
        "detail": {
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
              "text": "Ho sviluppato il frontend Angular 15 e configurato hosting Debian, NGINX, PM2 e Git hooks. AUTOCaT e il suo backend Strapi dedicato girano sulla mia VPS OVHcloud, configurata interamente da riga di comando."
            }
          ],
          "value": "Elaborazione media, orchestrazione backend e interfaccia sono livelli ingegneristici distinti. AUTOCaT richiedeva di integrarli in un unico flusso.",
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
        "summary": "I implemented a text chat in C to explore how threads share resources and synchronise concurrent connections.",
        "role": "University project",
        "challenge": "Explore concurrent network communication.",
        "contribution": [
          "Implemented a socket-based chat exercise.",
          "Worked with threads and semaphores."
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
          "value": "The project explored system concepts beneath conventional application frameworks: connections, execution units and synchronization.",
          "scope": "Original source code and exact protocol specifications are unavailable.",
          "diagram": "The visual illustrates clients connected to a server and coordinated execution."
        }
      },
      "it": {
        "label": "UNIVERSITÀ / SISTEMI OPERATIVI",
        "title": "Server chat concorrente",
        "summary": "Ho realizzato una chat testuale in C per studiare la condivisione delle risorse e la sincronizzazione tra thread.",
        "role": "Progetto universitario",
        "challenge": "Esplorare la comunicazione di rete concorrente.",
        "contribution": [
          "Ho implementato una chat basata su socket.",
          "Ho lavorato con thread e semafori."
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
          "value": "Il progetto esplorava concetti di sistema al di sotto dei framework applicativi: connessioni di rete, unità di esecuzione e sincronizzazione.",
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
        "summary": "I tested and helped develop a Nuvolaris prototype that used a language model to generate and simulate circuits.",
        "role": "Tester and developer · Feb – Apr 2024 · Alpha",
        "challenge": "Explore customized LLM outputs for circuit generation and simulation.",
        "contribution": [
          "Participated as tester-developer in the Nuvolaris MastroGPT project.",
          "Worked with LLM responses based on customized data using Haystack.",
          "Contributed to research and development around personalized circuit-generation and simulation outputs."
        ],
        "architecture": "OpenAI ChatGPT-3.5-turbo and Haystack.",
        "decisions": [
          "Used the existing Nuvolaris framework as a starting point.",
          "Explored customized LLM output for circuit generation.",
          "The experiment was discontinued; the alpha is not a released product."
        ],
        "detail": {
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
          "scope": "My work focused on testing and customising the responses of the existing Nuvolaris prototype. Development stopped at the alpha stage.",
          "diagram": "The diagram separates customized input context, model-generated circuit-oriented output and simulation or validation."
        }
      },
      "it": {
        "label": "AI APPLICATA / R&S",
        "title": "MastroGPT",
        "summary": "Ho testato e contribuito a sviluppare un prototipo di Nuvolaris per generare e simulare circuiti con un modello linguistico.",
        "role": "Tester e sviluppatore · feb – apr 2024 · Alpha",
        "challenge": "Esplorare output LLM personalizzati per la generazione e la simulazione di circuiti.",
        "contribution": [
          "Ho partecipato come tester-sviluppatore al progetto Nuvolaris MastroGPT.",
          "Ho lavorato con risposte di LLM basate su dati personalizzati, usando Haystack.",
          "Ho contribuito alla ricerca e sviluppo su output personalizzati per generazione e simulazione di circuiti."
        ],
        "architecture": "OpenAI ChatGPT-3.5-turbo e Haystack.",
        "decisions": [
          "Ho utilizzato il framework Nuvolaris preesistente come punto di partenza.",
          "Ho esplorato output LLM personalizzati per generare circuiti.",
          "La sperimentazione è stata interrotta; l’alpha non è un prodotto rilasciato."
        ],
        "detail": {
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
          "scope": "Ho lavorato sui test e sulla personalizzazione delle risposte del prototipo Nuvolaris. Lo sviluppo si è fermato alla versione alpha.",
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
        "description": "I taught server-side JavaScript using a practical question. What happens between an HTTP request and the response the client receives? We traced that path through middleware and routes in Express.",
        "workshop": "In Catania and Palermo, each group built a Node.js backend with a REST API. Students implemented the four CRUD operations to create, read, update and delete records."
      },
      "it": {
        "date": "mag 2024 – ago 2024",
        "title": "Architetture web e sviluppo backend",
        "org": "ITS Steve Jobs Academy",
        "description": "Ho insegnato JavaScript lato server partendo da una domanda concreta. Che cosa succede tra una richiesta HTTP e la risposta che riceve il client? Con Express abbiamo seguito quel percorso attraverso middleware e rotte.",
        "workshop": "A Catania e a Palermo, ogni gruppo ha sviluppato un backend in Node.js con un’API REST. Gli studenti hanno implementato le quattro operazioni CRUD per creare, leggere, modificare ed eliminare dati."
      },
      "teaching": true
    },
    {
      "en": {
        "date": "Sep 2022 – Jun 2023",
        "title": "Mobile Application Engineer",
        "org": "Neoped / Neostar",
        "description": "I led development of Neostar, the mobile app for doctors and patients, and contributed to the frontend architecture of the Neoped web platform."
      },
      "it": {
        "date": "set 2022 – giu 2023",
        "title": "Ingegnere applicazioni mobile",
        "org": "Neoped / Neostar",
        "description": "Ho guidato lo sviluppo di Neostar, l’app per medici e pazienti, e contribuito all’architettura frontend della piattaforma web Neoped."
      },
      "project": "health"
    },
    {
      "en": {
        "date": "Sep 2021 – Mar 2022",
        "title": "Mobile Application Engineer",
        "org": "Carrefour · B2C & B2B",
        "description": "As the team’s sole mobile developer, I maintained the customer app and the internal apps used on store handhelds."
      },
      "it": {
        "date": "set 2021 – mar 2022",
        "title": "Ingegnere applicazioni mobile",
        "org": "Carrefour · B2C e B2B",
        "description": "Come unico sviluppatore mobile del team ho seguito l’app per i clienti e quelle interne per i palmari dei punti vendita."
      },
      "project": "retail"
    },
    {
      "en": {
        "date": "Feb 2021 – Present",
        "title": "Freelance IT Engineer",
        "org": "Independent consulting",
        "description": "I managed mobile projects for RTM Play and Psicologia.io. Other assignments include technical leadership for Leonardo / Bit2Win and responsibility for MYCA’s applications and servers."
      },
      "it": {
        "date": "feb 2021 – in corso",
        "title": "Ingegnere informatico freelance",
        "org": "Consulenza indipendente",
        "description": "Ho coordinato i progetti mobile RTM Play e Psicologia.io. Tra gli altri incarichi, la guida tecnica per Leonardo / Bit2Win e la gestione delle applicazioni e dei server di MYCA."
      }
    },
    {
      "en": {
        "date": "Jan 2021 – Jul 2021",
        "title": "Front-End Engineer",
        "org": "DVCI / Industry 4.0 project",
        "description": "I built industrial dashboards and reusable components to monitor machines in real time."
      },
      "it": {
        "date": "gen 2021 – lug 2021",
        "title": "Ingegnere front-end",
        "org": "Progetto DVCI / Industry 4.0",
        "description": "Ho sviluppato dashboard industriali e componenti riutilizzabili per monitorare i macchinari in tempo reale."
      },
      "project": "industry"
    },
    {
      "en": {
        "date": "Oct 2018 – Feb 2021",
        "title": "Senior Full Stack Web Developer",
        "org": "OTO Travel Technology · Catania",
        "description": "I worked across Angular, PHP and databases, reviewed code and coordinated the team as project manager and Scrum Master.",
        "assignments": [
          "Costa Crociere · Catania · Oct 2018 – Oct 2019",
          "Welcome Travel Group · Milan · Oct 2019 – Jan 2020"
        ]
      },
      "it": {
        "date": "ott 2018 – feb 2021",
        "title": "Sviluppatore web full stack senior",
        "org": "OTO Travel Technology · Catania",
        "description": "Ho lavorato su Angular, PHP e database, curato la revisione del codice e coordinato il team come project manager e Scrum Master.",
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
        "description": "I developed risk management software for UniCredit Business Integrated Solution using Java EE, Spring, Oracle and Angular 2.",
        "assignments": [
          "UniCredit Services · Milan · Oct 2017 – Oct 2018"
        ]
      },
      "it": {
        "date": "ott 2017 – ott 2018",
        "title": "Sviluppatore full stack",
        "org": "Reply S.p.A. · Milano",
        "description": "Ho sviluppato software per la gestione del rischio per UniCredit Business Integrated Solution con Java EE, Spring, Oracle e Angular 2.",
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
          "id": "psicologia"
        },
        {
          "type": "project",
          "id": "rtm"
        },
        {
          "type": "project",
          "id": "retail"
        },
        {
          "type": "project",
          "id": "health"
        },
        {
          "type": "project",
          "id": "meedox"
        }
      ],
      "en": {
        "title": "Mobile Engineering",
        "text": "I’ve worked on course payments, live video, offline loyalty cards and messages between doctors and patients. Each app needed a different mix of web interfaces and native device features.",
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
        "text": "Ho lavorato sui pagamenti per i corsi, sulle dirette video, sulla carta fedeltà offline e sui messaggi tra medici e pazienti. Per ogni app ho scelto quali funzioni affidare al dispositivo e quali gestire nell’interfaccia web.",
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
