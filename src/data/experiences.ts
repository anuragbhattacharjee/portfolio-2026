type Experience = {
  period: string;
  company: string;
  role: string;
  summary: string;
};

export const experiences: Experience[] = [
  {
    period: "Aug 2023 — Jun 2026",
    company: "Execulink Telecom",
    role: "Full Stack Software Engineer",
    summary:
      "Led the first phase of modernizing a 30-year-old Perl CRM with Django and React. Built a tool that let staff find and update records without writing SQL, cutting related support requests by about 30%. Automated fibre equipment inventory and assignment, reducing manual handling by about 70%. Built a DNS platform that let more than 200 business customers manage their own records. Developed an internal Python RAG tool for searching operating procedures.",
  },
  {
    period: "Sep 2018 — Aug 2021",
    company: "Webable Digital",
    role: "Senior Developer",
    summary:
      "Set the technical direction for client projects, managed production releases and mentored junior developers. Built a customer support chatbot with Python, Flask and MySQL and integrated it with Facebook Messenger and Instagram. Turned recurring customer questions into datasets that helped the chatbot recognize common requests. Deployed its natural language understanding service on DigitalOcean and set up Bitbucket pipelines to run tests before releases.",
  },
  {
    period: "Jul 2015 — Aug 2018",
    company: "IQVIA",
    role: "Software Engineer",
    summary:
      "Built Angular and TypeScript dashboards and C# APIs so healthcare clients could track key performance indicators. Contributed reusable chart components to an ASP.NET framework that reduced dashboard development time by about 60%. Reworked how the platform processed and searched drug information, cutting lookup time to about one-sixth of the original.",
  },
  {
    period: "Dec 2014 — Apr 2015",
    company: "BRAC IT",
    role: "Software Engineer",
    summary:
      "Contributed to sbiCloud, the enterprise resource planning platform BRAC Bank used to manage employee and operational data across countries. Worked with Groovy, Grails and PostgreSQL.",
  },
];
