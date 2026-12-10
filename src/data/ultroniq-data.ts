import type {
  CoreBusinessArea,
  DetailedServiceSection,
  HomepageServiceItem,
  NavItem,
  ProductData,
  SolutionItem,
} from "@/types/ultroniq";

export const COMPANY_INFO = {
  name: "Ultroniq IT Solution",
  shortName: "Ultroniq",
  legalName: "Ultroniq IT Solution",
  businessType: "Enterprise IT Technology Lifecycle Partner",
  positioning:
    "The technology lifecycle partner for enterprises, PSUs, and government bodies worldwide.",
  description:
    "End-to-end IT consultation, custom hardware, and security.",
  heroHeadlineLine1: "We take the headache.",
  heroHeadlineLine2: "You take hold of your business.",
  heroSubheadline:
    "Your technology lifecycle partner for enterprise IT consultation, customized hardware and security solutions.",
  email: "support@ultroniqitsol.com",
  siteUrl: "https://www.ultroniqitsol.com",
  targetSectors: [
    "Large Enterprises",
    "Public Sector Undertakings (PSUs)",
    "Government Organizations",
    "Infrastructure-Driven Businesses",
  ],
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  {
    label: "Solutions",
    href: "/solutions",
    children: [
      {
        label: "Physical & Tactical Defense",
        href: "/solutions#physical-tactical-defense",
        description:
          "Surveillance and tactical security infrastructure for high-security environments.",
      },
      {
        label: "Security Architecture",
        href: "/solutions#security-architecture",
        description:
          "Enterprise cybersecurity frameworks, defense-in-depth, and network hardening.",
      },
      {
        label: "Networking Solutions",
        href: "/solutions#networking-solutions",
        description:
          "Scalable routing, switching, and resilient enterprise connectivity architectures.",
      },
      {
        label: "Server & Storage",
        href: "/solutions#server-storage",
        description:
          "Enterprise compute servers, high-performance configurations, and resilient storage.",
      },
      {
        label: "Software Solutions",
        href: "/solutions#software-solutions",
        description:
          "Custom enterprise software, API-led integrations, databases, and analytics.",
      },
    ],
  },
  {
    label: "Services",
    href: "/services",
    children: [
      {
        label: "Managed Infrastructure & ITSM",
        href: "/services#managed-infrastructure-itsm",
        description:
          "NOC/SOC operations, ITSM/ITAM/ITOM governance, and agentic AI automation.",
      },
      {
        label: "Global Field Engineering L1/L2/L3",
        href: "/services#global-field-engineering",
        description:
          "On-demand certified field engineering dispatches, IMAC, and incident resolution.",
      },
      {
        label: "Enterprise Internet Solutions",
        href: "/services#enterprise-internet-solutions",
        description:
          "Dedicated leased lines, P2P links, SD-WAN failover, and multi-carrier interconnects.",
      },
      {
        label: "Staff Augmentation & HRM Consulting",
        href: "/services#staff-augmentation-hrm",
        description:
          "Technical talent sourcing, RPO execution, and organizational HRM consulting.",
      },
    ],
  },
  {
    label: "Products",
    href: "/products",
    children: [
      {
        label: "Vextra AI-ERP",
        href: "/products#vextra-ai-erp",
        description:
          "AI-layer integrated ERP suite mapped to enterprise workflows and compliance.",
      },
      {
        label: "Assembled HPC Solutions",
        href: "/products#assembled-hpc-solutions",
        description:
          "Custom-configured workstations, desktops, servers, and HPC systems.",
      },
    ],
  },
  { label: "Contact Us", href: "/contact" },
];

export const CORE_BUSINESS_AREAS: CoreBusinessArea[] = [
  {
    id: "consultation",
    title: "IT Consultation",
    summary:
      "Strategic technology advisory that helps enterprises, PSUs, and government bodies evaluate existing infrastructure and plan high-confidence IT investments.",
    highlights: [
      "Assess current infrastructure readiness and operational bottlenecks",
      "Identify suitable architectures aligned to organizational workflows",
      "Build phased modernization and technology lifecycle roadmaps",
      "Support informed capital and operational IT investment decisions",
    ],
    href: "/about#it-consultation",
    iconName: "Compass",
  },
  {
    id: "hardware",
    title: "Custom Hardware",
    summary:
      "Purpose-built enterprise compute and hardware deployments engineered around real workload profiles rather than generic off-the-shelf specifications.",
    highlights: [
      "Enterprise-grade servers and resilient storage configurations",
      "High-performance computing (HPC) clusters and engineering rigs",
      "Tailored enterprise workstations and operational desktops",
      "Lifecycle deployment aligned to institutional reliability requirements",
    ],
    href: "/products#assembled-hpc-solutions",
    iconName: "Cpu",
  },
  {
    id: "security",
    title: "Security",
    summary:
      "Security-first systems engineering spanning physical defense, network hardening, and enterprise security architecture to safeguard critical assets.",
    highlights: [
      "Defense-in-depth enterprise security architecture design",
      "Infrastructure protection across hybrid and on-premise estates",
      "Network security segmentation and continuous vigilance",
      "Security consultation mapped to institutional governance standards",
    ],
    href: "/solutions#security-architecture",
    iconName: "ShieldCheck",
  },
];

