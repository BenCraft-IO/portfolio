/* BEN — central profile data. Edit this file to update the site.
   Email and social links are Ben's real public contact details.
   WhatsApp has no public profile URL, so its url is null (shown unlinked). */
window.BEN = {
  name: "Ben",
  username: "Prog-Ben",
  github: "https://github.com/Prog-Ben",
  siteUrl: "https://prog-ben.github.io/portfolio/",
  location: "Bangladesh",
  email: "benjiralahi.dev@gmail.com",
  emailIsPlaceholder: false,
  tagline: "BSc Botany student · Programmer · Learner",
  introShort: "I am Ben, a BSc Botany student in Bangladesh who is learning to build things with code — Python, the web, AI and automation — while documenting the natural world around me.",
  introFull: "I am Ben, a BSc Botany student in Bangladesh. I am interested in technology, programming, AI, automation, cybersecurity and digital innovation, and I am learning Python, web development, AI and machine learning, Linux, Git and GitHub, and Docker. Alongside that I care about photography, writing, research, education and environmental science. I am building the NanoGain digital ecosystem, and I am documenting Bangladesh's biodiversity through a structured ecosystem archive. In 2026 I completed the Bangladesh Technical Education Board National Skill Standard Basic Certificate Course (January–June 2026) with an A+ result. This site is my digital identity: who I am, what I am learning, what I create, and how to reach me.",
  socials: [
    {name:"GitHub", handle:"Prog-Ben", url:"https://github.com/Prog-Ben", desc:"Code, projects and learning repos.", icon:"github"},
    {name:"Instagram", handle:"mahedirmahin", url:"https://www.instagram.com/mahedirmahin", desc:"Photography and everyday moments.", icon:"instagram"},
    {name:"Facebook", handle:"programmerben", url:"https://www.facebook.com/programmerben", desc:"Updates and community.", icon:"facebook"},
    {name:"X (Twitter)", handle:"benjiralahi", url:"https://x.com/benjiralahi", desc:"Short notes and links.", icon:"x"},
    {name:"Pinterest", handle:"kacershohor", url:"https://www.pinterest.com/kacershohor", desc:"Saved ideas and inspiration.", icon:"pinterest"},
    {name:"LinkedIn", handle:"benjirmahin", url:"https://www.linkedin.com/in/benjirmahin", desc:"Professional profile.", icon:"linkedin"},
    {name:"TikTok", handle:"benjir_alahi", url:"https://www.tiktok.com/@benjir_alahi", desc:"Short videos.", icon:"tiktok"},
    {name:"WhatsApp", handle:"An0n9im0us", url:null, desc:"Direct chat.", icon:"whatsapp"},
    {name:"Telegram", handle:"benjiralahi", url:"https://t.me/benjiralahi", desc:"Messages and channels.", icon:"telegram"},
    {name:"Tumblr", handle:"benjiralahi", url:"https://benjiralahi.tumblr.com", desc:"Notes, photos and reblogs.", icon:"tumblr"}
  ],
  skills: ["Python","HTML","CSS","JavaScript","AI & Machine Learning","Automation","Git & GitHub","Linux","Docker","Cybersecurity","Research","Writing","Photography","Education"],
  education: [
    {title:"BSc in Botany", org:"Undergraduate studies, Bangladesh", period:"In progress", note:"Student — university and year not published here."},
    {title:"National Skill Standard Basic Certificate Course", org:"Bangladesh Technical Education Board (BTEB)", period:"January – June 2026", note:"Result: A+"}
  ],
  projects: [
    {name:"portfolio", url:"https://github.com/Prog-Ben/portfolio", desc:"This personal digital identity and portfolio website.", status:"Foundation"},
    {name:"cybersecurity-lab", url:"https://github.com/Prog-Ben/cybersecurity-lab", desc:"Ethical hacking and cybersecurity learning, safe lab exercises and notes.", status:"Foundation"},
    {name:"python-lab", url:"https://github.com/Prog-Ben/python-lab", desc:"Python fundamentals, exercises, automation scripts and small apps.", status:"Foundation"},
    {name:"ai-automation", url:"https://github.com/Prog-Ben/ai-automation", desc:"AI agents, automation, API integrations and experiments (sanitized examples only).", status:"Foundation"},
    {name:"bangladesh-ecosystem", url:"https://github.com/Prog-Ben/bangladesh-ecosystem", desc:"Structured archive of Bangladesh biodiversity — birds, snakes, frogs, insects, trees.", status:"Foundation"},
    {name:"nanogain", url:null, desc:"The NanoGain digital ecosystem — private, internal development.", status:"Private / in progress"}
  ],
  /* Photos for the photography gallery. One line per photo — no other code
     change is needed to add one. file: path from the photography page.
     category: moonlight | river | bird-in-flight | tree-symmetry |
     streets-of-geometry | leaf-study. Real photos go in
     assets/img/gallery/<category>/ ; the six entries below are the
     placeholder images and are marked as placeholders. */
  photos: [
    {file:"../assets/img/gallery-mountain.svg", category:"moonlight", caption:"Moonlight over the hills", tag:"Moonlight · placeholder", alt:"Placeholder photograph: moonlight over the hills"},
    {file:"../assets/img/gallery-river.svg", category:"river", caption:"River bend", tag:"River · placeholder", alt:"Placeholder photograph: river bend"},
    {file:"../assets/img/gallery-bird.svg", category:"bird-in-flight", caption:"Bird in flight", tag:"Bird in Flight · placeholder", alt:"Placeholder photograph: bird in flight"},
    {file:"../assets/img/gallery-tree.svg", category:"tree-symmetry", caption:"Old tree", tag:"Tree Symmetry · placeholder", alt:"Placeholder photograph: old tree"},
    {file:"../assets/img/gallery-street.svg", category:"streets-of-geometry", caption:"Street geometry", tag:"Streets of Geometry · placeholder", alt:"Placeholder photograph: street geometry"},
    {file:"../assets/img/gallery-leaf.svg", category:"leaf-study", caption:"Leaf study", tag:"Leaf Study · placeholder", alt:"Placeholder photograph: leaf study"}
  ]
};
