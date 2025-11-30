export interface DashboardComponentProps {
  data?: any;
  className?: string;
  title?: string;
}

export interface CompositeComponent {
  render(): React.ReactNode;
  add?(component: CompositeComponent): void;
  remove?(component: CompositeComponent): void;
  getChildren?(): CompositeComponent[];
}

export interface GraphData {
  labels: string[];
  values: number[];
  colors?: string[];
}

export interface VarianceData {
  current: number;
  previous: number;
  percentage: number;
  trend: 'up' | 'down' | 'neutral';
}