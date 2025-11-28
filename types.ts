export interface SectionProps {
  id: string;
}

export interface MetricCardProps {
  label: string;
  value: string;
  subtext?: string;
  trend?: 'up' | 'down' | 'neutral';
}

export interface TimelineItemProps {
  year: string;
  title: string;
  description: string;
}
