import type { Experience } from "../types/experience";

export const experiences: Experience[] = [
  {
    company: {
      name: "CtrlAltFIX Solutions Pvt Ltd",
      position: "Sr Software Engineer",
      location: "Remote (Mumbai)",
      startDate: new Date(2024, 7, 20),
    },
    projects: [
      {
        clientName: "Compact Construction Equipment",
        skills: [
          "AWS",
          "Lambda",
          "EKS",
          "ElastiCache",
          "API Gateway",
          "CloudFormation",
          "Vue",
          "Node",
          "Core Java",
          "DynamoDB",
          "DevOps",
        ],
        responsibilities: [
          {
            text: "Fully Cloud-first serverless distributed apps utilizing AWS CloudFormation and SAM for IaaS, Lambda and API Gateway for APIs, Kubernetes and Docker for containerization"
          },
          {
            text: "Own complete pipeline of highly distributed apps running on AWS Lambda and EKS and deployed using GitHub Actions and Helm",
            emphasis: [[25, 52]],
          },
          {
            text: "Non-blocking incremental migration of critical production apps from Vue 2 to Vue 3",
            emphasis: [[0, 34]],
          },
          {
            text: "Integrate with multiple OAuth2 providers like Okta and SmartEquip for role based access management",
            emphasis: [[23, 40]],
          },
          // {
          //   text: "Maintenance of ongoing projects, remediation of security issues, interfacing with external representatives for certain integrations",
          // },
          {
            text: "Undertook periodic content refreshes of lower environments by cloning production datastores and masking secure info in AWS Aurora, DynamoDB, OpenSearch and S3",
            emphasis: [[119, 158]],
          },
          // {
          //   text: "Automated sync of service documents to S3 improving security by enforcing OAuth access policy",
          // },
          {
            text: "Augment and extend Java-based Magnolia CMS to add business specific functionalities like auto-translation, custom authenticators, SPA support for Nuxt",
            emphasis: [[19, 42]]
          },
          {
            text: "Leveraged AI tools like Claude Code and AWS Kiro to increase development velocity and reduce review overhead",
            emphasis: [[24, 48]]
          },
          {
            text: "Rolled out optimized caching strategies across AWS CloudFront, ElastiCache managed by Step Functions with DynamoDB and PostgreSQL as backing stores",
            emphasis: [[47, 129]]
          },
          {
            text: "Set up CloudWatch Alarms & Synthetic Canaries to improve reaction delays to any production level incidents",
            emphasis: [[7, 45]]
          },
          {
            text: "Security hardening of deployed resources through AWS Inspector and Security Hub",
            emphasis: [[49, 79]]
          },
          // {
          //   text: "Prompt incident addressal for issues coming in from customers",
          // },
          // {
          //   text: "Aided new hires to get up to speed with the domain knowledge and architectural practices"
          // }
        ],
      },
    ],
    breakAfter: false
  },
  {
    company: {
      name: "Volga Infotech Pvt Ltd",
      position: "Full-stack Developer",
      location: "Mumbai",
      startDate: new Date(2018, 6, 27),
      endDate: new Date(2024, 7, 16),
    },
    projects: [
      {
        clientName: "Geofactor",
        skills: [
          "Vue",
          "React",
          "Next.js",
          "Node",
          "S3",
          "EC2",
          "SES",
          "Laravel",
          "Wordpress",
          "MySQL",
        ],
        responsibilities: [
          {
            text: "Up to 600K Data Points visualized on a map with instant demographic filtering.",
            emphasis: [[6, 22]],
          },
          {
            text: "Migrated UI + Functionality from Vue to React (Next.js).",
          },
          {
            text: "Stateless NodeJS microservice to isolate interaction with 3rd-party service providers.",
          },
          {
            text: "OAuth2 SSO as an identity provider for white labelling.",
            emphasis: [[0, 10]],
          },
          // { text: "Following AGILE process for enhancement" },
          {
            text: "Diverse campaign management flow including Predictive Modelling, Digital Ads and Postcards.",
          },
          {
            text: "Boosted PageSpeed using Wordpress for reusable landing page templates.",
            emphasis: [[0, 17]],
          },
        ],
      },
      {
        clientName: "Custom Solution: Print Optimizer",
        responsibilities: [
          {
            text: "100k Letter PDFs processed daily using OCR for reading address and overlaying barcodes.",
          },
          {
            text: "1,000+ Parallel execution units of print sub-processes using MongoDB as master store.",
            emphasis: [[0, 25]],
          },
          // {
          //   text: "Scaled up NodeJS microservices for each sub-processing step using AWS Lambda.",
          //   emphasis: [[66, 76]],
          // },
          {
            text: "Strict SLA adherence, incident postmortems on Atlassian Confluence and resolution support.",
          },
        ],
        skills: ["Node", "AWS Lambda", "MongoDB", "RabbitMQ"],
      },
      {
        clientName: "EDDMStore",
        responsibilities: [
          {
            text: "Canva-like design studio with personalized content for each recipient.",
          },
          {
            text: "NodeJS microservice to Serve 200K+ EDDM Routes optimally cached in MongoDB.",
            emphasis: [[23, 46]],
          },
          {
            text: "NodeJS based Design to PDF automation microservice (puppeteer) for printing.",
            emphasis: [[0, 19]],
          },
          {
            text: "Flask Microservice to transform user customized design to a print ready format for 10k+ recipients.",
          },
          // {
          //   text: "IndexedDB based custom state management to restore draft campaigns in milliseconds.",
          // },
          // {
          //   text: "Extended mapbox with a custom-made polygon / geofence drawing plugin.",
          // },
          // {
          //   text: "Adobe InDesign plugin to convert design templates into Web compatible format.",
          //   emphasis: [[6, 21]],
          // },
        ],
        skills: ["Node", "MongoDB", "Flask", "HTML5 Canvas", "Wordpress"],
      },
      {
        clientName: "Talking Rhino",
        responsibilities: [
          {
            text: "Designed a story/learning app for Amazon Alexa and Google Home using NodeJS and AWS Lambda.",
          },
          {
            text: "Devised an advanced recognition algorithm to assess the child's pronunciation accuracy.",
            emphasis: [[20, 41]],
          },
          {
            text: "Integrated with Firebase to send targeted marketing and bulk scheduled notifications to users on Android and iOS.",
          },
          // {
          //   text: "Complied with Google and Amazon's policies regarding apps for kids.",
          // },
        ],
        skills: [
          "Kotlin",
          "Android",
          "Core Java",
          "Gradle",
          "Angular",
          "Laravel Lumen",
        ],
      },
      {
        clientName: "White-Labelled Investment Platform",
        responsibilities: [
          {
            text: "Goal based investment app white-labelled by 5+ globally renowned banks.",
            emphasis: [[44, 64]],
          },
          {
            text: "Online Camera e-KYC using AWS Rekognition confidence scores.",
            emphasis: [[0, 19]],
          },
          {
            text: "Modularize monolithic app into compartments for role and white-label based activations.",
            emphasis: [[48, 86]],
          },
          // { text: "HTML-to-PDF report generation using wkhtmltopdf." },
          {
            text: "Created a Progressive Web App (PWA) with Angular Material for a native-like app experience.",
            emphasis: [[10, 35]],
          },
          // {
          //   text: "Mentored junior developers and conducted code review discussions.",
          // },
        ],
        skills: [
          "Angular",
          "Node",
          "PM2",
          "NativeScript",
          "PWA",
          "iOS",
          "Android",
        ],
      },
      // {
      //   clientName: "PICKL",
      //   responsibilities: [
      //     {
      //       text: "Role-based UI feature activation (Brand, Admin, Superadmin).",
      //     },
      //     {
      //       text: "Comprehensive analytics dashboard with metrics on revenue and engagement.",
      //     },
      //     {
      //       text: "Impersonation - admins can perform any action on behalf of a brand.",
      //       emphasis: [[0, 13]],
      //     },
      //     // { text: "Subscription and transaction systems powered by Stripe." },
      //   ],
      //   skills: ["Angular", "Laravel", "Linux", "AWS", "BitBucket"],
      // },
      // {
      //   clientName: "Alumni Alliances",
      //   responsibilities: [
      //     {
      //       text: "Developed a custom CRM for comprehensive user and resource management on the main site.",
      //       emphasis: [[12, 22]],
      //     },
      //     {
      //       text: "Enhanced SEO performance by leveraging Angular Universal to perform Server-Side Rendering on posts and user profiles.",
      //       emphasis: [[39, 56]],
      //     },
      //     {
      //       text: "Optimized marketing workflow with Conversion Tracking and solving Email Deliverability issues.",
      //       emphasis: [
      //         [34, 53],
      //         [66, 86],
      //       ],
      //     },
      //     {
      //       text: "Established a Display Ads mechanism enabling 3rd party sellers to effectively market their products.",
      //     },
      //   ],
      //   skills: ["Angular"],
      // },
    ],
  },
];