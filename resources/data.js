const portfolioData = {
    // Personal Details
    name: "SOMENATH SAU",
    role: "Data Analyst",
    rolePrefix: "Specializing in :",
    roles: [
        "Business Intelligence & Reporting",
        "Automated Dashboards & KPI Tracking",
        "SQL & Python Data Analytics",
        "Data Modeling & Quality Assurance"
    ],
    microline: "SQL | Python | Power BI | Advanced Excel | Data Modeling | ETL",
    heroImage: "resources/assets/hero/Somenath_Sau.webp",
    resumeLink: "resources/assets/docs/Somenath-Sau-DataAnalyst.pdf",
    resumeDocx: "resources/assets/docs/Somenath-Sau-DataAnalyst.docx",
    email: "somenathsau@gmail.com",

    bio: "Results-driven Data Analyst dedicated to transforming complex datasets into clear, actionable business insights. Experienced in building automated dashboards, optimizing reporting workflows, and leveraging SQL, Python, and Power BI to empower data-driven decisions.",

    // Social Links
    socialLinks: {
        linkedin: "https://www.linkedin.com/in/somenathsau/",
        github: "https://github.com/somenathsau/",
        email: "mailto:somenathsau@gmail.com"
    },


    // About Me / What I Work On
    about: {
        domains: [
            {
                id: "data",
                icon: "bar-chart-2",
                title: "Data Analytics & BI",
                summary: "Turning raw data into clean models and decision-ready dashboards.",
                bullets: [
                    "Automated Power BI and Excel dashboards",
                    "Star schemas, CTEs and window-function SQL",
                    "Python (Pandas, NumPy) exploratory analysis",
                    "ETL workflows and data quality checks"
                ],
                stats: [
                    { value: "5", label: "Analytics case studies" },
                    { value: "85%+", label: "ML model accuracy" }
                ],
                techStack: ["Power BI", "SQL", "Python", "Advanced Excel", "DAX", "Tableau"]
            },
            {
                id: "ai",
                icon: "sparkles",
                title: "Generative AI & LLM Evaluation",
                summary: "Auditing LLMs and image models for safety, bias and accuracy.",
                bullets: [
                    "RLHF, SFT and hallucination auditing",
                    "Multilingual NSFW and harmful-term translation",
                    "Image safety, distortion and bias evaluation",
                    "Prompt engineering and Text-to-SQL synthesis"
                ],
                stats: [
                    { value: "2,000+", label: "Safety translations" },
                    { value: "500+", label: "RLHF evaluations" }
                ],
                techStack: ["RLHF", "AI Safety", "Multimodal Eval", "Bias Auditing", "Text-to-SQL"]
            }
        ]
    },

    // Education
    education: [
        {
            degree: "Master of Computer Applications",
            institution: "KIIT University, Bhubaneswar",
            years: "2022 - 2024",
            score: "7.83 CGPA",
            specialization: "Data Science and Big Data",
            logo: "resources/assets/icons/kiit-logo.webp"
        },
        {
            degree: "Bachelor of Computer Applications",
            institution: "TACT (Utkal University, Bhubaneswar)",
            years: "2018 - 2021",
            score: "7.47 CGPA",
            specialization: "Big Data and Cloud Computing",
            logo: "resources/assets/icons/trident-logo.webp"
        },
        {
            degree: "Higher Secondary (12th)",
            institution: "Sai +2 Science College, Palbani",
            years: "2016 - 2018",
            score: "CHSE Board",
            specialization: "Science (PCM & IT)",
            logo: "resources/assets/icons/sai-logo.webp"
        }
    ],

    // Experience
    experience: [
        {
            role: "AI Annotation & Evaluation Contributor",
            type: "Freelance",
            company: "OneForma (Centific Global Solutions Inc)",
            location: "Remote",
            startDate: "Jan 2026",
            endDate: "Present",
            startDateTime: "2026-01",
            endDateTime: "",
            description: "Performed image annotation, CYU action-item evaluation, text-to-image safety and quality rating, and model performance assessments.",
            // stats: ["..."], // Optional: add your verified stats array here when ready
            skills: ["Image Annotation", "CYU Action Items", "Text-to-Image Rating", "Performance Rating", "Image Safety"]
        },
        {
            role: "AI Contributor",
            type: "Freelance",
            company: "Outlier AI",
            location: "Remote",
            startDate: "Sep 2024",
            endDate: "May 2025",
            startDateTime: "2024-09",
            endDateTime: "2025-05",
            description: "Reviewed LLM responses for RLHF and SFT, assessing instruction adherence, truthfulness, reasoning and safety compliance.",
            stats: ["500+ tasks", "95%+ quality score", "4+ projects"],
            skills: ["RLHF", "SFT Annotation", "Response Evaluation", "AI Safety", "Prompt Engineering"]
        },
        {
            role: "Data Science Intern",
            type: "Internship",
            company: "CodeClause",
            location: "Remote",
            startDate: "Nov 2023",
            endDate: "Dec 2023",
            startDateTime: "2023-11",
            endDateTime: "2023-12",
            description: "Built Speech Emotion Recognition and Loan Risk Prediction models and analyzed large-scale Uber ride data.",
            stats: ["85%+ model accuracy", "2 ML models"],
            skills: ["Python", "Scikit-learn", "NumPy", "Pandas"]
        }
    ],

    // Projects
    projects: [
        typeof blinkitAnalysis !== 'undefined' ? blinkitAnalysis : null,
        typeof hrWorkforceProject !== 'undefined' ? hrWorkforceProject : null,
        typeof californiaRetailProject !== 'undefined' ? californiaRetailProject : null,
        typeof uberAnalysisProject !== 'undefined' ? uberAnalysisProject : null,
        typeof crimeDataProject !== 'undefined' ? crimeDataProject : null
    ].filter(Boolean),

    // Skills Section (2x2 Category Cards)
    skills: [
        {
            category: "Data Analytics",
            iconKey: "analytics",
            description: "Turning raw data into clean models, dashboards and reports.",
            items: [
                "Advanced Excel",
                "Power BI",
                "SQL",
                "DAX & Power Query",
                "Python",
                "Data Modeling",
                "Pandas",
                "KPI Reporting",
                "NumPy",
                "Matplotlib",
                "ETL & Data Cleaning",
                "Tableau", "Data Visualisation"
            ]
        },
        {
            category: "Generative AI",
            iconKey: "genai",
            description: "Training and auditing LLMs and multimodal image models for safety, bias mitigation, and accuracy.",
            items: [
                "Prompt Engineering",
                "RLHF & SFT Evaluation",
                "Multilingual Safety Translation",
                "Multimodal Image Safety",
                "Bias & Policy Auditing",
                "AI Quality & Safety",
                "Hallucination Detection",
                "Text-to-SQL Generation",
                "Automated Insights & Summarization"
            ]
        },
        {
            category: "Tools & Technologies",
            iconKey: "tools",
            description: "Databases, version control and development environments.",
            items: [
                "SQL Server (SSMS)",
                "MySQL",
                "Git & GitHub",
                "Jupyter Notebook",
                "VS Code"
            ]
        },
        {
            category: "Web",
            iconKey: "web",
            description: "Front-end basics for building and styling pages.",
            items: [
                "HTML 5",
                "CSS 3"
            ]
        }
    ],

    // Certifications
    certifications: [
        {
            title: "6 Months Training Programme in Data Analytics",
            issuer: "EME Academy, Kolkata",
            year: "Oct 2026",
            image: "resources/assets/certificate/FreeCodeCampDA.png",
            credentialLink: "https://drive.google.com/file/d/1NITEIUVV6bcSntV6AV7su-meiF3-fQ4A/view?usp=sharing",
            status: "Completed"
        },
        {
            title: "30 Days Power BI Micro Course",
            issuer: "SkillCourse",
            year: "Aug 2026",
            image: "resources/assets/certificate/SC-G5N0MNQ4HR.png",
            credentialLink: "https://drive.google.com/file/d/1YVsL0f3A75j3Uv_rIGD2uVEqaHGaT1NF/view?usp=sharing",
            status: "Completed"
        },
        {
            title: "Career Essentials in Data Analysis",
            issuer: "Microsoft & LinkedIn",
            year: "June 2025",
            image: "resources/assets/certificate/LinkedinDA.jpg",
            credentialLink: "https://www.linkedin.com/learning/certificates/1899cbc5a9bcf6d12c823c702aeed4c975e463580ebceb87222d61ca65718aee",
            status: "Completed"
        },
        {
            title: "Deloitte Data Analytics Simulation",
            issuer: "Deloitte Australia · Forage",
            year: "May 2025",
            image: "resources/assets/certificate/DeloitteDA.png",
            credentialLink: "https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/9PBTqmSxAf6zZTseP/io9DzWKe3PTsiS6GG_9PBTqmSxAf6zZTseP_cYkMuanGSYDTrvMry_1748362553606_completion_certificate.pdf",
            status: "Completed"
        },
        {
            title: "AWS Academy Graduate - Cloud Foundations",
            issuer: "AWS Academy",
            year: "Sept 2023",
            image: "resources/assets/certificate/AWS2023.png",
            credentialLink: "https://www.credly.com/badges/2022e39a-a797-4f35-a533-5a15904b193b",
            status: "Completed"
        },
        {
            title: "Red Hat System Administration I (RH124)",
            issuer: "KIIT University",
            year: "Sept 2023",
            image: "resources/assets/certificate/RH124.png",
            credentialLink: "https://drive.google.com/file/d/10hKq3nuzWNbJDoVwxEaj7O4YDy9MGqMQ/view?usp=sharing",
            status: "Completed"
        }
    ]
};





