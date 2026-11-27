const person = {
  firstName: "Ayush",
  lastName: "Varma",
  get name() {
    return `${this.firstName} ${this.lastName}`;
  },
  role: "Team Lead & Forward Deployed Engineer (FDE) · Shopify Plus, Headless & Apps · AI, 3D/AR & SaaS for Jewellery",
  avatar: "/images/avatar.jpg",
  email: "vayush798@gmail.com",
  // Single source of truth for the number. `phone` is the display form,
  // `phoneIntl` is the digits-only form wa.me requires (no +, no spaces).
  phone: "+91 87329 53410",
  phoneIntl: "918732953410",
  // IANA identifier — consumed by <TimeDisplay/>. Never render this directly.
  location: "Asia/Kolkata",
  // Human-readable label — this is what appears in the UI.
  displayLocation: "Surat, Gujarat, India",
  languages: ["English", "Hindi", "Gujarati"],
};

const newsletter = {
  // Disabled until a real form endpoint is configured in config.js (mailchimp.action).
  // The previous placeholder action caused the subscribe form to error on submit.
  display: false,
  title: <>Subscribe to {person.firstName}'s Newsletter</>,
  description: (
    <>
      Notes on jewellery technology: AI agents, 3D and AR try-on, Shopify Plus and
      delivering software inside real client businesses.
    </>
  ),
};

const social = [
  {
    name: "GitHub",
    icon: "github",
    link: "https://github.com/theayushvarma",
  },
  {
    name: "LinkedIn",
    icon: "linkedin",
    link: "https://www.linkedin.com/in/theayushvarma/",
  },
  {
    name: "App Store",
    icon: "globe",
    link: "https://apps.shopify.com/tdp-ring-builder",
  },
  {
    name: "WhatsApp",
    icon: "whatsapp",
    link: `https://wa.me/${person.phoneIntl}`,
  },
  {
    name: "Call",
    icon: "phone",
    link: `tel:${person.phoneIntl.replace(/^/, "+")}`,
  },
  {
    name: "Email",
    icon: "email",
    link: `mailto:${person.email}`,
  },
];

const home = {
  label: "Home",
  title: `${person.name} — Team Lead & Forward Deployed Engineer · AI, 3D/AR & Shopify for Jewellery`,
  description: `Ayush Varma is a Team Lead and Forward Deployed Engineer who builds AI, 3D/AR and SaaS for diamond and jewellery brands: 40+ clients delivered, 13+ engineers led, four SaaS products, and a Shopify App Store app rated 5.0.`,
  headline: <>I build the AI, 3D and commerce technology behind online jewellery brands</>,
  subline: (
    <>
      I'm {person.firstName}, Team Lead and Forward Deployed Engineer at The Diamond Port.
      Jewellery businesses bring me a problem; I take the requirements, design the
      architecture, build it with my team of 13+ engineers, and deploy it in the client's
      live environment. I have done this for 40+ clients and built four SaaS products,
      including a Shopify App Store app rated 5.0 and a 3D application with integrated AR
      and AI.
    </>
  ),
  seo: {
    title: "Ayush Varma — Team Lead & Forward Deployed Engineer · Shopify Expert · AI, 3D/AR & SaaS for Jewellery",
    description:
      "Team Lead and Forward Deployed Engineer for diamond and jewellery brands: Shopify Plus, headless commerce and apps, AI agents and LLM automation, AR try-on, real-time 3D with Three.js, and SaaS products. 40+ clients delivered.",
    keywords: [
      "Ayush Varma",
      "forward deployed engineer",
      "FDE",
      "team lead",
      "engineering lead",
      "jewellery technology",
      "jewelry tech",
      "diamond industry software",
      "Shopify expert",
      "Shopify Plus developer",
      "headless Shopify",
      "Shopify Hydrogen",
      "Shopify app developer",
      "Shopify Functions",
      "checkout extensibility",
      "AI agents",
      "LLM automation",
      "RAG",
      "AI product recommendations",
      "AI to CAD",
      "image to CAD",
      "AR try-on developer",
      "virtual ring try-on",
      "3D jewellery viewer",
      "Three.js developer",
      "React Three Fiber",
      "SaaS developer",
      "solution architecture",
      "Next.js engineer",
      "Node.js developer",
      "GraphQL",
      "TypeScript",
    ],
  },
};

