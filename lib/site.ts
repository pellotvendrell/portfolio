export const profile = {
  name: "Saul Pellot Vendrell",
  role: "Senior Software Engineer",
  location: "New Haven, Connecticut",
  availability: "Open to senior roles",
  email: "pellotvendrell@gmail.com",
  summary:
    "I build full-stack web apps and e-commerce: stores, booking and rental platforms, dashboards, and the API behind them. Applied AI is part of the same work when a product needs search, a summary, or an assistant.",
  hiring:
    "Senior roles where I can own a web app, a storefront, or a custom platform through production.",
};

export const links = [
  {
    label: "Email",
    href: "mailto:pellotvendrell@gmail.com?subject=Senior%20engineering%20role",
    external: false,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/saul-pellot-vendrell-96134232",
    external: true,
  },
  {
    label: "GitHub",
    href: "https://github.com/double-k-3033",
    external: true,
  },
] as const;

export const principles = [
  {
    index: "01",
    text: "Own the release, not only the ticket.",
  },
  {
    index: "02",
    text: "A store is a system: catalog, checkout, and the data behind both.",
  },
  {
    index: "03",
    text: "Leave a path the next engineer can ship on.",
  },
];

export type Study = {
  slug: string;
  index: string;
  title: string;
  org: string;
  role: string;
  period: string;
  summary: string;
  lede: string;
  tags: string[];
  flow: string[];
  image: string;
  imageAlt: string;
  liveShots?: { src: string; alt: string }[];
  sections: { heading: string; paragraphs: string[] }[];
  links?: { label: string; href: string }[];
};

