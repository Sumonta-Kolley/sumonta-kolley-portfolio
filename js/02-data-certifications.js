/*
 * Easy Certificate Configuration:
 * Add, edit, or swap imageUrl & verificationUrl on any certificate object below.
 */
const CERTIFICATIONS = [
  {
    title: "Gemini Certified Educator",
    issuer: "Google",
    date: "Oct 2025",
    imageUrl: "certificates/gemini-certified-educator.png",
    verificationUrl: "https://edu.google.accredible.com/ba6b3559-00f5-45ee-a990-82f66a23ab30#acc.38Mxnvcz",
    expiry: "Oct 2028",
    featured: true,
    category: "ai"
  },
  {
    title: "Gemini Certified University Student",
    issuer: "Google",
    date: "Oct 2025",
    imageUrl: "certificates/gemini-certified-university-student.png",
    verificationUrl: "https://edu.google.accredible.com/71cefe21-e769-404e-b32b-29b985f5f9e8#acc.4gTus8D7",
    expiry: "Oct 2028",
    featured: true,
    category: "ai"
  },
  {
    title: "Building LLM Applications With Prompt Engineering",
    issuer: "NVIDIA",
    date: "May 2025",
    imageUrl: "certificates/building-llm-applications-with-prompt-engineering.png",
    verificationUrl: "https://learn.nvidia.com/certificates?id=SC8DETo-RLS-GxWxNAL2ZA",
    featured: true,
    category: "ai"
  },
  {
    title: "Machine Learning Operations (MLOps) with Vertex AI: Model Evaluation",
    issuer: "Google Cloud Skills Boost",
    date: "May 2025",
    imageUrl: "certificates/machine-learning-operations-mlops-with-vertex-ai-model-evaluation.png",
    verificationUrl: "https://www.skills.google/public_profiles/9d9336ab-b472-4863-a05f-2a05d4034eca/badges/15808423",
    featured: true,
    category: "ai"
  },
  {
    title: "Build Real World AI Applications with Gemini and Imagen",
    issuer: "Google Cloud Skills Boost",
    date: "Feb 2025",
    imageUrl: "certificates/build-real-world-ai-applications-with-gemini-and-imagen.png",
    verificationUrl: "https://www.skills.google/public_profiles/9d9336ab-b472-4863-a05f-2a05d4034eca/badges/13790496",
    category: "ai"
  },
  {
    title: "AWS Academy Graduate – AWS Academy Machine Learning Foundations",
    issuer: "Amazon Web Services",
    date: "Jul 2025",
    imageUrl: "certificates/aws-academy-graduate-aws-academy-machine-learning-foundations.png",
    verificationUrl: "https://www.credly.com/badges/119ad9fd-6067-4c17-9219-4d7faa5a0129/print",
    featured: true,
    category: "ai"
  },
  {
    title: "Introduction to Machine Learning Concepts",
    issuer: "Microsoft",
    date: "Oct 2025",
    imageUrl: "certificates/introduction-to-machine-learning-concepts.png",
    verificationUrl: "https://learn.microsoft.com/en-us/users/sumontakolley-0645/achievements/hzxtg9g8?ref=https%3A%2F%2Fwww.linkedin.com%2F",
    category: "ai"
  },
  {
    title: "Artificial Intelligence Fundamentals",
    issuer: "IBM",
    date: "Sep 2024",
    imageUrl: "certificates/artificial-intelligence-fundamentals.png",
    verificationUrl: "https://www.credly.com/badges/f8b56dec-68e9-497f-af66-76c070c02cd3",
    category: "ai"
  },
  {
    title: "Introduction to Generative AI",
    issuer: "Coursera",
    date: "Apr 2025",
    imageUrl: "certificates/introduction-to-generative-ai.png",
    verificationUrl: "https://www.coursera.org/account/accomplishments/verify/6NW4CDY4K95A",
    category: "ai"
  },
  {
    title: "AI Tools Workshop",
    issuer: "Be10x",
    date: "Apr 2025",
    imageUrl: "certificates/ai-tools-workshop.png",
    verificationUrl: "https://certx.in/certificate/0270772f-3809-4400-b29b-1e1c61cd0997324763",
    category: "ai"
  },
  {
    title: "Oracle Database@AWS Certified Architect Professional",
    issuer: "Oracle",
    date: "Oct 2025",
    imageUrl: "certificates/oracle-database-aws-certified-architect-professional.png",
    verificationUrl: "https://catalog-education.oracle.com/ords/certview/sharebadge_m?id=52A3DB3E70C2614719FE148BB04FC78CEB40CF08A34089B0FF89CE12052C9072",
    featured: true,
    category: "cloud"
  },
  {
    title: "AWS Academy Graduate – AWS Academy Cloud Foundations",
    issuer: "Amazon Web Services",
    date: "Jul 2025",
    imageUrl: "certificates/aws-academy-graduate-aws-academy-cloud-foundations.png",
    verificationUrl: "https://www.credly.com/badges/119ad9fd-6067-4c17-9219-4d7faa5a0129/print",
    featured: true,
    category: "cloud"
  },
  {
    title: "Neo4j Certified Professional",
    issuer: "Neo4j",
    date: "Jun 2025",
    imageUrl: "certificates/neo4j-certified-professional.png",
    verificationUrl: "https://graphacademy.neo4j.com/c/03e2e7b3-ba13-4a4a-9a14-7f985ccce49a",
    featured: true,
    category: "cloud"
  },
  {
    title: "Using Neo4j with Python",
    issuer: "Neo4j",
    date: "Jul 2025",
    imageUrl: "certificates/using-neo4j-with-python.png",
    verificationUrl: "https://graphacademy.neo4j.com/c/a55767f3-b258-4f79-9621-e50ce8b65704",
    category: "cloud"
  },
  {
    title: "Build a Secure Google Cloud Network",
    issuer: "Google Cloud Skills Boost",
    date: "Jun 2025",
    imageUrl: "certificates/build-a-secure-google-cloud-network.png",
    verificationUrl: "https://www.skills.google/public_profiles/9d9336ab-b472-4863-a05f-2a05d4034eca/badges/16388567",
    category: "cloud"
  },
  {
    title: "Develop Serverless Applications on Cloud Run",
    issuer: "Google Cloud Skills Boost",
    date: "Jun 2025",
    imageUrl: "certificates/develop-serverless-applications-on-cloud-run.png",
    verificationUrl: "https://www.skills.google/public_profiles/9d9336ab-b472-4863-a05f-2a05d4034eca/badges/16437728",
    category: "cloud"
  },
  {
    title: "Develop Serverless Apps with Firebase",
    issuer: "Google Cloud Skills Boost",
    date: "Jun 2025",
    imageUrl: "certificates/develop-serverless-apps-with-firebase.png",
    verificationUrl: "https://www.skills.google/public_profiles/9d9336ab-b472-4863-a05f-2a05d4034eca/badges/15827696",
    category: "cloud"
  },
  {
    title: "The Basics of Google Cloud Compute Skill Badge",
    issuer: "Google Cloud Skills Boost",
    date: "Feb 2025",
    imageUrl: "certificates/the-basics-of-google-cloud-compute-skill-badge.png",
    verificationUrl: "https://www.credly.com/badges/bbab41c1-f2e4-46d6-b142-ae5b025cd66f/linked_in_profile",
    category: "cloud"
  },
  {
    title: "Microsoft 365 Fundamentals (MS-900) Cert Prep by Microsoft Press",
    issuer: "LinkedIn Learning",
    date: "Mar 2025",
    imageUrl: "certificates/microsoft-365-fundamentals-ms-900-cert-prep-by-microsoft-press.png",
    verificationUrl: "https://www.linkedin.com/learning/certificates/96323f770c8f9936e5ad2bef4934e7375896181d0bf0edf634133a5e975eee46/?trk=share_certificate&lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_certifications_details%3BF1sISFRbQX%2BD%2F%2BOZbGYGCQ%3D%3D",
    category: "cloud"
  },
  {
    title: "SQL (Basic)",
    issuer: "HackerRank",
    date: "Oct 2026",
    imageUrl: "certificates/sql-basic.png",
    verificationUrl: "",
    category: "cloud"
  },
  {
    title: "Master Data Management for Beginners",
    issuer: "TCS iON",
    date: "Jun 2025",
    imageUrl: "certificates/master-data-management-for-beginners.png",
    verificationUrl: "",
    category: "cloud"
  },
  {
    title: "Google Analytics Certification",
    issuer: "Google Digital Academy (Skillshop)",
    date: "Apr 2026",
    imageUrl: "certificates/google-analytics-certification.png",
    verificationUrl: "https://skillshop.credential.net/53934d05-ab88-4e2e-870b-f8d46c559759#acc.L8PBaDeN",
    expiry: "Apr 2027",
    credentialId: "180408020",
    featured: true,
    category: "data"
  },
  {
    title: "Applied Data Science with Python – Level 2",
    issuer: "IBM",
    date: "Jun 2025",
    imageUrl: "certificates/applied-data-science-with-python-level-2.png",
    verificationUrl: "https://www.credly.com/badges/d5de4c34-0474-477f-a4d0-532d6b1d1cef",
    featured: true,
    category: "data"
  },
  {
    title: "Data Analysis Using Python",
    issuer: "IBM",
    date: "Jun 2025",
    imageUrl: "certificates/data-analysis-using-python.png",
    verificationUrl: "https://www.credly.com/badges/df921d61-3119-436e-952e-8daa2ff2ba4d",
    category: "data"
  },
  {
    title: "Data Visualization with Python",
    issuer: "IBM",
    date: "Jun 2025",
    imageUrl: "certificates/data-visualization-with-python.png",
    verificationUrl: "",
    category: "data"
  },
  {
    title: "Python for Data Science",
    issuer: "IBM",
    date: "Jun 2025",
    imageUrl: "certificates/python-for-data-science.png",
    verificationUrl: "https://www.credly.com/badges/975d2594-7514-480c-86e8-3fe7464277c4",
    category: "data"
  },
  {
    title: "Python 101 for Data Science",
    issuer: "IBM",
    date: "Jun 2025",
    imageUrl: "certificates/python-101-for-data-science.png",
    verificationUrl: "",
    category: "data"
  },
  {
    title: "Data Science & Analytics",
    issuer: "HP",
    date: "Jun 2025",
    imageUrl: "certificates/data-science-analytics.png",
    verificationUrl: "",
    category: "data"
  },
  {
    title: "Introduction to Data Analytics in Google Cloud",
    issuer: "Google Cloud Skills Boost",
    date: "Mar 2025",
    imageUrl: "certificates/introduction-to-data-analytics-in-google-cloud.png",
    verificationUrl: "https://www.skills.google/public_profiles/9d9336ab-b472-4863-a05f-2a05d4034eca/badges/14411521",
    category: "data"
  },
  {
    title: "Learning Excel: Data Analysis",
    issuer: "LinkedIn Learning",
    date: "Apr 2025",
    imageUrl: "certificates/learning-excel-data-analysis.png",
    verificationUrl: "",
    category: "data"
  },
  {
    title: "Excel for Accounting",
    issuer: "LinkedIn Learning",
    date: "May 2026",
    imageUrl: "certificates/excel-for-accounting.png",
    verificationUrl: "",
    category: "data"
  },
  {
    title: "Python Data Structures and Algorithms",
    issuer: "LinkedIn Learning",
    date: "Apr 2025",
    imageUrl: "certificates/python-data-structures-and-algorithms.png",
    verificationUrl: "https://www.linkedin.com/learning/certificates/696b9aadfe792e190b2891e1def02721fbb89759d9077c18c970611129839907/?trk=share_certificate&lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_certifications_details%3BF1sISFRbQX%2BD%2F%2BOZbGYGCQ%3D%3D",
    category: "data"
  },
  {
    title: "Coding: Development & Advanced Engineering Job Simulation",
    issuer: "Accenture Services Pvt Ltd",
    date: "Apr 2025",
    imageUrl: "certificates/coding-development-advanced-engineering-job-simulation.png",
    verificationUrl: "",
    category: "jobs"
  },
  {
    title: "Data Analytics Job Simulation (Quantium)",
    issuer: "Quantium",
    date: "Apr 2025",
    imageUrl: "certificates/data-analytics-job-simulation-quantium.png",
    verificationUrl: "",
    category: "jobs"
  },
  {
    title: "Frontend for Java Full Stack Development",
    issuer: "Board Infinity",
    date: "2025",
    imageUrl: "certificates/frontend-for-java-full-stack-development.png",
    verificationUrl: "https://www.coursera.org/account/accomplishments/verify/CQWR91HVP513",
    category: "web"
  },
  {
    title: "Learning Full-Stack JavaScript Development: MongoDB, Node, and React",
    issuer: "LinkedIn Learning",
    date: "Apr 2025",
    imageUrl: "certificates/learning-full-stack-javascript-development-mongodb-node-and-react.png",
    verificationUrl: "",
    category: "web"
  },
  {
    title: "SAP S/4HANA Development",
    issuer: "SAP",
    date: "Dec 2024",
    imageUrl: "certificates/sap-s-4hana-development.png",
    verificationUrl: "",
    category: "web"
  },
  {
    title: "Web Development Fundamentals",
    issuer: "IBM",
    date: "Oct 2024",
    imageUrl: "certificates/web-development-fundamentals.png",
    verificationUrl: "https://www.credly.com/badges/9ad7c3c2-cd7b-494c-ab6c-fd2f0eef31f4/linked_in_profile",
    category: "web"
  },
  {
    title: "Website Development Tutorial",
    issuer: "Infosys Springboard",
    date: "Apr 2025",
    imageUrl: "certificates/website-development-tutorial.png",
    verificationUrl: "",
    category: "web"
  },
  {
    title: "Introduction to Web Design and Development",
    issuer: "LinkedIn Learning",
    date: "Mar 2025",
    imageUrl: "certificates/introduction-to-web-design-and-development.png",
    verificationUrl: "https://www.linkedin.com/learning/certificates/71ef30fa5685ea6a50df213a7503ddbc48f90905ce3259bd91fc0eeff06fee2c/?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_certifications_details%3BF1sISFRbQX%2BD%2F%2BOZbGYGCQ%3D%3D",
    category: "web"
  },
  {
    title: "CSS Fundamentals: Unlock the Power of Web Styling",
    issuer: "LinkedIn Learning",
    date: "Mar 2025",
    imageUrl: "certificates/css-fundamentals-unlock-the-power-of-web-styling.png",
    verificationUrl: "https://www.linkedin.com/learning/certificates/15b8eecbe5b082617d178093e608cc6ec78c620d4661b5959b1a09df1caa374e/?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_certifications_details%3BF1sISFRbQX%2BD%2F%2BOZbGYGCQ%3D%3D",
    category: "web"
  },
  {
    title: "Learning the JavaScript Language",
    issuer: "LinkedIn Learning",
    date: "Apr 2025",
    imageUrl: "certificates/learning-the-javascript-language.png",
    verificationUrl: "https://www.linkedin.com/learning/certificates/7b1fbe7debad483cf93c52226414c62aa098a95ecc59ba0c5fac6e62c393bd3c/?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_certifications_details%3BF1sISFRbQX%2BD%2F%2BOZbGYGCQ%3D%3D",
    category: "web"
  },
  {
    title: "Cybersecurity Fundamentals",
    issuer: "IBM",
    date: "Mar 2025",
    imageUrl: "certificates/cybersecurity-fundamentals.png",
    verificationUrl: "https://www.credly.com/badges/09d7eaa2-4476-41ed-ad91-5bc8fb67abfd/linked_in_profile",
    category: "sec"
  },
  {
    title: "Introduction to Cybersecurity Awareness",
    issuer: "HP",
    date: "Jun 2025",
    imageUrl: "certificates/introduction-to-cybersecurity-awareness.png",
    verificationUrl: "",
    category: "sec"
  },
  {
    title: "Quantum Computing Fundamentals",
    issuer: "LinkedIn Learning",
    date: "May 2025",
    imageUrl: "certificates/quantum-computing-fundamentals.png",
    verificationUrl: "https://www.linkedin.com/learning/certificates/1fd7adae6e1ed4c4f528c64d979b986612d53f883c0f237a12f632ae1f9e1435/?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_certifications_details%3BF1sISFRbQX%2BD%2F%2BOZbGYGCQ%3D%3D",
    category: "sec"
  },
  {
    title: "Financial Literacy Course for Bharat",
    issuer: "NISM",
    date: "Nov 2025",
    imageUrl: "certificates/financial-literacy-course-for-bharat.png",
    verificationUrl: "https://digicert.nism.ac.in/v2/doc?id=94324374adefcee1565e909175b3e7ad128c27723e813f97422ed793baf38cbd",
    category: "sec"
  }
];
const CATS = [["feat", "Featured"], ["all", "All"], ["ai", "AI & ML"], ["cloud", "Cloud & DB"], ["data", "Data & Excel"], ["jobs", "Job Simulations"], ["web", "Web & Full-Stack"], ["sec", "Security & More"]];