export const SOLUTIONS_DATA: SolutionItem[] = [
  {
    id: "physical-tactical-defense",
    slug: "physical-tactical-defense",
    title: "Physical & Tactical Defense",
    shortDescription:
      "Specialized physical security, surveillance, and tactical infrastructure engineered for sensitive and high-security environments.",
    covers: [
      "Integrated perimeter surveillance and intelligent monitoring architectures",
      "Tactical site security infrastructure for mission-critical facilities",
      "Access control systems and command-center hardware integration",
      "Resilient field-ready deployments for public sector and enterprise campuses",
    ],
    businessRelevance:
      "Protects critical physical facilities, restricted zones, and operational personnel across enterprises, PSUs, and government institutions where uninterrupted situational awareness is essential.",
    applications: [
      "Government and PSU facility perimeter protection",
      "Enterprise campus and data center physical access control",
      "Centralized surveillance and tactical monitoring command rooms",
    ],
    iconName: "Radar",
  },
  {
    id: "security-architecture",
    slug: "security-architecture",
    title: "Security Architecture",
    shortDescription:
      "Defense-in-depth cybersecurity frameworks and network hardening designed to protect digital infrastructure and sensitive institutional data.",
    covers: [
      "Enterprise security architecture assessment and blueprint design",
      "Network hardening, micro-segmentation, and perimeter controls",
      "Identity, endpoint, and infrastructure protection layers",
      "Governance and risk-aligned security posture planning",
    ],
    businessRelevance:
      "Reduces systemic exposure across complex enterprise estates by embedding security controls directly into core infrastructure rather than layering disconnected tools afterward.",
    applications: [
      "Zero-trust and segmented enterprise network architectures",
      "Critical infrastructure and government workload protection",
      "Continuous threat visibility integrated with SOC workflows",
    ],
    iconName: "Lock",
  },
  {
    id: "networking-solutions",
    slug: "networking-solutions",
    title: "Networking Solutions",
    shortDescription:
      "Scalable routing, switching, and resilient connectivity fabrics built to sustain high-availability enterprise operations across distributed sites.",
    covers: [
      "Core, distribution, and campus switching infrastructures",
      "Enterprise routing, WAN aggregation, and multi-branch connectivity",
      "Structured network topology design and fault-tolerant uplinks",
      "High-throughput datacenter interconnectivity",
    ],
    businessRelevance:
      "Eliminates connectivity bottlenecks and single points of failure so multi-location organizations can run real-time applications, ERP workloads, and distributed operations reliably.",
    applications: [
      "Multi-branch enterprise campus and regional office networking",
      "High-availability datacenter core and spine-leaf fabrics",
      "Redundant WAN connectivity for distributed public sector units",
    ],
    iconName: "Network",
  },
  {
    id: "server-storage",
    slug: "server-storage",
    title: "Server & Storage",
    shortDescription:
      "Custom enterprise servers, high-performance computing setups, and resilient storage systems engineered for mission-critical workloads.",
    covers: [
      "Enterprise rack, tower, and high-density compute server deployments",
      "High-performance computing (HPC) nodes and specialized workstations",
      "Resilient enterprise storage pools and secure database hosting",
      "Virtualization-ready compute fabrics and capacity planning",
    ],
    businessRelevance:
      "Aligns compute, memory, and storage throughput directly with business workloads—preventing costly over-provisioning while ensuring dependable performance for critical databases and simulations.",
    applications: [
      "On-premise enterprise ERP and secure transaction databases",
      "Engineering simulations, analytics, and high-load rendering",
      "Private cloud virtualization and PSU datacenter consolidation",
    ],
    iconName: "Server",
  },
  {
    id: "software-solutions",
    slug: "software-solutions",
    title: "Software Solutions",
    shortDescription:
      "Custom-fit enterprise software platforms, API-led integrations, database engineering, and operational analytics mapped to real workflows.",
    covers: [
      "Custom enterprise application architecture and workflow platforms",
      "API-led integration across legacy systems and modern suites",
      "Database engineering, operational analytics, and reporting layers",
      "Process-mapped enterprise platforms including Vextra AI-ERP",
    ],
    businessRelevance:
      "Bridges fragmented operational silos by aligning software systems directly with established institutional workflows instead of forcing rigid off-the-shelf workarounds.",
    applications: [
      "Cross-department ERP and operational workflow unification",
      "Legacy-to-modern API integration and data synchronization",
      "Executive analytics and compliance reporting dashboards",
    ],
    iconName: "Code2",
  },
];

