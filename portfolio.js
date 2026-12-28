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
        "archive": "Sign-in, SPID registration and a portal for trying out InfoCert’s digital identity services.",
        "summary": "As frontend lead for two teams, I worked mainly on four or five projects. I contributed to over 20 in total, including shared libraries, the localisation and translation project and the applications that used them.",
        "role": "Frontend Lead",
        "teams": [
          {
            "title": "Innovation / Demo portal",
            "work": [
              "I rebuilt the frontend of the portal where customers try InfoCert services, from registration to digital signatures.",
              "I built a form editor so the person preparing a demo could choose the fields and validation rules for each service.",
              "The B2B platform used reactive forms. Each person’s role determined which fields they could see. Permissions were organised by company and user."
            ]
          },
          {
            "title": "Identity / SPID and digital identity",
            "work": [
              "I proposed the design for the new step and built the component that displayed a QR code on the desktop. Scanning it opened a web widget on the phone. Another team built that widget to capture and validate the documents.",
              "Back on the desktop, I handled the callback with the verification result so the user could continue in the same browser window.",
              "I also built passwordless sign-in screens. During the rebrand I made logos, colours, text and tooltips configurable for each customer.",
              "The platform used OCR to read identity documents and face matching to verify the holder. Sign-in options included OpenID Connect (OIDC), one-time passwords (OTP), two-factor authentication (2FA) and biometrics."
            ]
          }
        ],
        "architecture": "The white-label interface supported more than 10 languages. We used Angular (16–18 and 20), Vue, a shared UI kit, Tailwind CSS and Bootstrap. Our delivery tools included GitLab CI/CD, Jenkins, Kubernetes and Helm. On other features, backend engineers and I worked out how the application would receive updates. We chose WebSockets or polling to suit the feature and took our proposal to the team.",
        "decisions": [
          "I checked which framework versions the libraries supported before upgrading an application. I decided whether a targeted fix was enough or the frontend needed a broader change.",
          "When we used just one function from an unmaintained library, I weighed rewriting it against adding another dependency."
        ],
        "detail": {
          "context": "I worked on sign-in through InfoCert’s identity provider (IdP) and the full registration process for SPID, Italy’s public digital identity system. The tricky part was adding document capture by phone to a largely fixed sequence of desktop screens.",
          "diagram": "The Innovation and Identity teams shared three areas of frontend work. I handled architecture, audit findings and releases across both.",
          "steps": [
            {
              "title": "Checking the start scripts",
              "text": "I checked dependency versions and changed the project’s start scripts when necessary."
            },
            {
              "title": "Following up on security audits",
              "text": "For some findings I started with the compiled code the browser received. I traced it to the library involved and checked whether the fix belonged in the code or in the browser security policy."
            },
            {
              "title": "Releasing shared libraries",
              "text": "I worked with DevOps to set up a dedicated repository and automate package releases. Each application could pick up the version with the fix on its own release schedule."
            }
          ],
          "value": "For some of the applications using our libraries, all I had to go on was an issue and a repository link. It was up to me to figure out how the project was built, get it running again after a long break and decide what to upgrade."
        },
        "short": "Digital identity",
        "hook": "From desktop to phone and back",
        "spot": "You start registering for SPID on your computer, scan a QR code and photograph your ID on your phone. I built the component that lets you continue on your computer."
      },
      "it": {
        "label": "Enterprise e freelance / Innovation · Identity",
        "title": "InfoCert / Identità digitale",
        "archive": "Accesso ai servizi di identità digitale, registrazione SPID e portale demo di InfoCert.",
        "summary": "Ero il referente frontend di due team e seguivo con continuità 4–5 progetti. Contando anche le librerie condivise, il progetto di localizzazione e traduzione e gli interventi sulle altre applicazioni, ho lavorato a oltre 20 progetti in tutto.",
        "role": "Responsabile frontend",
        "teams": [
          {
            "title": "Innovation / Portale demo",
            "work": [
              "Ho ricostruito il frontend del portale in cui i clienti provano i servizi di InfoCert, dalla registrazione alla firma digitale.",
              "Con l’editor che ho sviluppato, chi prepara una demo sceglie i campi del modulo e le regole di validazione.",
              "Nella piattaforma B2B il ruolo di ciascun utente determinava quali campi dei moduli reattivi poteva vedere. I permessi erano organizzati per azienda e utente."
            ]
          },
          {
            "title": "Identity / SPID e identità digitale",
            "work": [
              "Ho proposto il design del nuovo passaggio, poi ho sviluppato e integrato il componente che mostrava il codice QR sul desktop. Inquadrando il codice si apriva sul telefono il widget web di un altro team per acquisire e validare i documenti.",
              "Sul desktop ho gestito la callback con l’esito della verifica, così la persona poteva proseguire dalla schermata che aveva lasciato aperta.",
              "Ho sviluppato anche le schermate di accesso senza password. Durante il rebranding ho reso configurabili loghi, colori, testi e suggerimenti per ciascun cliente.",
              "La piattaforma leggeva i documenti tramite OCR e confrontava il volto con la foto del documento. Per l’accesso supportava OpenID Connect (OIDC), codici monouso (OTP), autenticazione a due fattori (2FA) e biometria."
            ]
          }
        ],
        "architecture": "L’interfaccia white label supportava oltre 10 lingue. Usavamo Angular (16–18 e 20), Vue, un kit di componenti condiviso, Tailwind CSS e Bootstrap. Per i rilasci usavamo GitLab CI/CD, Jenkins, Kubernetes e Helm. Su altre funzionalità lavoravo direttamente con gli sviluppatori backend. Progettavamo insieme lo scambio di dati, con WebSocket o polling a seconda del caso, e presentavamo la proposta al team.",
        "decisions": [
          "Prima di aggiornare un’applicazione controllavo quali versioni del framework supportavano le sue librerie. Decidevo se bastava una modifica mirata o se conveniva rivedere il frontend.",
          "Se una dipendenza non era più mantenuta e usavamo una sola funzione, valutavo se riscriverla o adottare un altro pacchetto."
        ],
        "detail": {
          "context": "Seguivo l’accesso tramite l’identity provider (IdP) di InfoCert e l’intera registrazione SPID. La sequenza delle schermate era piuttosto rigida. Dovevo trovare il modo di acquisire i documenti dal telefono senza far perdere all’utente il punto a cui era arrivato sul computer.",
          "diagram": "I due team, Innovation e Identity, con le attività che seguivo per entrambi, dall’architettura frontend agli audit e ai rilasci.",
          "steps": [
            {
              "title": "Verificare l’avvio",
              "text": "Controllavo le versioni delle dipendenze e, quando serviva, modificavo gli script con cui si avviava il progetto."
            },
            {
              "title": "Risolvere i rilievi degli audit",
              "text": "Per alcuni rilievi di sicurezza partivo dal codice compilato che riceveva il browser. Risalivo alla libreria coinvolta e verificavo se intervenire sul codice o sulle regole di sicurezza del browser."
            },
            {
              "title": "Distribuire le librerie",
              "text": "Con DevOps ho creato un repository dedicato e automatizzato la pubblicazione delle librerie. Ogni team poteva scegliere quando adottare la versione con la correzione."
            }
          ],
          "value": "Per alcune applicazioni che usavano le nostre librerie ricevevo solo un’issue e il link al repository. Stava a me capire com’era fatto il progetto, rimetterlo in funzione anche dopo una lunga pausa e decidere cosa aggiornare."
        },
        "tags": [
          "Architettura frontend",
          "Sicurezza applicativa",
          "Gestione dipendenze",
          "Automazione rilasci"
        ],
        "short": "Identità digitale",
        "hook": "Dal computer al telefono e ritorno",
        "spot": "Cominci la registrazione SPID al computer, inquadri il QR con il telefono e fotografi il documento. Ho sviluppato il componente che permette di riprendere la procedura sul computer."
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
        "archive": "A production line editor with live machine data from OPC UA nodes.",
        "summary": "In the DVCI editor, operators could recreate a production line by dragging machines into place. I kept the layout and live machine data separate in NgRx.",
        "role": "Front-End Engineer",
        "challenge": "While someone edited the diagram, status indicators and alerts still had to reflect what was happening on the factory floor.",
        "contribution": [
          "I designed the Angular frontend and modelled the state of the editor and machines in NgRx.",
          "Operators build a line by dragging the components I developed into place and configuring their properties.",
          "The links between components and nodes drive status indicators, alerts and reports."
        ],
        "architecture": "The Angular frontend received data from a platform built with NestJS, Redis, MongoDB and AWS. I used Nebular and Tailwind CSS for the interface.",
        "decisions": [
          "I made machine templates reusable so operators could configure each instance on the line.",
          "Permissions determined who could edit the layout and who could only monitor the plant."
        ],
        "detail": {
          "context": "Two factories can use the same machines in different arrangements. I built the editor so both could start from the same set of components.",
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
              "text": "A sensor update changed the component’s status without changing its position or orientation."
            },
            {
              "title": "Operational analysis",
              "text": "I built charts with configurable data sources, such as a washing machine’s water consumption."
            }
          ],
          "value": "When an operator moves a motor on the diagram, the real motor keeps turning. Its sensor has to stay connected while the layout changes.",
          "diagram": "The component library supplies machine types. An editable line arranges them; an inspector associates components with nodes. A change in the simulated signal updates the visual state."
        },
        "short": "DVCI",
        "hook": "Move a motor, keep the signal",
        "spot": "At a vegetable packing plant, the charts I built tracked water use in the washing machines and the distance covered by conveyor rollers."
      },
      "it": {
        "label": "INDUSTRY 4.0 / TEMPO REALE",
        "title": "DVCI / Modellare le macchine",
        "archive": "Editor per disegnare una linea di produzione e monitorare i macchinari in tempo reale tramite OPC UA.",
        "summary": "Nell’editor di DVCI gli operatori potevano ricostruire una linea di produzione trascinando i macchinari sullo schermo. In NgRx ho tenuto separati il disegno della linea e i dati in tempo reale.",
        "role": "Sviluppatore frontend",
        "challenge": "Durante una modifica allo schema, gli indicatori di stato e gli avvisi dovevano continuare a riflettere ciò che accadeva nell’impianto.",
        "contribution": [
          "Ho progettato il frontend Angular e organizzato in NgRx lo stato dell’editor e dei macchinari.",
          "Per comporre una linea, l’operatore trascina i componenti che ho sviluppato e ne configura le proprietà.",
          "Il collegamento fra componenti e nodi alimenta gli indicatori di stato, gli avvisi e i report."
        ],
        "architecture": "Il frontend Angular riceveva i dati da una piattaforma basata su NestJS, Redis, MongoDB e AWS. Per l’interfaccia ho usato Nebular e Tailwind CSS.",
        "decisions": [
          "Ho reso riutilizzabili i modelli delle macchine. Gli operatori potevano configurare ogni istanza sulla linea.",
          "I permessi stabilivano chi poteva modificare lo schema e chi poteva solo monitorare l’impianto."
        ],
        "detail": {
          "context": "Due stabilimenti possono usare gli stessi macchinari e disporli in modo diverso. Ho sviluppato un editor che permetteva a ciascuno di partire dagli stessi componenti.",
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
              "text": "All’arrivo di un nuovo dato dal sensore si aggiornava lo stato del componente. Posizione e orientamento restavano quelli scelti dall’operatore."
            },
            {
              "title": "Analisi operativa",
              "text": "Ho sviluppato grafici per i quali si poteva scegliere la sorgente dei dati, per esempio il consumo d’acqua di una lavatrice industriale."
            }
          ],
          "value": "Se un operatore sposta un motore sul disegno, il motore reale continua a girare. Il collegamento al sensore deve rimanere valido anche mentre cambia la disposizione sullo schermo.",
          "diagram": "La libreria fornisce i tipi di macchinari. La linea configurabile li dispone; l’inspector associa i componenti ai nodi. Una variazione del segnale simulato modifica lo stato visualizzato."
        },
        "short": "DVCI",
        "hook": "Spostare un motore senza perdere il segnale",
        "spot": "In un impianto di confezionamento degli ortaggi, i grafici che ho sviluppato mostravano quanta acqua consumavano le lavatrici e quanti chilometri percorrevano i rulli dei nastri."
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
        "archive": "Shopping and loyalty features for customers, plus order tracking on store handhelds.",
        "summary": "For several months I was the team’s only mobile developer. I worked on Carrefour’s customer app and the apps that staff used on handhelds in stores.",
        "role": "Mobile Application Engineer",
        "challenge": "The online shop ran inside a WebView. Some actions on the page needed access to features on the phone.",
        "contribution": [
          "I stored the loyalty barcode on the phone and worked on offers triggered by nearby beacons.",
          "I built the Cordova messaging bridge between the shopping pages and the app.",
          "I integrated Salesforce REST services so staff could look up orders and track their status on handhelds."
        ],
        "architecture": "The customer app used Angular 8, Ionic 4 and Cordova on iOS and Android. The online shop kept its own web pages.",
        "decisions": [
          "Storing the card locally meant the app could display it without contacting the server.",
          "The app handled permissions when a web page requested a device feature."
        ],
        "detail": {
          "context": "A shopper at the till still needs the loyalty card when the phone loses reception. A member of staff looking up an order needs its latest status.",
          "steps": [
            {
              "title": "In the aisles",
              "text": "The phone detected a nearby beacon. Proximity to that department determined which offer the app could show."
            },
            {
              "title": "In the online shop",
              "text": "Messages between the WebView and the app let the shopping pages use native features."
            }
          ],
          "value": "I also tested a less direct route on iOS and Android. What happens if someone denies camera or location access, grants it later in Settings and returns to the app?",
          "diagram": "The diagram shows the offline card, beacons and shopping WebView alongside the Cordova bridge to iOS and Android."
        },
        "storeNote": "These links open the current Carrefour Italia app for customers.",
        "short": "Carrefour",
        "hook": "A loyalty card that works offline",
        "spot": "I worked on in-store offers. When a shopper’s phone picked up a department’s beacon, the app could show a relevant offer while they were still in the aisle."
      },
      "it": {
        "label": "RETAIL / B2C E B2B",
        "title": "Applicazioni mobile Carrefour",
        "archive": "Carta fedeltà e spesa online per i clienti, ricerca degli ordini sui palmari del personale.",
        "summary": "Per alcuni mesi sono stato l’unico sviluppatore mobile del team. Seguivo sia l’app dei clienti Carrefour sia le applicazioni sui palmari del personale.",
        "role": "Sviluppatore di applicazioni mobile",
        "challenge": "La spesa online si apriva dentro l’app in una WebView. Alcune azioni richiedevano l’accesso alle funzioni del telefono.",
        "contribution": [
          "Ho salvato sul telefono il codice a barre della carta fedeltà e lavorato alle offerte di prossimità con i beacon.",
          "Ho sviluppato il canale di comunicazione tra le pagine della spesa e l’app tramite Cordova.",
          "Sui palmari ho integrato i servizi REST di Salesforce per cercare gli ordini e seguirne lo stato."
        ],
        "architecture": "L’app per i clienti usava Angular 8, Ionic 4 e Cordova su iOS e Android. Il negozio online manteneva le sue pagine web.",
        "decisions": [
          "Per mostrare la carta alla cassa ho evitato di far dipendere la schermata da una nuova richiesta al server.",
          "Quando una pagina web richiedeva una funzione del dispositivo, l’app gestiva la richiesta di autorizzazione."
        ],
        "detail": {
          "context": "Alla cassa, se il telefono perde la rete la carta fedeltà deve comparire lo stesso. Sul palmare di un addetto serve invece l’ultimo stato dell’ordine.",
          "steps": [
            {
              "title": "Tra gli scaffali",
              "text": "Il telefono rilevava un beacon nelle vicinanze. Era la vicinanza al reparto a determinare quale offerta mostrare."
            },
            {
              "title": "Nel negozio online",
              "text": "I messaggi tra WebView e app permettevano di usare le funzioni native durante la spesa."
            }
          ],
          "value": "Cosa succede se una persona nega l’accesso alla fotocamera e poi cambia idea? Su iOS e Android ho verificato anche il ritorno nell’app dopo aver modificato i permessi di fotocamera e GPS nelle impostazioni.",
          "diagram": "La figura mostra la carta offline, i beacon e la WebView per la spesa online. Cordova collega le pagine web alle funzioni di iOS e Android."
        },
        "storeNote": "I link aprono la versione attuale dell’app Carrefour Italia per i clienti.",
        "short": "Carrefour",
        "hook": "La carta fedeltà senza connessione",
        "spot": "Ho lavorato alle offerte di prossimità. Se il telefono rilevava il beacon di un reparto, l’app poteva mostrare un’offerta mentre il cliente era ancora tra gli scaffali."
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
        "archive": "Changes to the existing Bit2Win platform for Leonardo.",
        "summary": "I coordinated changes to Bit2Win for Leonardo. I led the technical work and helped the team plan and review each change.",
        "role": "Technical Lead · Scrum Master",
        "contribution": [
          "I worked with developers to identify changes to the interface and services.",
          "During planning we agreed on what to demonstrate in the review to check the original request."
        ],
        "challenge": "A request might apply to only one type of record. We needed to know which other records went through the same code.",
        "architecture": "The React frontend and Python services ran in Docker.",
        "decisions": [
          "I used a concrete example to check the same rule in both the interface and the service."
        ],
        "detail": {
          "context": "Bit2Win was already in use. Before discussing a change with the team, I wanted to understand how people used the feature.",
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
              "text": "I would try saving a record that requires the field and another where it stays optional."
            }
          ],
          "value": "If a field becomes mandatory, my first question is what happens when I reopen a record I saved yesterday."
        },
        "spot": "In a review I ask the team to show me two cases. One demonstrates the change for the user. The other shows what still needs to work as before."
      },
      "it": {
        "label": "ENTERPRISE / CONSULENZA",
        "title": "Leonardo / Bit2Win",
        "archive": "Adattamento della piattaforma Bit2Win ai requisiti di Leonardo.",
        "summary": "Per Leonardo ho coordinato le modifiche a Bit2Win. Seguivo sia le scelte tecniche sia la pianificazione e la revisione del lavoro con il team.",
        "role": "Tech Lead · Scrum Master",
        "contribution": [
          "Con gli sviluppatori individuavo le modifiche da fare nell’interfaccia e nei servizi.",
          "In fase di pianificazione concordavamo cosa mostrare in revisione per verificare la richiesta."
        ],
        "challenge": "Una richiesta poteva riguardare un solo tipo di pratica. Dovevamo capire quali altre pratiche passavano dallo stesso codice.",
        "architecture": "Il frontend era in React, i servizi in Python. I componenti giravano in Docker.",
        "decisions": [
          "Per discutere una regola partivo da un esempio su cui potessimo verificare sia l’interfaccia sia il servizio."
        ],
        "detail": {
          "context": "Bit2Win era già in uso. Prima di discutere una modifica con il team cercavo di capire come le persone usassero quella funzione.",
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
              "text": "Proverei a salvare una pratica per cui il campo è obbligatorio e una per cui rimane facoltativo."
            }
          ],
          "value": "Se un campo diventa obbligatorio, la prima cosa che chiedo è cosa succede quando riapro una pratica salvata ieri."
        },
        "spot": "In revisione chiedo al team di mostrarmi due casi. Uno fa vedere cosa cambia per chi usa il prodotto, l’altro cosa deve continuare a funzionare come prima."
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
        "archive": "Cruise booking websites for travellers and portals for travel agencies.",
        "summary": "A passenger books a single trip. An agency may need to manage flights, transfers and vouchers for that same booking. At OTO I worked on both sides.",
        "role": "Senior Full Stack Developer · Team Lead",
        "challenge": "A flight, a coach transfer and a voucher each need different details. I started work on a tool to bring them together in a single itinerary for travel agents.",
        "contribution": [
          "I maintained the existing portals and added features.",
          "I led the team, reviewed code and handled releases."
        ],
        "architecture": "I worked on AngularJS and Angular 9 frontends, PHP middleware and MySQL and MariaDB databases.",
        "decisions": [
          "For the agency tool I separated information about the itinerary from the details each service needed."
        ],
        "detail": {
          "context": "I worked on the customer-facing frontend for Carnival Italia and the agency portals for CostaExtra and Welcome Travel Group.",
          "steps": [
            {
              "title": "For travellers",
              "text": "The public pages presented the cruise to people choosing a trip."
            },
            {
              "title": "For agents",
              "text": "When adding features to CostaExtra we had to account for the tasks agents already carried out on the portal."
            }
          ],
          "diagram": "The diagram distinguishes public and partner interfaces from the agency workflow, then illustrates a trip assembled from vouchers, flights, transfers and stays."
        },
        "spot": "At OTO I led the team and reviewed code for Carnival Italia’s website and the portals travel agencies used every day."
      },
      "it": {
        "label": "ENTERPRISE / TURISMO",
        "title": "OTO / Sistemi per il turismo",
        "archive": "Siti per chi prenota una crociera e portali per le agenzie di viaggio.",
        "summary": "Per chi prenota, una crociera è un viaggio solo. Per un’agenzia può includere voli, trasferimenti e voucher. In OTO ho lavorato sia ai siti per i viaggiatori sia agli strumenti per le agenzie.",
        "role": "Senior Full Stack Developer · Team Lead",
        "challenge": "Un volo, un trasferimento in bus e un voucher richiedono dati diversi. Ho iniziato a sviluppare un gestionale per riunirli nello stesso itinerario.",
        "contribution": [
          "Sui portali esistenti alternavo manutenzione e sviluppo di nuove funzioni.",
          "Coordinavo il team, rivedevo il codice e seguivo i rilasci."
        ],
        "architecture": "Lavoravo sul frontend in AngularJS e Angular 9, sul middleware in PHP e sui database MySQL e MariaDB.",
        "decisions": [
          "Per il gestionale distinguevo i dati comuni all’itinerario da quelli richiesti da ogni singolo servizio."
        ],
        "detail": {
          "context": "Per Carnival Italia seguivo il frontend rivolto ai viaggiatori. Per CostaExtra e Welcome Travel Group lavoravo sui portali delle agenzie.",
          "steps": [
            {
              "title": "Sito per i viaggiatori",
              "text": "Le pagine pubbliche presentavano la crociera a chi stava scegliendo il viaggio."
            },
            {
              "title": "Portali per le agenzie",
              "text": "Quando aggiungevamo una funzione a CostaExtra dovevamo tenere conto delle operazioni che gli agenti svolgevano già sul portale."
            }
          ],
          "diagram": "Il diagramma distingue interfacce pubbliche e per i partner dal flusso gestionale, illustrando un viaggio composto da voucher, voli, trasferimenti e soggiorni."
        },
        "spot": "In OTO coordinavo il team e facevo le revisioni del codice. Lavoravamo sia alle pagine di Carnival Italia sia ai portali usati dalle agenzie."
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
        "archive": "Web applications, Debian hosting and email for My Creative Agency.",
        "summary": "As CTO at MYCA I led the development team and ran the agency’s server. If an application stopped responding, I was also the one opening the logs to find out where the request had stalled.",
        "role": "CTO · Full-stack development, infrastructure and team leadership",
        "challenge": "The agency’s budget had to cover both its web applications and its email. I ran both on the same server.",
        "contribution": [
          "I built server-rendered Angular applications and custom Strapi APIs.",
          "I looked after releases and managed the agency’s mailboxes."
        ],
        "architecture": "NGINX served static files or forwarded requests to Node.js. The agency’s applications used MongoDB.",
        "decisions": [
          "I managed users and permissions on Debian and assigned a virtual host to each domain.",
          "I kept mail delivery, mailbox access and message signing in separate services."
        ],
        "detail": {
          "context": "I set up Debian from the command line, from SSH access to the services that needed to start when the server booted.",
          "steps": [
            {
              "title": "Linux foundation and access",
              "text": "From the Debian shell I configured SSH access, users, groups, permissions and application directories. I also used UFW and Fail2ban."
            },
            {
              "title": "Virtual hosts, routing and HTTPS",
              "text": "I managed TLS certificates and HTTPS redirects for the domains configured in NGINX."
            },
            {
              "title": "PHP and e-commerce runtime",
              "text": "On my own VPS I connected NGINX to PHP-FPM and MariaDB to run WordPress and WooCommerce."
            },
            {
              "title": "Node.js processes",
              "text": "PM2 managed the application processes and systemd started them at boot."
            },
            {
              "title": "Mail infrastructure and domain identity",
              "text": "At MYCA each mailbox belonged to a Linux user. Postfix handled delivery, Dovecot provided mailbox access and OpenDKIM signed outgoing messages."
            },
            {
              "title": "Releases and diagnostics",
              "text": "I used the shell and Git hooks for releases. When an application stopped responding, I traced requests through server and service logs."
            },
            {
              "title": "Personal server",
              "text": "My Debian VPS on OVHcloud hosts websites, an online shop and JavaScript applications including AUTOCaT and its Strapi backend."
            }
          ],
          "value": "Today I’d compare a VPS with managed services, including AWS. I’d count the time spent on updates, diagnostics and maintenance alongside the hosting bill, evaluating email and application hosting separately.",
          "diagram": "The diagram combines two setups. I managed applications and email for MYCA. WordPress, WooCommerce and AUTOCaT run on my own VPS."
        },
        "spot": "I ran email for MYCA alongside the web applications. A missing message could mean a delivery problem or a problem accessing the mailbox."
      },
      "it": {
        "label": "STARTUP / INGEGNERIA DEI SISTEMI",
        "title": "MYCA / L’infrastruttura di un’agenzia",
        "archive": "Applicazioni web, server Debian e posta elettronica di My Creative Agency.",
        "summary": "Come CTO di MYCA coordinavo lo sviluppo e gestivo il server dell’agenzia. Quando un’applicazione non rispondeva, seguivo la richiesta nei log di NGINX e dell’applicazione per capire dove si fosse fermata.",
        "role": "CTO · Sviluppo full stack, infrastruttura e guida del team",
        "challenge": "Il budget dell’agenzia doveva coprire sia le applicazioni web sia la posta. Gestivo entrambe sullo stesso server.",
        "contribution": [
          "Ho sviluppato applicazioni Angular con rendering lato server e API personalizzate in Strapi.",
          "Seguivo i rilasci e gestivo le caselle di posta dell’agenzia."
        ],
        "architecture": "NGINX serviva i file statici o inoltrava le richieste a Node.js. Le applicazioni dell’agenzia usavano MongoDB.",
        "decisions": [
          "Su Debian gestivo direttamente utenti e permessi. A ogni dominio assegnavo un virtual host.",
          "Per la posta tenevo distinti i servizi di consegna, accesso alle caselle e firma."
        ],
        "detail": {
          "context": "Ho configurato Debian da riga di comando, dagli accessi SSH ai servizi che dovevano ripartire all’avvio del server.",
          "steps": [
            {
              "title": "Fondamenti Linux e accessi",
              "text": "Da shell ho configurato accessi SSH, utenti, gruppi, permessi e directory applicative su Debian. Per la gestione degli accessi usavo anche UFW e Fail2ban."
            },
            {
              "title": "Virtual host, instradamento e HTTPS",
              "text": "Gestivo i certificati TLS e i reindirizzamenti verso HTTPS per i domini configurati in NGINX."
            },
            {
              "title": "Runtime PHP ed e-commerce",
              "text": "Sulla mia VPS ho collegato NGINX a PHP-FPM e MariaDB per eseguire WordPress e WooCommerce."
            },
            {
              "title": "Processi Node.js",
              "text": "PM2 gestiva i processi delle applicazioni e systemd ne curava l’avvio."
            },
            {
              "title": "Infrastruttura email e identità del dominio",
              "text": "In MYCA le caselle erano associate agli utenti Linux. Postfix gestiva la consegna, Dovecot l’accesso e OpenDKIM la firma dei messaggi."
            },
            {
              "title": "Rilasci e diagnosi",
              "text": "Per i rilasci usavo la shell e i Git hook. Quando un’applicazione non rispondeva, seguivo la richiesta nei log del server e dei singoli servizi."
            },
            {
              "title": "Server personale",
              "text": "Sulla mia VPS Debian in OVHcloud convivono siti, un negozio online e applicazioni JavaScript, tra cui AUTOCaT con il suo backend Strapi."
            }
          ],
          "value": "Oggi confronterei il costo di una VPS con quello dei servizi gestiti, anche su AWS. Nel conto metterei le ore dedicate ad aggiornamenti, diagnosi e manutenzione, valutando separatamente la posta e le applicazioni.",
          "diagram": "Il diagramma mostra due ambienti. Per MYCA gestivo le applicazioni e la posta. WordPress, WooCommerce e AUTOCaT girano sulla mia VPS personale."
        },
        "spot": "In MYCA gestivo anche la posta. Se un messaggio non arrivava, dovevo distinguere un problema di consegna da uno di accesso alla casella."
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
        "archive": "Energy measurements for three video filters and a study of partial reconfiguration on ZedBoard.",
        "summary": "Replacing an idle video filter with an empty module saves power. Reconfiguring the chip costs energy too. I measured both effects to find out how long the filter had to stay idle.",
        "role": "Experimental research · Co-author",
        "challenge": "Separate the energy saved by hardware acceleration from the savings due to reconfiguration during idle periods.",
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
          "value": "In our test, the FPGA posterisation filter used 96.6% less energy than the software version. The model predicted a saving over static hardware for idle periods longer than 0.663 ms.",
          "scope": "These results apply to the experimental setup described in our jointly published study in Energies, 11(4), 739. See Table 2 and Equation 13."
        },
        "spot": "How long must a video filter sit idle to make it worth removing it from the FPGA and loading it again?"
      },
      "it": {
        "label": "Energies / FPGA",
        "title": "Quando conviene riconfigurare una FPGA?",
        "archive": "Misure di consumo su tre filtri video e studio della riconfigurazione parziale su ZedBoard.",
        "summary": "Sostituire un filtro video inattivo con un modulo vuoto riduce la potenza assorbita. Anche la riconfigurazione consuma energia. Ho misurato i due effetti per capire quanto dovesse durare la pausa.",
        "role": "Ricerca sperimentale · Coautore",
        "challenge": "Separare il risparmio dovuto all’accelerazione hardware da quello che si ottiene riconfigurando la FPGA durante le pause.",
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
          "value": "Nel nostro test il filtro di posterizzazione su FPGA ha consumato il 96,6% di energia in meno della versione software. Rispetto all’hardware statico, il modello prevede un risparmio per pause superiori a 0,663 ms.",
          "scope": "I risultati valgono per la configurazione sperimentale dello studio che abbiamo pubblicato su Energies, 11(4), 739. Vedi tabella 2 ed equazione 13."
        },
        "spot": "Quanto deve durare la pausa tra due elaborazioni perché valga la pena di rimuovere un filtro dalla FPGA e poi ricaricarlo?"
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
        "archive": "A controller that keeps household power demand within a limit using appliance priorities.",
        "summary": "Each paper appliance in my model house had an LED. The order in which the lights went out told me whether the board followed the priorities I’d set in Simulink.",
        "role": "Embedded software · University prototype",
        "challenge": "Keep demand within a power limit while respecting the priorities assigned to the appliances.",
        "contribution": [
          "I wrote the control logic in MATLAB and Simulink and adapted the generated C code to the existing MultiF24 firmware.",
          "I built the model house to compare the board’s behaviour with the simulation."
        ],
        "architecture": "The MultiF24 board used a 32-bit Microchip PIC32 microcontroller.",
        "decisions": [
          "The simulation gave me a prediction to check against the behaviour of the board.",
          "An LED for each load made the effect of a priority change visible."
        ],
        "detail": {
          "context": "Two appliances can draw the same power and have very different priorities. I wanted to change those priorities and see the effect immediately.",
          "diagram": "The controller compares a power limit with demand. Orange marks indicate intervention, and each outlet reports modeled connected power.",
          "steps": [
            {
              "title": "Model the load",
              "text": "The Simulink model adds up the demand from each appliance and compares it with the power limit."
            },
            {
              "title": "Run the controller",
              "text": "When demand exceeded the limit, the controller used the priorities to choose which load to disconnect."
            },
            {
              "title": "Watch the lights",
              "text": "I compared the switch-off order on the model house with the simulation’s predictions."
            }
          ]
        },
        "spot": "I built a model house to test the controller. I could change an appliance’s priority and see which light went out first."
      },
      "it": {
        "label": "Università / Sistemi embedded",
        "title": "Quale elettrodomestico spegnere per primo?",
        "archive": "Un controllore per limitare la potenza assorbita in casa rispettando le priorità degli elettrodomestici.",
        "summary": "Sul plastico, ogni elettrodomestico di carta aveva un LED. Guardando in che ordine si spegnevano le luci, verificavo se la scheda seguiva le priorità impostate in Simulink.",
        "role": "Sviluppo software embedded · Prototipo universitario",
        "challenge": "Mantenere la potenza richiesta entro un limite rispettando le priorità assegnate agli elettrodomestici.",
        "contribution": [
          "Ho scritto la logica di controllo in MATLAB e Simulink e adattato il codice C generato al firmware già presente sulla MultiF24.",
          "Ho costruito il plastico per confrontare il comportamento della scheda con la simulazione."
        ],
        "architecture": "La scheda MultiF24 usava un microcontrollore PIC32 a 32 bit di Microchip Technology.",
        "decisions": [
          "La simulazione forniva una previsione da confrontare con il comportamento della scheda.",
          "Un LED per ogni carico rendeva visibile l’effetto di un cambio di priorità."
        ],
        "detail": {
          "context": "A parità di potenza, due apparecchi potevano avere priorità molto diverse. Volevo vedere cosa cambiava invertendo le priorità e lasciando invariato il consumo.",
          "diagram": "Il controller confronta il limite di potenza con la domanda. I segni arancioni indicano l’intervento e ogni presa mostra la potenza connessa nel modello.",
          "steps": [
            {
              "title": "Modellare i carichi",
              "text": "In Simulink il modello somma le potenze richieste dagli apparecchi e confronta il totale con la soglia impostata."
            },
            {
              "title": "Eseguire il controllo sulla scheda",
              "text": "Quando la richiesta superava la soglia, il controllore sceglieva quale carico scollegare in base alle priorità."
            },
            {
              "title": "Osservare le luci",
              "text": "Confrontavo l’ordine di spegnimento osservato sul plastico con quello previsto dalla simulazione."
            }
          ]
        },
        "spot": "Per provare il controllore ho costruito una casa in miniatura. Bastava cambiare la priorità di un elettrodomestico e osservare quale luce si spegneva per prima."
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
        "archive": "Neoped for running a paediatric practice on the web and Neostar for doctors and patients on iOS and Android.",
        "summary": "I led development of Neostar, the mobile app for doctors and patients, and helped design the frontend of Neoped, the web application for paediatric practices.",
        "role": "Mobile Application Engineer",
        "challenge": "Appointments, messages and prescriptions needed to stay up to date while doctors and patients used the app.",
        "contribution": [
          "I worked on chat attachments, appointment scheduling, prescriptions and push notifications.",
          "I customised Ionic components through the Shadow DOM to adapt the interface for different practices."
        ],
        "architecture": "Neostar used Angular, Ionic and Capacitor. All API calls to the NestJS microservices went over WebSockets. The backend used Redis, MySQL and MongoDB.",
        "decisions": [
          "I used NgRx to keep data flowing in one direction as the screens updated.",
          "I built a separate version for each clinic and applied permissions according to the signed-in user’s role."
        ],
        "detail": {
          "context": "I built a branded version of the app for each clinic. Within a clinic, a person’s role determined which screens and actions they could access.",
          "steps": [
            {
              "title": "Appointments",
              "text": "The calendar used the practice’s available time slots. A notification reminded the patient about the visit."
            },
            {
              "title": "Chat",
              "text": "Doctors and patients could attach images and PDF documents to their messages."
            },
            {
              "title": "Prescriptions",
              "text": "Doctors could create and send an electronic prescription directly from the app."
            }
          ],
          "diagram": "The figure represents the clinic–patient relationship, with messaging, scheduling and prescription workflows connected by the application layer."
        },
        "spot": "Paediatricians could send prescriptions from their phones. In the same app patients could book an appointment and message the practice."
      },
      "it": {
        "label": "FREELANCE / SANITÀ",
        "title": "Neoped / Neostar · Pediatria",
        "archive": "Neoped per la gestione dello studio pediatrico sul web, Neostar per medici e pazienti su iOS e Android.",
        "summary": "Ho guidato lo sviluppo di Neostar, l’app per medici e pazienti, e contribuito all’architettura frontend di Neoped, il gestionale web degli studi pediatrici.",
        "role": "Sviluppatore di applicazioni mobile",
        "challenge": "Le disponibilità in agenda, i messaggi e le prescrizioni dovevano rimanere aggiornati mentre il medico e il paziente usavano l’app.",
        "contribution": [
          "Ho lavorato alla chat con allegati, al calendario delle visite, alle prescrizioni e alle notifiche push.",
          "Per adattare l’interfaccia ai diversi studi ho personalizzato i componenti Ionic tramite Shadow DOM."
        ],
        "architecture": "Neostar usava Angular, Ionic e Capacitor. Le chiamate alle API dei microservizi NestJS passavano tutte da WebSocket. Il backend usava Redis, MySQL e MongoDB.",
        "decisions": [
          "Con NgRx ho mantenuto un flusso di dati unidirezionale per aggiornare le schermate.",
          "Preparavo una build per ciascuna clinica e gestivo i permessi in base al ruolo di chi accedeva."
        ],
        "detail": {
          "context": "Per ogni clinica preparavo una versione dell’app con il suo marchio. Il ruolo di medico o paziente determinava quali schermate e funzioni erano disponibili.",
          "steps": [
            {
              "title": "Appuntamenti",
              "text": "Il calendario teneva conto delle disponibilità dello studio. Una notifica avvisava il paziente della visita."
            },
            {
              "title": "Chat",
              "text": "Medico e paziente potevano allegare immagini e documenti PDF ai messaggi."
            },
            {
              "title": "Prescrizioni",
              "text": "Il medico poteva preparare la prescrizione elettronica e inviarla direttamente dall’app."
            }
          ],
          "diagram": "La figura rappresenta la relazione clinica–paziente, con messaggistica, appuntamenti e prescrizioni collegati attraverso il livello applicativo."
        },
        "spot": "Con Neostar un pediatra poteva inviare una prescrizione dal telefono. Nella stessa app i pazienti potevano prenotare una visita e scambiare messaggi con lo studio."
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
        "archive": "Web interfaces and backend services for banking risk management.",
        "summary": "On my first assignment at Reply, I worked on UniCredit’s risk management screens and the Java services that supplied their data.",
        "role": "Full Stack Developer",
        "contribution": [
          "I built screens with Angular 2, HTML5 and CSS3.",
          "On the backend I followed requests through to services built with Java EE, Spring and Spring Boot."
        ],
        "brief": "The application used the proprietary XFrame and XFrame2 frameworks, WebSphere as its application server and Oracle as its database."
      },
      "it": {
        "label": "ENTERPRISE / BANCARIO",
        "title": "Reply / Gestione del rischio per UniCredit",
        "archive": "Interfacce e servizi per la gestione del rischio in ambito bancario.",
        "summary": "Nel mio primo incarico in Reply lavoravo sia sulle schermate per la gestione del rischio di UniCredit sia sui servizi Java che fornivano i dati.",
        "role": "Full Stack Developer",
        "contribution": [
          "Ho sviluppato le interfacce in Angular 2, HTML5 e CSS3.",
          "Sul backend seguivo le richieste fino ai servizi realizzati con Java EE, Spring e Spring Boot."
        ],
        "brief": "L’applicazione usava i framework proprietari XFrame e XFrame2, WebSphere come server applicativo e Oracle come database."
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
        "archive": "Medicine supplies, treatment schedules and reminders for family members.",
        "summary": "How many tablets are left? In Meedox, caregivers can open a family member’s profile to check supplies and see which doses are due today.",
        "role": "Mobile & Frontend Developer",
        "contribution": [
          "I built the medicine cabinet and treatment screens in Ionic and used Capacitor to connect reminders to the phone’s native push notifications.",
          "My web and mobile frontend work used Angular and React, with NgRx and Redux for state management and Tailwind CSS for styling."
        ],
        "brief": "The calendar showed when to take each medicine. A family member’s documents were available in their profile history.",
        "storeNote": "Google Play shows the current app. This case describes my work on an earlier version.",
        "spot": "I connected medication reminders to push notifications. The app also let people check how many tablets they had left at home."
      },
      "it": {
        "label": "FREELANCE / SANITÀ DIGITALE",
        "title": "Meedox / Farmaci e promemoria",
        "archive": "Armadietto dei medicinali, calendario delle terapie e promemoria per più profili familiari.",
        "summary": "Quante compresse restano nell’armadietto? Con Meedox si può aprire il profilo di un familiare e controllare le scorte e le dosi previste per oggi.",
        "role": "Sviluppatore mobile e frontend",
        "contribution": [
          "Le schermate dell’armadietto e delle terapie erano realizzate in Ionic. Con Capacitor ho collegato i promemoria alle notifiche push del telefono.",
          "Sul frontend web e mobile lavoravo con Angular e React. Per lo stato delle interfacce usavo NgRx e Redux, per lo stile Tailwind CSS."
        ],
        "brief": "Nel calendario si potevano consultare gli orari dei farmaci. Lo storico del profilo raccoglieva anche i documenti del familiare.",
        "storeNote": "Google Play mostra l’app attuale. Il mio contributo riguarda una versione precedente.",
        "spot": "Ho collegato i promemoria delle terapie alle notifiche del telefono. Dall’app si poteva anche controllare quante compresse restavano in casa."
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
        "archive": "Live TV, event replays and interviews on the web, iOS and Android.",
        "summary": "The website and app share a Vue codebase. I integrated api.video and bunny.net so viewers could watch live broadcasts and play back recordings.",
        "role": "Freelance · Web & Mobile Developer",
        "contribution": [
          "I built the live and catalogue screens and connected programme selection to playback.",
          "I brought the Vue client to iOS and Android using Ionic 6 and Capacitor."
        ],
        "challenge": "People opening the app halfway through a broadcast needed immediate access to the live stream. Past events and interviews needed a catalogue independent of the schedule.",
        "architecture": "The Vue client used Vite. The backend ran on Laravel 9 and MySQL.",
        "decisions": [
          "I shared the client code across platforms and used dedicated services for video delivery."
        ],
        "detail": {
          "context": "I handled most of the web and mobile development for RTM Play, from programme selection to the video player.",
          "diagram": "The drawing follows the video signal from its source through streaming services to the web and mobile client.",
          "steps": [
            {
              "title": "Live",
              "text": "The player connects to the current broadcast."
            },
            {
              "title": "Archive",
              "text": "Viewers select a past event or interview from the catalogue."
            },
            {
              "title": "Playback",
              "text": "I connected the player to the video services using the api.video SDK and bunny.net."
            }
          ]
        },
        "spot": "Someone tuning in to RTM Play wants the live broadcast straight away. Someone looking for last week’s interview needs the archive."
      },
      "it": {
        "label": "FREELANCE / MEDIA",
        "title": "RTM Play / Dirette e repliche",
        "archive": "TV in diretta, repliche di eventi e interviste su web, iOS e Android.",
        "summary": "Ho usato lo stesso codice Vue per il sito e per l’app. Ho integrato il player con api.video e bunny.net per trasmettere le dirette e riprodurre le registrazioni.",
        "role": "Freelance · Sviluppatore web e mobile",
        "contribution": [
          "Ho costruito le schermate della diretta e del catalogo, compreso il passaggio dalla scelta di un programma alla riproduzione.",
          "Ho portato il client Vue su iOS e Android con Ionic 6 e Capacitor."
        ],
        "challenge": "La diretta doveva essere subito accessibile anche a chi apriva l’app a trasmissione iniziata. Per eventi e interviste già trasmessi serviva un catalogo indipendente dal palinsesto.",
        "architecture": "Il client Vue usava Vite. Il backend era in Laravel 9 con MySQL.",
        "decisions": [
          "Ho mantenuto in comune il codice per il browser e l’app e affidato la distribuzione video a servizi dedicati."
        ],
        "detail": {
          "context": "Ho seguito gran parte dello sviluppo web e mobile di RTM Play, dalle schermate per scegliere un programma al player video.",
          "diagram": "La figura segue il segnale video dalla sorgente, attraverso i servizi di streaming, fino al client web e mobile.",
          "steps": [
            {
              "title": "In diretta",
              "text": "Il player si collega alla trasmissione in corso."
            },
            {
              "title": "In archivio",
              "text": "Il catalogo permette di scegliere un evento o un’intervista già trasmessi."
            },
            {
              "title": "Riproduzione",
              "text": "Ho collegato il player ai servizi video tramite l’SDK di api.video e bunny.net."
            }
          ]
        },
        "spot": "Per chi apre RTM Play durante una trasmissione conta arrivare subito alla diretta. Chi ha perso un’intervista deve poterla ritrovare in archivio."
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
        "archive": "A professional training app for psychologists with course purchases, webinars and recorded lessons.",
        "summary": "I connected the app to Psicologia.io’s Drupal course catalogue. Students can pay with Apple Pay or Google Pay and watch lessons on their phones.",
        "role": "Freelance · Mobile Developer",
        "contribution": [
          "I built the course screens with Vue and Ionic and integrated payments on both platforms.",
          "I worked on the player for recorded lessons and live events."
        ],
        "challenge": "To join a seminar, participants need to know when to tune in. To return to a recording, they need to find it in their library.",
        "architecture": "The app used Vue, Vite, Ionic 6 and Capacitor. The backend ran on Laravel 9 and MySQL.",
        "decisions": [
          "I used Drupal’s APIs to pull courses from the portal’s existing catalogue."
        ],
        "detail": {
          "context": "I handled most of the iOS and Android development. The courses already existed on the website, and people needed to be able to browse them in the app.",
          "diagram": "The drawing shows the app at the centre, connecting payment services and the content API.",
          "steps": [
            {
              "title": "Catalogue",
              "text": "The portal supplies course and seminar details."
            },
            {
              "title": "Purchase",
              "text": "The app opens Apple Pay or Google Pay at checkout."
            },
            {
              "title": "Lessons",
              "text": "Viewers join webinars at the scheduled time. Recordings stay available in their library."
            }
          ]
        },
        "spot": "I worked on the iOS and Android player for both live webinars and recorded lessons in the course library."
      },
      "it": {
        "label": "FREELANCE / FORMAZIONE PROFESSIONALE",
        "title": "Psicologia.io / Seminari e lezioni",
        "archive": "App per la formazione professionale in psicologia, con acquisti da mobile, webinar e videolezioni.",
        "summary": "Ho collegato l’app al catalogo dei corsi di Psicologia.io su Drupal. Dal telefono si può scegliere un corso, pagarlo con Apple Pay o Google Pay e seguire le lezioni.",
        "role": "Freelance · Sviluppatore mobile",
        "contribution": [
          "Ho sviluppato le schermate del catalogo in Vue e Ionic e integrato i pagamenti su entrambe le piattaforme.",
          "Ho lavorato sul player per le lezioni registrate e gli eventi in diretta."
        ],
        "challenge": "Per partecipare a un seminario bisogna sapere quando collegarsi. Per riprendere una lezione registrata serve ritrovarla nella propria mediateca.",
        "architecture": "L’app usava Vue, Vite, Ionic 6 e Capacitor. Il backend era in Laravel 9 con MySQL.",
        "decisions": [
          "Ho usato le API di Drupal per attingere allo stesso catalogo del portale."
        ],
        "detail": {
          "context": "Ho seguito gran parte dello sviluppo mobile su iOS e Android. I corsi erano già pubblicati sul portale e dovevano essere consultabili anche dall’app.",
          "diagram": "La figura mostra l’app al centro, collegata ai servizi di pagamento e alle API dei contenuti.",
          "steps": [
            {
              "title": "Catalogo",
              "text": "Il portale fornisce i dati sui corsi e sui seminari."
            },
            {
              "title": "Acquisto",
              "text": "L’app apre il pagamento con Apple Pay o Google Pay."
            },
            {
              "title": "Lezioni",
              "text": "Per un webinar si entra all’ora prevista. Una lezione registrata resta disponibile nella mediateca."
            }
          ]
        },
        "spot": "Un webinar si segue in diretta, una videolezione si ritrova nella mediateca. Ho lavorato sul player per entrambi i formati, su iOS e Android."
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
        "archive": "Networking, online bookings and audiovisual production for a fitness centre.",
        "summary": "I turned old laptop screens into monitors for the gym. I also set up OBS in the control room to record and stream classes.",
        "role": "Technical Director",
        "contribution": [
          "I chose the equipment and set up the local network, workstations and OBS in the control room.",
          "I configured WordPress for bookings, payments, staff management and social media integration."
        ],
        "challenge": "From the control room we needed to record a class, relay it to another room or stream it online.",
        "architecture": "An internal network connects the workstations and audiovisual equipment. WordPress handles online services, while the control room manages audio and video capture, recording and streaming.",
        "decisions": [
          "I chose wireless microphones so instructors could move around during classes and condenser microphones for video calls."
        ],
        "detail": {
          "context": "As technical director of Centro Attività Motoria Integrata, I oversaw the network and equipment installation in the exercise rooms and ran the gym’s online services.",
          "diagram": "The diagram represents three connected areas: audiovisual capture, the network and control room, and digital services for users.",
          "steps": [
            {
              "title": "Network",
              "text": "I oversaw cabling and the installation of routers, computers and monitors."
            },
            {
              "title": "Bookings",
              "text": "WordPress plugins handled class registrations and payments on the gym’s website."
            },
            {
              "title": "Capture",
              "text": "Cameras and microphones fed into the control room through video capture cards and audio interfaces."
            },
            {
              "title": "Broadcast",
              "text": "I used OBS for recording, local streaming and online broadcasts."
            }
          ]
        }
      },
      "it": {
        "label": "CONSULENZA / SALUTE E FITNESS",
        "title": "C.A.M.I. / Una palestra connessa",
        "archive": "Rete, prenotazioni online e regia audiovisiva per il Centro Attività Motoria Integrata.",
        "summary": "Per i monitor di servizio della palestra ho recuperato gli schermi di vecchi portatili. Ho anche configurato la regia con OBS per registrare e trasmettere i corsi.",
        "role": "Direttore tecnico",
        "contribution": [
          "Ho scelto le apparecchiature e configurato la rete interna, le postazioni e la regia con OBS.",
          "Ho configurato WordPress per prenotazioni, pagamenti, gestione del personale e collegamenti ai social."
        ],
        "challenge": "Dalla regia dovevamo poter registrare un corso, trasmetterlo in un’altra sala o mandarlo in diretta online.",
        "architecture": "La rete interna collega le postazioni informatiche e le apparecchiature audiovisive. WordPress gestisce i servizi online, mentre la regia si occupa di acquisizione audio e video, registrazione e streaming.",
        "decisions": [
          "Per i corsi ho scelto radiomicrofoni che lasciassero libero di muoversi chi insegnava. Per le videoconferenze ho usato microfoni a condensatore."
        ],
        "detail": {
          "context": "Come direttore tecnico del Centro Attività Motoria Integrata ho seguito l’installazione della rete e delle attrezzature nelle sale. Mi occupavo anche dei servizi online della palestra.",
          "diagram": "La figura rappresenta tre aree collegate: l’acquisizione audiovisiva, la rete e la regia, i servizi digitali per gli utenti.",
          "steps": [
            {
              "title": "Rete",
              "text": "Ho seguito la posa dei cavi e l’installazione di router, computer e monitor."
            },
            {
              "title": "Prenotazioni",
              "text": "Sul sito della palestra i plugin di WordPress gestivano l’iscrizione ai corsi e il pagamento."
            },
            {
              "title": "Acquisizione",
              "text": "Videocamere e microfoni arrivavano alla regia tramite schede di acquisizione video e interfacce audio."
            },
            {
              "title": "Trasmissione",
              "text": "Con OBS gestivo la registrazione e le dirette sulla rete locale e online."
            }
          ]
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
        "archive": "A Linux prototype that identifies computer hardware without starting the installed operating system.",
        "summary": "I wrote the Rust code that collects hardware information on Linux. Tauri passes the results to the React interface. The prototype boots from a USB drive.",
        "role": "Independent project · Prototype",
        "challenge": "I wanted to work on the interface on Windows before I had implemented hardware detection there.",
        "contribution": [
          "I put together a bootable Linux environment and connected the hardware reader to the desktop interface."
        ],
        "architecture": "The native code reads system information. The interface displays the results without sending commands to the devices.",
        "decisions": [
          "I kept data collection separate from display so I could work on the interface with simulated data."
        ],
        "detail": {
          "context": "I wanted to inspect a computer even when I couldn’t use the operating system installed on its drive.",
          "steps": [
            {
              "title": "Reading the system",
              "text": "The module reads /proc, /sys and the output of a few system commands."
            },
            {
              "title": "Displaying the results",
              "text": "Tauri makes that data available to the React components."
            }
          ],
          "value": "On Linux, MetalLens reports the hardware in the machine it’s running on. On Windows, the prototype still uses simulated data.",
          "diagram": "The visual shows hardware and system interfaces feeding a local inventory layer and desktop UI."
        },
        "spot": "How do you check the hardware in a PC when its operating system won’t start? MetalLens boots from a USB drive."
      },
      "it": {
        "label": "INDIPENDENTE / PROTOTIPO",
        "title": "MetalLens / Inventario hardware",
        "archive": "Prototipo Linux per identificare i componenti di un computer senza avviare il sistema installato.",
        "summary": "Ho scritto in Rust il modulo che raccoglie i dati hardware su Linux. Tauri li passa all’interfaccia React. Il prototipo si avvia da una chiavetta USB.",
        "role": "Progetto indipendente · Prototipo",
        "challenge": "L’interfaccia doveva funzionare anche durante lo sviluppo su Windows, dove la lettura dei dati hardware era ancora da implementare.",
        "contribution": [
          "Ho preparato un ambiente Linux avviabile e collegato il modulo di lettura all’interfaccia desktop."
        ],
        "architecture": "Il codice nativo raccoglie le informazioni in sola lettura. L’interfaccia visualizza i risultati senza inviare comandi ai dispositivi.",
        "decisions": [
          "Ho separato la raccolta dei dati dalla visualizzazione per poter lavorare sull’interfaccia anche con dati simulati."
        ],
        "detail": {
          "context": "Volevo poter esaminare un computer anche quando il sistema installato sul disco non era utilizzabile.",
          "steps": [
            {
              "title": "Lettura",
              "text": "Il modulo consulta /proc e /sys e legge l’output di alcuni comandi di sistema."
            },
            {
              "title": "Visualizzazione",
              "text": "Tauri rende i dati disponibili ai componenti React."
            }
          ],
          "value": "Su Linux l’inventario descrive i componenti della macchina su cui avvio MetalLens. Su Windows, per ora, i dati sono simulati.",
          "diagram": "La figura mostra hardware e interfacce di sistema che alimentano un livello di inventario locale e la UI desktop."
        },
        "spot": "Come controlli l’hardware di un PC se il sistema operativo non si avvia? Con MetalLens puoi partire da una chiavetta USB."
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
        "archive": "A web app that splits videos into clips by detecting scene changes.",
        "summary": "I use FFmpeg to detect scene changes and split the video into clips. Two different shots can still belong to the same sequence.",
        "role": "Creator",
        "contribution": [
          "I built the Angular 15 interface and integrated scene detection.",
          "I wrote the first backend in Python with Tornado. For the second version I switched to Node.js, Express and Strapi with MySQL.",
          "I run the app on my Debian VPS at OVHcloud using NGINX, PM2 and Git hooks."
        ],
        "spot": "I built two versions of AUTOCaT, first with a Python backend and later with Node.js. I used FFmpeg to find the cuts in both.",
        "brief": "I started AUTOCaT in my spare time to automate the first pass through a video. Deciding which clips belong together is still an editing decision.",
        "diagram": "The frame strip represents sequential input; candidate transitions correspond to cut positions along the timeline."
      },
      "it": {
        "label": "PROGETTO PERSONALE / VIDEO",
        "title": "AUTOCaT / Cambi di scena",
        "archive": "Applicazione web che divide un filmato in clip rilevando i cambi di scena.",
        "summary": "Uso FFmpeg per individuare i cambi di scena e dividere il video in clip. Due inquadrature diverse, però, possono far parte della stessa sequenza.",
        "role": "Autore",
        "contribution": [
          "Ho sviluppato l’interfaccia in Angular 15 e integrato il rilevamento dei cambi di scena.",
          "Per il primo backend ho usato Python e Tornado. Per il secondo sono passato a Node.js, Express e Strapi con MySQL.",
          "Gestisco l’app sulla mia VPS Debian in OVHcloud con NGINX, PM2 e Git hook."
        ],
        "spot": "Ho sviluppato due versioni di AUTOCaT. Per il primo backend ho scelto Python, per il secondo Node.js. In entrambi i casi ho usato FFmpeg per individuare i tagli.",
        "brief": "Ho iniziato AUTOCaT nel tempo libero per automatizzare la prima suddivisione di un filmato. Decidere quali clip tenere insieme resta una scelta di montaggio.",
        "diagram": "La sequenza di fotogrammi rappresenta l’input; i cambi di scena candidati corrispondono ai punti di taglio sulla timeline."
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
        "archive": "A text chat client and server written in C for an operating systems course.",
        "summary": "When two messages arrive at once, which operations can run in parallel? I wrote Mercury in C to work through that question.",
        "role": "University project",
        "contribution": [
          "I used sockets to exchange messages between clients and the server.",
          "I used semaphores to control when a thread had to wait for another to release a shared resource."
        ],
        "spot": "For my operating systems course I wrote a text chat in C, with several clients connecting to one server.",
        "brief": "I built Mercury for an operating systems course. I no longer have the original source code or the exact protocol specification.",
        "diagram": "The visual illustrates clients connected to a server and coordinated execution."
      },
      "it": {
        "label": "UNIVERSITÀ / SISTEMI OPERATIVI",
        "title": "Mercury / Chat concorrente",
        "archive": "Chat testuale client/server in C per il corso di sistemi operativi.",
        "summary": "Quando due messaggi arrivavano insieme, quali operazioni potevano procedere in parallelo? È il problema che ho affrontato scrivendo Mercury in C.",
        "role": "Progetto universitario",
        "contribution": [
          "Ho usato i socket per lo scambio di messaggi tra client e server.",
          "Ho usato i semafori per decidere quando un thread doveva aspettare che un altro liberasse una risorsa condivisa."
        ],
        "spot": "Per il corso di sistemi operativi ho scritto una chat in C in cui più client si collegavano allo stesso server.",
        "brief": "Era un progetto universitario del corso di sistemi operativi. Non ho più i sorgenti originali né le specifiche esatte del protocollo.",
        "diagram": "La figura illustra client collegati a un server ed esecuzione coordinata."
      }
    },
    {
      "id": "ai",
      "category": [
        "personal",
        "independent"
      ],
      "tags": [],
      "visual": "ai",
      "en": {
        "label": "APPLIED AI / R&D",
        "title": "CircuitGPT / Circuits from text",
        "archive": "A personal project that turns a written description into a proposed circuit.",
        "summary": "I describe the circuit I need in plain language and the language model suggests a design. I still have to check whether it works.",
        "role": "Personal project",
        "contribution": [
          "I took the circuit generation part of that work and built my own version as a personal project."
        ],
        "brief": "My starting point was MastroGPT, where I worked as a tester and developer.",
        "diagram": "The figure separates the request, the generated circuit and its subsequent verification."
      },
      "it": {
        "label": "AI APPLICATA / R&S",
        "title": "CircuitGPT / Circuiti da una descrizione",
        "archive": "Progetto personale che traduce una descrizione a parole in una proposta di circuito.",
        "summary": "Descrivo a parole il circuito che mi serve e il modello linguistico ne propone una versione. Resta da verificare se funziona.",
        "role": "Progetto personale",
        "contribution": [
          "Ho ripreso la parte dedicata alla generazione di circuiti e ne ho fatto un progetto personale, CircuitGPT."
        ],
        "brief": "Il punto di partenza è stato MastroGPT, a cui ho collaborato come tester e sviluppatore.",
        "diagram": "La figura separa la richiesta, il circuito generato e la successiva verifica."
      }
    }
  ];
  const roles = [
    {
      "current": true,
      "en": {
        "title": "Freelance IT Engineer",
        "org": "Independent consulting",
        "description": "I work fully remotely on frontend, backend and full-stack projects. I led development for RTM Play and Psicologia.io and worked on mobile apps for Carrefour and Neostar."
      },
      "it": {
        "title": "Ingegnere informatico freelance",
        "org": "Consulenza indipendente",
        "description": "Lavoro da remoto su progetti frontend, backend e full stack. Ho guidato lo sviluppo di RTM Play e Psicologia.io e lavorato alle app mobile di Carrefour e Neostar."
      },
      "period": "2021"
    },
    {
      "project": "identity",
      "en": {
        "title": "Frontend Lead",
        "org": "InfoCert · Innovation / Identity",
        "description": "I led frontend work for Innovation and Identity, focusing on 4–5 core projects. Across more than 20 projects I worked on SPID registration, shared components and localisation."
      },
      "it": {
        "title": "Responsabile frontend",
        "org": "InfoCert · Innovation / Identity",
        "description": "Ero responsabile frontend per Innovation e Identity. Seguivo stabilmente 4–5 progetti e ho contribuito a oltre 20 in totale, tra registrazione SPID, componenti condivisi e localizzazione."
      },
      "period": "2024–2026"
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
      "teaching": true,
      "period": "2024"
    },
    {
      "period": "2024",
      "en": {
        "title": "AI applications volunteer",
        "org": "MastroGPT",
        "description": "I tested and helped develop AI applications as part of a research project."
      },
      "it": {
        "title": "Volontariato in ambito IA",
        "org": "MastroGPT",
        "description": "Ho contribuito allo sviluppo e al test di applicazioni di intelligenza artificiale in un progetto di ricerca."
      }
    },
    {
      "period": "2023",
      "project": "leonardo",
      "en": {
        "title": "Tech Lead & Scrum Master",
        "org": "Leonardo",
        "description": "I coordinated the team adapting Bit2Win for Leonardo."
      },
      "it": {
        "title": "Tech Lead e Scrum Master",
        "org": "Leonardo",
        "description": "Ho coordinato il team che ha adattato Bit2Win per Leonardo."
      }
    },
    {
      "period": "2022",
      "en": {
        "title": "Software Engineer & Team Leader",
        "org": "Coderpillar",
        "description": "Freelance software development and team coordination."
      },
      "it": {
        "title": "Software Engineer e Team Leader",
        "org": "Coderpillar",
        "description": "Sviluppo software e coordinamento del team come freelance."
      }
    },
    {
      "period": "2020–2022",
      "project": "myca",
      "en": {
        "title": "CTO & IT Director",
        "org": "MYCA · My Creative Agency",
        "description": "I led the development team and managed the agency’s web applications and server infrastructure."
      },
      "it": {
        "title": "CTO e direttore IT",
        "org": "MYCA · My Creative Agency",
        "description": "Ho guidato il team di sviluppo e gestito le applicazioni web e i server dell’agenzia."
      }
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
      "project": "travel",
      "period": "2018–2021"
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
      "project": "banking",
      "period": "2017–2018"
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
        "description": "For several months I worked on the loyalty card and offers in the customer app, as well as order lookup on store handhelds."
      },
      "it": {
        "title": "Sviluppatore di applicazioni mobile",
        "org": "Carrefour · B2C e B2B",
        "description": "Per alcuni mesi ho seguito la carta fedeltà e le offerte nell’app per i clienti, oltre alla ricerca degli ordini sui palmari dei negozi."
      },
      "project": "retail",
      "engagement": true,
      "period": "2021–2022"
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
        "A doctor and a patient open the same app. What can each of them do? In Neostar that question came up even when booking an appointment."
      ],
      "it": [
        "Sviluppo",
        "mobile.",
        "Un medico e un paziente aprono la stessa app. Quali funzioni vede ciascuno? In Neostar dovevo tenerne conto anche per una semplice prenotazione."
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
        "To understand how a system works, I follow one piece of data through it. That could be a web request, a chat message or a hardware reading."
      ],
      "it": [
        "Dentro",
        "i sistemi.",
        "Per capire come funziona un sistema seguo il percorso di un singolo dato, che sia una richiesta web, un messaggio in chat o la lettura di un componente hardware."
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
        "I worked on video playback for RTM Play and Psicologia.io. In my spare time I built AUTOCaT to automate part of the editing process."
      ],
      "it": [
        "Media",
        "digitali.",
        "Per RTM Play e Psicologia.io mi sono occupato di come si guarda un video. Nel tempo libero ho provato ad automatizzare una parte del montaggio con AUTOCaT."
      ]
    }
  ];
  window.PORTFOLIO_DATA = {projects, roles, disciplines, topics, featuredGroups};
})();