export const studies: Study[] = [
  {
    slug: "shop-simon",
    index: "01",
    title: "Shop Simon",
    org: "Shop Simon",
    role: "Full-stack development",
    period: "Production",
    summary:
      "Multi-brand marketplace storefront: brand tiles, catalog, and the path into a shop.",
    lede: "Shop Simon is a live multi-brand marketplace. The storefront has to carry many brands in one catalog, then get a shopper into a specific shop without losing the mall.",
    tags: ["E-commerce", "TypeScript", "React", "Catalog", "Checkout"],
    flow: ["Brand", "Catalog", "Product", "Cart", "Checkout"],
    image: "/work/shop-simon.jpg",
    imageAlt: "Line drawing of the Shop Simon storefront, with brand tiles and a Cyber Monday banner.",
    liveShots: [
      {
        src: "/work/shop-simon-home.jpg",
        alt: "Shop Simon homepage with the Cyber Monday banner and brand tiles for Adidas, Coach, Rudsak, Michael Kors, Under Armour, and Valentino.",
      },
      {
        src: "/work/shop-simon-catalog.jpg",
        alt: "Shop Simon women catalog with product photos of a Coach bag, a watch, a Coach satchel, and sunglasses.",
      },
    ],
    links: [{ label: "shop.simon.com", href: "https://shop.simon.com/" }],
    sections: [
      {
        heading: "The problem",
        paragraphs: [
          "A mall marketplace is not a single catalog. Each brand has its own assortment, and the homepage still has to feel like one store.",
          "The shopper decision is the brand first, then the product. If that handoff is clumsy, the marketplace reads as a list of logos.",
        ],
      },
      {
        heading: "What I took on",
        paragraphs: [
          "Published production work on the Shop Simon storefront: the brand grid, the catalog entry points, and the commerce path a shopper follows.",
          "This is client production, not a claim that I built Simon end to end. The live site is the record.",
        ],
      },
      {
        heading: "How it is built",
        paragraphs: [
          "The homepage is a brand directory into individual shops. Product pages, cart, and checkout sit behind that directory, so a multi-brand catalog still checks out as one visit.",
          "The work is full-stack commerce: storefront, catalog data, and the checkout path. I keep the public description at what the live site shows.",
        ],
      },
      {
        heading: "The line I would not cross",
        paragraphs: [
          "A marketplace that mixes inventory between brands will sell the wrong item. Brand, shop, and product have to stay distinct all the way to the cart.",
        ],
      },
    ],
  },
  {
    slug: "fair-hills",
    index: "02",
    title: "Fair Hills Apartments",
    org: "Fair Hills Apartments",
    role: "Full-stack development",
    period: "Production",
    summary:
      "Leasing site for a Williston community: floor plans, availability, tours, and apply.",
    lede: "Fair Hills is a live apartment community in Williston, North Dakota. A prospect needs the building, the floor plan, what is available, and a way to tour or apply.",
    tags: ["Web apps", "TypeScript", "React", "Leasing", "Booking"],
    flow: ["Community", "Floor plan", "Availability", "Tour", "Apply"],
    image: "/work/fair-hills.jpg",
    imageAlt: "Line drawing of the Fair Hills floor plan page for Pikes, Kilimanjaro, and Whitney.",
    liveShots: [
      {
        src: "/work/fair-hills-home.jpg",
        alt: "Fair Hills homepage with the line “Your home rediscovered” over a photo of the Williston community.",
      },
      {
        src: "/work/fair-hills-plans.jpg",
        alt: "Fair Hills floor plan cards for Pikes, Kilimanjaro, and Whitney, with beds, baths, and availability.",
      },
      {
        src: "/work/fair-hills-amenities.jpg",
        alt: "Fair Hills community amenities list beside a photo of the fitness center.",
      },
    ],
    links: [{ label: "fairhillsapts.com", href: "https://www.fairhillsapts.com/" }],
    sections: [
      {
        heading: "The problem",
        paragraphs: [
          "An apartment site that only shows a photo of the building still sends people to the phone. The useful page is the floor plan: beds, baths, square footage, and whether a unit is open.",
          "Tours and applications are the conversion. If they live on a different system with a different story, the site is a brochure.",
        ],
      },
      {
        heading: "What I took on",
        paragraphs: [
          "Published production work on the Fair Hills site: the community homepage, the floor-plan catalog, filters, tour scheduling, and apply.",
          "The plans on the live site are named for peaks — Pikes, Kilimanjaro, Whitney, and the rest — with availability on the card. I describe the product that is public, not a private backlog.",
        ],
      },
      {
        heading: "How it is built",
        paragraphs: [
          "The floor-plan page is a catalog with filters for bedrooms and more. Each card opens the plan, a tour, or a notification when nothing is available.",
          "Around that catalog sit the community pages: gallery, amenities, neighborhood, and a contact form. The same site has to work for someone comparing a one-bedroom and someone ready to apply.",
        ],
      },
      {
        heading: "The line I would not cross",
        paragraphs: [
          "Availability that is stale is worse than a phone number. A plan marked open has to match what leasing can actually offer.",
        ],
      },
    ],
  },
  {
    slug: "amway",
    index: "03",
    title: "Amway",
    org: "Amway",
    role: "Full-stack development",
    period: "Production",
    summary:
      "Commerce storefront for membership, the product catalog, and the cart.",
    lede: "Amway.com is a live catalog: membership, search, categories, and a cart. The store has to sell products people reorder, not just introduce a brand.",
    tags: ["E-commerce", "TypeScript", "React", "Catalog", "Membership"],
    flow: ["Category", "Product", "Offer", "Cart", "Account"],
    image: "/work/amway.jpg",
    imageAlt: "Line drawing of the Amway homepage, with the membership offer and a shopping cart.",
    liveShots: [
      {
        src: "/work/amway-home.jpg",
        alt: "Amway homepage with the membership offer, product photography, search, and a shopping cart.",
      },
      {
        src: "/work/amway-categories.jpg",
        alt: "Amway shop-by-category tiles for nutrition, beauty, personal care, and home.",
      },
      {
        src: "/work/amway-products.jpg",
        alt: "Amway product circles for nutrition, beauty, personal care, home, and more.",
      },
    ],
    links: [{ label: "amway.com", href: "https://www.amway.com/en_US" }],
    sections: [
      {
        heading: "The problem",
        paragraphs: [
          "A direct-selling catalog is both a store and a membership. The homepage has to explain the offer and still get someone to a product.",
          "Nutrition, beauty, personal care, and home are different catalogs. Search, categories, and the cart have to agree on what is for sale.",
        ],
      },
      {
        heading: "What I took on",
        paragraphs: [
          "Published production work on the Amway storefront: the membership presentation, category navigation, product discovery, and cart.",
          "This is client production on a large commerce site. I am not claiming the whole Amway platform.",
        ],
      },
      {
        heading: "How it is built",
        paragraphs: [
          "The live US storefront has shop-by-category and shop-by-need navigation, search, account sign-in, and a cart. Product modules carry ratings and add-to-cart.",
          "Membership, offers, and the catalog share one visit. The engineering problem is keeping those surfaces on the same product data.",
        ],
      },
      {
        heading: "The line I would not cross",
        paragraphs: [
          "A membership perk that the cart does not honor is a broken store. Offers on the homepage have to be the offers checkout can apply.",
        ],
      },
    ],
  },
  {
    slug: "apm-help",
    index: "04",
    title: "APM Help",
    org: "APM Help",
    role: "Webflow",
    period: "Concept",
    summary:
      "Webflow concept for a property-management accounting firm: services, lead capture, and room to grow the content.",
    lede: "APM Help books for property managers. The concept is a clearer front door: the services, the proof, and a consultation that starts from the real books.",
    tags: ["Webflow", "CMS", "B2B", "Lead generation"],
    flow: ["Service", "Proof", "Resource", "Consult"],
    image: "/work/apm-help.jpg",
    imageAlt:
      "Line drawing of the APM Help homepage, with service tiles for property accounting, reporting, and owner statements.",
    liveShots: [
      {
        src: "/work/apm-help-home.jpg",
        alt: "APM Help homepage with the headline “Property management bookkeeping, handled daily,” a database-review button, and account charts.",
      },
      {
        src: "/work/apm-help-services.jpg",
        alt: "APM Help page comparing trust accounting and corporate accounting, each with a transaction table.",
      },
    ],
    links: [{ label: "apmhelp.com", href: "https://www.apmhelp.com/" }],
    sections: [
      {
        heading: "The problem",
        paragraphs: [
          "A property-management accounting firm sells several things at once: trust books, corporate books, clean-up, and software-specific work. If the homepage is a list of those names, a property manager still does not know where to start.",
          "The useful visit ends in a conversation about the actual database, not a brochure download.",
        ],
      },
      {
        heading: "What I took on",
        paragraphs: [
          "A Webflow redesign concept for apmhelp.com. The drawing puts the services in one row, then the offer and the consultation. Behind that, a CMS can hold case studies and resources without a new template for every page.",
          "The published site is a large Webflow implementation by Basil Design Company. This concept is the redesign direction. It is not a claim that I shipped that build.",
        ],
      },
      {
        heading: "How it is put together",
        paragraphs: [
          "Webflow and the Webflow CMS, with HTML, CSS, and JavaScript where a component needs them. Reusable sections, responsive layout, and a page structure that can be indexed.",
          "The illustration is part of the brand, not a stock photo with a headline on it. Lead forms stay on the same offer the homepage already made.",
        ],
      },
      {
        heading: "The line I would not cross",
        paragraphs: [
          "A form that says “free database review” has to mean a look at the books, not a newsletter. The promise on the page and the form have to be the same offer.",
        ],
      },
    ],
  },
  {
    slug: "skh",
    index: "05",
    title: "SKH",
    org: "SKH Family Law & Estate Planning",
    role: "Webflow",
    period: "Concept",
    summary:
      "Webflow concept for a family-law and estate-planning firm: service pages, consultation, and local search.",
    lede: "SKH practices family law and estate planning. Someone in a hard moment needs the right practice, a reason to trust the firm, and a way to ask for a consultation.",
    tags: ["Webflow", "CMS", "Local SEO", "Legal"],
    flow: ["Practice", "Service", "Credibility", "Consult"],
    image: "/work/skh.jpg",
    imageAlt:
      "Line drawing of the SKH homepage, with scales, a trust, a last will, and paths into trust planning, estate planning, probate, and family law.",
    liveShots: [
      {
        src: "/work/skh-home.jpg",
        alt: "SKH homepage with the headline “Your Trusted Partners in Family Law & Estate Planning” and an apply button.",
      },
      {
        src: "/work/skh-estate.jpg",
        alt: "SKH estate planning services page, with the practice introduction and a house photograph.",
      },
    ],
    links: [{ label: "skhlawyers.com", href: "https://www.skhlawyers.com/" }],
    sections: [
      {
        heading: "The problem",
        paragraphs: [
          "Family law and estate planning are different practices. A site that blends them into one mood board makes both harder to find.",
          "The visit is local. The person needs the office, the service, and a consultation, not a national brand film.",
        ],
      },
      {
        heading: "What I took on",
        paragraphs: [
          "A Webflow redesign concept for skhlawyers.com. Structured service pages, a consultation path, CMS collections, and a content architecture meant for local search, including room for schema.",
          "The published Webflow site — CMS, GSAP, custom JavaScript, schema markup, and the SEO migration — is by Serenity. The concept does not take that credit.",
        ],
      },
      {
        heading: "How it is put together",
        paragraphs: [
          "Webflow and the Webflow CMS, with JavaScript and GSAP for motion that stays behind the content. Service landing pages share a layout. Each practice still has its own page.",
          "Responsive type, accessible navigation, and calls to action that say “consultation,” not a result the firm cannot promise on a homepage.",
        ],
      },
      {
        heading: "The line I would not cross",
        paragraphs: [
          "A law firm site that implies an outcome is worse than a plain one. The pages describe the practice. They do not predict a ruling, a settlement, or a will that “protects everything.”",
        ],
      },
    ],
  },
  {
    slug: "hannah-florman",
    index: "06",
    title: "Hannah Florman",
    org: "Hannah Florman Fine Jewelry",
    role: "Webflow",
    period: "Concept",
    summary:
      "Webflow concept for a luxury jeweler: collections, product storytelling, and a private inquiry.",
    lede: "Hannah Florman is a fine-jewelry brand. The site has to feel like the work: quiet type, a way through the collections, and an inquiry that matches a private appointment.",
    tags: ["Webflow", "Finsweet", "Luxury", "Catalog"],
    flow: ["Collection", "Piece", "Story", "Inquire"],
    image: "/work/hannah-florman.jpg",
    imageAlt:
      "Line drawing of the Hannah Florman homepage, with category tiles for rings, necklaces, earrings, and bracelets.",
    liveShots: [
      {
        src: "/work/hannah-florman-home.jpg",
        alt: "Hannah Florman homepage with a bridal ring photograph and a request for a private appointment.",
      },
      {
        src: "/work/hannah-florman-jewelry.jpg",
        alt: "Hannah Florman fine jewelry page with a portrait and an inquiry about custom fine jewelry.",
      },
    ],
    links: [{ label: "hannahflorman.com", href: "https://www.hannahflorman.com/" }],
    sections: [
      {
        heading: "The problem",
        paragraphs: [
          "Luxury retail still has to show the collection. A page that is only a portrait makes the brand look expensive and leaves the shopper with nowhere to go.",
          "Custom jewelry is an appointment, not a cart full of coupons. The inquiry has to sound like that.",
        ],
      },
      {
        heading: "What I took on",
        paragraphs: [
          "A Webflow design concept for hannahflorman.com. Collection browsing, reusable components, CSS Grid, and a customer inquiry. The drawing keeps rings, necklaces, earrings, and bracelets one click from the homepage.",
          "The published site — Webflow, Finsweet, custom code, collections, forms, and responsive interactions — is the build documented by Rad Sled. The concept is the design direction, not that implementation.",
        ],
      },
      {
        heading: "How it is put together",
        paragraphs: [
          "Webflow for the marketing pages and the collection layouts, Finsweet Attributes where a list needs to filter without a custom app, and Figma for the design. HTML, CSS, and JavaScript cover what the visual system cannot.",
          "Type, grid, and the product photograph do the selling. Motion is there to move between pieces, not to introduce the logo again.",
        ],
      },
      {
        heading: "The line I would not cross",
        paragraphs: [
          "A beautiful page that hides the collection is a lookbook, not a store. The brand can be quiet and still say what is for sale.",
        ],
      },
    ],
  },
  {
    slug: "mcmullen",
    index: "07",
    title: "McMullen Interiors",
    org: "McMullen Interiors",
    role: "Webflow",
    period: "Concept",
    summary:
      "Webflow concept for a bespoke interiors studio: project galleries, services, and a project inquiry.",
    lede: "McMullen Interiors designs and builds fitted furniture. A prospect needs the craft in pictures, the kind of work the studio takes, and a short path to an inquiry.",
    tags: ["Webflow", "CMS", "Portfolio", "Interiors"],
    flow: ["Project", "Gallery", "Service", "Inquire"],
    image: "/work/mcmullen.jpg",
    imageAlt:
      "Line drawing of the McMullen Interiors homepage, with a living room, category tiles, and featured projects.",
    liveShots: [
      {
        src: "/work/mcmullen-home.jpg",
        alt: "McMullen Interiors homepage with photographs of fitted cabinets, wardrobes, and the workshop.",
      },
      {
        src: "/work/mcmullen-work.jpg",
        alt: "McMullen Interiors work gallery with three fitted-furniture projects in London homes.",
      },
    ],
    links: [{ label: "mcmulleninteriors.co.uk", href: "https://www.mcmulleninteriors.co.uk/" }],
    sections: [
      {
        heading: "The problem",
        paragraphs: [
          "An interiors studio is judged on rooms it has already finished. A homepage of adjectives does less than six photographs of alcoves, wardrobes, and the workshop.",
          "The inquiry comes after the pictures. If the form is a treasure hunt, the project stays a gallery.",
        ],
      },
      {
        heading: "What I took on",
        paragraphs: [
          "A Webflow portfolio concept for mcmulleninteriors.co.uk. Project galleries, service pages for furniture and interiors, and an inquiry. The CMS is the part that matters: a new project should be a new entry, not a new template.",
          "The drawing is the redesign. The live site is the studio’s published work. I describe the concept and what the public site shows.",
        ],
      },
      {
        heading: "How it is put together",
        paragraphs: [
          "Webflow and the Webflow CMS, designed in Figma, with HTML, CSS, and JavaScript for layout and small interactions. Galleries, service pages, and the inquiry share components.",
          "The page structure is ordinary on purpose: home, projects, services, about, journal. That is what a person and a search engine can both follow.",
        ],
      },
      {
        heading: "The line I would not cross",
        paragraphs: [
          "A portfolio that implies a finished room the studio did not build will be caught by the first site visit. The gallery shows the work. It does not borrow someone else’s.",
        ],
      },
    ],
  },
  {
    slug: "serenima",
    index: "08",
    title: "Serenima",
    org: "Psycho-Tec Systems",
    role: "Founder and engineer",
    period: "In progress",
    summary:
      "An AI companion for support between appointments. Voice, text, and a hard line around clinical claims.",
    lede: "Serenima is a companion you can talk or type to when a clinic is closed. It sits beside traditional care. It does not diagnose, treat, or replace a clinician.",
    tags: ["FastAPI", "Expo", "React Native", "MongoDB", "Render"],
    flow: ["Person", "Voice or text", "Safety checks", "Model", "Human resource"],
    image: "/work/serenima.jpg",
    imageAlt: "Line drawing of a device, a voice waveform, and a path toward a person.",
    links: [{ label: "psycho-tec.com", href: "https://psycho-tec.com" }],
    sections: [
      {
        heading: "The problem",
        paragraphs: [
          "Support is uneven, and a lot of “AI companion” products either overclaim or feel like a help desk. People still need somewhere steady to talk at the hour a clinic cannot answer.",
          "Psycho-Tec is building Serenima for that gap: personalized, trauma-informed, and culturally attentive, including Afro-Latinx, LGBTQ+, Indigenous, immigrant, and neurodivergent communities. The public product says this plainly, and the software has to match the sentence.",
        ],
      },
      {
        heading: "What I took on",
        paragraphs: [
          "I am founding the company and building the product. That covers the service boundary, the mobile app, the tone of the interface, and the rules for when the product should hand someone to a real resource.",
          "The marketing site is live. App Store and Google Play launches are planned. I do not describe a store listing as shipped until the behavior behind it is ready.",
        ],
      },
      {
        heading: "How I built it",
        paragraphs: [
          "Voice and text share one conversation, with safety checks in front of the model. Copy stays plain. Crisis resources are regional, and sharing a location is a choice the person makes.",
          "The stack is the one I am shipping: a Python FastAPI service, an Expo and React Native app, MongoDB, and Render. The model is a component behind that boundary, so the product can change providers without changing the promise.",
        ],
      },
      {
        heading: "The line I would not cross",
        paragraphs: [
          "A companion that talks about distress can do harm if it bluffs. The engineering constraint is the product constraint: refuse the clinical role, keep a human path nearby, and do not let a fluent paragraph outrank a crisis resource.",
        ],
      },
    ],
  },
  {
    slug: "retrieval",
    index: "09",
    title: "Retrieval for operations",
    org: "D'Vinci Group",
    role: "Staff Software Engineer",
    period: "2024–2026",
    summary:
      "Search over internal documents and tickets, with a person still reviewing the answers that are not obvious.",
    lede: "Operators were losing time hunting through documents and tickets, then asking whoever had seen the answer before. The useful fix was search that returned a passage, a short summary, and a reason to trust it.",
    tags: ["React", "TypeScript", "FastAPI", "Postgres", "LangChain", "Redis"],
    flow: ["Question", "Vector search", "Passage", "Summary", "Human review"],
    image: "/work/retrieval.jpg",
    imageAlt: "Line drawing of stacked documents with one passage marked.",
    sections: [
      {
        heading: "The problem",
        paragraphs: [
          "The team did not need another chat window over a dump of files. They needed the right internal passage, fast, without pasting private material into a tool that would not forget it.",
        ],
      },
      {
        heading: "What I took on",
        paragraphs: [
          "I built the search interface in React and TypeScript and the retrieval API behind it: FastAPI, Supabase Postgres, and vector search with LangChain. Summaries and auto-tags sat behind a validation step, so a person still reviewed the cases that were not obvious.",
          "Around that I added caching, rate limits, and structured logs. A wrong answer had to be something you could trace, and the model spend had to stay predictable.",
        ],
      },
      {
        heading: "How I built it",
        paragraphs: [
          "The contract was closer to search than to conversation. Return the passage, say where it came from, and let the interface show uncertainty. Caching covered repeated lookups. Logs covered the path from query to prompt to response, with private content kept out of the log line.",
          "Release followed the same rule as the rest of the service: tests and type checks in GitHub Actions, preview deploys, and a way to turn the feature down without a rollback of the whole app.",
        ],
      },
      {
        heading: "The line I would not cross",
        paragraphs: [
          "Internal knowledge is sensitive. Least-privilege access and a retention story for prompts mattered as much as recall. I would rather return nothing than a confident paragraph from the wrong ticket.",
        ],
      },
    ],
  },
  {
    slug: "platforms",
    index: "10",
    title: "Account and subscription platforms",
    org: "Accenture",
    role: "Senior Software Engineer",
    period: "2018–2024",
    summary:
      "Identity, billing status, and the APIs between systems, plus a release path the client team could keep.",
    lede: "Several years of client platform work: who the user is, what they are allowed to do, whether billing is in a good state, and how that stays true when traffic spikes or an upstream feed shows up late.",
    tags: ["Node.js", "Python", "React", "GraphQL", "AWS", "Airflow"],
    flow: ["Client", "API", "Queue", "Data", "Metric"],
    image: "/work/platforms.jpg",
    imageAlt: "Line drawing of an API node, a queue, and a metric line.",
    sections: [
      {
        heading: "The problem",
        paragraphs: [
          "Account and subscription systems fail in boring ways: a role check drifts, a webhook lands twice, a report runs on half of yesterday’s file. The product looks fine until support volume says otherwise.",
        ],
      },
      {
        heading: "What I took on",
        paragraphs: [
          "As a senior engineer I designed services in Node.js and Python, REST and GraphQL, and React interfaces with a shared component set under test. Earlier, from 2018, I was integrating downstream systems and correcting the data mappings those integrations depended on.",
          "I also designed Airflow pipelines that retried cleanly when upstream data was incomplete, and CI that ran tests, types, and lint before a preview deploy.",
        ],
      },
      {
        heading: "How I built it",
        paragraphs: [
          "Peak traffic was a design input. Where the client was already on AWS, the services used the queues, secrets, and metrics they had, instead of introducing a second platform. Observability shipped with the feature: if you cannot see latency and the error rate, you do not know whether the release worked.",
          "The inherited UI was not one framework. React carried the new work. Vue, Angular, and .NET were already in the estate. The job was to leave a path the client team could maintain, including the runbook.",
        ],
      },
      {
        heading: "The line I would not cross",
        paragraphs: [
          "A release without a rollback or a metric is a guess. I would rather ship a smaller change behind a flag than a broad one nobody can turn off on a Friday.",
        ],
      },
    ],
  },
  {
    slug: "legal-analysis",
    index: "11",
    title: "Legal document analysis",
    org: "Public repository",
    role: "Engineer",
    period: "2026",
    summary:
      "A Next.js desk for reading contracts: extract a clause, paraphrase it, and flag the tone. It is not legal advice.",
    lede: "The repository is a web app for the slow part of reading a contract. A person uploads a document. The service pulls out a passage, restates it, and marks sentiment. A lawyer still has to decide.",
    tags: ["Next.js", "Flask", "PyTorch", "T5", "Docker"],
    flow: ["Contract", "Clause", "Paraphrase", "Sentiment", "Review"],
    image: "/work/legal.jpg",
    imageAlt: "Line drawing of contract pages with one clause highlighted.",
    links: [
      {
        label: "GitHub",
        href: "https://github.com/double-k-3033/Legal-AI-project",
      },
    ],
    sections: [
      {
        heading: "The problem",
        paragraphs: [
          "Contract review is a pile of similar clauses. The useful software finds the clause someone asked about and says it again in plainer words, without pretending to be counsel.",
        ],
      },
      {
        heading: "What the repo contains",
        paragraphs: [
          "The interface is Next.js. The model side is a Flask service: a reading model trained in the SQuAD style, a T5 paraphrase model, and TextBlob for sentiment. Docker Compose is the documented way to run both.",
          "The README describes contract questions in the style of the CUAD clause set. The project also says, in its own disclaimer, that the output is not a substitute for a lawyer.",
        ],
      },
      {
        heading: "The line I would not cross",
        paragraphs: [
          "A fluent paraphrase of a bad clause is still a bad clause. The product has to show the source passage next to the rewrite, and it has to refuse the role of legal advice.",
        ],
      },
    ],
  },
  {
    slug: "neural-reels",
    index: "12",
    title: "Neural Reels",
    org: "Public repository",
    role: "Engineer",
    period: "2026",
    summary:
      "Short-form video from a text prompt. The person approves the theme and the script before any assets are generated.",
    lede: "Neural Reels turns a prompt into a short video by splitting the job across agents: theme, research, script, voice, pictures, assembly. The person stays in the loop at the two decisions that are expensive to undo.",
    tags: ["Python", "Streamlit", "Gemini", "Google ADK"],
    flow: ["Prompt", "Theme", "Script", "Assets", "Cut"],
    image: "/work/reels.jpg",
    imageAlt: "Line drawing of a film strip, three vertical frames, and audio waveforms.",
    links: [
      {
        label: "GitHub",
        href: "https://github.com/double-k-3033/NR-AI-short-form-video-generator",
      },
    ],
    sections: [
      {
        heading: "The problem",
        paragraphs: [
          "A short video is a sequence of approvals, not one prompt. Generating pictures before the script is settled wastes the run.",
        ],
      },
      {
        heading: "What the repo contains",
        paragraphs: [
          "A Streamlit front end talks to a Google Agent Development Kit workflow. Separate agents handle theme, research, script, voiceover, image and video prompts, assembly, and a title. Gemini supplies the model calls.",
          "The documented path asks the person to approve the theme, then the script, and only then spends the generation. Assets land in a project folder.",
        ],
      },
      {
        heading: "The line I would not cross",
        paragraphs: [
          "The orchestrator should not publish a cut the person has not accepted. Approval of the script is the gate, not a suggestion.",
        ],
      },
    ],
  },
  {
    slug: "chain-agent",
    index: "13",
    title: "Blockchain AI agent",
    org: "Public repository",
    role: "Engineer",
    period: "2026",
    summary:
      "A listener for on-chain activity across Solana, EVM, and Sui, with the model kept behind the chain client.",
    lede: "The repository is an agent that watches chain events, scores what it sees, and can be pointed at a signer. The interesting part is the boundary between a public ledger and a key that should stay local.",
    tags: ["TypeScript", "Solana", "ethers.js", "LangChain", "FastAPI"],
    flow: ["Chain event", "Analyzer", "Strategy", "Signer", "Log"],
    image: "/work/chain.jpg",
    imageAlt: "Line drawing of chain nodes linked to a separate agent node.",
    links: [
      {
        label: "GitHub",
        href: "https://github.com/double-k-3033/Blockchain-AI-Agent",
      },
    ],
    sections: [
      {
        heading: "The problem",
        paragraphs: [
          "Watching a chain by hand does not scale, and an agent that can send a transaction is a different risk from an agent that can only read.",
        ],
      },
      {
        heading: "What the repo contains",
        paragraphs: [
          "The documented stack is TypeScript clients for Solana and EVM, with Sui named in the project, LangChain on the model side, and an optional FastAPI service plus Postgres for memory. Docker is listed for running it.",
          "The README’s own roadmap is honest about what is still open: a listener, a transaction analyzer, and an initial strategy executor are checked. A reinforcement loop and a dashboard are not.",
        ],
      },
      {
        heading: "The line I would not cross",
        paragraphs: [
          "A key does not belong in the prompt, the log, or the repository. Signing stays with a local keystore or an external signer, and a strategy that can spend has to be something a person can turn off.",
        ],
      },
    ],
  },
  {
    slug: "chess-ai",
    index: "14",
    title: "Chess",
    org: "Public repository",
    role: "Engineer",
    period: "2026",
    summary:
      "A pygame chessboard with two seats: another person, or a minimax opponent with alpha-beta pruning.",
    lede: "A small game with the search written out in the open. You can sit across from someone, or across from a tree that looks three moves deep and throws away branches that cannot win.",
    tags: ["Python", "pygame", "Minimax"],
    flow: ["Board", "Move", "Search", "Prune", "Reply"],
    image: "/work/chess.jpg",
    imageAlt: "Line drawing of a chessboard and a search tree above one piece.",
    links: [
      {
        label: "GitHub",
        href: "https://github.com/double-k-3033/Chess-game-AI",
      },
    ],
    sections: [
      {
        heading: "The problem",
        paragraphs: [
          "Chess is a clean place to show search. The board is the interface. The opponent is an algorithm with a depth you can name.",
        ],
      },
      {
        heading: "What the repo contains",
        paragraphs: [
          "The game is Python and pygame. Two modes: person against person, or person against an AI. The AI is minimax with alpha-beta pruning, searched to a depth of three.",
        ],
      },
      {
        heading: "Why it is on this page",
        paragraphs: [
          "It is a finished, legible program. The rule is visible, the limit is visible, and there is no model claiming a move it cannot explain.",
        ],
      },
    ],
  },
  {
    slug: "qubic-wallet",
    index: "15",
    title: "Qubic wallet connect",
    org: "Public repository",
    role: "Engineer",
    period: "2026",
    summary:
      "A small demo for connecting a Qubic wallet, with a public preview on Vercel.",
    lede: "Wallet connection is a narrow interface with a wide blast radius. This repository is a demo of that handshake for Qubic: the page asks the wallet, and the wallet remains the thing that holds the key.",
    tags: ["TypeScript", "Qubic", "Vercel"],
    flow: ["Page", "Request", "Wallet", "Session"],
    image: "/work/wallet.jpg",
    imageAlt: "Line drawing of a wallet card connected to a network node.",
    links: [
      {
        label: "GitHub",
        href: "https://github.com/double-k-3033/Qubic-Wallet-Connect",
      },
      {
        label: "Preview",
        href: "https://qubic-wallet-connect-alpha.vercel.app",
      },
    ],
    sections: [
      {
        heading: "The problem",
        paragraphs: [
          "A dapp that asks for a seed phrase is already the wrong design. Connection should be a session the wallet grants, and the page should work if the person refuses.",
        ],
      },
      {
        heading: "What the repo contains",
        paragraphs: [
          "The repository is a TypeScript demo for connecting a Qubic wallet. A preview is deployed on Vercel. It is a connection demo, not a full wallet.",
        ],
      },
      {
        heading: "The line I would not cross",
        paragraphs: [
          "The site never asks the person to paste a key. If the connection fails, the page stops. It does not invent a fallback that holds the secret.",
        ],
      },
    ],
  },
  {
    slug: "travel-booking",
    index: "16",
    title: "Travel booking agents",
    org: "Public repository",
    role: "Engineer",
    period: "2026",
    summary:
      "Search, recommendation, and booking split into separate agents, with retrieval over the travel catalog.",
    lede: "Booking is three jobs that should not share one prompt: find options, rank them, and only then hold a seat. The repository splits those jobs and keeps the catalog in a store the agents can search.",
    tags: ["Next.js", "TypeScript", "Gemini", "Supabase", "MongoDB"],
    flow: ["Ask", "Search", "Rank", "Book", "Memory"],
    image: "/work/booking.jpg",
    imageAlt: "Line drawing of a travel route with pins and a stack of result cards.",
    links: [
      {
        label: "GitHub",
        href: "https://github.com/double-k-3033/ai-booking-platform",
      },
    ],
    sections: [
      {
        heading: "The problem",
        paragraphs: [
          "A single chat reply that both recommends and books will invent a flight. Search results and a booking action need different permissions.",
        ],
      },
      {
        heading: "What the repo contains",
        paragraphs: [
          "The project is Next.js and TypeScript. The description names separate search, recommendation, and booking agents, retrieval with Gemini, and Supabase plus MongoDB for the catalog and conversation memory.",
        ],
      },
      {
        heading: "The line I would not cross",
        paragraphs: [
          "A recommendation can be wrong and merely annoy someone. A booking that is wrong charges them. The booking agent should act only on an option the search step actually returned, and only after the person confirms it.",
        ],
      },
    ],
  },
];

