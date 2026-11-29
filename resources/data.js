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


    // About Me / My Expertise
    about: {
        domains: [
            {
                badge: "Data Analytics & BI",
                badgeIcon: "bar-chart-2",
                title: "Data Analytics & BI",
                summary: "Transforming raw data into clean models, automated reporting pipelines, and interactive KPI dashboards that empower decision-making.",
                illustration: "resources/assets/images/expertise_data_analytics.png",
                fallbackIllustration: "resources/assets/images/expertise_data.png",
                highlights: [
                    {
                        title: "Automated Dashboards & KPI Tracking",
                        desc: "Developing interactive Power BI & Excel dashboards with DAX measures, dynamic slicers, and drill-through reporting."
                    },
                    {
                        title: "Relational Modeling & Advanced SQL",
                        desc: "Structuring clean star schemas, writing multi-table joins, CTEs, and window functions to aggregate enterprise data."
                    },
                    {
                        title: "Exploratory & Statistical Analysis",
                        desc: "Leveraging Python (Pandas, NumPy) to analyze revenue drivers, detect trends, conduct cohort analysis, and surface insights."
                    },
                    {
                        title: "ETL Workflows & Quality Assurance",
                        desc: "Cleaning, restructuring, and validating messy real-world datasets into reliable, standardized reporting tables."
                    }
                ],
                techStack: ["Power BI", "SQL", "Python", "Advanced Excel", "DAX", "Data Modeling", "ETL", "Tableau"]
            },
            {
                badge: "Generative AI & LLM Evaluation",
                badgeIcon: "sparkles",
                title: "Generative AI & LLM Evaluation",
                summary: "Auditing, benchmarking, and aligning state-of-the-art LLMs through rigorous RLHF evaluations, prompt engineering, and safety auditing to ensure accuracy and truthfulness.",
                illustration: "resources/assets/images/expertise_genai.png",
                fallbackIllustration: "resources/assets/images/ai-domain.png",
                highlights: [
                    {
                        title: "RLHF & SFT Human Evaluation",
                        desc: "Completed 500+ qualitative tasks assessing instruction following, multi-turn coherence, and reasoning accuracy."
                    },
                    {
                        title: "Truthfulness & Hallucination Auditing",
                        desc: "Rigorously verifying model calculations, quantitative claims, and factual citations against authoritative ground truth."
                    },
                    {
                        title: "Prompt Engineering & Query Synthesis",
                        desc: "Crafting structured system prompts, few-shot templates, and Text-to-SQL workflows to reliably extract analytical answers."
                    },
                    {
                        title: "Safety, Policy & SxS Benchmarking",
                        desc: "Performing side-by-side model evaluations to identify failure patterns, bias, and policy compliance across diverse test cases."
                    }
                ],
                techStack: ["RLHF Evaluation", "Prompt Engineering", "Text-to-SQL", "Model Auditing", "AI Safety", "SxS Benchmarking"]
            }
        ]
    },

    // Education
    education: [
        {
            badge: "KIIT",
            institution: "Kalinga Institute of Industrial Technology",
            years: "2022–2024",
            degree: "Master of Computer Applications",
            location: "BBSR, Odisha",
            score: "7.83",
            scoreLabel: "CGPA",
            tag: "Computer Applications",
            description: "Specializing in Data Science and Big Data",
            logo: "resources/assets/icons/kiit-logo.webp",
            website: "https://kiit.ac.in/"
        },
        {
            badge: "TACT",
            institution: "Trident Academy of Creative Technology",
            years: "2018–2021",
            degree: "Bachelor of Computer Applications",
            location: "BBSR, Odisha",
            score: "7.47",
            scoreLabel: "CGPA",
            tag: "Computer Application",
            description: "Foundational programming and database management",
            logo: "resources/assets/icons/trident-logo.webp",
            website: "https://tact.ac.in/"
        },
        {
            badge: "XII",
            institution: "Sai +2 Science College",
            years: "2016–2018",
            degree: "Higher Secondary Examination",
            location: "Palbani, Baripada",
            score: "Passed",
            scoreLabel: "",
            tag: "Science",
            description: "Specializing in Mathematics, Statistics, and Computer Science with Physics and Chemistry.",
            logo: "resources/assets/icons/sai-logo.webp",
            website: "https://saihss.in/"
        }
    ],

    // Experience
    experience: [
        {
            role: "Data Science Intern",
            company: "CodeClause",
            location: "Remote",
            duration: "Nov 2023 – Dec 2023",
            type: "Internship",
            metrics: [
                { val: "85%+", label: "Accuracy" },
                { val: "2", label: "ML Models" }
            ],
            techStack: ["Python", "Scikit-learn", "Numpy", "Pandas", "Exploratory Data Analysis"],
            description: "Developed machine learning models for Speech Emotion Recognition and Loan Risk Prediction, " +
                "and conducted large-scale Uber ride data analysis. Improved model performance through feature " +
                "engineering, exploratory data analysis (EDA), and optimization, achieving 85%+ accuracy."
        },
        {
            role: "AI Contributor",
            company: "Outlier AI",
            location: "Remote",
            duration: "Sep 2024 – May 2025",
            type: "Freelance",
            metrics: [
                { val: "500+", label: "Tasks done" },
                { val: "95%", label: "Accuracy" },
                { val: "4+", label: "Projects Contributed" }
            ],
            techStack: ["RLHF", "SFT Annotation", "Response Evaluation", "AI safety", "Prompt Engineering", "LLM Assessment"],
            description: "Completed 500+ RLHF and SFT evaluation tasks, reviewing LLM responses across open-ended " +
                "and structured prompts. Assessed outputs for instruction adherence, truthfulness, " +
                "reasoning quality, and safety compliance, maintaining 95%+ quality accuracy."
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
            description: "Leveraging LLMs for automated analytics, query generation, and model evaluation.",
            items: [
                "Prompt Engineering",
                "RLHF & SFT Evaluation",
                "Text-to-SQL Generation",
                "Automated Insights & Summarization",
                "AI Quality & Safety",
                "Hallucination Detection",
                "AI Workflow Automation"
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
            title: "6 Months Training programme in Data Analytics",
            issuer: "EME Academy, Kolkata",
            year: "Oct 2026",
            image: "resources/assets/certificate/FreeCodeCampDA.png",
            credentialLink: "https://drive.google.com/file/d/1NITEIUVV6bcSntV6AV7su-meiF3-fQ4A/view?usp=sharing",
            status: "Completed",
            tags: ["Excel", "Power BI", "SQL", "Python", "Tableau", "Statistics"]
        },
        {
            title: "30 Days Power BI Micro Course",
            issuer: "SkillCourse",
            year: "Aug 2026",
            image: "resources/assets/certificate/SC-G5N0MNQ4HR.png",
            credentialLink: "https://drive.google.com/file/d/1YVsL0f3A75j3Uv_rIGD2uVEqaHGaT1NF/view?usp=sharing",
            status: "Completed",
            tags: ["Power BI", "DAX", "Data Modeling", "Dashboard"]
        },
        {
            title: "Career Essentials in Data Analysis",
            issuer: "Microsoft & LinkedIn",
            year: "June 2025",
            image: "resources/assets/certificate/LinkedinDA.jpg",
            credentialLink: "https://www.linkedin.com/learning/certificates/1899cbc5a9bcf6d12c823c702aeed4c975e463580ebceb87222d61ca65718aee",
            status: "Completed",
            tags: ["Data Analysis", "Excel", "SQL", "BI Reporting"]
        },
        {
            title: "Deloitte Data Analytics Simulation",
            issuer: "Deloitte Australia · Forage",
            year: "May 2025",
            image: "resources/assets/certificate/DeloitteDA.png",
            credentialLink: "https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/9PBTqmSxAf6zZTseP/io9DzWKe3PTsiS6GG_9PBTqmSxAf6zZTseP_cYkMuanGSYDTrvMry_1748362553606_completion_certificate.pdf",
            status: "Completed",
            tags: ["Data Analytics", "Forecasting", "Tableau", "Insights"]
        },
        {
            title: "AWS Academy Cloud Foundations",
            issuer: "Amazon Web Services (AWS)",
            year: "Sept 2023",
            image: "resources/assets/certificate/AWS2023.png",
            credentialLink: "https://www.credly.com/badges/2022e39a-a797-4f35-a533-5a15904b193b",
            status: "Completed",
            tags: ["Cloud Computing", "AWS", "Security", "Architecture"]
        },
        {
            title: "Red Hat System Administration I (RH124)",
            issuer: "KIIT University",
            year: "Sept 2023",
            image: "resources/assets/certificate/RH124.png",
            credentialLink: "https://drive.google.com/file/d/10hKq3nuzWNbJDoVwxEaj7O4YDy9MGqMQ/view?usp=sharing",
            status: "Completed",
            tags: ["Linux", "Red Hat", "SysAdmin", "Shell"]
        }
    ]
};





