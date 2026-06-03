import * as Icons from 'lucide-react';

interface IconProps {
  name: string;
  className?: string;
}

export function DynamicIcon({ name, className }: IconProps) {
  // Mapping seed data text strings safely to Lucide Component nodes
  const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
    ReactIcon: Icons.Atom,
    Cpu: Icons.Cpu,
    Sparkles: Icons.Sparkles,
    Database: Icons.Database,
  };

  const IconComponent = iconMap[name] || Icons.BookOpen;
  return <IconComponent className={className} />;
}