export const practice = [
  {
    title: "Full-stack web apps",
    text: "React, Next.js, Vue, Angular, and TypeScript on the screen. Node, NestJS, .NET, Java, Python, and PHP on the service. One engineer who can take a feature from the interface through the database.",
  },
  {
    title: "E-commerce and CMS",
    text: "Shopify, WordPress, WooCommerce, and Webflow. Catalogs, carts, memberships, and the admin that keeps a store current. Multi-brand marketplaces and single-brand storefronts.",
  },
  {
    title: "Custom platforms",
    text: "Booking, rental, leasing, and dashboards. Search, availability, and the action at the end of the flow — a tour, an application, or a reservation.",
  },
  {
    title: "Applied AI",
    text: "Retrieval, summarization, and assistants when the product needs them. A review step, a spend cap, and a log. The model is a component inside the app, not the whole app.",
  },
];

export const experience = [
  {
    period: "Now",
    role: "Founder and engineer",
    org: "Psycho-Tec Systems",
    text: "Building Serenima, a trauma-informed AI companion, from the API to the app.",
    href: "/work/serenima",
  },
  {
    period: "2024–2026",
    role: "Staff Software Engineer",
    org: "D'Vinci Group",
    text: "Internal knowledge search in React, FastAPI, and Postgres vector retrieval.",
    href: "/work/retrieval",
  },
  {
    period: "2020–2024",
    role: "Senior Software Engineer",
    org: "Accenture",
    text: "Account, subscription, and integration services, with the CI and metrics to change them safely.",
    href: "/work/platforms",
  },
  {
    period: "2018–2020",
    role: "Software Engineer",
    org: "Accenture",
    text: "API integrations and the client features and data mappings behind them.",
    href: "/work/platforms",
  },
  {
    period: "2014–2018",
    role: "Software Engineer",
    org: "Amazon",
    text: "Internal workflow automation, and production support using CloudWatch to find the failures worth fixing.",
  },
];

export const stack = [
  {
    label: "Product",
    items: ["TypeScript", "React", "Next.js", "Vue", "Angular"],
  },
  {
    label: "Commerce",
    items: ["Shopify", "WooCommerce", "WordPress", "Webflow"],
  },
  {
    label: "Services",
    items: ["Node.js", "NestJS", ".NET", "Java", "Python", "PHP"],
  },
  {
    label: "Data",
    items: ["PostgreSQL", "MySQL", "MongoDB"],
  },
  {
    label: "AI",
    items: ["Retrieval", "LangChain", "PyTorch", "Gemini"],
  },
];

export function getStudy(slug: string) {
  return studies.find((study) => study.slug === slug);
}
