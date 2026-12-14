/** English text. The other languages follow the same shape, so a missing line is a build error. */
export const en = {
  meta: {
    title: 'Ayoub Ait Lhaimer, full-stack developer in Marrakech',
    description: 'Portfolio of Ayoub Ait Lhaimer, a full-stack developer from Marrakech who builds web applications end to end with Java, Spring Boot and Angular, and advises businesses on SaaS and digital services.',
  },
  nav: { pause: 'Pause', play: 'Play', main: 'Main', skip: 'Skip to content', menu: 'Menu', close: 'Close', light: 'Light mode', dark: 'Dark mode', language: 'Language', social: 'Social profiles', top: 'back to top', loading: 'Loading' },
  sections: { about: 'About', experience: 'Experience', expertise: 'Expertise', work: 'Work', studies: 'Studies', skills: 'Skills', contact: 'Contact' },
  hero: {
    intro: 'Full-stack developer and digital sales professional, based in Marrakech.',
    work: 'See the work',
    start: 'Start a project',
    alt: 'A marble statue of Isaac Newton holding a golden apple engraved with a Greek key, with orbits turning around his hand',
  },
  about: {
    statement: 'I come from Marrakech. I learned Russian to study computer science in the Urals, and I build web applications from the database to the last pixel. Today I also help businesses choose the right ones.',
    title: ['Four languages,', 'one full stack.'],
    facts: [
      { term: 'Based in', detail: 'Marrakech, Morocco' },
      { term: 'Now', detail: 'Sales for digital services, SaaS and ads management at Customer Obsession' },
      { term: 'Degree', detail: 'Bachelor in Fundamental Informatics and Information Technology, South Ural State University' },
      { term: 'Core stack', detail: 'Java, Spring Boot, Angular, SQL' },
      { term: 'Availability', detail: 'Available for freelance work' },
    ],
    cv: 'Download CV',
    cvAsk: 'Which language would you like?',
    photo: 'Ayoub Ait Lhaimer, smiling, in a dark jacket and shirt',
    spoken: 'Languages I speak',
    languages: ['Arabic, native', 'French, fluent', 'English, fluent', 'Russian, fluent'],
    thanks: 'Ha ha! Thanks, Isaac!',
    newton: 'A marble Isaac Newton holding the golden apple out towards the photo',
    socratesAlt: 'Socrates seated in the night sky, one finger raised, teaching a disciple who listens',
  },
  experience: {
    title: 'Experience',
    hover: 'Hover over a date to see what I did.',
    tap: 'Tap a date to see what I did.',
    // Oldest first. `mark`, `label` and `short` show on the line, the rest in the pop-up.
    jobs: [
      { mark: 'May 2023', label: 'Observation intern', short: 'South Ural University', period: 'May to Jun 2023', role: 'Observation intern', place: 'South Ural State University, Chelyabinsk', body: 'Learned software design by modelling real applications.', points: ['UML diagrams for several applications'] },
      { mark: 'Feb 2024', label: 'Full-stack intern', short: 'South Ural University', period: 'Feb to Jun 2024', role: 'Full-stack developer intern', place: 'South Ural State University, Chelyabinsk', body: 'Developed key features of a wholesale order management system.', points: ['Backend API logic with Spring Boot', 'Frontend components with Angular', 'UML diagrams for design and planning'] },
      { mark: 'Jan 2025', label: 'Full-stack intern', short: 'South Ural University', period: 'Jan to Jun 2025', role: 'Full-stack developer intern', place: 'South Ural State University, Chelyabinsk', body: 'Helped design and build a restaurant management application with Java, Spring Boot and Angular.', points: ['Order, stock and staff modules', 'MySQL design and Spring Security authentication', 'Git workflow in an agile team'] },
      { mark: 'Sep 2025', label: 'Java developer', short: 'Customer Obsession', period: 'Sep 2025 to May 2026', role: 'Java developer', place: 'Customer Obsession', body: 'Developed and maintained backend features in Java and Spring Boot.', points: ['Requirements analysis, implementation and fixes', 'Agile teamwork with Git and Jira'] },
      { mark: 'Present', label: 'Sales, SaaS', short: 'Customer Obsession', period: 'Since May 2026', role: 'Sales, digital services and SaaS', place: 'Customer Obsession', body: 'Selling digital services, SaaS solutions and ads management to clients in Morocco.', points: ['Ads management offers for Meta, Google and other channels', 'Needs analysis, to point each client to the right solution', 'Follow-up with prospects and clients through the whole sales cycle', 'Coordination with technical teams on functional requirements'] },
    ],
  },
  expertise: {
    title: ['What I can', 'take off', 'your hands'],
    alt: 'Marble statue of the muse Terpsichore leaning on her lyre, by Antonio Canova',
    // Same order as `expertiseTools` in data/site.ts.
    items: [
      { title: 'Web development', body: 'Complete web applications, taken from first diagram to deployment. One person who understands every layer, so nothing gets lost between them.' },
      { title: 'Frontend development', body: 'Interfaces that respond quickly and stay clear under real use, on a phone as much as on a desk. Built as components that a team can keep extending.' },
      { title: 'Backend development', body: 'REST APIs, business rules, authentication and data models. The quiet part of the product that has to be right every time.' },
      { title: 'Digital marketing', body: 'Ads management on Meta, Google and the other channels a client needs. I start from the business goal, then present the offer that fits it.' },
      { title: 'Sales & business development', body: 'I sell digital services and SaaS to Moroccan businesses: qualifying the need, presenting the solution and following the client through the whole sales cycle.' },
      { title: 'SaaS & digital solutions', body: 'Internal tools and online products that replace spreadsheets and phone calls: orders, stock, staff, roles and reporting in one place.' },
    ],
  },
  work: {
    title: ['Selected', 'work'],
    intro: 'Three systems about the same human problem: getting the right order to the right person. Each one hangs here beside a painting that suits it.',
    year: 'Year', context: 'Context', stack: 'Stack', open: 'Open the case study', for: 'for', live: 'Live site',
    builtWith: 'Built with', visit: 'Visit the live site', code: 'See the code on GitHub', ask: 'Ask me for a walkthrough', about: 'About', back: 'Back to all work',
    schema: 'Database schema, 16 tables. Everything leads to one order.',
    schemaAlt: 'Express Food database schema: 16 tables linking products, orders, carts, users and roles',
    // Same order as `projects` in data/site.ts.
    projects: [
      {
        title: 'Restaurant operations', kind: 'Graduation project, South Ural State University',
        summary: 'One application for a restaurant’s whole service: orders, stock and the people on shift.',
        overview: 'A restaurant runs on three things that change by the minute: what has been ordered, what is left in the kitchen, and who is working. This application keeps them in one place. I contributed to its design and development as a full-stack intern over six months, in a team following agile practice.',
        highlights: ['Order management from the table to the kitchen', 'Stock tracking for ingredients and supplies', 'Staff assignment', 'Authentication and access control with Spring Security', 'MySQL database design'],
        alt: 'Still life of oranges, walnuts, a melon and wooden boxes on a table',
      },
      {
        title: 'Wholesale ordering', kind: 'End-of-year project, South Ural State University',
        summary: 'A web platform for placing and managing bulk orders, built from UML models to working screens.',
        overview: 'Wholesale orders are large, repeated and easy to get wrong over the phone. This system moves them online. I developed key features on both sides of it over four months: the order logic behind the API, and the Angular screens that use it. The design was modelled in UML before any code was written.',
        highlights: ['Order logic exposed through a Spring Boot API', 'Angular components for browsing and managing orders', 'System design and planning in UML', 'Secured endpoints with Spring Security'],
        alt: 'Watercolour of an orange tree heavy with fruit beside a white gate',
      },
      {
        title: 'Express Food', kind: 'System analysis and data model',
        summary: 'The blueprint of a food-delivery service, shared by four kinds of user and one order.',
        overview: 'A delivery passes through four pairs of hands: the client who orders, the admin who dispatches, the chef who cooks and the courier who delivers. I modelled the whole system around that journey, with use cases for each role, a class diagram and the database schema shown below.',
        highlights: ['Four roles with their own permissions: client, admin, chef, courier', 'Meals customised down to the ingredient', 'Order tracking backed by a full status history', 'Cash on delivery or online payment', 'Client feedback on every product'],
        alt: 'A classical procession carrying jars and music through a garlanded hall',
      },
    ],
  },
  studies: {
    journey: ['Marrakech', 'to the Urals,', 'and back'],
    from: 'Marrakech, 31.6° N',
    to: 'Chelyabinsk, 55.2° N',
    mapAlt: 'A meteor travelling from a galaxy named Marrakech to a galaxy named Chelyabinsk',
    title: 'Studies',
    // Oldest first, one painting each (see `studyArt` in data/site.ts).
    items: [
      { short: 'High school', period: '2016 to 2017', title: 'Baccalaureate in physical sciences', place: 'Maghreb Laarabi High School, Marrakech' },
      { short: 'Physics', period: '2017 to 2019', title: 'University studies in physical sciences', place: 'Faculty of Sciences Semlalia, Marrakech' },
      { short: 'Russian', period: '2020 to 2021', title: 'Diploma in Russian language', place: 'South Ural State University, Russia' },
      { short: 'Computer science', period: '2021 to 2025', title: 'Bachelor in Fundamental Informatics and Information Technology', place: 'South Ural State University, Russia' },
    ],
  },
  skills: { title: ['Tools I', 'reach for'], groups: ['Languages', 'Frameworks', 'Databases', 'Tools & platforms', 'Business', 'Methods'] },
  contact: {
    title: ['The view is good.', 'What shall', 'we build?'],
    copy: 'Copy', copied: 'Copied', copyFailed: 'Could not copy, select it instead',
    name: 'Your name', email: 'Your email', message: 'What do you have in mind?',
    nameError: 'Add your name so I know who is writing.',
    emailError: 'Add an email address I can reply to, like name@example.com.',
    messageError: 'Tell me a little more. A sentence or two is enough.',
    send: 'Write the email', hint: 'Opens in your email app, ready to send.',
    sent: 'Your email app should be open with the message ready. Press send there.',
    subject: 'Project enquiry from',
    alt: 'Three women in classical dress looking out from a high marble parapet',
  },
  guide: {
    name: 'Your guide, a Greek philosopher',
    ask: 'Let the philosopher speak',
    hide: 'Send the philosopher away',
    call: 'Call the philosopher back',
    lines: {
      top: "Welcome, traveller. I walked here from Athens to show you Ayoub's world. Follow me, but mind the toga.",
      about: 'This is Ayoub: raised under the Marrakech sun, schooled in the Russian snow.',
      experience: 'Choose a date and it will tell you its story. In my day, we had to carve them in marble.',
      expertise: 'Six crafts in one pair of hands. Open any of them and see what it holds.',
      work: 'Here are the works. Open one to see how it was built, column by column.',
      studies: 'From Marrakech to the Urals and back. Even Odysseus would have asked for a map.',
      skills: "These are Ayoub's tools. I had a stick and some sand, and still we invented geometry.",
      contact: 'I have talked enough, which is rare for a philosopher. Now it is your turn: write to Ayoub.',
    },
  },
  footer: { quote: '“The unexamined life is not worth living.”', author: 'Socrates, in Plato’s Apology', place: 'Marrakech, Morocco', top: 'Back to top', credits: 'The artworks on this page' },
  /** Translations of skill names that are words, not products. Empty in English. */
  terms: {} as Record<string, string>,
}

export type Text = typeof en
