type Experience = {
  company: string;
  roles: { title: string; period: string }[];
  highlights: string[];
  caseStudy?: { slug: string; label: string };
};

export const experiences: Experience[] = [
  {
    company: "Execulink Telecom",
    roles: [{ title: "Full Stack Software Engineer", period: "Aug 2023 – Jun 2026" }],
    highlights: [
      "Built an internal Python tool using retrieval-augmented generation (RAG), embeddings and pgvector on Supabase to find relevant passages in standard operating procedures.",
      "Led the first phase of modernizing a 30-year-old Perl CRM. Designed a modular Django backend and built protected routes and reusable React components.",
      "Built a tool that let support staff find and update records without writing SQL, reducing related support requests by about 30%.",
    ],
    caseStudy: { slug: "legacy-modernization", label: "Telecom modernization case study" },
  },
  {
    company: "Community of Guardians",
    roles: [
      { title: "Board Member", period: "Dec 2023 – Present" },
      { title: "Volunteer Chief Technology Officer", period: "Jul 2023 – Aug 2023" },
    ],
    highlights: [
      "Lead technical work and contribute to board decisions. Helped build an AI feature that generates questions from research papers submitted by scholars. Readers earn points for answering.",
      "Designed an AWS deployment for the feature using Amazon EC2 for web hosting and Amazon Bedrock to generate question drafts for human review.",
      "Led early technology planning and website development as volunteer CTO.",
    ],
  },
  {
    company: "Webable Digital",
    roles: [{ title: "Senior Developer", period: "Sep 2018 – Aug 2021" }],
    highlights: [
      "Built a customer support chatbot with Python, Flask and MySQL. Used recurring customer questions to build intent datasets and integrated the chatbot with Facebook Messenger and Instagram.",
      "Led technical decisions and production releases, mentored junior developers and set up Bitbucket pipelines to test the chatbot’s language service before deploying to DigitalOcean.",
    ],
    caseStudy: { slug: "conversational-platform", label: "Chatbot language service case study" },
  },
  {
    company: "IQVIA",
    roles: [{ title: "Software Engineer", period: "Jul 2015 – Aug 2018" }],
    highlights: [
      "Built Angular and TypeScript dashboards and C# APIs for healthcare clients. Contributed reusable chart components to an ASP.NET framework that reduced dashboard development time by about 60%.",
      "Reworked drug information search and processing, cutting lookup time to about one-sixth of the original.",
    ],
  },
  {
    company: "BRAC IT",
    roles: [{ title: "Software Engineer", period: "Dec 2014 – Apr 2015" }],
    highlights: [
      "Worked with Groovy, Grails and PostgreSQL on sbiCloud, the platform BRAC Bank used to manage employee and operational data across countries.",
    ],
  },
];
