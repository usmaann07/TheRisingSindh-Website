// Site copy for Indus Vision 2050. The wording follows "Indus Vision 2050 Website Content" exactly.
// The language buttons in the navbar appear by themselves once "sd" or "ur" is added to contentMap.

export type Language = "en" | "sd" | "ur";

const en = {
  meta: {
    title: "Indus Vision 2050 | From the Indus to the Future",
    slogan: "From the Indus to the Future"
  },
  nav: {
    menu: "Menu",
    challenge: "Challenge",
    model: "Our model",
    proof: "Proof",
    vision: "Vision",
    partners: "Partners",
    partnerWithUs: "Partner with us"
  },
  hero: {
    title: "Preparing Sindh",
    highlight: "for the AI economy",
    text: "We turn students into startup founders and small businesses into lasting brands, together with universities, government, development partners and the diaspora.",
    watchFilm: "Watch the film",
    river: {
      sources: ["Students and graduates", "Small businesses"],
      mouth: "Startups and brands for the world"
    }
  },
  challenge: {
    title: "Degrees are not leading to work. AI will widen the gap.",
    text: "Education is outdated. Skills do not match the market. Students, parents and institutions are left without a clear direction. Sindh needs one joined-up answer.",
    figures: [
      {
        figure: "10.9%",
        text: "of degree holders in Pakistan are unemployed",
        source: "Labour Force Survey 2024-25"
      },
      {
        figure: "32.8%",
        text: "of graduates aged 20 to 24 are unemployed",
        source: "Gallup Pakistan analysis of the same survey, 2026"
      },
      {
        figure: "39%",
        text: "of workers' core skills are expected to change by 2030, worldwide",
        source: "World Economic Forum, Future of Jobs Report 2025"
      }
    ]
  },
  model: {
    title: "Two verticals. One path to growth.",
    text: "One creates new companies. The other strengthens the businesses Sindh already has.",
    verticals: [
      {
        title: "AI Skills and Startups",
        summary: "Local students build companies for rural Sindh and the world.",
        stages: [
          { stage: "Prepare", text: "Practical AI and technology skills, learned on real projects." },
          { stage: "Build", text: "Student teams create startups that solve rural problems." },
          { stage: "Connect", text: "The diaspora joins as mentors, partners and investors." },
          { stage: "Scale", text: "Tested in Sindh. Taken to markets abroad." }
        ]
      },
      {
        title: "Business Facilitation Center",
        summary: "Small businesses get one partner, from first idea to global brand.",
        stages: [
          { stage: "Prepare", text: "Counselling and a business check-up, for a new idea or an existing business." },
          { stage: "Build", text: "We fix accounts, pricing, operations and sales with simple AI tools." },
          { stage: "Connect", text: "We link owners to loans, investors, buyers and merger partners." },
          { stage: "Scale", text: "We stay as a growth partner, from local shop to global brand." }
        ]
      }
    ],
    link: {
      title: "Each vertical feeds the other",
      text: "Local businesses give student startups real problems and first customers. Startups give those businesses the technology to grow."
    }
  },
  proof: {
    title: "It has been done from Sehwan",
    founderName: "Ali Murtaza Solangi",
    text: "Our founder, Ali Murtaza Solangi, built his startup Poulta in Sehwan and took it to the world. Indus Vision 2050 opens that path to others.",
    results: [
      { result: "Winner", detail: "NUST Global Acceleration Program" },
      { result: "3rd", detail: "among 30 countries in Silicon Valley" },
      { result: "20+", detail: "countries served by his startup" }
    ],
    active: {
      title: "Already active, open for more",
      places: [
        { place: "Sehwan", status: "Our own team on the ground" },
        { place: "Mirpurkhas Public School", status: "Learning through real projects" },
        { place: "Your district", status: "Open for partnership" }
      ]
    }
  },
  vision: {
    title: "We built for the world once. We will do it again.",
    text: "Some 4,500 years ago, Mohenjo-daro was among the most advanced cities on earth. By 2050, Sindh can lead again, through AI, startups and global brands.",
    past: {
      title: "Mohenjo-daro and the Indus cities, 2500 BCE",
      rows: [
        { label: "City", text: "Planned streets and covered drains" },
        { label: "Standards", text: "One shared system of weights and measures" },
        { label: "Trade", text: "Seals and goods traded as far as Mesopotamia" }
      ]
    },
    future: {
      title: "Sindh, 2050",
      rows: [
        { label: "City", text: "Towns and agriculture run with AI built in Sindh" },
        { label: "Standards", text: "Local products that meet world standards" },
        { label: "Trade", text: "Startups and brands that reach every continent" }
      ]
    }
  },
  partners: {
    title: "Build it with us",
    text: "No single institution can solve this alone. Choose where you fit.",
    bringLabel: "You bring",
    deliverLabel: "Together we deliver",
    groups: [
      {
        id: "academia",
        name: "Academia",
        title: "Turn research and final-year projects into companies.",
        bring: "Faculty, laboratories, research and student talent.",
        deliver: "Joint AI programmes, applied research and student startups.",
        button: "Propose a joint programme"
      },
      {
        id: "government",
        name: "Government",
        title: "Give public programmes a delivery partner in the districts.",
        bring: "Policy support, public facilities and existing schemes.",
        deliver: "Skills, startups and business support that reach district and union council level.",
        button: "Discuss a district programme"
      },
      {
        id: "donors",
        name: "International donors",
        title: "Fund one model that covers skills, jobs and enterprise.",
        bring: "Funding, technical expertise and global standards.",
        deliver: "A focused pilot with agreed targets and open reporting, ready to expand.",
        button: "Discuss a pilot"
      },
      {
        id: "ngos",
        name: "NGOs and development sector",
        title: "Take your communities from support to income.",
        bring: "Community trust, field teams and local knowledge.",
        deliver: "Joint projects that move families into skills, business and work.",
        button: "Plan a joint project"
      },
      {
        id: "diaspora",
        name: "Diaspora",
        title: "Put your experience to work at home.",
        bring: "Mentoring, markets, investment and networks.",
        deliver: "Startups with a founder in Sindh and a partner abroad.",
        button: "Join as a mentor or partner"
      },
      {
        id: "students",
        name: "Students",
        title: "Graduate with a company, not only a degree.",
        bring: "Curiosity, commitment and a problem worth solving.",
        deliver: "Practical AI skills, a team, a mentor and a path to launch.",
        button: "Apply to join"
      }
    ],
    start: {
      title: "How a partnership starts",
      steps: [
        { title: "Meet", text: "We agree on the problem and your role." },
        { title: "Pilot", text: "One place, clear targets, one shared plan." },
        { title: "Expand", text: "We review the results and take what works to the next district." }
      ]
    }
  },
  closing: {
    title: "Let us build the next chapter of Sindh together",
    whatsApp: "Message us on WhatsApp"
  },
  footer: {
    line: "Indus Vision 2050. From the Indus to the Future. Sehwan Sharif, Sindh, Pakistan.",
    note: "Loan and investment decisions rest with lenders and investors. Indus Vision 2050 does not hold loan funds."
  }
};

export type SiteContent = typeof en;

export const contentMap: { en: SiteContent } & Partial<Record<Language, SiteContent>> = { en };