export const HOMEPAGE_SERVICES: HomepageServiceItem[] = [
  {
    id: "global-field-engineering",
    title: "Global Field Engineering",
    description:
      "Vetted L1, L2, and L3 field engineering dispatches, IMAC execution, and hands-on site support across distributed locations.",
    href: "/services#global-field-engineering",
    iconName: "Wrench",
  },
  {
    id: "noc-soc-operations",
    title: "NOC/SOC Operations",
    description:
      "Continuous network and security operations center monitoring for real-time infrastructure visibility and incident response.",
    href: "/services#managed-infrastructure-itsm",
    iconName: "Activity",
  },
  {
    id: "infrastructure-management",
    title: "Infrastructure Management",
    description:
      "End-to-end administration of servers, storage, networks, and virtualization layers to keep core systems dependable.",
    href: "/services#managed-infrastructure-itsm",
    iconName: "Layers",
  },
  {
    id: "agentic-ai-automation",
    title: "Agentic AI Automation",
    description:
      "Intelligent autonomous automation workflows that streamline multi-system diagnostics and repetitive operational tasks.",
    href: "/services#managed-infrastructure-itsm",
    iconName: "Bot",
  },
  {
    id: "managed-itsm-itam-itom",
    title: "Managed ITSM/ITAM/ITOM",
    description:
      "Structured IT service, asset, and operations management frameworks for full lifecycle governance and traceability.",
    href: "/services#managed-infrastructure-itsm",
    iconName: "Workflow",
  },
  {
    id: "helpdesk-augmentation",
    title: "Helpdesk & Augmentation",
    description:
      "Responsive multi-tier technical helpdesk operations paired with embedded engineering capacity for enterprise teams.",
    href: "/services#staff-augmentation-hrm",
    iconName: "Headphones",
  },
  {
    id: "enterprise-internet-solutions",
    title: "Enterprise Internet Solutions",
    description:
      "Dedicated leased lines, P2P links, SD-WAN failover routing, and carrier-neutral interconnects for uninterrupted access.",
    href: "/services#enterprise-internet-solutions",
    iconName: "Globe",
  },
  {
    id: "staff-augmentation-hrm",
    title: "Staff Augmentation & HRM Consulting",
    description:
      "End-to-end technical staffing, RPO execution, and organizational HRM advisory for scalable workforce capability.",
    href: "/services#staff-augmentation-hrm",
    iconName: "Users",
  },
];