const about = {
  label: "About",
  title: "About Me",
  description: `Meet ${person.name}, ${person.role}, based in Surat, Gujarat, India`,
  tableOfContent: { display: true, subItems: false },
  avatar: { display: true },
  calendar: {
    display: true,
    icon: "email",
    label: "Get in touch",
    link: "mailto:vayush798@gmail.com",
  },
  intro: {
    display: true,
    title: "Introduction",
    // Plain-string mirror of the JSX below. Used for schema.org JSON-LD, which
    // cannot serialize a React element.
    plainDescription:
      "I'm Ayush Varma, Team Lead and Forward Deployed Engineer at The Diamond Port. In 3 years I grew from intern to leading 13+ engineers and delivered solutions for 40+ diamond and jewellery businesses. I take client requirements, design the architecture, build with my team and deploy in the client's live environment. I am a Shopify expert across Plus, headless and apps, and have built four SaaS products, including a Shopify App Store app rated 5.0 and a 3D application with integrated AR and AI, plus AI agents that removed about 780 engineer-hours of manual work a year.",
    description: (
      <>
        I'm {person.name}, <strong>Team Lead and Forward Deployed Engineer (FDE)</strong> at
        The Diamond Port. Jewellery businesses bring me a problem. I take the requirements
        myself, design the architecture, plan the delivery, build the solution with my team,
        deploy it in the client's live environment, and support it after launch. In 3 years I
        have done this for 40+ client businesses and grown from intern to leading 13+
        engineers.
        <br /><br />
        <strong>Leadership.</strong> I lead 13+ engineers across commerce, AI and 3D: hiring,
        performance reviews, sprint and delivery planning, architecture and code review. I am
        also the main technical contact for clients.
        <br /><br />
        <strong>Shopify.</strong> I work across Shopify Plus, headless and apps: 10+ stores, a
        multi-tenant platform for 5 markets in 5 currencies, headless storefronts on Hydrogen
        and the Storefront GraphQL API, checkout logic with Shopify Functions, and a public
        Shopify App Store app that has been rated 5.0 since July 2024.
        <br /><br />
        <strong>SaaS products.</strong> I have built four: a 3D application with integrated AR
        and AI that turns CAD files into photoreal, configurable products in the browser; a
        ring builder on the Shopify App Store and WordPress.org; a white-label B2B supplier
        platform over a 2,000+ SKU catalog from supplier APIs in six countries; and an AI
        automation platform.
        <br /><br />
        <strong>AI.</strong> I have shipped AI agents for inventory sync, order reporting and
        catalog enrichment that removed about 780 engineer-hours of manual work a year, along
        with AI product recommendations, AI assistants, and AI-to-CAD and image-to-CAD tools.
        <br /><br />
        What I care about most is the decision behind the code: understanding what the client
        actually needs, and choosing the architecture that will still work for them two years
        later.
      </>
    ),
  },
  work: {
    display: true,
    title: "Work Experience",
    experiences: [
      {
        company: "The Diamond Port",
        timeframe: "Apr 2026 – Present",
        role: "Team Lead & Forward Deployed Engineer (FDE)",
        achievements: [
          <>
            <strong>Lead a team of 13+ engineers</strong> across commerce, AI and 3D — hiring,
            performance reviews, sprint and delivery planning, architecture, code review, and
            release and QA standards.
          </>,
          <>
            Act as the company's <strong>forward deployed engineer</strong>: take requirements
            directly from client founders, write the scope, architecture and delivery plan,
            then build and deploy in the client's live environment and support it after launch.
          </>,
          <>
            Delivered solutions for <strong>40+ jewellery and diamond businesses</strong>,
            including international clients, and fed what I learned in the field back into our
            products.
          </>,
          <>
            Lead <strong>four SaaS products</strong>: a 3D application with integrated AR and
            AI, a Shopify App Store ring builder rated 5.0, a white-label B2B supplier platform
            and an AI automation platform.
          </>,
          <>
            Built <strong>AI agents</strong> in Node.js over the Shopify GraphQL Admin API for
            inventory sync, order reporting and catalog enrichment across 5 storefronts —
            removing about 780 engineer-hours of manual work a year.
          </>,
          <>
            Shipped <strong>AI solutions for clients</strong>: product recommendations, AI
            assistants and chatbots, and AI-to-CAD and image-to-CAD tools.
          </>,
          <>
            Architect and run <strong>10+ Shopify stores (Plus and headless)</strong> and a
            multi-tenant platform for 5 markets (AU, UK, DE, US, IN) in 5 currencies, each with
            its own catalog, pricing, tax and fulfilment.
          </>,
          <>
            Built <strong>checkout logic with Shopify Functions</strong> — discounts, cart and
            checkout validation, delivery and payment rules — and migrated all legacy checkout
            scripts before the Aug 2026 vendor deadline with zero customer-facing regression.
          </>,
        ],
      },
      {
        company: "The Diamond Port",
        timeframe: "Apr 2025 – Mar 2026",
        role: "Full Stack Developer — International Commerce & SaaS",
        achievements: [
          <>
            Built <strong>thediamondport.com</strong>, a white-label B2B/B2C supplier SaaS in
            Next.js and Tailwind over a 2,000+ SKU catalog from supplier APIs in six countries —
            schema normalisation, caching, multi-currency pricing, markup rules and white-label
            embeds. Replaced manual ordering and cut order processing time by about 70%.
          </>,
          <>
            Started and led the <strong>3D track</strong> — Three.js and React Three Fiber
            configurators, CAD ingestion and GLTF/GLB pipelines — which became the company's 3D
            SaaS application.
          </>,
          <>
            Built and launched the <strong>5-market storefront estate</strong> from scratch —
            ringsofaustralia.com.au (AUD), ringsofuk.com (GBP), ringsofgermany.com (EUR),
            preciouscarbon.com (USD) and premexa.in (INR) — choosing separate stores because
            each market has its own legal entity and inventory.
          </>,
          <>
            Designed a <strong>headless Shopify architecture</strong> (Hydrogen, React,
            Storefront GraphQL API) that cut frontend delivery time roughly 3x versus theme
            development.
          </>,
          <>
            Migrated <strong>three client platforms</strong> from Magento, WooCommerce and
            BigCommerce to Shopify — catalog, customer and order data, metafields, 301
            redirects and post-launch QA.
          </>,
          <>
            Integrated <strong>10+ payment, logistics and analytics services</strong> into one
            data layer via REST and GraphQL with webhook-driven reconciliation.
          </>,
        ],
      },
      {
        company: "The Diamond Port",
        timeframe: "Apr 2024 – Mar 2025",
        role: "Frontend Engineer — React, Vue & Shopify Apps",
        achievements: [
          <>
            Built the company's <strong>first SaaS product</strong>, a ring builder, and took it
            through Shopify App Store review myself — live since July 2024 at $1,499 one-time,
            rated 5.0 out of 5 — then released it on WordPress.org with WooCommerce
            integration. I have owned every release since.
          </>,
          <>
            Built the shared component library adopted as the company UI standard, cutting
            average feature build time by about <strong>30%</strong>.
          </>,
          <>
            Built custom Shopify themes and storefronts for clients from Figma in React, Vue and
            Liquid, with responsive behaviour, cross-browser QA and WCAG accessibility.
          </>,
          <>
            Delivered scroll-driven motion on client sites — GSAP with ScrollTrigger on
            radiantsunenergy.com, and custom scroll-reveal on thechiku.in and
            eye.hi-labsolution.org — tuned to hold Core Web Vitals on mobile.
          </>,
        ],
      },
      {
        company: "The Diamond Port",
        timeframe: "Oct 2023 – Mar 2024",
        role: "Software Engineer Intern",
        achievements: [
          <>
            Shipped React components and REST API integrations into live client storefronts
            within the first month, and built the first version of the ring builder (React,
            Redux Toolkit) that later became the App Store product.
          </>,
        ],
      },
    ],
  },
  studies: {
    display: true,
    title: "Education",
    institutions: [
      {
        name: "Parul University, Vadodara",
        description: (
          <>
            Master of Computer Applications (MCA) — Artificial Intelligence & Machine Learning.
            Jun 2024 – May 2026. Grade A. Coursework: data structures and algorithms,
            distributed systems, DBMS, operating systems, machine learning. Completed while
            working full time.
          </>
        ),
      },
      {
        name: "Veer Narmad South Gujarat University (VNSGU), Surat",
        description: (
          <>
            Bachelor of Computer Applications (BCA) — Web Development. Jun 2021 – Apr 2024.
            Grade A · Top 10 in Class.
          </>
        ),
      },
    ],
  },
  technical: {
    display: true,
    title: "Technical Skills",
    skills: [
      {
        title: "Forward Deployed Engineering",
        description:
          "Requirements gathering with client founders, scope documents, solution architecture, delivery planning, deployment in the client's live environment, handover and post-launch support. 40+ client businesses delivered.",
      },
      {
        title: "Leadership",
        description:
          "Leading 13+ engineers: hiring and interviews, performance reviews, sprint and delivery planning, code review, release and QA standards, onboarding and mentoring.",
      },
      {
        title: "Shopify (Plus, Headless & Apps)",
        description:
          "Shopify Plus, headless commerce with Hydrogen and the Storefront GraphQL API, app development (Remix, Node.js, React, App Bridge, Polaris), Shopify Functions and checkout extensibility, Admin GraphQL API, Liquid themes, metafield modelling, multi-store operations.",
      },
      {
        title: "AI & Automation",
        description:
          "LLM API integration, AI agents and tool calling, RAG, evals, AI product recommendations, AI assistants, catalog enrichment, and AI-to-CAD and image-to-CAD tools. Agents run unattended across five storefronts.",
      },
      {
        title: "3D, AR & WebGL",
        description:
          "Three.js, React Three Fiber, WebGL, GLTF/GLB pipelines and CAD ingestion (3DM, STL, OBJ, FBX, DAE, PLY), PBR materials, refraction and dispersion, 4K render export, browser AR try-on with hand tracking and ring size estimation.",
      },
      {
        title: "SaaS & Backend",
        description:
          "TypeScript, Python, Node.js, Express, GraphQL, REST, webhooks, OAuth, MySQL, MongoDB, multi-tenant architecture, tiered billing and credit metering, OpenAPI specifications and typed SDKs, Docker.",
      },
      {
        title: "Frontend",
        description:
          "React, Next.js, Vue.js, JavaScript (ES6+), HTML5, CSS/SCSS, Tailwind CSS, GSAP, Core Web Vitals, WCAG accessibility, Figma-to-production.",
      },
      {
        title: "Migrations & Audits",
        description:
          "Magento, WooCommerce and BigCommerce to Shopify — catalog, customer and order data mapping, metafield modelling, URL and 301 redirect strategy, launch QA. Technical audits of inherited themes and apps.",
      },
    ],
  },
};

