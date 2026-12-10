import {
  Activity,
  Bot,
  Code2,
  Compass,
  Cpu,
  Globe,
  Headphones,
  Layers,
  Lock,
  Network,
  Radar,
  Server,
  ShieldCheck,
  Users,
  Workflow,
  Wrench,
} from "lucide-react";

const ICON_MAP = {
  Compass,
  Cpu,
  ShieldCheck,
  Radar,
  Lock,
  Network,
  Server,
  Code2,
  Wrench,
  Activity,
  Layers,
  Bot,
  Workflow,
  Headphones,
  Globe,
  Users,
} as const;

export type IconKey = keyof typeof ICON_MAP;

interface IconMapperProps {
  name: IconKey;
  className?: string;
}

export function IconMapper({ name, className }: IconMapperProps) {
  const Icon = ICON_MAP[name];
  return <Icon className={className} aria-hidden="true" />;
}