export const DETAILED_SERVICES: DetailedServiceSection[] = [
  {
    id: "managed-infrastructure-itsm",
    slug: "managed-infrastructure-itsm",
    title: "Managed Infrastructure & ITSM",
    subtitle: "Operations, Governance & Continuous Vigilance",
    overview:
      "Ultroniq manages day-to-day enterprise infrastructure operations so internal IT leadership can focus on strategic transformation. Combining NOC/SOC monitoring, IT Service, Asset, and Operations Management (ITSM/ITAM/ITOM), and Agentic AI Automation, we absorb operational complexity across hybrid environments.",
    capabilities: [
      {
        title: "NOC / SOC Operations",
        description:
          "Continuous monitoring across network health, system telemetry, and security events for timely incident triage and escalation.",
      },
      {
        title: "Managed ITSM / ITAM / ITOM",
        description:
          "Unified ticketing, asset lifecycle tracking, change governance, and operational health management across enterprise estates.",
      },
      {
        title: "Infrastructure Management",
        description:
          "Proactive administration, patching, capacity oversight, and maintenance for servers, storage fabrics, and enterprise networks.",
      },
      {
        title: "Agentic AI Automation",
        description:
          "Structured automation workflows leveraging intelligent agent frameworks to assist diagnostics, routine remediation, and service workflows.",
      },
    ],
    scopeSummary:
      "Designed for enterprises, PSUs, and public-sector IT teams seeking disciplined operational governance without expanding internal overhead.",
  },
  {
    id: "global-field-engineering",
    slug: "global-field-engineering",
    title: "Global Field Engineering L1/L2/L3",
    subtitle: "On-Site Technical Execution Across Distributed Locations",
    overview:
      "Our Global Field Engineering practice provides vetted, multi-tier engineering support wherever your physical infrastructure resides—covering routine smart-hands tasks, specialist hardware swaps, complex incident command, and structured site rollouts.",
    capabilities: [
      {
        title: "L1 Technical Dispatch",
        description:
          "Remote smart-hands assistance, initial hardware checks, device reboots, basic cabling verification, and first-line ticket triage.",
      },
      {
        title: "L2 Specialist Support",
        description:
          "Component and hardware replacements, network node diagnostics, server rack mounting, and structured handover documentation.",
      },
      {
        title: "L3 Senior Engineering",
        description:
          "Complex infrastructure deployments, major incident coordination, vendor escalation management, and root-cause analysis.",
      },
      {
        title: "IMAC Services",
        description:
          "Coordinated execution of Installations, Moves, Adds, and Changes across branch offices, campuses, and datacenter facilities.",
      },
    ],
    scopeSummary:
      "Structured dispatch workflows covering single-site upgrades and multi-region infrastructure deployments.",
  },
  {
    id: "enterprise-internet-solutions",
    slug: "enterprise-internet-solutions",
    title: "Enterprise Internet Solutions",
    subtitle: "Resilient Connectivity & Carrier-Neutral Architecture",
    overview:
      "Mission-critical operations depend on predictable, fault-tolerant connectivity. Ultroniq designs, provisions, and oversees enterprise internet architectures built to eliminate single points of failure across corporate offices and datacenters.",
    capabilities: [
      {
        title: "Dedicated Internet Leased Lines (ILL)",
        description:
          "Symmetric, dedicated enterprise bandwidth provisioned for consistent throughput across critical business operations.",
      },
      {
        title: "Point-to-Point (P2P) Connections",
        description:
          "Private, dedicated high-capacity links connecting regional offices, operational hubs, and core datacenters.",
      },
      {
        title: "Failover Routing & SD-WAN",
        description:
          "Automated traffic steering across primary and secondary uplinks including LTE or broadband backups during circuit disruptions.",
      },
      {
        title: "Carrier-Neutral Interconnects",
        description:
          "Multi-ISP redundancy and cross-connect topologies engineered to mitigate single-carrier outages.",
      },
    ],
    scopeSummary:
      "Engineered for high-availability enterprises, branch networks, and institutional sites requiring resilient WAN continuity.",
  },
  {
    id: "staff-augmentation-hrm",
    slug: "staff-augmentation-hrm",
    title: "Staff Augmentation & HRM Consulting",
    subtitle: "Technical Workforce Scaling & Organizational Advisory",
    overview:
      "Technology initiatives succeed when backed by the right operational talent. Ultroniq delivers structured staff augmentation, recruitment process outsourcing, and HRM consulting to help organizations scale technical capacity efficiently.",
    capabilities: [
      {
        title: "Recruitment & End-to-End Staffing",
        description:
          "Full-lifecycle talent sourcing for permanent roles, project-based contractual dispatches, and specialized technical pipelines.",
      },
      {
        title: "Recruitment Process Outsourcing (RPO)",
        description:
          "Structured high-volume recruitment execution designed to streamline hiring workflows and improve candidate alignment.",
      },
      {
        title: "Helpdesk & Technical Augmentation",
        description:
          "Embedded L1/L2 helpdesk specialists and infrastructure engineers integrating directly into your IT operating model.",
      },
      {
        title: "HRM Consulting & Restructuring",
        description:
          "Advisory covering organizational restructuring, HR policy refinement, compensation benchmarking, and workforce analytics.",
      },
    ],
    scopeSummary:
      "Flexible engagement models tailored to enterprise project timelines, PSU staffing frameworks, and long-term capability building.",
  },
];

