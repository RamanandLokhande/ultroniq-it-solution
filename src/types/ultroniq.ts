export interface NavChildItem {
  label: string;
  href: string;
  description: string;
}

export interface NavItem {
  label: string;
  href: string;
  children?: NavChildItem[];
}

export interface CoreBusinessArea {
  id: string;
  title: string;
  summary: string;
  highlights: string[];
  href: string;
  iconName: "Compass" | "Cpu" | "ShieldCheck";
}

export interface SolutionItem {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  covers: string[];
  businessRelevance: string;
  applications: string[];
  iconName: "Radar" | "Lock" | "Network" | "Server" | "Code2";
}

export interface HomepageServiceItem {
  id: string;
  title: string;
  description: string;
  href: string;
  iconName:
    | "Wrench"
    | "Activity"
    | "Layers"
    | "Bot"
    | "Workflow"
    | "Headphones"
    | "Globe"
    | "Users";
}

export interface DetailedServiceSection {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  overview: string;
  capabilities: {
    title: string;
    description: string;
  }[];
  scopeSummary: string;
}

export interface ProductCapability {
  title: string;
  description: string;
}

export interface ProductData {
  id: string;
  slug: string;
  name: string;
  category: string;
  tagline: string;
  overview: string;
  highlights: ProductCapability[];
  ctaLabel: string;
}
