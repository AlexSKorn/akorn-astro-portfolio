import type {
	IExperience,
	ILinkedInConfig,
	IOpenSourceContribution,
	IResumeConfig,
	ITechnology,
} from "@types";

export const info = {
	baseUrl: "https://akorn.netlify.app",
	name: "Alex Korn",
	jobDescription: "Senior Software Engineer · AI, Identity & Distributed Systems",

	resume: {
		fullName: "Alexander Korn",
		headline:
			"Senior Software Engineer · Identity Infrastructure, OAuth/OIDC & AI Agent Authentication",
		phone: "612-805-3660",
		location: "Austin, TX",
		earlyCareerSummary: {
			title: "Early Career Roles",
			dates: "May 2017 -- October 2020",
			subtitle:
				"Beckman Coulter (Software Engineer II, Intern), Genesis 10 (Contract)",
			location: "Chaska & Minneapolis, MN",
		},
		skillLines: [
			[
				{
					label: "Identity & Security",
					items: [
						"OAuth 2.0/2.1",
						"OpenID Connect",
						"SAML 2.0 SSO",
						"JWT",
						"MCP Authorization",
						"RBAC",
					],
				},
			],
			[
				{
					label: "Languages",
					items: ["Go", "TypeScript", "Python", "Java", "C#", "SQL"],
				},
			],
			[
				{
					label: "Cloud & Infrastructure",
					items: [
						"AWS",
						"Kubernetes",
						"Docker",
						"Terraform",
						"Kafka",
						"Temporal",
						"gRPC",
						"REST",
						"Linux",
					],
				},
			],
			[
				{
					label: "Observability",
					items: ["Datadog", "Grafana", "OpenTelemetry"],
				},
			],
			[
				{
					label: "Frameworks & Data",
					items: [
						"Node.js",
						"React",
						"Next.js",
						"Flask",
						"Django",
						"Postgres",
						"DynamoDB",
						"Redis",
						"MongoDB",
						"Snowflake",
					],
				},
			],
			[
				{
					label: "AI Tooling",
					items: ["Claude Code", "LangGraph", "open-weight LLMs"],
				},
				{
					label: "Certifications",
					items: ["AWS Solutions Architect"],
				},
			],
		],
	} satisfies IResumeConfig,

	linkedin: {
		headline:
			"AI-First Senior Software Engineer @ Twilio | Agent Identity, Agentic Workflows & Distributed Systems | ex-Okta (Auth0)",
		about: `I'm an AI-first Senior Software Engineer and Technical Lead specializing in AI Agent Identity, agentic engineering workflows, and high-scale distributed systems.

I don't just build AI-adjacent features—I build the infrastructure that lets AI agents authenticate and operate safely at scale, and I design the verifiable, agentic-factory coding workflows, integrations, and skills that let engineering teams ship with AI end-to-end.

What I focus on:
• AI Agent Identity & Standards: Leading engineering for Twilio's greenfield AI Agent Identity platform (formerly Stytch) from first commit through beta, building production MCP servers and WebMCP integrations, and contributing to the IETF OAuth Working Group on emerging agent identity standards.
• AI-First Engineering & Agentic Workflows: Designing and building verifiable, agentic-factory coding infrastructure, integrations, workflows, and skills (Claude Code, automated agent loops) across Twilio—and previously championing AI-powered code reviews, support ticket triage, and customer-facing AI code generation at Okta/Auth0.
• High-Scale Distributed Systems: Architecting low-latency, high-throughput cloud platforms—from improving Auth0 Actions serverless performance 40% at 5,000+ RPS (P99 < 300ms) and cutting Kubernetes cluster startup times by 45% to building observability frameworks and real-time data pipelines serving millions of users.

Over 8+ years across product companies (Twilio, Okta/Auth0, Discover, Cox Automotive) and enterprise consulting (Slalom), I've owned systems end-to-end—partnering directly with product managers, customers, and executive stakeholders on what to build.

Always open to conversations about AI agent identity, agentic engineering workflows, AI adoption at scale, and distributed systems.
Portfolio & Live Resume: https://akorn.netlify.app/`,
	} satisfies ILinkedInConfig,

	about: `I'm a senior software engineer working on distributed systems and AI platforms. At Twilio I lead the build of a new AI Agent Identity platform, from first commit to production. Before that, at Okta, I worked on Auth0 Actions, the serverless platform that runs customer code inside login flows, holding P99 latency under 300ms at 5,000+ requests per second. Over 8+ years I've owned products end to end, from React frontends to APIs, infrastructure and observability, working directly with product managers and customers on what to build.`,

	strengths: [
		{
			title: "Systems at scale",
			detail: "Improved Auth0 Actions performance 40% at 5,000+ RPS while holding P99 latency under 300ms",
		},
		{
			title: "Product ownership",
			detail:
				"Partner with product managers and customers to decide what to build, then deliver it: prioritized Auth0 Actions features by customer value and took Twilio's Agent Identity platform from greenfield to production",
		},
		{
			title: "Full-stack range",
			detail:
				"Ship React frontends as well as Go services and cloud infrastructure, on both Auth0 Actions and Twilio's Agent Identity platform",
		},
		{
			title: "Technical leadership",
			detail:
				"Tech lead at Twilio and lead engineer on enterprise engagements at Slalom, presenting to executive stakeholders and mentoring junior engineers",
		},
		{
			title: "AI-accelerated engineering",
			detail:
				"Drive adoption of agentic coding workflows across teams, and contribute to the working groups defining agent identity standards",
		},
	],

	contactBlurb:
		"Open to conversations about agent identity, distributed systems, and engineering with AI.",

	experience: [
		{
			name: "Twilio - Senior Software Engineer, Agent Identity (Technical Lead)",
			location: "Austin, TX (remote)",
			startDate: "Apr 2026",
			endDate: "Current",
			description: [
				"-  Lead engineering of a greenfield AI Agent Identity platform through beta, architected to scale to millions of authentication and authorization requests per day",
				"-  Build production MCP servers and WebMCP integrations exposing platform APIs and the web UI to AI agents",
				"-  Contribute to the IETF OAuth Working Group defining emerging agent identity standards, then implement those standards within the platform",
				"-  Design and implement the observability, monitoring, and alerting framework, enabling proactive issue detection and rapid incident response",
				"-  Design and build verifiable, agentic-factory coding infrastructure, integrations, workflows, and skills (Claude Code, automated loops) across Twilio",
			],
			skills: [
				"Go",
				"TypeScript",
				"React",
				"AWS",
				"Kubernetes",
				"Docker",
				"Terraform",
				"Grafana",
				"DynamoDB",
				"OpenSearch",
				"LangGraph",
				"Temporal",
				"gRPC",
				"REST",
			],
			resume: {
				title: "Senior Software Engineer, AI Agent Identity (Technical Lead)",
				company: "Twilio (formerly Stytch)",
				bullets: [
					"Led greenfield AI agent identity platform engineering through beta, built for millions of daily auth requests.",
					"Built production MCP servers and WebMCP integrations exposing platform APIs and the web UI to AI agents.",
					"Contributed to the IETF OAuth WG on emerging agent identity standards and implemented them in-platform.",
					"Built the platform's observability and alerting framework for proactive detection and fast incident response.",
					"Designed and built verifiable agentic-factory coding infra, integrations, workflows, and skills at Twilio.",
				],
			},
			linkedin: {
				title: "Senior Software Engineer, AI Agent Identity (Technical Lead)",
				company: "Twilio (formerly Stytch)",
				summary:
					"AI-first technical lead for Twilio's greenfield AI Agent Identity platform—owning platform architecture, MCP/WebMCP integrations, IETF standards alignment, observability, and verifiable agentic-factory coding infrastructure across Twilio.",
			},
		},
		{
			name: "Okta - Senior Software Engineer (Auth0 Actions)",
			location: "San Francisco, CA (remote)",
			startDate: "Aug 2024",
			endDate: "Apr 2026",
			description: [
				"-  Collaborated with product managers and stakeholders to prioritize features that delivered maximum customer value while ensuring platform reliability",
				"-  Enhanced platform performance by 40% under peak load of 5,000+ RPS by implementing optimized caching strategy, maintaining P99 latencies below 300ms",
				"-  Engineered and maintained Auth0 Actions, the extensibility platform empowering thousands of developers to run custom code in their authentication and authorization flows",
				"-  Drove a 50-80% reduction in CI/CD build and test times by re-architecting the pipeline with parallelized jobs and improved caching",
				"-  Led efforts to modernize and implement AI solutions, boosting developer productivity and enhancing platform documentation",
				"-  Reduced Kubernetes cluster startup time from 2m 45s to 1m 30s by parallelizing pod initialization and optimizing resource allocation",
			],
			skills: [
				"Go",
				"TypeScript",
				"Node.js",
				"React",
				"Kubernetes",
				"Docker",
				"AWS",
				"Azure",
				"Terraform",
				"Redis",
				"PostgreSQL",
				"MongoDB",
				"Snowflake",
				"Datadog",
				"Jenkins",
				"ArgoCD",
				"GitHub Actions",
			],
			resume: {
				title: "Senior Software Engineer (Technical Lead)",
				location: "Austin, TX",
				bullets: [
					"Improved Auth0 Actions serverless performance 40% at 5,000+ RPS, holding P99 latency under 300ms.",
					"Cut Kubernetes cluster startup time by 45%, improving resilience during critical traffic spikes.",
					"Built AI-driven support ticket triage to surface recurring Auth0 Actions issues and accelerate bug fixes.",
					"Cut CI/CD build and test times 50--80% by parallelizing pipelines and adding caching.",
					"Reduced annual infrastructure costs via workload modeling, instance rightsizing, and load balancer tuning.",
				],
			},
			linkedin: {
				title: "Senior Software Engineer (Technical Lead) — Auth0 Actions",
				summary:
					"Technical Lead & AI Champion on Auth0 Actions, the serverless extensibility platform running custom customer code inside authentication and authorization flows at scale (99.99% uptime, 5,000+ RPS).",
				bullets: [
					"AI-Driven Workflows & AI Champion: Built LLM-driven support ticket triage to surface recurring Auth0 Actions issues, drove AI-powered code reviews, compliance automation, and documentation tools, and helped build customer-facing AI code generation features in Auth0.",
					"Serverless Performance at Scale: Improved Auth0 Actions serverless performance by 40% under 5,000+ RPS peak load via caching optimizations while holding P99 latency under 300ms with container security isolation.",
					"Kubernetes & CI/CD Scaling: Cut Kubernetes cluster startup time by 45% (2m 45s to 1m 30s) by parallelizing pod initialization and resource allocation, and accelerated CI/CD build/test pipelines by 50–80% through parallelization and caching.",
					"Observability & Cost Optimization: Built observability tracking latency, errors, and resource usage, and reduced annual infrastructure costs via workload modeling, instance rightsizing, and load balancer tuning.",
					"Product & Open Source: Partnered with PMs and customers to prioritize high-impact features and contributed fixes to Auth0's open-source Deploy CLI and Authorization Extension.",
				],
			},
		},
		{
			name: "Slalom - Senior Software Engineering Consultant",
			location: "Austin, TX (remote)",
			startDate: "Mar 2022",
			endDate: "Aug 2024",
			description: [
				"-  Partnered with sales and leadership across multiple client engagements to conduct discovery sessions, understand business requirements, and architect tailored solutions that addressed client needs",
				"-  Served as technical advisor to enterprise clients, presenting solutions to executive stakeholders and guiding technology strategy decisions",
				"-  Led technical initiatives as a lead engineer, collaborating with cross-functional teams to translate business needs into scalable, secure systems",
				"-  Developed secure, high-traffic GraphQL, REST, and gRPC APIs supporting millions of users",
				"-  Mentored and coached junior engineers to help them grow and develop their technical skills",
				"-  Built scalable, real-time data pipelines to support large-scale data processing for AI/ML and BI applications",
			],
			skills: [
				"Go",
				"TypeScript",
				"C#",
				"Python",
				"Django",
				"Node.js",
				".NET",
				"React",
				"AWS",
				"Azure",
				"GraphQL",
				"PostgreSQL",
				"MongoDB",
				"Snowflake",
				"Cassandra",
				"Elasticsearch",
				"Docker",
				"Kubernetes",
				"Terraform",
				"Kafka",
			],
			resume: {
				title: "Senior Software Engineer, Consultant",
				bullets: [
					"Built Go and AWS serverless services for a Fortune 10 e-commerce client's EU regulatory compliance program.",
					"Architected scalable, real-time data pipelines and APIs serving millions of users daily.",
					"Instrumented large-scale distributed systems with observability for data-driven tuning and faster troubleshooting.",
				],
			},
			linkedin: {
				summary:
					"Lead software engineering consultant delivering cloud-native distributed systems, APIs, and real-time data platforms for Fortune 500 enterprise clients.",
				bullets: [
					"Built Go and AWS serverless services for a Fortune 10 e-commerce client's EU regulatory compliance program.",
					"Architected and delivered high-traffic GraphQL, REST, and gRPC APIs and real-time data pipelines supporting millions of daily users for BI and AI/ML workloads.",
					"Instrumented large-scale distributed systems with observability for data-driven performance tuning and faster incident troubleshooting.",
					"Served as technical advisor to enterprise clients—leading discovery sessions, presenting architecture to executive stakeholders, and mentoring junior engineers.",
				],
			},
		},
		{
			name: "Discover Financial Services - Senior Software Engineer",
			location: "Austin, TX (remote)",
			startDate: "Jul 2021",
			endDate: "Mar 2022",
			description: [
				"-  Built a new financial product from scratch, partnering with product owners to define requirements and successfully delivering beta and MVP versions to market",
				"-  Engineered secure REST APIs supporting millions of daily requests and developed user interface functionality",
				"-  Deployed and managed cloud infrastructure and CI/CD pipelines supporting blue/green deployment",
			],
			skills: [
				"TypeScript",
				"Node.js",
				"React",
				"AWS",
				"Jenkins",
				"PostgreSQL",
				"MongoDB",
			],
			resume: {
				bullets: [
					"Owned full-lifecycle delivery of a greenfield product, from initial technical architecture through MVP launch.",
					"Engineered secure, high-concurrency REST APIs and UI supporting millions of daily transactions.",
				],
			},
		},
		{
			name: "Cox Automotive - Software Engineer II",
			location: "Austin, TX (remote)",
			startDate: "Oct 2020",
			endDate: "Jul 2021",
			description: [
				"-  Built and launched a customer-facing API portal, enabling external users to sign up, track usage, monitor performance, and optimize their API experience",
				"-  Implemented CI/CD pipelines to reduce deployment time from 15 minutes to 3 minutes",
				"-  Developed internal tools and SDKs to optimize developer experience throughout the organization",
			],
			skills: [
				"TypeScript",
				"C#",
				".NET",
				"React",
				"AWS",
				"PostgreSQL",
				"DynamoDB",
			],
			resume: {
				bullets: [
					"Built a customer-facing API portal for monitoring performance, optimizing usage, and managing integrations.",
					"Cut deployment time-to-production from 15 minutes to 3 minutes through automated CI/CD workflows.",
				],
			},
		},
		{
			name: "Beckman Coulter - Software Engineer II",
			location: "Chaska, MN",
			startDate: "Jan 2019",
			endDate: "Oct 2020",
			description: [
				"-  Developed internal full-stack applications to support engineers in the development of research chemicals",
				"-  Engineered and streamlined application deployment and automated testing to leverage Azure cloud resources",
				"-  Developed, designed, and tested REST APIs and implemented user interface functionality",
			],
			skills: [
				"JavaScript",
				"C#",
				".NET",
				"Node.js",
				"jQuery",
				"Azure",
				"MySQL",
			],
			resume: { include: false },
		},
		{
			name: "Genesis 10 - Java Developer",
			location: "Minneapolis, MN",
			startDate: "Jun 2018",
			endDate: "Dec 2018",
			description: [
				"-  Created REST APIs for internal use, streamlining application development and integration",
				"-  Modernized Ameriprise’s cloud approach from on-prem to leveraging Docker and Kubernetes on AWS",
			],
			skills: [
				"Java",
				"Spring",
				"Docker",
				"Kubernetes",
				"jQuery",
				"Elasticsearch",
				"Kibana",
				"Azure",
				"MySQL",
			],
			resume: { include: false },
		},
		{
			name: "Beckman Coulter - Software Engineering Intern",
			location: "Chaska, MN",
			startDate: "May 2017",
			endDate: "Aug 2017",
			description: [
				"-  Built and launched a troubleshooting system to help users fix common issues without contacting support",
			],
			skills: [
				"JavaScript",
				"C#",
				".NET",
				"Node.js",
				"jQuery",
				"Azure",
				"MySQL",
			],
			resume: { include: false },
		},
	] satisfies IExperience[],

	openSource: [
		{
			name: "Auth0 Deploy CLI & Authorization Extension",
			technologies: ["JavaScript", "Node.js"],
			bullets: [
				"Contributed features and fixes to Auth0's deployment CLI and RBAC/permissions extension.",
			],
			showOnResume: true,
		},
	] satisfies IOpenSourceContribution[],

	education: [
		{
			name: "Gustavus Adolphus College",
			location: "St. Peter, MN",
			startDate: "2014",
			endDate: "2018",
			description: ["Bachelor's in Computer Science"],
			resume: {
				title: "B.A., Computer Science",
				dates: "August 2014 -- June 2018",
			},
		},
		{
			name: "AWS Certified Solutions Architect",
			location: "Amazon Web Services",
			startDate: "",
			endDate: "",
			description: [],
			resume: { include: false },
		},
	] satisfies IExperience[],

	socialMedia: {
		github: "https://github.com/AlexSKorn",
		email: "alexkorn1122@gmail.com",
		linkedin: "https://www.linkedin.com/in/alex-korn-97510a11b/",
	},

	technologies: [
		{ name: "TypeScript", category: "Languages" },
		{ name: "Go", category: "Languages" },
		{ name: "Python", category: "Languages" },

		{ name: "React", category: "Frameworks" },
		{ name: "Next.js", category: "Frameworks" },
		{ name: "Node.js", category: "Frameworks" },
		{ name: "Tailwind CSS", category: "Frameworks" },
		{ name: "Django", category: "Frameworks" },

		{ name: "PostgreSQL", category: "Databases & Caching" },
		{ name: "MongoDB", category: "Databases & Caching" },
		{ name: "Cassandra", category: "Databases & Caching" },
		{ name: "Redis", category: "Databases & Caching" },
		{ name: "Pinecone", category: "Databases & Caching" },
		{ name: "Snowflake", category: "Databases & Caching" },

		{ name: "LangGraph", category: "Artificial Intelligence" },
		{ name: "Amazon Bedrock", category: "Artificial Intelligence" },
		{ name: "Hugging Face", category: "Artificial Intelligence" },

		{ name: "AWS", category: "Cloud & Infrastructure" },
		{ name: "Azure", category: "Cloud & Infrastructure" },
		{ name: "Docker", category: "Cloud & Infrastructure" },
		{ name: "Kubernetes", category: "Cloud & Infrastructure" },
		{ name: "Terraform", category: "Cloud & Infrastructure" },
		{ name: "Kafka", category: "Cloud & Infrastructure" },
		{ name: "Temporal", category: "Cloud & Infrastructure" },

		{ name: "Grafana", category: "Monitoring & CI/CD" },
		{ name: "Datadog", category: "Monitoring & CI/CD" },
		{ name: "Jenkins", category: "Monitoring & CI/CD" },
		{ name: "Argo CD", category: "Monitoring & CI/CD" },
		{ name: "OpenTelemetry", category: "Monitoring & CI/CD" },
		{ name: "GitHub Actions", category: "Monitoring & CI/CD" },
	] satisfies ITechnology[],
};