export const VEXTRA_PRODUCT: ProductData = {
  id: "vextra-ai-erp",
  slug: "vextra-ai-erp",
  name: "Vextra AI-ERP",
  category: "AI-Layer Integrated Enterprise Suite",
  tagline:
    "A customizable enterprise resource planning platform engineered around your mapped business processes—not rigid off-the-shelf templates.",
  overview:
    "Vextra AI-ERP unifies core institutional functions into a single, cohesive interface enhanced with an integrated AI semantic layer. Deployed following thorough process consulting, Vextra adapts to enterprise, PSU, and government workflows to streamline operations, governance, and resource visibility.",
  highlights: [
    {
      title: "Operations",
      description:
        "Centralized operational tracking, task orchestration, and multi-department coordination in real time.",
    },
    {
      title: "Workforce",
      description:
        "Unified workforce scheduling, allocation visibility, and operational accountability across teams.",
    },
    {
      title: "Finance",
      description:
        "Integrated financial workflows, billing oversight, cost center tracking, and structured resource optimization.",
    },
    {
      title: "HR",
      description:
        "End-to-end human resource administration covering personnel records, lifecycle workflows, and policy alignment.",
    },
    {
      title: "Supply Chain",
      description:
        "Procurement visibility, vendor coordination, and inventory tracking mapped to enterprise controls.",
    },
    {
      title: "Compliance",
      description:
        "Governance, risk, and compliance (GRC) controls with auditable workflow trails for regulated institutions.",
    },
    {
      title: "Analytics",
      description:
        "AI-assisted analytics and semantic reporting layers for actionable operational and financial insights.",
    },
    {
      title: "Customized Workflows",
      description:
        "Modular architecture configured after process consulting so the platform mirrors your exact approvals and rules.",
    },
  ],
  ctaLabel: "Request a Vextra Consultation",
};

export const HPC_PRODUCT: ProductData = {
  id: "assembled-hpc-solutions",
  slug: "assembled-hpc-solutions",
  name: "Assembled HPC Solutions",
  category: "Custom Enterprise Hardware & Compute Systems",
  tagline:
    "Precision-assembled workstations, desktops, servers, and high-performance computing systems configured for demanding workloads.",
  overview:
    "Generic hardware often creates bottlenecks or unnecessary cost. Ultroniq designs, assembles, validates, and delivers custom compute platforms tailored to specific institutional workloads—from engineering simulations and analytics rendering to secure enterprise database hosting.",
  highlights: [
    {
      title: "High-Performance Computing (HPC)",
      description:
        "Custom-configured compute architectures engineered for parallel processing, video analytics rendering, and engineering simulations.",
    },
    {
      title: "Enterprise Servers",
      description:
        "Purpose-built rack and datacenter server configurations designed for secure transaction databases and virtualization fabrics.",
    },
    {
      title: "Precision Workstations",
      description:
        "High-throughput desktop workstations balanced for CAD, modeling, software engineering, and data-intensive departmental roles.",
    },
    {
      title: "Enterprise Desktops",
      description:
        "Standardized, reliable corporate desktop fleets configured for manageability, security compliance, and lifecycle longevity.",
    },
  ],
  ctaLabel: "Discuss Hardware Specifications",
};

export const WHY_ULTRONIQ_PILLARS = [
  {
    title: "Single Lifecycle Accountability",
    description:
      "From initial technology assessment and custom hardware provisioning to 24/7 managed operations, one accountable partner oversees the entire lifecycle.",
  },
  {
    title: "Process-First Architecture",
    description:
      "Whether deploying Vextra AI-ERP or designing network topologies, we map solutions to your operational reality rather than forcing generic templates.",
  },
  {
    title: "Security Embedded by Design",
    description:
      "Physical defense, network hardening, and enterprise security architecture are integrated from day one to protect institutional assets.",
  },
  {
    title: "Built for Complex Institutions",
    description:
      "Structured workflows, auditable governance, and resilient infrastructure tailored for large enterprises, PSUs, and government bodies.",
  },
];

export const INTERESTED_SERVICE_OPTIONS = [
  "IT Consultation & Technology Roadmap",
  "Vextra AI-ERP",
  "Assembled HPC & Custom Hardware",
  "Physical & Tactical Defense",
  "Security Architecture & NOC/SOC",
  "Networking & Enterprise Internet Solutions",
  "Managed Infrastructure & ITSM/ITAM/ITOM",
  "Global Field Engineering (L1/L2/L3)",
  "Staff Augmentation & HRM Consulting",
  "General Enterprise Enquiry",
] as const;
