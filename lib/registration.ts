// The participant registration page: event details, questions and where the answers go.
//
// The answers are sent to the team's Google Form, so they all arrive in one place. Each question's
// "entry" number, its options and whether it is required must match that form exactly:
// if a question is changed there, change it here too.
export const REGISTRATION_PATH = "/register";

const GOOGLE_FORM = "https://docs.google.com/forms/d/e/1FAIpQLSdQulCTyDEbsZnP03B6KR_hW71fwwHeD-ZEQYfD6MCDAKn0Yg";
export const GOOGLE_FORM_URL = `${GOOGLE_FORM}/viewform`;
export const GOOGLE_FORM_ACTION = `${GOOGLE_FORM}/formResponse`;

/** The value Google Forms expects when "Other" is chosen. The typed answer goes in a field of its own. */
export const OTHER_OPTION = "__other_option__";
export const otherFieldName = (name: string) => `${name}.other_option_response`;

export const registration = {
  title: "Register for the launch conference",
  slogan: "A New Hope. A New Direction. A Transformed Sindh.",
  text: "You are invited to be part of Indus Vision 2050, a collective initiative bringing together entrepreneurs, industry leaders, innovators, educators, policymakers, investors and changemakers to shape a brighter future for Sindh.",
  details: [
    { label: "Date", value: "Saturday, 16 January 2027" },
    { label: "Time", value: "10:00 AM – 5:00 PM" },
    { label: "Venue", value: "Mumtaz Mirza Auditorium, Sindh Museum, Hyderabad" },
    { label: "Online", value: "The conference will also be online, so everyone can watch it" }
  ],
  approval: {
    title: "Registration is by invitation and approval only",
    text: "Due to an overwhelming response and limited seating capacity, all registrations will be reviewed and approved before confirmation. Submission of the registration form does not guarantee attendance."
  },
  form: {
    title: "Participant registration",
    text: "The form takes about 5 minutes. Questions marked * are required.",
    other: "Other",
    clear: "Clear selection",
    submit: "Submit registration",
    sending: "Sending…",
    privacy: "Your answers go to the Indus Vision 2050 team through Google Forms.",
    errors: {
      summary: "Please check the questions marked in red.",
      text: "Please answer this question.",
      email: "Please enter a valid email address.",
      choice: "Please choose an option.",
      other: "Please write your answer for “Other”.",
      network: "Your registration could not be sent. Please check your connection and try again, or",
      networkLink: "use the Google Form"
    }
  },
  success: {
    title: "Thank you. Your registration has been sent.",
    text: "Our team will review it and contact you. Please remember that submitting the form does not guarantee attendance: wait for your confirmation before you travel.",
    home: "Back to the home page"
  }
};

interface QuestionBase {
  /** Field name in the Google Form */
  name: string;
  label: string;
  hint?: string;
  required?: boolean;
}

export interface TextQuestion extends QuestionBase {
  kind: "text" | "tel" | "email" | "textarea";
  autoComplete?: string;
}

export interface ChoiceQuestion extends QuestionBase {
  /** radio: one answer, checkbox: any number */
  kind: "radio" | "checkbox";
  options: string[];
  hasOther?: boolean;
}

export type Question = TextQuestion | ChoiceQuestion;

export const questionGroups: { title: string; questions: Question[] }[] = [
  {
    title: "About you",
    questions: [
      { kind: "text", name: "entry.369874647", label: "Full name", required: true, autoComplete: "name" },
      { kind: "tel", name: "entry.715065358", label: "Mobile or WhatsApp number", required: true, autoComplete: "tel" },
      { kind: "email", name: "entry.1381994264", label: "Email address", autoComplete: "email" },
      { kind: "text", name: "entry.1670428826", label: "City or town, and district", required: true },
      { kind: "text", name: "entry.1188251444", label: "Name of your organisation, institution or business (if any)", autoComplete: "organization" },
      { kind: "text", name: "entry.2076904856", label: "Your role or designation (if any)", autoComplete: "organization-title" },
      {
        kind: "radio",
        name: "entry.1380619510",
        label: "Which best describes you?",
        required: true,
        hasOther: true,
        options: [
          "Government department or official",
          "NGO or development organisation",
          "School, school chain, college or university",
          "Microfinance institution or bank",
          "Investor",
          "Business owner",
          "Startup founder",
          "Professional or mentor",
          "Grower or owner of an agriculture farm",
          "Student or learner",
          "Chamber of commerce",
          "Trade union"
        ]
      }
    ]
  },
  {
    title: "Institutions and schools",
    questions: [
      {
        kind: "radio",
        name: "entry.963273286",
        label: "Would your institution like to become a partner of Indus Vision 2050?",
        hint: "For schools, school chains, government, microfinance and other institutions",
        options: [
          "Yes, we want Indus Vision 2050 to work in our school",
          "Yes, we want Indus Vision 2050 to work in all the schools of our chain",
          "Yes, as a government department or organisation",
          "Yes, as a microfinance institution or bank",
          "Yes, as another kind of institution",
          "We would like a meeting first"
        ]
      },
      {
        kind: "checkbox",
        name: "entry.1198627136",
        label: "Schools and school chains: what would you like us to start in your school?",
        hint: "Choose all that fit",
        options: [
          "AI and digital skills for students",
          "Startup programme: student teams build their own companies",
          "Business programme: students help local businesses grow",
          "Training for our teachers",
          "Not sure yet, please guide us"
        ]
      },
      {
        kind: "text",
        name: "entry.1333528198",
        label: "Schools and school chains: how many schools or campuses do you have, and about how many students?"
      }
    ]
  },
  {
    title: "Startup founders",
    questions: [
      { kind: "textarea", name: "entry.719434051", label: "What is your startup called, and what does it do?", hint: "Startup founders only (optional)" },
      { kind: "text", name: "entry.171132914", label: "Startup website, if any", hint: "Startup founders only (optional)" }
    ]
  },
  {
    title: "Taking part",
    questions: [
      {
        kind: "radio",
        name: "entry.1947350519",
        label: "Are you willing to be part of this initiative?",
        required: true,
        options: ["Yes, I want to take part", "Yes, but I would like to know more first", "Not now, but please keep me informed"]
      },
      {
        kind: "checkbox",
        name: "entry.275470815",
        label: "How would you like to take part?",
        hint: "Choose all that fit you",
        required: true,
        hasOther: true,
        options: [
          "Learn AI and digital skills",
          "Start or grow a startup",
          "Start or grow a local business",
          "Mentor young people or founders",
          "Invest in startups or local businesses",
          "Offer microfinance or business finance",
          "Bring the programme to my school, college or university",
          "Work together as a government department",
          "Work together as an NGO or development organisation",
          "Volunteer my time"
        ]
      },
      {
        kind: "radio",
        name: "entry.899747990",
        label: "How would you like to join the launch conference on Saturday, 16 January 2027?",
        required: true,
        options: [
          "In the hall in Hyderabad: please consider me for an invitation",
          "In the hall in Hyderabad: I already have an invitation",
          "Online: please send me the link",
          "I cannot join that day, but I would like to take part in other ways"
        ]
      },
      { kind: "textarea", name: "entry.1272385818", label: "In a few words, what can you offer, or what would you like help with?" },
      {
        // One option only, so a checkbox: unlike a radio button it can be unticked again
        kind: "checkbox",
        name: "entry.1460993800",
        label: "Your permission to contact you",
        hint: "If you are under 18, please fill this form with a parent or guardian.",
        required: true,
        options: ["I agree that Indus Vision 2050 may keep these details and contact me about this initiative."]
      }
    ]
  }
];
