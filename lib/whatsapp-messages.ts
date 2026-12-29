// The message already typed in when a visitor opens WhatsApp from the site: one for each button.
// Only facts from the page are used. *Stars* show as bold in WhatsApp.
import { BRAND_NAME } from "@/lib/site";

interface Enquiry {
  /** Where on the site the visitor is writing from, and what they want */
  intro: string;
  /** Their interest, in the words of that section */
  interest: string;
  /** What they would like to know */
  questions: string[];
}

function compose({ intro, interest, questions }: Enquiry) {
  return [
    `Hello ${BRAND_NAME},`,
    intro,
    interest,
    ["Could you please share some information on:", ...questions.map((question) => `• ${question}`)].join("\n"),
    "Thank you. I look forward to hearing from you."
  ].join("\n\n");
}

/** Partners section, by group id in content.ts */
export const partnerMessages: Record<string, string> = {
  academia: compose({
    intro: "I visited the *Academia* part of your Partners section and would like to propose a joint programme.",
    interest: "We are interested in turning research and final-year projects into companies, through joint AI programmes, applied research and student startups.",
    questions: [
      "How a joint programme would work",
      "What you would need from our faculty, laboratories and students",
      "How we can get started"
    ]
  }),
  government: compose({
    intro: "I visited the *Government* part of your Partners section and would like to discuss a district programme.",
    interest: "We are interested in bringing skills, startups and business support to district and union council level, with you as a delivery partner.",
    questions: [
      "How a district programme would work",
      "The policy support, public facilities or existing schemes you would need from us",
      "The next steps for a first meeting"
    ]
  }),
  donors: compose({
    intro: "I visited the *International donors* part of your Partners section and would like to discuss a pilot.",
    interest: "We are interested in a focused pilot that covers skills, jobs and enterprise, with agreed targets and open reporting.",
    questions: [
      "The scope and location of a possible pilot",
      "How targets are agreed and results are reported",
      "The funding and technical expertise you are looking for"
    ]
  }),
  ngos: compose({
    intro: "I visited the *NGOs and development sector* part of your Partners section and would like to plan a joint project.",
    interest: "We are interested in helping families in our communities move from support to income, through skills, business and work.",
    questions: [
      "How a joint project would work",
      "The role of our field teams and local knowledge",
      "How we can start planning together"
    ]
  }),
  diaspora: compose({
    intro: "I visited the *Diaspora* part of your Partners section and would like to join as a mentor or partner.",
    interest: "I am interested in putting my experience to work at home and supporting startups that have a founder in Sindh and a partner abroad.",
    questions: [
      "The ways I can contribute: mentoring, markets, investment or networks",
      "How mentors and partners work with the startups",
      "How I can get started"
    ]
  }),
  students: compose({
    intro: "I visited the *Students* part of your Partners section and would like to apply to join.",
    interest: "I am interested in learning practical AI skills and working with a team and a mentor to launch a startup.",
    questions: [
      "Who can apply and what is required",
      "How to apply",
      "What happens after I apply"
    ]
  })
};

/** "Message us on WhatsApp" at the end of the page */
export const closingMessage = compose({
  intro: "I have read through your website and would like to help *build the next chapter of Sindh* with you.",
  interest: "I am interested in how a partnership starts: agreeing on the problem and our role, running a pilot, and then expanding what works.",
  questions: [
    "Which kind of partnership would suit us",
    "How to arrange a first meeting",
    "What you would need from us beforehand"
  ]
});

/** The WhatsApp button that stays on screen */
export const generalMessage = compose({
  intro: "I am visiting your website and have a *general enquiry* about your work.",
  interest: "I would like to know more about your two verticals, AI Skills and Startups and the Business Facilitation Center.",
  questions: [
    "What each one offers",
    "Which one is right for me",
    "How I can get started"
  ]
});
