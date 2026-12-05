
/* ===== PROJECT CASE STUDIES ===== */

(function () {
  const work = document.getElementById('work-page');
  const list = work && work.querySelector('.projects');
  if (!list) return;

  const listHead = work.querySelector('.about-head');
  const listBody = work.querySelector('.about-body');
  const rows = Array.from(list.querySelectorAll('.project'));

  const ICON_UP = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17L17 7M8 7h9v9"/></svg>';
  const ICON_LEFT = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 12H5M11 6l-6 6 6 6"/></svg>';
  const ICON_RIGHT = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6"/></svg>';
  const ICON_GLOBE = '<svg class="cs-ico" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>';
  const ICON_GITHUB = '<svg class="cs-ico cs-ico--gh" width="18" height="18" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/></svg>';
  

  const EXTRA = {

    'unsaid': {
      desc: 'An AI-powered conversational companion built to give people a space to express and unpack their thoughts without needing to have the right words first.',
      tagline: 'Say it out loud.',
      role: 'Full-stack development',
      stack: 'PHP, Laravel, MySQL, Blade, HTML, CSS, JavaScript, Vite, OpenRouter API, Browser Speech Recognition, Web Speech API',
      code: 'https://github.com/YolandaMbande/Unsaid',
      sections: [
        { h: 'Overview', p: 'Unsaid is built around conversation rather than productivity. Users can type what is on their mind, speak naturally using voice input, or use Call Mode for a more continuous voice-based experience. Previous conversations are saved so users can return to them later.' },
        { h: 'The problem', p: 'Sometimes people have something on their minds but struggle to find the right words. I wanted to build an experience that felt more like a conversation than a traditional productivity tool, without requiring users to follow structured prompts.' },
        { h: 'What I did', p: 'I built the application using Laravel, PHP and MySQL, connecting the backend to OpenRouter to generate conversational responses. I developed the interface with Blade, CSS and JavaScript, and implemented conversation history so messages remain available after refreshing the page. I also integrated browser speech recognition for voice input, text-to-speech for spoken responses and a dedicated Call Mode.' },
        { h: 'Decisions', p: 'Conversation comes first, so the interface avoids unnecessary menus and prompt templates. Users can choose between typing, speaking and Call Mode. Conversations are stored in the database rather than existing only in the browser, and the interface is designed to work across desktop and mobile screens.' }
      ],
      highlights: [
        'Built the application across the frontend, backend and database',
        'Integrated the OpenRouter API through the Laravel backend',
        'Implemented persistent conversations and message history using MySQL',
        'Added browser-based speech recognition and text-to-speech',
        'Created a dedicated voice-first Call Mode',
        'Designed a responsive conversational interface'
      ],
      images: [
        { src: 'images/unsaid-main.png', alt: 'Unsaid main interface', caption: 'The Unsaid conversational interface.' },
        { src: 'images/unsaid-02.png',  caption: 'Conversation Interface — A closer look at the AI-powered messaging experience.' },
        { src: 'images/unsaid.png',  caption: 'Voice Call Interface — Exploring the companions voice interaction experience.' }
      ]
    },

    'nestashots': {
      desc: 'A responsive photography website designed and built for a working photographer, bringing galleries, packages, pricing, client collections and booking enquiries into one place.',
      tagline: 'A space for every moment worth capturing.',
      role: 'Design & front-end development, end to end',
      stack: 'HTML5, CSS3, JavaScript, Webpack, Font Awesome, Google Fonts',
      live: 'https://yolandambande.github.io/nestashots/',
      code: 'https://github.com/YolandaMbande/nestashots',
      sections: [
        { h: 'Overview', p: 'Nestashots is a live website for a working photographer, built so potential clients can see the work, understand the packages and enquire without leaving the site. It covers weddings, birthdays and other events, with a photographer profile, galleries, pricing, a client archive, testimonials and a contact page.' },
        { h: 'The problem', p: 'Photography is chosen on trust and feel. Clients want to see real work first, then find out what it costs and how to book. That information is often scattered across social media and message threads, so I wanted one site that answers those questions in the order a client would ask them.' },
        { h: 'What I did', p: 'I designed the site from scratch and built it with HTML, CSS and JavaScript, using Webpack for the build process. That included the homepage, an about page, separate galleries and package pages for weddings and birthdays, an investment page for pricing, a client archive of past collections, a testimonials page and a contact page. I shared one navigation bar and common gallery and package stylesheets across the pages so the site stays consistent and easy to extend, and designed every page to work on phones as well as desktop.' },
        { h: 'Decisions', p: 'I looked at South African photographers for inspiration rather than international portfolio sites, because the events and the clients are different. The galleries use large images with very little text so the photography does the talking. The navigation follows the questions a client asks: the work, the cost, past clients, kind words and how to get in touch. I also replaced the contact form on the homepage with a clear Book your date button, so enquiring takes one step.' }
      ],
      highlights: [
        'Designed and built the whole site end to end for a working photographer',
        'Created separate galleries and package pages for weddings and birthdays',
        'Built an investment page that presents pricing clearly',
        'Added a client archive showing collections from past clients',
        'Used a shared navigation bar, photo-led heroes and common stylesheets across pages',
        'Used Webpack for development and production builds'
      ],
      images: [
        { src: 'images/nestashots-02.png', alt: 'Nestashots homepage', caption: 'The Nestashots photography website.' },
        { src: 'images/nestashots-main.png', caption: 'Team Introduction — Meet the people behind Nestashots and the creative vision that brings every story to life.' },
        { src: 'images/nestashots-03.png', caption: 'Photography Galleries — A curated collection of weddings, cultural celebrations and moments worth remembering.' }
      ]
    },

    'datum': {
        desc: 'A South African data intelligence platform developed through AI-assisted development, using detailed prompting to turn a product concept into a deployed web application.',
        tagline: 'South Africa, in perspective.',
        role: 'AI-assisted application development & prompt engineering',
        stack: 'AI-assisted development, Prompt Engineering, React, JavaScript, REST APIs, HTML5, CSS3, Replit',
        live: 'https://datum-south-africa-data-intelligence--yolandambande60.replit.app/',
        sections: [
          {
            h: 'Overview',
            p: 'DATUM is a South African data intelligence platform designed to bring economic, population and social statistics into one interactive experience. The project explores how AI-assisted development can be used to take an idea from an initial concept to a deployed application.'
          },
          {
            h: 'The concept',
            p: 'The idea was to create a platform that makes South African data easier to explore and understand. Rather than approaching the project through traditional step-by-step development, I wanted to explore how far a clearly defined product vision, detailed requirements and structured prompting could take an application.'
          },
          {
            h: 'What I did',
            p: 'I developed the project concept and translated it into a detailed prompt covering the applications purpose, structure, visual direction, functionality, technical requirements and data sources. Using Replits AI development environment, I guided the generation of the application from that specification, refining the requirements to produce a complete deployed experience.'
          },
          {
            h: 'Approach',
            p: 'The focus was on communicating a product vision clearly enough for an AI development tool to interpret and implement. This involved defining the user experience, outlining individual application sections, specifying the desired design language and establishing functional and data requirements. The project demonstrates an alternative development workflow in which technical direction and effective prompting play an important role in bringing an idea to life.'
          }
        ],
        highlights: [
          'Translated an initial product idea into a detailed application specification',
          'Used structured prompting to guide AI-assisted application development',
          'Defined the interface, navigation, features and technical requirements',
          'Directed AI-generated implementation through clear functional requirements',
          'Used Replit to generate and deploy the application',
          'Explored AI as a practical tool for accelerating software development'
        ],
        images: [
          { src: 'images/datum-main.png', alt: 'DATUM overview dashboard', caption: 'The finished platform, bringing South African data into one dashboard.' },
          { src: 'images/datum-economy.png', alt: 'DATUM economy dashboard', caption: 'An economic data section developed from the original product specification.' },
          { src: 'images/datum-society.png', alt: 'DATUM people and society dashboard', caption: 'Exploring population and social statistics.' },
          { src: 'images/datum-explorer.png', alt: 'DATUM data explorer', caption: 'The data exploration interface.' }
        ]
      },
      'stokvel-manager': {
        desc: 'A stokvel management platform for tracking member contributions, payment statuses and monthly payout rotations.',
        tagline: 'A clearer way to manage group savings.',
        role: 'Product design & development',
        stack: 'Next.js, React, TypeScript, Tailwind CSS, Recharts, Lucide',
        live: 'https://stokvel-manager.vercel.app/',
        code: 'https://github.com/YolandaMbande/stokvel-manager',
        sections: [
          {
            h: 'Overview',
            p: 'Stokvel Manager is a web application designed to help organisers manage the day-to-day running of a stokvel. It brings member information, monthly contributions and payout schedules into one place, giving organisers a clearer view of their group’s finances and payment activity.'
          },
          {
            h: 'The problem',
            p: 'Managing a stokvel involves keeping track of multiple members, their monthly contributions, outstanding payments and payout positions. When this information is spread across notebooks, spreadsheets and messaging groups, it becomes harder to keep everything organised. I wanted to bring these activities together in one straightforward management interface.'
          },
          {
            h: 'What I did',
            p: 'I designed and developed a dashboard with four main areas: an overview of the group, contribution tracking, payout order and member management. The dashboard summarises the monthly pot, collected contributions and outstanding balances. Organisers can add members, record payments, search the member list, export contribution records and send payment reminders through WhatsApp.'
          },
          {
            h: 'Decisions',
            p: 'I kept the navigation centred around the four main tasks an organiser needs to perform, rather than introducing a complicated menu structure. Contribution statuses are displayed as labels alongside their colours, making payment progress easier to understand. The payout order has its own dedicated view, while the overview brings the most important monthly figures together without requiring the organiser to navigate between screens.'
          }
        ],
        highlights: [
          'Designed a central dashboard for viewing the group’s monthly activity',
          'Built member management with contribution and payout information',
          'Added full and partial contribution recording',
          'Created a payout rotation view for tracking payment order',
          'Added WhatsApp payment reminders',
          'Included CSV export for contribution records',
          'Designed an island navigation to keep the main sections accessible'
        ],
        images: [
          {
            src: 'images/stokvel-home.png',
            alt: 'Stokvel Manager dashboard showing monthly contributions and group activity',
            caption: 'The dashboard brings the group’s monthly activity and contribution progress together.'
          },
          {
            src: 'images/ubuntu_savers_showcase.png',
            alt: 'Stokvel Manager member list showing contribution statuses',
            caption: 'Member contributions and payment statuses at a glance.'
          },
          {
            src: 'images/stokvel-02.png',
            alt: 'Stokvel Manager payout rotation showing the order of members',
            caption: 'The payout rotation and upcoming recipients.'
          },
          {
            src: 'images/stokvel-members.png',
            alt: 'Stokvel Manager member management screen',
            caption: 'Managing member information and keeping track of contributions.'
          }
        ]
      },

    'block-jewel': {
      desc: 'A colourful browser-based block puzzle game where players place shapes on an 8×8 grid, clear rows and columns, build combos and beat their high scores.',
      tagline: 'One more round.',
      role: 'Game design & development',
      stack: 'HTML5, CSS3, JavaScript, Progressive Web App, Service Workers',
      live: 'https://block-puzzle-amber.vercel.app/',
      code: 'https://github.com/YolandaMbande/block-puzzle',
      sections: [
        { h: 'Overview', p: 'Block Jewel is a browser-based puzzle game inspired by classic block-placement games. Players choose from different shapes and place them on an 8×8 board, completing rows and columns to clear space and earn points.' },
        { h: 'The problem', p: 'I wanted to build a simple game that was easy to understand but still encouraged players to think ahead. The challenge was creating a familiar puzzle mechanic while making the experience feel polished and enjoyable across different devices.' },
        { h: 'What I did', p: 'I developed the game board and block-placement mechanics using JavaScript, with scoring, high-score tracking, combo handling and game-over detection. I implemented animated block placement and line clearing, added light and dark themes, and made the controls responsive and touch-friendly. I also configured the project as an installable Progressive Web App using a manifest and service worker.' },
        { h: 'Decisions', p: 'The 8×8 grid keeps the game familiar, while the combo system rewards thoughtful placement. I included both light and dark themes and made sure the controls work for mouse and touch interactions.' }
      ],
      highlights: [
        'Built an interactive 8×8 puzzle board',
        'Implemented multiple block shapes and colours',
        'Added scoring, high-score tracking and a combo system',
        'Created game-over detection and New Game functionality',
        'Added light and dark themes',
        'Configured the game as an installable Progressive Web App'
      ],
      images: [
        { src: 'images/block-jewel-study.png', alt: 'Block Jewel game board', caption: 'The Block Jewel puzzle board.' },
        
      ]
    },

    'easybooking': {
      desc: 'A responsive event booking and management platform designed to help organisers manage events while allowing attendees to discover and book them.',
      tagline: 'Making event booking simpler.',
      role: 'Web application development',
      stack: 'Node.js, Express.js, REST API, MySQL (TiDB Cloud), JWT, bcrypt, PayFast Sandbox, HTML5, CSS3, JavaScript, Render',
      live: 'https://easybooking-1.onrender.com/#/',
      code: 'https://github.com/YolandaMbande/easybooking',
      sections: [
        { h: 'Overview', p: 'EasyBooking is an event booking and management platform that brings event discovery, registration and organiser management into one application. It is designed to provide a straightforward booking experience across desktop and mobile devices.' },
        { h: 'The problem', p: 'Event information and registration can become difficult to manage when discovery and booking are disconnected. EasyBooking explores how these activities can be brought together in a single platform for both organisers and attendees.' },
        { h: 'What I did', p: 'I developed the application using Laravel and PHP, with MySQL for data storage. The frontend combines HTML, CSS and JavaScript with Bootstrap and Tailwind CSS, while Vite handles the frontend build process. The application covers event browsing, booking and registration, alongside event management functionality for organisers.' },
        { h: 'Decisions', p: 'The application is structured around two main activities: discovering and booking events, and managing events as an organiser. The interface is designed to remain usable across desktop and mobile screens.' }
      ],
      highlights: [
        'Developed a Laravel-based event booking application',
        'Implemented event browsing and discovery functionality',
        'Built event booking and registration workflows',
        'Included event management functionality for organisers',
        'Used MySQL for application data',
        'Combined Bootstrap and Tailwind CSS for the interface'
      ],
      images: [
      { src: 'images/easybooking-main.png', alt: 'EasyBooking main interface', caption: 'A central hub for discovering and managing events.' },
      { src: 'images/event-filtering.png', alt: 'Event filtering interface', caption: 'Finding events through search and filtering options.' },
      { src: 'images/event-details.png', alt: 'Event details page', caption: 'A detailed overview of an event and its information.' },
      { src: 'images/event-creation.png', alt: 'Event creation interface', caption: 'Creating and publishing events on the platform.' },
      { src: 'images/events-dashboard.png', alt: 'Event management dashboard', caption: 'An organised dashboard for managing event activity.' }
    ]
    },

    'what-now': {
      desc: 'A South African young-adult life-admin guide covering the everyday responsibilities and processes nobody really explains.',
      tagline: 'So... what now?',
      role: 'Design & development',
      stack: 'HTML, CSS, Vanilla JavaScript, Browser localStorage',
      live: 'https://yolandambande.github.io/what-now/',
      code: 'https://github.com/YolandaMbande/what-now',
      sections: [
        { h: 'Overview', p: 'WHAT NOW? is a practical guide for young South Africans navigating adult responsibilities. It brings together straightforward explanations, checklists and useful links to help people work through everyday life-admin tasks.' },
        { h: 'The problem', p: 'A lot of important adult responsibilities are explained across different websites, official documents and application processes. Finding reliable information can be overwhelming, especially when you are trying to work out what to do first.' },
        { h: 'What I did', p: 'I built the guide using HTML, CSS and vanilla JavaScript. It includes situation-based practical checklists, an adulting dictionary, an interactive sample payslip decoder and an important-document checklist that saves progress locally in the browser. I also added links to official South African sources covering services such as SARS, identity documents, police certification and employment matters.' },
        { h: 'Decisions', p: 'The content is written in plain English and organised around practical situations rather than long explanations. For processes that can change, the guide points users towards official sources instead of presenting itself as a replacement for government or professional advice.' }
      ],
      highlights: [
        'Created a South African young-adult life-admin guide',
        'Built situation-based practical checklists',
        'Added an adulting dictionary and interactive payslip decoder',
        'Implemented a document checklist with locally saved progress',
        'Linked users to relevant official South African sources',
        'Designed a responsive mobile layout'
      ],
      images: [
        { src: 'images/what-now-main.png', alt: 'WHAT NOW homepage', caption: 'The WHAT NOW? life-admin guide.' },
        { src: 'images/what-now-02.png', alt: 'WHAT NOW additional screen' },
        { src: 'images/what-now-01.png', alt: 'WHAT NOW additional screen' }
      ]
    },

    'just-today': {
      desc: 'A deliberately simple daily tracker for keeping track of today without streaks, pressure, accounts or unnecessary dashboards.',
      tagline: 'Today is enough.',
      role: 'Design & development',
      stack: 'HTML, CSS, Vanilla JavaScript, localStorage',
      live: 'https://yolandambande.github.io/just-today/',
      code: 'https://github.com/YolandaMbande/just-today',
      sections: [
        { h: 'Overview', p: 'Just Today is a small daily tracker designed for people who want to keep track of what matters today without the pressure that traditional habit and productivity apps can create.' },
        { h: 'The problem', p: 'Many habit trackers rely on streaks, accounts and dashboards. Missing a day can feel like failure, while a simple task list becomes another thing to manage. I wanted to create something that kept the experience lighter.' },
        { h: 'What I did', p: 'I built a daily view for recording the things a person wants to focus on, alongside a history of previous days. The application uses vanilla JavaScript and localStorage to keep information in the browser without requiring an account, backend or database. I also included a print-friendly layout so users can keep a physical copy if they prefer.' },
        { h: 'Decisions', p: 'The project deliberately avoids streaks, scores and dashboards. The focus stays on the current day, with a quiet history available when users want to look back. Keeping the data in localStorage also means the application can be used without signing up.' }
      ],
      highlights: [
        'Built a simple daily task-tracking interface',
        'Implemented a history view for previous days',
        'Stored user data locally with localStorage',
        'Designed the experience without accounts or streaks',
        'Added a print-friendly layout',
        'Kept the application entirely client-side'
      ],
      images: [
        { src: 'images/just-today-main.png', alt: 'Just Today daily tracker', caption: 'A focused daily view for keeping track of what matters.' },
        { src: 'images/just-today-calendar.png', alt: 'Just Today calendar', caption: 'A calendar overview for organising and reviewing daily progress.' },
        { src: 'images/just-today-habits-page.png', alt: 'Just Today habits page', caption: 'Building consistency through simple habit tracking.' }
      ]
    },

    'cascade-inspector': {
      desc: 'An interactive CSS debugging tool for formatting HTML and CSS, previewing changes and understanding how the CSS cascade affects individual elements.',
      tagline: 'See what your CSS is actually doing.',
      role: 'Design & development',
      stack: 'HTML, CSS, Vanilla JavaScript, DOM APIs, CSSOM, Browser Styling APIs',
      live: 'https://yolandambande.github.io/Cascade-Inspector/',
      code: 'https://github.com/YolandaMbande/cascade-inspector',
      sections: [
        { h: 'Overview', p: 'Cascade Inspector is a browser-based workspace for editing HTML and CSS, previewing changes and inspecting how styles are applied to individual elements.' },
        { h: 'The problem', p: 'CSS can become difficult to debug when multiple selectors target the same element. A declaration may be written correctly but still be overridden by another rule, making it frustrating to identify which style is actually taking effect.' },
        { h: 'What I did', p: 'I developed live HTML and CSS editors with a real-time preview. Users can select elements in the preview to inspect the styles affecting them and see which declarations are winning or being overridden. I also implemented HTML and CSS formatting tools, syntax issue detection and visual states to distinguish winning rules, overridden rules, problems and selected elements.' },
        { h: 'Decisions', p: 'I kept the application entirely client-side, using browser DOM and CSSOM APIs rather than introducing a framework or backend. The goal was to make the relationship between CSS declarations and their rendered results easier to understand in one workspace.' }
      ],
      highlights: [
        'Built live HTML and CSS editing panels',
        'Implemented a real-time rendered preview',
        'Added element selection and style inspection',
        'Displayed winning and overridden CSS declarations',
        'Created HTML and CSS formatting tools',
        'Added syntax issue detection and visual rule states'
      ],
      images: [
        { src: 'images/cascade-inspector-main.png', alt: 'Cascade Inspector workspace', caption: 'The Cascade Inspector debugging workspace.' },
       ]
    },

    'home-sweet-hound': {
      desc: 'A warm, interactive pet adoption guide helping future pet parents understand the adoption process, costs and responsibilities.',
      tagline: 'A little more prepared for a new best friend.',
      role: 'Design & development',
      stack: 'HTML, CSS, Vanilla JavaScript',
      live: 'https://yolandambande.github.io/home-sweet-hound/',
      code: 'https://github.com/YolandaMbande/home-sweet-hound',
      sections: [
        { h: 'Overview', p: 'Home Sweet Hound is a photography-led pet adoption guide designed to help first-time adopters prepare before bringing an animal home. It covers readiness, budgeting, the adoption process and what to expect during the first few weeks.' },
        { h: 'The problem', p: 'Adopting a pet can seem straightforward, but first-time adopters may not know whether their home and lifestyle are suitable, how much a pet will cost or what the application process involves. That information is often scattered across shelter websites and different resources.' },
        { h: 'What I did', p: 'I built an interactive guide using HTML, CSS and vanilla JavaScript. It includes a readiness checklist with practical next steps, interactive home-check photo notes, a monthly pet budget calculator and guidance for the first weeks after adoption. I also included direct links to official Cape of Good Hope SPCA resources and currently adoptable animals.' },
        { h: 'Decisions', p: 'The design uses photography, bright colour sections, rounded calls to action and spacious image-led layouts to make the information approachable. The guide does not list animals itself; it directs visitors to the shelter for current adoption listings and requirements.' }
      ],
      highlights: [
        'Built an interactive pet adoption guide',
        'Created a readiness checklist with practical next steps',
        'Implemented interactive home-check photo notes',
        'Added a monthly pet budget calculator',
        'Included first-weeks guidance and responsible adoption reminders',
        'Linked directly to official Cape of Good Hope SPCA resources'
      ],
      images: [
        { src: 'images/home-sweet-hound-main.png', alt: 'Home Sweet Hound homepage', caption: 'A welcoming guide to finding and adopting a dog.' },
        { src: 'images/home-sweet-hound-budget-planner.png', alt: 'Home Sweet Hound budget planner', caption: 'Planning and estimating the costs of welcoming a dog home.' },
        { src: 'images/home-sweet-hound-adoption-protocol.png', alt: 'Home Sweet Hound adoption protocol', caption: 'Understanding the steps and requirements of the adoption process.' }
      ]
    }
  };

  /* ---------- helpers ---------- */

  function esc(t) {
    const d = document.createElement('div');
    d.textContent = t == null ? '' : t;
    return d.innerHTML;
  }

  function slug(t) {
    return t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  }

  function pad(n) {
    return (n < 10 ? '0' : '') + n;
  }

  /* ---------- read every project row ---------- */

  const projects = rows.map(function (row) {
    const title = row.querySelector('strong').textContent.trim();
    const id = slug(title);
    const href = row.getAttribute('href') || '';
    const isRepo = /^https?:\/\/(www\.)?github\.com\//i.test(href);
    const isExternal = /^https?:\/\//i.test(href);

    const base = {
      title: title,
      desc: row.querySelector('.p-desc').textContent.trim(),
      stack: row.querySelector('.p-meta').textContent.split('·').map(function (s) {
        return s.trim();
      }).filter(Boolean).join(', '),
      role: 'Design & development',
      live: isExternal && !isRepo ? href : '',
      code: isRepo ? href : '',
      images: row.dataset.preview ? [
        { src: row.dataset.preview, alt: title + ' preview', caption: 'A look at ' + title + '.' }
      ] : []
    };

    return Object.assign(base, EXTRA[id] || {});
  });

  /* ---------- containers ---------- */

  const head = document.createElement('div');
  const body = document.createElement('div');

  head.className = 'about-head';
  body.className = 'about-body';

  head.hidden = body.hidden = true;

  work.appendChild(head);
  work.appendChild(body);

  /* ---------- lightbox ---------- */

  const box = document.createElement('div');

  box.className = 'cs-lightbox';
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-modal', 'true');
  box.setAttribute('aria-label', 'Enlarged image');
  box.innerHTML = '<button class="cs-close" type="button">Close</button><img alt=""><p></p>';

  document.body.appendChild(box);

  const boxImg = box.querySelector('img');
  const boxCap = box.querySelector('p');

  function closeBox() {
    box.classList.remove('open');
  }

  box.addEventListener('click', closeBox);

  addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeBox();
  });

  /* ---------- image builder ---------- */

  function figure(img, n, compact) {
   const caption = compact
  ? '<figcaption><span class="cs-cap">' + esc(img.caption || '') + '</span></figcaption>'
  : '<figcaption><span class="cs-n">' + pad(n) + '</span><span class="cs-cap">' + esc(img.caption || '') + '</span><button class="cs-enlarge" type="button" hidden>Enlarge image</button></figcaption>';
    
  const enlarge = compact ?
      '<button class="cs-enlarge cs-enlarge--overlay" type="button" hidden>Enlarge</button>' : '';

    return '<figure class="cs-fig' + (compact ? ' cs-fig--tile' : '') + '">' +
      '<div class="cs-frame">' +
      '<span>' + esc(img.src) + '</span>' +
      '<img src="' + esc(img.src) + '" alt="' + esc(img.alt) + '">' +
      enlarge +
      '</div>' +
      caption +
      '</figure>';
  }

  function gallery(images) {
    if (!images || !images.length) return '';

    return '<div class="cs-gallery">' +
      images.map(function (img, i) {
        return figure(img, i + 2, true);
      }).join('') +
      '</div>';
  }

  /* ---------- build one project page ---------- */

  function render(i) {
    const p = projects[i];
    const next = projects[(i + 1) % projects.length];
    const imgs = p.images || [];
    const sections = p.sections || [];
    const whatDidIndex = sections.findIndex(function (s) {
      return s.h.toLowerCase() === 'what i did';
    });

    head.innerHTML =
      '<div class="cs-top"><button class="cs-back" type="button">' + ICON_LEFT + ' All work</button>' +
      '<span class="cs-count">' + pad(i + 1) + ' / ' + pad(projects.length) + '</span></div>' +
      '<h1>' + esc(p.title) + '</h1>' +
      (p.tagline ? '<p class="tagline">' + esc(p.tagline) + '</p>' : '');

    let html = '<p class="cs-lead">' + esc(p.desc) + '</p>';

    html += '<dl class="cs-meta">' +
      (p.role ? '<div><dt>Role</dt><dd>' + esc(p.role) + '</dd></div>' : '') +
      (p.when ? '<div><dt>When</dt><dd>' + esc(p.when) + '</dd></div>' : '') +
      (p.stack ? '<div class="cs-full"><dt>Stack</dt><dd>' + esc(p.stack) + '</dd></div>' : '') +
      '</dl>';

    if (imgs[0]) html += figure(imgs[0], 1, false);

    sections.forEach(function (s, k) {
      html += '<h2 class="cs-h">' + esc(s.h) + '</h2><p class="cs-p">' + esc(s.p) + '</p>';

      if (k === whatDidIndex) {
        html += gallery(imgs.slice(1));
      }
    });

    if (whatDidIndex === -1) {
      html += gallery(imgs.slice(1));
    }

    if (p.highlights && p.highlights.length) {
      html += '<h2 class="cs-h">Highlights</h2><ul class="cs-list">' +
        p.highlights.map(function (h) {
          return '<li>' + esc(h) + '</li>';
        }).join('') +
        '</ul>';
    }

    html += '<div class="cs-links">' +
      (p.live ? '<a class="cs-link" href="' + esc(p.live) + '" target="_blank" rel="noopener noreferrer">' + ICON_GLOBE + 'Visit the live site ' + ICON_UP + '</a>' : '') +
      (p.code ? '<a class="cs-link" href="' + esc(p.code) + '" target="_blank" rel="noopener noreferrer">' + ICON_GITHUB + 'View the code on GitHub ' + ICON_UP + '</a>' : '') +
      '</div>';

    if (projects.length > 1) {
      html += '<button class="cs-next" type="button"><span class="cs-next-label">Next project · ' + pad(((i + 1) % projects.length) + 1) + '</span>' +
        '<span class="cs-next-title">' + esc(next.title) + ICON_RIGHT + '</span></button>';
    }

    body.innerHTML = html;

    /* Wire up this page */

    head.querySelector('.cs-back').addEventListener('click', close);

    const nextBtn = body.querySelector('.cs-next');

    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        open((i + 1) % projects.length);
      });
    }

    body.querySelectorAll('.cs-fig').forEach(function (fig) {
      const img = fig.querySelector('img');
      const btn = fig.querySelector('.cs-enlarge');

      function ok() {
        btn.hidden = false;
      }

      function missing() {
        img.style.display = 'none';
      }

      if (img.complete) {
        img.naturalWidth ? ok() : missing();
      }

      img.addEventListener('load', ok);
      img.addEventListener('error', missing);

      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        boxImg.src = img.src;
        boxImg.alt = img.alt;
        boxCap.textContent = fig.querySelector('.cs-cap') ?
          fig.querySelector('.cs-cap').textContent :
          img.alt;
        box.classList.add('open');
      });
    });
  }

  /* ---------- opening and closing ---------- */

  function open(i) {
    render(i);

    listHead.hidden = listBody.hidden = true;
    head.hidden = body.hidden = false;

    body.scrollTop = 0;

    [head, body].forEach(function (el) {
      el.classList.remove('cs-in');
      void el.offsetWidth;
      el.classList.add('cs-in');
    });

    list.dispatchEvent(new Event('mouseleave'));
  }

  function close() {
    head.hidden = body.hidden = true;
    listHead.hidden = listBody.hidden = false;
    list.dispatchEvent(new Event('mouseleave'));
  }

  /* Normal click opens the case study.
     Ctrl/Cmd-click still opens the linked project in a new tab. */

  list.addEventListener('click', function (e) {
    const row = e.target.closest('.project');
    if (!row) return;

    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;

    e.preventDefault();
    open(rows.indexOf(row));
  });

})();
