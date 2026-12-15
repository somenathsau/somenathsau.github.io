const portfolioData = {
    // Personal Details
    name: "SOMENATH SAU",
    role: "MIS Executive & Data Analyst",
    rolePrefix: "Specializing in :",
    roles: [
        "MIS Executive & Data Analyst",
        "MIS Reporting & BI Dashboards",
        "Excel & Power BI Automation",
        "SQL & Python Data Analytics"
    ],
    microline: "MIS Reporting | Advanced Excel | Power BI | SQL | Python | ETL",
    heroImage: "resources/assets/hero/Somenath_Sau.webp",
    resumeLink: "resources/assets/docs/Somenath-Sau-Resume.pdf",
    resumeDocx: "resources/assets/docs/Somenath-Sau-DataAnalyst.docx",
    email: "somenathsau@gmail.com",

    bio: "MIS Executive & Data Analyst with experience in automating daily, weekly, and monthly MIS reports, building interactive Power BI & Excel dashboards, and leveraging SQL and Python to deliver actionable business insights.",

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
            role: "AI Annotator & Language Expert",
            type: "Freelance",
            company: "OneForma (Centific Global Solutions Inc)",
            location: "Remote",
            startDate: "Jan 2026",
            endDate: "Present",
            startDateTime: "2026-01",
            endDateTime: "",
            description: "Performed image annotation, CYU action-item evaluation, text-to-image safety and quality rating, and model performance assessments.",
            stats: ["2000+ Safety Translations", "100+ Image Bias evaluations", "4+ Projects"], // Optional: add your verified stats array here when ready
            skills: ["Image Annotation", "CYU Action Items", "Text-to-Image Rating", "Performance Rating", "Image Safety"]
        },
        {
            role: "MIS Executive",
            type: "Full-time",
            company: "Landmine Soft",
            location: "Bhubaneswar (Hybrid)",
            startDate: "Feb 2024",
            endDate: "Present",
            startDateTime: "2024-02",
            endDateTime: "",
            description: "Prepared and automated daily, weekly, and monthly MIS reports using Excel and Power BI to track operational KPIs and support business decisions.",
            stats: [],
            skills: ["Excel", "Power BI", "Daily / Weekly / Monthly MIS Reports", "KPI Reporting"]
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
            stats: ["500+ tasks", "95%+ quality score", "5+ projects"],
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

    // Skills Section (3 Category Cards)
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
            description: "Auditing LLMs and image models for safety, bias and accuracy.",
            items: [
                "Prompt Engineering",
                "RLHF & SFT Eval",
                "Text-to-SQL",
                "Image Safety",
                "Bias Auditing",
                "AI Safety",
                "Safety Translation",
                "Hallucination Detection",
                "Automated Insights & Summarization"
            ]
        },
        {
            category: "Tools & Technologies",
            iconKey: "tools",
            description: "Databases, spreadsheets, version control and dev environments.",
            items: [
                "SQL Server (SSMS)",
                "MySQL",
                "Google Sheets",
                "Git & GitHub",
                "Jupyter Notebook",
                "VS Code"
            ]
        }
    ],

    // Certifications
    certifications: [
        {
            title: "6 Months Training Programme in Data Analytics",
            issuer: "EME Academy, Kolkata",
            year: "Oct 2026",
            image: "resources/assets/certificate/FreeCodeCampDA.webp",
            credentialLink: "https://drive.google.com/file/d/1NITEIUVV6bcSntV6AV7su-meiF3-fQ4A/view?usp=sharing",
            status: "Completed"
        },
        {
            title: "30 Days Power BI Micro Course",
            issuer: "SkillCourse",
            year: "Aug 2026",
            image: "resources/assets/certificate/SC-G5N0MNQ4HR.webp",
            credentialLink: "https://drive.google.com/file/d/1YVsL0f3A75j3Uv_rIGD2uVEqaHGaT1NF/view?usp=sharing",
            status: "Completed"
        },
        {
            title: "Career Essentials in Data Analysis",
            issuer: "Microsoft & LinkedIn",
            year: "June 2025",
            image: "resources/assets/certificate/LinkedinDA.webp",
            credentialLink: "https://www.linkedin.com/learning/certificates/1899cbc5a9bcf6d12c823c702aeed4c975e463580ebceb87222d61ca65718aee",
            status: "Completed"
        },
        {
            title: "Deloitte Data Analytics Simulation",
            issuer: "Deloitte Australia · Forage",
            year: "May 2025",
            image: "resources/assets/certificate/DeloitteDA.webp",
            credentialLink: "https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/9PBTqmSxAf6zZTseP/io9DzWKe3PTsiS6GG_9PBTqmSxAf6zZTseP_cYkMuanGSYDTrvMry_1748362553606_completion_certificate.pdf",
            status: "Completed"
        },
        {
            title: "AWS Academy Graduate - Cloud Foundations",
            issuer: "AWS Academy",
            year: "Sept 2023",
            image: "resources/assets/certificate/AWS2023.webp",
            credentialLink: "https://www.credly.com/badges/2022e39a-a797-4f35-a533-5a15904b193b",
            status: "Completed"
        },
        {
            title: "Red Hat System Administration I (RH124)",
            issuer: "KIIT University",
            year: "Sept 2023",
            image: "resources/assets/certificate/RH124.webp",
            credentialLink: "https://drive.google.com/file/d/10hKq3nuzWNbJDoVwxEaj7O4YDy9MGqMQ/view?usp=sharing",
            status: "Completed"
        }
    ]
};