const blog = {
  label: "Blog",
  title: "Notes on jewellery technology: AI, 3D/AR, Shopify and client delivery",
  description: `Technical write-ups and build logs from ${person.name}.`,
};

const work = {
  label: "Work",
  title: "Case Studies",
  description: `SaaS products, AI agents, 3D/AR experiences and Shopify platforms built for diamond and jewellery brands by ${person.name}.`,
};

const gallery = {
  label: "Projects",
  title: "Project Gallery",
  description: `Live production work by ${person.name} — every link goes to a running site.`,
  images: [
    {
      src: "/images/gallery/10.png",
      alt: "Diamond Engagement RingBuilder — Shopify App Store SaaS app rated 5.0, Remix and Node.js",
      orientation: "horizontal",
      href: "https://apps.shopify.com/tdp-ring-builder",
    },
    {
      src: "/images/gallery/11.png",
      alt: "TDP Ring Builder — published WordPress.org plugin with WooCommerce integration",
      orientation: "horizontal",
      href: "https://wordpress.org/plugins/tdp-ring-builder/",
    },
    {
      src: "/images/gallery/15.png",
      alt: "3D SaaS application with integrated AR and AI — CAD-to-web jewellery viewer with AR try-on, Three.js and React Three Fiber",
      orientation: "horizontal",
      // NOTE: this URL still contains the product name. Remove this whole entry
      // if the name must not appear anywhere.
      href: "https://i3dstudio.vercel.app",
    },
    {
      src: "/images/gallery/1.png",
      alt: "The Diamond Port — white-label B2B/B2C supplier SaaS, Next.js, 2,000+ SKUs across six countries",
      orientation: "horizontal",
      href: "https://thediamondport.com",
    },
    {
      src: "/images/gallery/4.png",
      alt: "The Diamond Port — merchant onboarding and account flow",
      orientation: "horizontal",
      href: "https://thediamondport.com",
    },
    {
      src: "/images/gallery/2.png",
      alt: "Rings of Australia — Shopify storefront, AUD market",
      orientation: "horizontal",
      href: "https://ringsofaustralia.com.au",
    },
    {
      src: "/images/gallery/19.png",
      alt: "Rings of UK — Shopify storefront, GBP market",
      orientation: "horizontal",
      href: "https://ringsofuk.com",
    },
    {
      src: "/images/gallery/20.png",
      alt: "Rings of Germany — Shopify storefront, EUR market",
      orientation: "horizontal",
      href: "https://ringsofgermany.com",
    },
    {
      src: "/images/gallery/5.png",
      alt: "Precious Carbon — Shopify storefront, USD market",
      orientation: "horizontal",
      href: "https://www.preciouscarbon.com",
    },
    {
      src: "/images/gallery/6.png",
      alt: "Premexa — Shopify storefront, INR market",
      orientation: "horizontal",
      href: "https://premexa.in",
    },
    {
      src: "/images/gallery/7.png",
      alt: "Moimoi — colour lab grown diamonds, WordPress build",
      orientation: "horizontal",
      href: "https://www.moimoi.com.au/colour-lab-grown-diamonds",
    },
    {
      src: "/images/gallery/18.png",
      alt: "Radiant Sun Energy — client site with scroll-driven motion, GSAP and ScrollTrigger",
      orientation: "horizontal",
      href: "https://www.radiantsunenergy.com",
    },
    {
      src: "/images/gallery/17.png",
      alt: "The Chiku Orchard — client event venue site with scroll-reveal animation",
      orientation: "horizontal",
      href: "https://thechiku.in",
    },
    {
      src: "/images/gallery/16.png",
      alt: "Hi-Lab Eye Hospital — client healthcare site with scroll-driven motion",
      orientation: "horizontal",
      href: "https://eye.hi-labsolution.org",
    },
  ],
};

// ---------------------------------------------------------------------------
// Every href above was checked live and returns HTTP 200. Screenshots 15-20
// were captured headlessly at 1600x900 and cropped to 1600x730.
//
// Removed on purpose — do NOT restore without re-checking first:
//   velardiamonds.com      HTTP 402 — Shopify store frozen / unpaid
//   worldwidestocklot.com  offline, connection refused
//   vaidehirayon.com       offline, connection refused
//
// Re-verify the whole list before any interview or application. A dead link in
// a portfolio costs more than a missing one.
// ---------------------------------------------------------------------------

export { person, social, newsletter, home, about, blog, work, gallery };
