// Bilingual project records, roles and disciplines. Regenerate static pages after editing.
(() => {
  'use strict';
  const projects = [
    {
      "id": "identity",
      "category": [
        "featured",
        "enterprise",
        "freelance"
      ],
      "tags": [
        "Frontend architecture",
        "Application security",
        "Dependency management",
        "Release automation"
      ],
      "visual": "identity",
      "en": {
        "label": "Enterprise & freelance / Innovation · Identity",
        "title": "InfoCert / Digital identity",
        "summary": "As the frontend technical lead for two teams and more than 20 projects, I guided architectural decisions, implemented changes, addressed external audit findings and worked with DevOps to automate releases.",
        "role": "Front-End Engineer",
        "teams": [
          {
            "title": "Innovation / Demo portal",
            "work": [
              "I rebuilt the frontend of the portal where customers can try InfoCert services, from registration to digital signatures.",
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
        },
        "short": "Digital identity",
        "hook": "How one fix reaches several applications",
        "spot": "I worked with the DevOps team to automate releases of shared frontend libraries. We could publish a fix once and each team could choose when to update its applications."
      },
      "it": {
        "label": "Enterprise e freelance / Innovation · Identity",
        "title": "InfoCert / Identità digitale",
        "summary": "Come responsabile tecnico frontend di due team e oltre 20 progetti, guidavo le scelte architetturali, implementavo le modifiche, risolvevo i rilievi degli audit esterni e automatizzavo i rilasci con DevOps.",
        "role": "Front-End Engineer",
        "teams": [
          {
            "title": "Innovation / Portale demo",
            "work": [
              "Ho ricostruito il frontend del portale in cui i clienti possono provare i servizi di InfoCert, dalla registrazione alla firma digitale.",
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
        ],
        "short": "Identità digitale",
        "hook": "Una correzione per più applicazioni",
        "spot": "Con il team DevOps ho automatizzato il rilascio delle librerie frontend condivise. Bastava pubblicare la correzione una volta e ogni team poteva decidere quando aggiornare le proprie applicazioni."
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
        "Tailwind CSS",
        "TypeScript"
      ],
      "visual": "industry",
      "en": {
        "label": "INDUSTRY 4.0 / REAL-TIME",
        "title": "DVCI / Making machinery configurable",
        "summary": "How do you put a production line on a screen? In the DVCI editor, operators arrange machines, link them to OPC UA nodes and monitor them in real time.",
        "role": "Front-End Engineer",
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
              "text": "I built reporting charts with configurable data sources. At a vegetable packing plant, operators could track conveyor roller travel and washer water use. Reports highlighted faults, leaks and wear."
            }
          ],
          "value": "When an operator moves a motor on the diagram, the real motor keeps running. The sensor link needs to stay intact even as the layout changes.",
          "diagram": "The component library supplies machine types. An editable line arranges them; an inspector associates components with nodes. A change in the simulated signal updates the visual state."
        },
        "short": "DVCI",
        "hook": "Move a motor, keep the signal",
        "spot": "I used Angular and NgRx to keep the layout separate from live data. Operators could move a motor on the diagram while it stayed connected to the same OPC UA node."
      },
      "it": {
        "label": "INDUSTRY 4.0 / TEMPO REALE",
        "title": "DVCI / Modellare le macchine",
        "summary": "Come si porta una linea di produzione su uno schermo? Nell’editor di DVCI gli operatori dispongono i macchinari, li collegano ai nodi OPC UA e ne seguono lo stato in tempo reale.",
        "role": "Sviluppatore frontend",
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
              "text": "Ho sviluppato grafici con sorgenti dati configurabili. In un impianto di imbustamento degli ortaggi si potevano consultare i chilometri percorsi dai rulli dei nastri e il consumo d’acqua delle lavatrici. I report evidenziavano guasti, perdite e usura."
            }
          ],
          "value": "Se un operatore sposta un motore sul disegno, il motore reale continua a girare. Il collegamento al sensore deve rimanere valido anche mentre cambia la disposizione sullo schermo.",
          "diagram": "La libreria fornisce i tipi di macchinari. La linea configurabile li dispone; l’inspector associa i componenti ai nodi. Una variazione del segnale simulato modifica lo stato visualizzato."
        },
        "short": "DVCI",
        "hook": "Spostare un motore senza perdere il segnale",
        "spot": "Con Angular e NgRx ho separato la disposizione dei macchinari dai dati in tempo reale. Gli operatori potevano spostare un motore sullo schema mantenendo il collegamento al suo nodo OPC UA."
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
        "Beacon",
        "Salesforce",
        "REST",
        "TypeScript"
      ],
      "visual": "mobile",
      "en": {
        "label": "RETAIL / B2C & B2B",
        "title": "Carrefour mobile applications",
        "summary": "I was the sole mobile developer on a team working on Carrefour’s customer app and internal handheld apps. My work ranged from an offline loyalty card to offers triggered by nearby in-store beacons.",
        "role": "Mobile Application Engineer",
        "challenge": "A barcode must appear immediately, an offer depends on where a customer is in the store, and staff need current order data. Each feature has a different dependency.",
        "contribution": [
          "I made the loyalty barcode available on the phone without a connection.",
          "I worked on the proximity feature that showed offers when shoppers approached a beacon in the store.",
          "I built the Cordova messaging bridge between the shopping WebView and the native app, including permission handling.",
          "I integrated Salesforce REST services for order lookup and tracking on staff handhelds."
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
              "title": "Offers in the aisles",
              "text": "When a phone detected a nearby beacon, the app could show a relevant offer. That behaviour did not depend on whether the phone could reach the network."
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
          "diagram": "The figure traces the shared hybrid UI through the Cordova bridge into Android and iOS, separating shared application behavior from platform-specific permissions and hardware capabilities."
        },
        "storeNote": "These links open the current Carrefour Italia customer app. My work also covered internal apps for store staff.",
        "short": "Carrefour",
        "hook": "A loyalty card that works offline",
        "spot": "I made the loyalty card barcode available offline at checkout. I also worked on offers that appeared when a shopper’s phone came within range of an in-store beacon."
      },
      "it": {
        "label": "RETAIL / B2C E B2B",
        "title": "Applicazioni mobile Carrefour",
        "summary": "Ero l’unico sviluppatore mobile del team. Seguivo l’app per i clienti e quelle per i palmari del personale, dalla carta fedeltà offline alle offerte di prossimità nei punti vendita.",
        "role": "Sviluppatore di applicazioni mobile",
        "challenge": "Alla cassa il codice a barre serve subito. Un’offerta dipende dalla vicinanza a un reparto. Sul palmare del personale, invece, serve lo stato aggiornato dell’ordine.",
        "contribution": [
          "Ho reso il codice a barre della carta fedeltà disponibile sul telefono anche senza connessione.",
          "Ho lavorato alla funzione che mostrava le offerte quando il cliente si avvicinava a un beacon del punto vendita.",
          "Per la spesa online ho sviluppato il canale di messaggistica Cordova tra WebView e app nativa e gestito i permessi del dispositivo.",
          "Sui palmari del personale ho integrato i servizi REST di Salesforce per la ricerca e il monitoraggio degli ordini."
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
              "title": "Offerte tra gli scaffali",
              "text": "Quando il telefono rilevava un beacon nelle vicinanze, l’app poteva mostrare un’offerta pertinente. Quel comportamento non dipendeva dalla connessione di rete."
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
          "diagram": "La figura segue la UI ibrida attraverso il bridge Cordova verso Android e iOS, distinguendo comportamento applicativo, permessi e funzionalità hardware."
        },
        "storeNote": "I link portano all’app Carrefour Italia per i clienti. Il mio lavoro comprendeva anche le app interne per i punti vendita.",
        "short": "Carrefour",
        "hook": "La carta fedeltà senza connessione",
        "spot": "Per l’app Carrefour ho reso il codice a barre della carta fedeltà accessibile anche senza rete. Ho lavorato alle offerte che apparivano sul telefono in prossimità dei beacon del negozio."
      },
      "stores": {
        "ios": "https://apps.apple.com/it/app/carrefour-italia/id1496016087",
        "android": "https://play.google.com/store/apps/details?id=it.carrefour.mycarrefour&hl=it"
      }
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
        "Scrum",
        "Agile"
      ],
      "visual": "network",
      "en": {
        "label": "ENTERPRISE / CONSULTING",
        "title": "Leonardo / Bit2Win",
        "summary": "At Leonardo, I worked with a team adapting Bit2Win, a platform already in use. As Technical Lead I coordinated the changes. As Scrum Master I helped the team plan the work and review it against the original request.",
        "role": "Technical Lead · Scrum Master",
        "contribution": [
          "I coordinated the technical work needed to adapt Bit2Win to Leonardo’s requirements.",
          "I facilitated planning and reviews with the team, bringing the discussion back to what the request was meant to achieve."
        ],
        "challenge": "A request for a change describes what someone needs to do. On an existing platform, the team also has to understand which behaviours should stay the same.",
        "architecture": "The platform had a React frontend and a Python backend. Docker provided the environment for running the components. My role spanned the technical work and its coordination.",
        "decisions": [
          "I look at an existing feature from the user’s point of view before deciding where a change belongs.",
          "In a review I want to see the new behaviour alongside an example of something that must continue working."
        ],
        "detail": {
          "context": "The two roles asked different questions about the same request. As Technical Lead I needed to understand what the change touched. In planning I needed to help the team describe a piece of work it could review together.",
          "diagram": "Read the diagram from the existing platform through the client’s request to a change the team can review.",
          "steps": [
            {
              "title": "An illustrative request",
              "text": "Imagine a field that becomes mandatory for one kind of record. First describe when that rule applies and what happens to existing records."
            },
            {
              "title": "Scope the change",
              "text": "What feedback should the React interface give? Which checks belong in the Python service? The same rule should make sense at both points."
            },
            {
              "title": "Review two cases",
              "text": "Try a record that needs the field, then a record that can still be saved without it. Those two cases give a planning conversation a concrete ending."
            }
          ],
          "value": "A requirement becomes much easier to discuss when the team can show two examples side by side. One explains the change and the other marks its boundary."
        }
      },
      "it": {
        "label": "ENTERPRISE / CONSULENZA",
        "title": "Leonardo / Bit2Win",
        "summary": "Per Leonardo ho seguito l’adattamento di Bit2Win, una piattaforma già in uso. Come Tech Lead coordinavo le modifiche tecniche. Come Scrum Master affiancavo il team nella pianificazione e nella revisione del lavoro.",
        "role": "Tech Lead · Scrum Master",
        "contribution": [
          "Ho coordinato gli interventi tecnici per adattare Bit2Win ai requisiti di Leonardo.",
          "Ho facilitato la pianificazione e la revisione del lavoro con il team, tenendo come riferimento la richiesta iniziale."
        ],
        "challenge": "Una richiesta di modifica descrive ciò che una persona deve poter fare. Su una piattaforma esistente occorre anche capire quali comportamenti devono rimanere invariati.",
        "architecture": "La piattaforma aveva un frontend React e un backend Python. I componenti giravano in un ambiente Docker. Il mio incarico univa guida tecnica e coordinamento del lavoro.",
        "decisions": [
          "Prima di decidere dove intervenire, cerco di capire come si usa la funzione esistente.",
          "In una revisione voglio vedere sia il comportamento nuovo sia un esempio di ciò che deve continuare a funzionare."
        ],
        "detail": {
          "context": "I due ruoli mi portavano a leggere la stessa richiesta da due angolazioni. Come Tech Lead dovevo capirne le implicazioni tecniche. Nella pianificazione aiutavo il team a definire una parte di lavoro che potessimo verificare insieme.",
          "diagram": "Da sinistra a destra, la piattaforma di partenza, il requisito del cliente e la modifica che il team può verificare.",
          "steps": [
            {
              "title": "Un esempio ipotetico",
              "text": "Immagina che un campo diventi obbligatorio per un solo tipo di pratica. In quali casi si applica la regola? Che cosa succede alle pratiche già inserite?"
            },
            {
              "title": "Delimitare l’intervento",
              "text": "Quale messaggio dovrebbe mostrare l’interfaccia React? Quali controlli spettano al servizio Python? La stessa regola deve avere senso in entrambi i punti."
            },
            {
              "title": "Verificare due casi",
              "text": "Proverei a salvare una pratica per cui il campo è obbligatorio e una per cui rimane facoltativo. A quel punto il team ha due esempi concreti da discutere in revisione."
            }
          ],
          "value": "Quando il team può mostrare due esempi affiancati, discutere un requisito è più semplice. Un esempio chiarisce cosa cambia, l’altro indica il confine della modifica."
        }
      }
    },
    {
      "id": "travel",
      "category": [
        "enterprise"
      ],
      "tags": [
        "Angular",
        "PHP",
        "MySQL",
        "MariaDB",
        "Scrum",
        "Agile"
      ],
      "visual": "travel",
      "en": {
        "label": "ENTERPRISE / TRAVEL",
        "title": "OTO / Travel systems",
        "summary": "A passenger books a single trip. An agency may need to manage flights, transfers and vouchers for that same booking. At OTO I worked on both sides.",
        "role": "Senior Full Stack Developer · Team Lead",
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
          "scope": "I worked on the early stages of the agency system.",
          "diagram": "The diagram distinguishes public and partner interfaces from the agency workflow, then illustrates a trip assembled from vouchers, flights, transfers and stays."
        }
      },
      "it": {
        "label": "ENTERPRISE / TURISMO",
        "title": "OTO / Sistemi per il turismo",
        "summary": "Per chi prenota, una crociera è un viaggio solo. Per un’agenzia può includere voli, trasferimenti e voucher. In OTO ho lavorato sia ai siti per i viaggiatori sia agli strumenti per le agenzie.",
        "role": "Senior Full Stack Developer · Team Lead",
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
          "scope": "Il mio contributo al gestionale riguarda la fase iniziale.",
          "diagram": "Il diagramma distingue interfacce pubbliche e per i partner dal flusso gestionale, illustrando un viaggio composto da voucher, voli, trasferimenti e soggiorni."
        }
      },
      "url": "https://www.crocierecarnival.it/"
    },
    {
      "id": "myca",
      "category": [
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
        "summary": "As CTO at MYCA, I managed the applications, server and email on a limited budget. This diagram also includes WordPress and WooCommerce from my separate personal VPS.",
        "role": "CTO · Full-stack development, infrastructure and team leadership",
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
        "summary": "Come CTO di MYCA gestivo applicazioni, server e posta con un budget limitato. Lo schema comprende anche WordPress e WooCommerce, che ho configurato separatamente sulla mia VPS personale.",
        "role": "CTO · Sviluppo full stack, infrastruttura e guida del team",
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
        "label": "Energies / FPGA",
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
          "scope": "These results apply to the experimental setup described in our jointly published study in Energies, 11(4), 739. See Table 2 and Equation 13."
        }
      },
      "it": {
        "label": "Energies / FPGA",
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
          "scope": "I risultati valgono per la configurazione sperimentale dello studio che abbiamo pubblicato su Energies, 11(4), 739. Vedi tabella 2 ed equazione 13."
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
        "architecture": "The MultiF24 board used a 32-bit PIC32 microcontroller from Microchip Technology. I built on the existing firmware to evaluate power demand and switch loads according to priority.",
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
          "value": "A power reading tells you how much the system draws. To decide what to switch off, the controller also needs to know which appliances matter most."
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
        "architecture": "La scheda MultiF24 era basata su un microcontrollore PIC32 a 32 bit di Microchip Technology. Partendo dal firmware esistente, ho scritto la logica che valuta la potenza richiesta e gestisce i carichi in base alle priorità.",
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
          "value": "La misura della potenza dice quanto assorbe il sistema. Per scegliere cosa spegnere serve anche sapere quali apparecchi hanno la precedenza."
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
        "Tailwind CSS",
        "TypeScript"
      ],
      "visual": "health",
      "en": {
        "label": "FREELANCE / HEALTHCARE",
        "title": "Neoped / Neostar · Paediatric care",
        "summary": "I led mobile development on Neostar and helped design the Neoped web frontend. Clinics needed distinct branding, while doctors and patients needed different permissions even in the same clinic.",
        "role": "Mobile Application Engineer",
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
          "diagram": "The figure represents the clinic–patient relationship, with messaging, scheduling and prescription workflows connected by the application layer."
        }
      },
      "it": {
        "label": "FREELANCE / SANITÀ",
        "title": "Neoped / Neostar · Pediatria",
        "summary": "Ho guidato lo sviluppo mobile di Neostar e contribuito all’architettura web di Neoped. Ogni clinica aveva il proprio marchio. Nella stessa clinica medici e pazienti avevano permessi diversi.",
        "role": "Sviluppatore di applicazioni mobile",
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
        "summary": "My first full-stack assignment at Reply took me from the Angular interfaces used for risk management to the Java services behind them at UniCredit.",
        "role": "Full Stack Developer",
        "contribution": [
          "I built frontend screens with Angular 2, HTML5 and CSS3.",
          "I also worked on the Java services, following a request from the interface into the backend."
        ],
        "brief": "The application used Angular 2, Java EE, Spring and Spring Boot alongside two proprietary frameworks, XFrame and XFrame2. It ran on WebSphere with an Oracle database."
      },
      "it": {
        "label": "ENTERPRISE / BANCARIO",
        "title": "Reply / Gestione del rischio per UniCredit",
        "summary": "Nel mio primo incarico full stack in Reply ho lavorato sulle interfacce Angular per la gestione del rischio di UniCredit e sui servizi Java che le alimentavano.",
        "role": "Full Stack Developer",
        "contribution": [
          "Ho sviluppato le schermate in Angular 2, HTML5 e CSS3.",
          "Sul backend ho lavorato con Java EE, Spring e Spring Boot, seguendo il percorso delle richieste dall’interfaccia ai servizi."
        ],
        "brief": "L’applicazione affiancava a Java EE e Spring i framework proprietari XFrame e XFrame2. Il server applicativo era WebSphere e il database Oracle."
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
        "Tailwind CSS",
        "TypeScript"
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
        "MySQL",
        "TypeScript"
      ],
      "visual": "video",
      "en": {
        "label": "FREELANCE / MEDIA",
        "title": "RTM Play / Live and on demand",
        "summary": "I carried out most of the web and mobile development for RTM Play, a platform for live TV, event replays and interviews.",
        "role": "Freelance · Web & Mobile Developer",
        "contribution": [
          "Built the web and mobile clients with Vue, Vite, Ionic 6 and Capacitor.",
          "Integrated video playback and streaming with the api.video SDK and bunny.net, alongside a Laravel 9 and MySQL backend.",
          "Implemented the interfaces for navigating the live broadcast and on-demand content."
        ],
        "challenge": "Bring live broadcasts and recorded programmes together in a web and mobile experience.",
        "architecture": "A shared Vue client for web and mobile, connected to the application backend and video services.",
        "decisions": [
          "Keep live playback and on-demand browsing distinct while sharing the client architecture.",
          "Use dedicated video services for streaming rather than treating video as an ordinary static asset."
        ],
        "detail": {
          "context": "RTM Play lets viewers follow a broadcast as it happens or return later to watch events, interviews and programmes. The two viewing modes serve different needs.",
          "diagram": "The drawing follows the video signal from its source through streaming services to the web and mobile client.",
          "steps": [
            {
              "title": "Live broadcast",
              "text": "The live player is the entry point for viewers who want to tune in immediately."
            },
            {
              "title": "Replay catalogue",
              "text": "Recorded programmes and interviews can be browsed and selected independently of the live schedule."
            },
            {
              "title": "Video integration",
              "text": "The client connects content navigation with video playback through the streaming services."
            }
          ],
          "value": "One product brings the immediacy of live television and the flexibility of an on-demand catalogue to the browser and the phone."
        }
      },
      "it": {
        "label": "FREELANCE / MEDIA",
        "title": "RTM Play / Dirette e repliche",
        "summary": "Per RTM Play ho realizzato la gran parte dello sviluppo web e mobile di una piattaforma per dirette TV, repliche di eventi e interviste.",
        "role": "Freelance · Sviluppatore web e mobile",
        "contribution": [
          "Ho sviluppato i client web e mobile con Vue, Vite, Ionic 6 e Capacitor.",
          "Ho integrato player e streaming video con l’SDK di api.video e bunny.net. Il backend utilizzava Laravel 9 e MySQL.",
          "Ho realizzato le interfacce per navigare tra la diretta e i contenuti on demand."
        ],
        "challenge": "Riunire dirette e programmi registrati in un’esperienza accessibile dal web e dal telefono.",
        "architecture": "Un client Vue condiviso tra web e mobile, collegato al backend applicativo e ai servizi video.",
        "decisions": [
          "Distinguere la visione in diretta dalla navigazione on demand, mantenendo una base applicativa condivisa.",
          "Affidare lo streaming a servizi video dedicati, invece di trattare i filmati come semplici risorse statiche."
        ],
        "detail": {
          "context": "RTM Play permette di seguire una trasmissione mentre va in onda oppure tornare in seguito per rivedere eventi, interviste e programmi. Sono due modi diversi di fruire dei contenuti.",
          "diagram": "La figura segue il segnale video dalla sorgente, attraverso i servizi di streaming, fino al client web e mobile.",
          "steps": [
            {
              "title": "La diretta",
              "text": "Il player live è il punto di accesso per chi vuole collegarsi subito alla trasmissione."
            },
            {
              "title": "Il catalogo delle repliche",
              "text": "I programmi registrati e le interviste si possono consultare e selezionare indipendentemente dal palinsesto."
            },
            {
              "title": "L’integrazione video",
              "text": "Il client collega la navigazione dei contenuti alla riproduzione tramite i servizi di streaming."
            }
          ],
          "value": "Un unico prodotto porta l’immediatezza della televisione in diretta e la libertà dei contenuti on demand nel browser e sul telefono."
        }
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
        "MySQL",
        "TypeScript"
      ],
      "visual": "mobile",
      "en": {
        "label": "FREELANCE / PROFESSIONAL EDUCATION",
        "title": "Psicologia.io / Seminars and lessons",
        "summary": "I carried out most of the mobile development for Psicologia.io, bringing professional training, live seminars and recorded video lessons to iOS and Android.",
        "role": "Freelance · Mobile Developer",
        "contribution": [
          "Developed the mobile client with Vue, Vite, Ionic 6 and Capacitor.",
          "Integrated the Drupal API to display courses and training content.",
          "Worked on video players and streaming for the consumption of recorded lessons and access to live events.",
          "Integrated Apple Pay and Google Pay into the purchase flow; the backend used Laravel 9 and MySQL."
        ],
        "challenge": "Bring the training experience of the web platform to mobile, from finding a course to watching a lesson.",
        "architecture": "An Ionic client connected to Drupal for content, a Laravel and MySQL backend, video playback and native payment services.",
        "decisions": [
          "Use the web platform’s content as the basis for the mobile experience.",
          "Distinguish scheduled live events from recorded lessons available on demand."
        ],
        "detail": {
          "context": "Psicologia.io offers professional education in psychology through courses, seminars, conferences, live webinars and recorded lessons. The app brings the same training experience to mobile devices.",
          "diagram": "The drawing shows the app at the centre, connecting payment services and the content API.",
          "steps": [
            {
              "title": "Discover a course",
              "text": "The catalogue brings together different training formats, with the information needed to choose a course."
            },
            {
              "title": "Access training",
              "text": "Live seminars are tied to scheduled events; recorded lessons can be watched at a convenient time from the user’s media library."
            },
            {
              "title": "Watch the lesson",
              "text": "My work on player integration and video streaming connects course content with the actual viewing experience on a phone."
            }
          ],
          "value": "The app accompanies the user from choosing a training course to consuming its video content, instead of simply presenting a catalogue."
        }
      },
      "it": {
        "label": "FREELANCE / FORMAZIONE PROFESSIONALE",
        "title": "Psicologia.io / Seminari e lezioni",
        "summary": "Per Psicologia.io ho realizzato la gran parte dello sviluppo mobile, portando formazione professionale, seminari in diretta e videolezioni registrate su iOS e Android.",
        "role": "Freelance · Sviluppatore mobile",
        "contribution": [
          "Ho sviluppato il client mobile con Vue, Vite, Ionic 6 e Capacitor.",
          "Ho integrato le API di Drupal per consultare corsi e contenuti formativi.",
          "Ho lavorato sul player e sullo streaming video per la fruizione delle lezioni registrate e l’accesso agli eventi in diretta.",
          "Ho integrato Apple Pay e Google Pay nel flusso di acquisto; il backend utilizzava Laravel 9 e MySQL."
        ],
        "challenge": "Trasferire sul telefono l’esperienza formativa del portale, dalla ricerca di un corso alla visione della lezione.",
        "architecture": "Un client Ionic collegato a Drupal per i contenuti, a un backend Laravel e MySQL, alla riproduzione video e ai servizi di pagamento nativi.",
        "decisions": [
          "Usare i contenuti del portale come base per l’esperienza mobile.",
          "Distinguere gli appuntamenti in diretta dalle lezioni registrate fruibili on demand."
        ],
        "detail": {
          "context": "Psicologia.io offre formazione professionale in psicologia attraverso corsi, seminari, convegni, webinar in diretta e lezioni registrate. L’app porta la stessa esperienza formativa sui dispositivi mobili.",
          "diagram": "La figura mostra l’app al centro, collegata ai servizi di pagamento e alle API dei contenuti.",
          "steps": [
            {
              "title": "Scegliere un corso",
              "text": "Il catalogo riunisce diversi formati formativi, con le informazioni necessarie per orientarsi nella scelta."
            },
            {
              "title": "Accedere alla formazione",
              "text": "I seminari in diretta seguono un calendario; le registrazioni sono consultabili dalla propria mediateca quando si preferisce."
            },
            {
              "title": "Seguire la lezione",
              "text": "Il lavoro sul player e sullo streaming collega i contenuti del corso alla visione effettiva dei video sul telefono."
            }
          ],
          "value": "L’app accompagna l’utente dalla scelta del percorso formativo alla fruizione dei video, senza limitarsi a presentare un catalogo."
        }
      },
      "url": "https://www.psicologia.io/"
    },
    {
      "id": "cami",
      "category": [
        "freelance"
      ],
      "tags": [
        "WordPress",
        "Network infrastructure",
        "Video streaming",
        "OBS Studio",
        "AV integration",
        "Service digitization"
      ],
      "visual": "network",
      "en": {
        "label": "CONSULTING / HEALTH & FITNESS",
        "title": "C.A.M.I. / A connected fitness centre",
        "summary": "As technical director, I selected the equipment and oversaw installation of the network, digital services and audiovisual systems for a multifunctional fitness centre.",
        "role": "Technical Director",
        "contribution": [
          "Selected routers, computers, monitors, cameras, cabling, wireless microphones, audio interfaces and video capture hardware; oversaw installation and configured the internal network and software.",
          "Set up the WordPress platform with booking plugins for classes and reservations, staff management, social media connections and online payments.",
          "Configured the control room for local and external class streaming, videoconferencing and recording with OBS, cameras, wireless and condenser microphones, audio and video interfaces.",
          "Reused displays from old laptops to build auxiliary monitors."
        ],
        "challenge": "Connect the physical spaces, online services and audiovisual production in one working ecosystem.",
        "architecture": "An internal network connects the workstations and audiovisual equipment. WordPress handles online services, while the control room manages audio and video capture, recording and streaming.",
        "decisions": [
          "Select equipment according to the services it must support, not as isolated purchases.",
          "Reuse existing hardware where practical, including laptop displays for auxiliary monitoring."
        ],
        "detail": {
          "context": "The Centro Attività Motoria Integrata combines physical activity and health services. The challenge was to make the facility work as a connected environment: from class reservations and payments to broadcasting activities from its rooms.",
          "diagram": "The diagram represents three connected areas: audiovisual capture, the network and control room, and digital services for users.",
          "steps": [
            {
              "title": "Equipment and installation",
              "text": "I selected the hardware for the facility and followed its installation, from network cabling to the workstations, screens and audiovisual devices."
            },
            {
              "title": "Digital services",
              "text": "WordPress brought together class booking, reservations, staff management, online payments and links to social channels."
            },
            {
              "title": "Live production and conferencing",
              "text": "Cameras and wireless microphones supported class streaming; condenser microphones and audio interfaces supported videoconferences. OBS handled audiovisual production and recording, with local and external streaming."
            },
            {
              "title": "Practical reuse",
              "text": "I assembled auxiliary displays using screens recovered from old laptops, giving existing equipment a new use."
            }
          ],
          "value": "My role connected technology selection, physical installation and software configuration to the everyday services the centre needed."
        }
      },
      "it": {
        "label": "CONSULENZA / SALUTE E FITNESS",
        "title": "C.A.M.I. / Una palestra connessa",
        "summary": "Come direttore tecnico ho selezionato le apparecchiature e seguito l’installazione della rete, dei servizi digitali e dei sistemi audiovisivi di una palestra multifunzionale.",
        "role": "Direttore tecnico",
        "contribution": [
          "Ho selezionato router, PC, monitor, videocamere, cablaggi, radiomicrofoni, schede audio e di acquisizione video; ho seguito l’installazione e configurato la rete interna e i software.",
          "Ho configurato la piattaforma WordPress con plugin per la prenotazione dei corsi, la gestione del personale, il collegamento ai social e i pagamenti online.",
          "Ho configurato la regia per lo streaming locale ed esterno dei corsi, le videoconferenze e la registrazione, con OBS, videocamere, radiomicrofoni, microfoni a condensatore e interfacce audio/video.",
          "Ho recuperato schermi da vecchi portatili per realizzare monitor di servizio."
        ],
        "challenge": "Collegare spazi fisici, servizi online e produzione audiovisiva in un unico ecosistema funzionante.",
        "architecture": "La rete interna collega le postazioni informatiche e le apparecchiature audiovisive. WordPress gestisce i servizi online, mentre la regia si occupa di acquisizione audio e video, registrazione e streaming.",
        "decisions": [
          "Scegliere le apparecchiature in funzione dei servizi da realizzare, non come acquisti isolati.",
          "Riutilizzare l’hardware disponibile dove possibile, recuperando anche schermi per i monitor di servizio."
        ],
        "detail": {
          "context": "Il Centro Attività Motoria Integrata riunisce attività dedicate al movimento e alla salute. L’obiettivo era rendere la struttura un ambiente connesso, dalle prenotazioni e dai pagamenti alla trasmissione delle attività svolte nelle sale.",
          "diagram": "La figura rappresenta tre aree collegate: l’acquisizione audiovisiva, la rete e la regia, i servizi digitali per gli utenti.",
          "steps": [
            {
              "title": "Apparecchiature e installazione",
              "text": "Ho selezionato l’hardware per la struttura e seguito l’installazione, dal cablaggio della rete alle postazioni, agli schermi e ai dispositivi audiovisivi."
            },
            {
              "title": "Servizi digitali",
              "text": "La piattaforma WordPress riuniva prenotazioni dei corsi, gestione del personale, pagamenti online e collegamenti ai canali social."
            },
            {
              "title": "Regia e videoconferenze",
              "text": "Videocamere e radiomicrofoni servivano per lo streaming dei corsi; microfoni a condensatore e schede audio per le videoconferenze. Con OBS ho gestito la produzione audiovisiva e la registrazione, oltre allo streaming locale ed esterno."
            },
            {
              "title": "Riutilizzo dell’hardware",
              "text": "Ho assemblato monitor di servizio recuperando i pannelli di vecchi portatili, dando una nuova funzione a componenti già disponibili."
            }
          ],
          "value": "Il mio ruolo ha collegato scelta delle tecnologie, installazione fisica e configurazione software alle esigenze quotidiane della struttura."
        }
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
        "title": "MetalLens / Hardware inventory",
        "summary": "MetalLens is an independent hardware inventory and diagnostics prototype that can boot from a Linux USB drive, without relying on the installed operating system.",
        "role": "Independent project · Prototype",
        "challenge": "Explore hardware information independently of a conventional installed operating system.",
        "contribution": [
          "I built the Linux inventory component in Rust and connected it to the React interface through Tauri.",
          "I made the diagnostic environment bootable from USB."
        ],
        "architecture": "Rust, Tauri and React running in a bootable Linux USB environment.",
        "decisions": [
          "Separate hardware access from the interface.",
          "Boot from USB to inspect hardware independently of the installed operating system."
        ],
        "detail": {
          "context": "MetalLens starts from a USB drive and provides a Linux environment for hardware inventory and diagnostics, independent of the operating system installed on the machine.",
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
              "title": "Booting from USB",
              "text": "The Linux inventory runs on actual hardware and can be accessed by booting from USB. Windows behavior remains simulated."
            }
          ],
          "value": "Keeping data collection separate from display lets me work on the interface with simulated data. The prototype reads actual hardware on Linux.",
          "diagram": "The visual shows hardware and system interfaces feeding a local inventory layer and desktop UI."
        }
      },
      "it": {
        "label": "INDIPENDENTE / PROTOTIPO",
        "title": "MetalLens / Inventario hardware",
        "summary": "MetalLens è un prototipo indipendente per inventario e diagnostica hardware, già avviabile da una chiavetta USB Linux, senza dipendere dal sistema operativo installato.",
        "role": "Progetto indipendente · Prototipo",
        "challenge": "Esplorare le informazioni hardware indipendentemente da un sistema operativo convenzionale installato.",
        "contribution": [
          "Con Rust ho realizzato la parte che raccoglie i dati su Linux. Tauri la collega all’interfaccia React.",
          "Ho reso l’ambiente diagnostico avviabile da USB."
        ],
        "architecture": "Rust, Tauri e React in un ambiente Linux avviabile da USB.",
        "decisions": [
          "Separare accesso hardware e interfaccia.",
          "Avviare da USB per ispezionare l’hardware indipendentemente dal sistema operativo installato."
        ],
        "detail": {
          "context": "MetalLens si avvia da una chiavetta USB e mette a disposizione un ambiente Linux per inventario e diagnostica hardware, indipendente dal sistema operativo presente sulla macchina.",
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
              "title": "Avvio da USB",
              "text": "L’inventario Linux legge l’hardware reale ed è accessibile avviando il sistema da USB. Il comportamento su Windows rimane simulato."
            }
          ],
          "value": "Separare la raccolta dei dati dalla loro visualizzazione mi permette di lavorare sull’interfaccia anche con dati simulati. Nel prototipo la lettura effettiva dell’hardware avviene su Linux.",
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
        "title": "AUTOCaT / Scene changes",
        "summary": "A scene change can mark a useful place to cut a video. My app uses FFmpeg to detect those points and split the footage into clips.",
        "role": "Creator",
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
        "title": "AUTOCaT / Cambi di scena",
        "summary": "Un cambio di scena può indicare dove tagliare un video. In AUTOCaT uso FFmpeg per individuare questi punti e dividere il filmato in clip.",
        "role": "Autore",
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
        "title": "Mercury / Concurrent chat",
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
        "title": "Mercury / Chat concorrente",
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
      "tags": [],
      "visual": "ai",
      "en": {
        "label": "APPLIED AI / R&D",
        "title": "CircuitGPT / A.I. circuit generation",
        "summary": "CircuitGPT is a personal experiment in generating circuits with a language model, based on the MastroGPT project.",
        "role": "Personal project",
        "challenge": "Explore how a language model can turn a circuit request into a proposed design.",
        "contribution": [
          "Developed my own version of the circuit-generation experiment."
        ],
        "architecture": "A standalone experiment focused on the request, the model and the resulting circuit.",
        "decisions": [
          "Keep the experiment focused on circuit generation.",
          "Treat the output as a proposal to be checked, not as a verified design."
        ],
        "detail": {
          "context": "The experiment investigates how a textual request can become a circuit proposal.",
          "steps": [
            {
              "title": "From request to circuit",
              "text": "A language model interprets the request and produces a proposed circuit."
            },
            {
              "title": "Generation and verification",
              "text": "The proposed design still needs engineering checks before it can be considered correct."
            }
          ],
          "value": "Generating an answer and demonstrating that a circuit works are two distinct engineering tasks.",
          "diagram": "The figure separates the request, the generated circuit and its subsequent verification."
        }
      },
      "it": {
        "label": "AI APPLICATA / R&S",
        "title": "CircuitGPT / Generazione A.I. di circuiti",
        "summary": "CircuitGPT è un esperimento personale sulla generazione di circuiti con un modello linguistico, sviluppato basandomi su MastroGPT.",
        "role": "Progetto personale",
        "challenge": "Esplorare come un modello linguistico possa trasformare una richiesta in una proposta di circuito.",
        "contribution": [
          "Ho sviluppato una mia versione dell’esperimento di generazione dei circuiti."
        ],
        "architecture": "Un esperimento autonomo, incentrato sulla richiesta, sul modello e sul circuito risultante.",
        "decisions": [
          "Concentrare l’esperimento sulla generazione del circuito.",
          "Trattare il risultato come una proposta da verificare, non come un progetto già validato."
        ],
        "detail": {
          "context": "L’esperimento esplora il passaggio da una richiesta testuale a una proposta di circuito.",
          "steps": [
            {
              "title": "Dalla richiesta al circuito",
              "text": "Il modello linguistico interpreta la richiesta e propone un circuito."
            },
            {
              "title": "Generazione e verifica",
              "text": "La proposta richiede ancora verifiche ingegneristiche prima di poter essere considerata corretta."
            }
          ],
          "value": "Generare una risposta e dimostrare che un circuito funziona sono due operazioni ingegneristiche distinte.",
          "diagram": "La figura separa la richiesta, il circuito generato e la successiva verifica."
        }
      }
    }
  ];
  const roles = [
    {
      "project": "identity",
      "engagement": true,
      "en": {
        "title": "Front-End Engineer",
        "org": "InfoCert · Innovation / Identity",
        "description": "I was the frontend technical lead for two teams and more than 20 projects, combining architectural decisions and implementation, from application migrations to resolving security audit findings."
      },
      "it": {
        "title": "Front-End Engineer",
        "org": "InfoCert · Innovation / Identity",
        "description": "Come responsabile tecnico frontend di due team e oltre 20 progetti, univo scelte architetturali e sviluppo, dalle migrazioni applicative alla risoluzione dei rilievi di sicurezza."
      }
    },
    {
      "en": {
        "title": "Web Architecture & Backend Development",
        "org": "ITS Steve Jobs Academy",
        "description": "I taught server-side JavaScript. My students and I traced HTTP requests through Express middleware and routes to see how the server builds a response.",
        "workshop": "Each group built a Node.js backend with a REST API. Students implemented the four CRUD operations to create, read, update and delete records."
      },
      "it": {
        "title": "Architetture web e sviluppo backend",
        "org": "ITS Steve Jobs Academy",
        "description": "Ho insegnato a sviluppare applicazioni lato server in JavaScript. Con gli studenti abbiamo seguito il percorso di una richiesta HTTP attraverso i middleware e le rotte di Express fino alla risposta del server.",
        "workshop": "Ogni gruppo ha sviluppato un backend in Node.js con un’API REST. Gli studenti hanno implementato le quattro operazioni CRUD per creare, leggere, modificare ed eliminare dati."
      },
      "teaching": true
    },
    {
      "en": {
        "title": "Mobile Application Engineer",
        "org": "Neoped / Neostar",
        "description": "I led mobile development for Neostar and contributed to the frontend architecture of Neoped on the web."
      },
      "it": {
        "title": "Sviluppatore di applicazioni mobile",
        "org": "Neoped / Neostar",
        "description": "La mia responsabilità principale era lo sviluppo mobile di Neostar. Sul versante web ho contribuito all’architettura frontend di Neoped."
      },
      "project": "health",
      "engagement": true
    },
    {
      "en": {
        "title": "Mobile Application Engineer",
        "org": "Carrefour · B2C & B2B",
        "description": "As the team’s only mobile developer, I worked on the customer app and store handhelds, including offline loyalty cards, beacon-triggered offers and order lookup."
      },
      "it": {
        "title": "Sviluppatore di applicazioni mobile",
        "org": "Carrefour · B2C e B2B",
        "description": "Unico sviluppatore mobile del team, seguivo l’app per i clienti e i palmari dei negozi. Ho lavorato alla carta offline, alle offerte di prossimità con beacon e alla consultazione degli ordini."
      },
      "project": "retail",
      "engagement": true
    },
    {
      "current": true,
      "en": {
        "title": "Freelance IT Engineer",
        "org": "Independent consulting",
        "description": "As Technical Lead and Scrum Master, I coordinated the adaptation of Bit2Win for Leonardo. I carried out most of the development for RTM Play and Psicologia.io and managed applications and infrastructure at MYCA."
      },
      "it": {
        "title": "Ingegnere informatico freelance",
        "org": "Consulenza indipendente",
        "description": "Come Tech Lead e Scrum Master ho coordinato l’adattamento di Bit2Win per Leonardo. Ho realizzato la gran parte dello sviluppo di RTM Play e Psicologia.io e gestito le applicazioni e l’infrastruttura di MYCA."
      }
    },
    {
      "en": {
        "title": "Front-End Engineer",
        "org": "DVCI / Industry 4.0 project",
        "description": "My remit covered the industrial dashboard’s frontend architecture, from the production line editor to live monitoring."
      },
      "it": {
        "title": "Sviluppatore frontend",
        "org": "Progetto DVCI / Industry 4.0",
        "description": "Il mio compito era progettare il frontend della dashboard industriale, dall’editor delle linee di produzione al monitoraggio in tempo reale."
      },
      "project": "industry",
      "engagement": true
    },
    {
      "en": {
        "title": "Senior Full Stack Web Developer",
        "org": "OTO Travel Technology",
        "description": "Alongside full-stack development, I reviewed code, planned projects and coordinated the team as Scrum Master.",
        "assignments": [
          "Costa Crociere",
          "Welcome Travel Group"
        ]
      },
      "it": {
        "title": "Sviluppatore web full stack senior",
        "org": "OTO Travel Technology",
        "description": "Accanto allo sviluppo full stack seguivo la revisione del codice, la pianificazione dei progetti e il coordinamento del team come Scrum Master.",
        "assignments": [
          "Costa Crociere",
          "Welcome Travel Group"
        ]
      },
      "project": "travel"
    },
    {
      "en": {
        "title": "Full Stack Developer",
        "org": "Reply S.p.A.",
        "description": "My first assignment was in risk management at UniCredit Business Integrated Solution, working on the frontend and Java services.",
        "assignments": [
          "UniCredit Services"
        ]
      },
      "it": {
        "title": "Sviluppatore full stack",
        "org": "Reply S.p.A.",
        "description": "Il mio primo incarico riguardava il software per la gestione del rischio di UniCredit Business Integrated Solution. Lavoravo sia sul frontend sia sui servizi Java.",
        "assignments": [
          "UniCredit Services"
        ]
      },
      "project": "banking"
    }
  ];
  const disciplines = [
    {
      "id": "frontend",
      "visual": "parametric",
      "links": ["identity","industry","travel","myca","health","banking","meedox","rtm","autocat"].map(id => ({type:"project", id})),
      "en": {
        "title": "Frontend Architecture",
        "text": "I design components that multiple applications can share. During migrations from Angular 14 to 21, I checked library compatibility to decide which applications to upgrade first.",
        "meta": "Technologies",
        "related": "Related work",
        "figure": "FIG. 02  /  PARAMETRIC GEOMETRY",
        "technologies": [
          "Angular",
          "TypeScript",
          "NgRx",
          "Reactive Forms",
          "React",
          "Vue",
          "JavaScript",
          "Sass",
          "Tailwind CSS",
          "Vite",
          "CSP",
          "OpenID Connect"
        ]
      },
      "it": {
        "title": "Architettura frontend",
        "text": "Progetto componenti che più applicazioni possono condividere. Nelle migrazioni da Angular 14 a 21 ho verificato la compatibilità delle librerie per stabilire quali applicazioni aggiornare per prime.",
        "meta": "Tecnologie",
        "related": "Lavori collegati",
        "figure": "FIG. 02  /  GEOMETRIA PARAMETRICA",
        "technologies": [
          "Angular",
          "TypeScript",
          "NgRx",
          "Reactive Forms",
          "React",
          "Vue",
          "JavaScript",
          "Sass",
          "Tailwind CSS",
          "Vite",
          "CSP",
          "OpenID Connect"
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
        "text": "I use Ionic to build iOS and Android apps from a shared codebase. In Neostar, I made each clinic’s branding configurable and managed access for doctors and patients separately.",
        "meta": "Technologies",
        "related": "Related work",
        "figure": "FIG. 03  /  SIGNAL PROPAGATION",
        "technologies": [
          "Ionic",
          "Capacitor",
          "Cordova",
          "Android / iOS",
          "WebView",
          "Shadow DOM",
          "Firebase",
          "Push notifications",
          "Beacon"
        ]
      },
      "it": {
        "title": "Ingegneria mobile",
        "text": "Uso Ionic per sviluppare app iOS e Android da un’unica base di codice. In Neostar ho reso configurabile il tema grafico di ogni clinica e gestito separatamente i permessi di medici e pazienti.",
        "meta": "Tecnologie",
        "related": "Lavori collegati",
        "figure": "FIG. 03  /  PROPAGAZIONE DEL SEGNALE",
        "technologies": [
          "Ionic",
          "Capacitor",
          "Cordova",
          "Android / iOS",
          "WebView",
          "Shadow DOM",
          "Firebase",
          "Notifiche push",
          "Beacon"
        ]
      }
    },
    {
      "id": "systems",
      "visual": "field",
      "links": ["myca","autocat","banking","rtm","psicologia"].map(id => ({type:"project", id})),
      "en": {
        "title": "Backend & infrastructure",
        "text": "At MYCA I built APIs in Node.js and configured NGINX on Debian to route requests to the right application. When a request fails, I compare the proxy and application logs to pinpoint the cause.",
        "meta": "Technologies",
        "related": "Related work",
        "figure": "FIG. 04  /  COMPUTATIONAL FIELD",
        "technologies": [
          "Node.js",
          "Express",
          "NestJS",
          "Strapi",
          "Java",
          "Spring Boot",
          "PHP",
          "Laravel",
          "Python",
          "REST",
          "WebSocket",
          "OPC UA",
          "MySQL",
          "MongoDB",
          "Redis",
          "Linux",
          "NGINX",
          "Docker",
          "Kubernetes",
          "GitLab CI/CD"
        ]
      },
      "it": {
        "title": "Backend e infrastruttura",
        "text": "Per MYCA ho sviluppato API in Node.js e configurato NGINX su Debian per indirizzare le richieste alle diverse applicazioni. Quando una richiesta fallisce, confronto i log del proxy e dell’applicazione per risalire alla causa.",
        "meta": "Tecnologie",
        "related": "Lavori collegati",
        "figure": "FIG. 04  /  CAMPO COMPUTAZIONALE",
        "technologies": [
          "Node.js",
          "Express",
          "NestJS",
          "Strapi",
          "Java",
          "Spring Boot",
          "PHP",
          "Laravel",
          "Python",
          "REST",
          "WebSocket",
          "OPC UA",
          "MySQL",
          "MongoDB",
          "Redis",
          "Linux",
          "NGINX",
          "Docker",
          "Kubernetes",
          "GitLab CI/CD"
        ]
      }
    },
    {
      "id": "leadership",
      "visual": "recursive",
      "links": ["leonardo","identity","health","travel","cami"].map(id => ({type:"project", id})),
      "en": {
        "title": "Technical Leadership",
        "text": "I served as Tech Lead and Scrum Master for the team adapting Bit2Win for Leonardo. In reviews, I ask the team to demonstrate what changes for users and check that existing workflows still work.",
        "meta": "Practice",
        "related": "Related work",
        "figure": "FIG. 05  /  RECURSIVE STRUCTURES",
        "technologies": [
          "Scrum",
          "Agile",
          "SAFe",
          "Jira",
          "Confluence",
          "Code review",
          "Mentoring"
        ]
      },
      "it": {
        "title": "Leadership tecnica",
        "text": "Per Leonardo ho coordinato il lavoro su Bit2Win come Tech Lead e Scrum Master. In revisione chiedo al team di mostrare cosa cambia per l’utente e verifico che i flussi esistenti continuino a funzionare.",
        "meta": "Pratica",
        "related": "Lavori collegati",
        "figure": "FIG. 05  /  STRUTTURE RICORSIVE",
        "technologies": [
          "Scrum",
          "Agile",
          "SAFe",
          "Jira",
          "Confluence",
          "Revisione del codice",
          "Mentoring"
        ]
      }
    },
    {
      "id": "research",
      "visual": "clock",
      "links": ["fpga","energy","ai","metallens","concurrent","autocat"].map(id => ({type:"project", id})),
      "en": {
        "title": "Research & Engineering",
        "text": "I used Simulink to design a controller that decides which household loads to disconnect when demand exceeds the power limit. I adapted the generated C code for the MultiF24 board and checked the switching order on the prototype.",
        "meta": "Technologies",
        "related": "Related work",
        "figure": "FIG. 06  /  RECURSIVE CLOCK",
        "technologies": [
          "FPGA",
          "Zynq-7000",
          "Vivado",
          "VHDL",
          "Verilog",
          "Partial reconfiguration",
          "C",
          "Rust",
          "MATLAB",
          "Simulink",
          "OMNeT++",
          "IoT"
        ]
      },
      "it": {
        "title": "Ricerca e ingegneria",
        "text": "In Simulink ho progettato un controllore che decide quali carichi scollegare quando la richiesta supera la potenza disponibile. Ho adattato il codice C generato alla scheda MultiF24 e verificato sul prototipo l’ordine di distacco.",
        "meta": "Tecnologie",
        "related": "Lavori collegati",
        "figure": "FIG. 06  /  CLOCK RICORSIVO",
        "technologies": [
          "FPGA",
          "Zynq-7000",
          "Vivado",
          "VHDL",
          "Verilog",
          "Riconfigurazione parziale",
          "C",
          "Rust",
          "MATLAB",
          "Simulink",
          "OMNeT++",
          "IoT"
        ]
      }
    }
  ];
  // Related domains from the professional profile, separate from a client's published stack.
  const topics = {
    identity: ['Angular', 'TypeScript', 'CSP', 'Content Security Policy', 'OCR', 'OIDC',
      'OpenID Connect', 'OTP', '2FA', 'onboarding', 'white-label', 'i18n', 'autenticazione', 'authentication'],
    retail: ['offline', 'beacons', 'proximity', 'prossimità', 'loyalty card', 'carta fedeltà'],
    health: ['white label', 'Shadow DOM', 'websockets'],
    travel: ['Costa Crociere', 'Welcome Travel Group']
  };
  const featuredGroups = [
    {
      "id": "practice",
      "projects": [
        "identity",
        "industry",
        "retail"
      ],
      "en": [
        "Software",
        "in practice.",
        "When I design an interface, I think about what could go wrong. At checkout, for instance, shoppers still need their loyalty card when the signal drops."
      ],
      "it": [
        "Software",
        "sul campo.",
        "Quando progetto un’interfaccia penso anche a cosa può andare storto. Alla cassa, per esempio, la carta fedeltà deve funzionare anche senza rete."
      ]
    },
    {
      "id": "mobile",
      "projects": [
        "health",
        "retail",
        "meedox"
      ],
      "en": [
        "Mobile",
        "development.",
        "I’ve built apps that help people manage medical appointments, shop for groceries and check how many tablets they have left."
      ],
      "it": [
        "Sviluppo",
        "mobile.",
        "Ho sviluppato app per gestire gli appuntamenti in clinica, fare la spesa e controllare quante compresse restano in casa."
      ]
    },
    {
      "id": "leadership",
      "projects": [
        "leonardo",
        "travel",
        "identity"
      ],
      "en": [
        "Technical",
        "leadership.",
        "I work with the team to decide what to tackle first. During code reviews, I ask developers to show what changes for the people using the product."
      ],
      "it": [
        "Leadership",
        "tecnica.",
        "Scelgo le priorità insieme al team. Durante la revisione del codice chiedo di mostrare cosa cambia per chi usa il prodotto."
      ]
    },
    {
      "id": "systems",
      "projects": [
        "myca",
        "metallens",
        "concurrent"
      ],
      "en": [
        "Inside",
        "the systems.",
        "How do you inspect a computer if its operating system won’t start? I built MetalLens to run hardware diagnostics from a USB drive."
      ],
      "it": [
        "Dentro",
        "i sistemi.",
        "Come si controlla un computer se il sistema operativo non parte? Con MetalLens ho portato gli strumenti di diagnostica hardware su una chiavetta USB."
      ]
    },
    {
      "id": "media",
      "projects": [
        "psicologia",
        "rtm",
        "autocat"
      ],
      "en": [
        "Digital",
        "media.",
        "I’ve built apps for live classes and TV replays. In AUTOCaT, I use scene changes to split a video into clips automatically."
      ],
      "it": [
        "Media",
        "digitali.",
        "Ho sviluppato app per seguire lezioni in diretta e rivedere programmi TV. Con AUTOCaT divido automaticamente i video in clip a ogni cambio di scena."
      ]
    }
  ];
  window.PORTFOLIO_DATA = {projects, roles, disciplines, topics, featuredGroups};
})();
