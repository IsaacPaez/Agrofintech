// types.ts - Tipos comunes para especializaciones de verticales
export interface BaseVerticalSpecialization {
  verticalId: string;
  businessId: string;
  pricePerUnit: number; // Precio por litro, kilo, etc.
}

// Lechería - Registros de producción de leche
export interface MilkRecord {
  id: string;
  livestock_id: string;
  vertical_id: string;
  date: string;
  liters: number;
  quality?: 'excelente' | 'buena' | 'regular';
  notes?: string;
  created_at: string;
}

export interface DairyMetrics {
  totalProduction: number;
  averageDaily: number;
  lastRecord: number;
  recordsCount: number;
  bestDay: number;
  trend: 'up' | 'down' | 'stable';
  averageProductionPerCow: number;
  totalRevenue: number;
  averageLitersPerDay: number;
  productiveCows: number;
  lastProductionDate: string;
  topProducers?: Array<{
    cow_id: string;
    cow_tag: string;
    cow_name: string;
    total_liters: number;
  }>;
  qualityDistribution?: {
    excellent: number;
    good: number;
    regular: number;
    poor: number;
  };
}

// Ceba - Registros de peso
export interface WeightRecord {
  id: string;
  business_id: string;
  cow_id: string;
  date: string;
  weight_kg: number;
  notes?: string;
  created_at: string;
}

export interface FatteningMetrics {
  totalAnimals: number;
  averageWeight: number;
  totalWeightGain: number;
  averageWeightGain: number;
  totalValue: number;
  averageValuePerKg: number;
  topGainers: Array<{
    cow_id: string;
    cow_tag: string;
    cow_name: string;
    weight_gain: number;
    gain_percentage: number;
  }>;
  weightDistribution: {
    light: number; // < 300kg
    medium: number; // 300-500kg
    heavy: number; // > 500kg
  };
}

// Cría - Eventos de nacimiento
export interface BirthEvent {
  id: string;
  business_id: string;
  cow_id: string; // La madre
  calf_id?: string; // El ternero
  birth_date: string;
  birth_weight?: number;
  notes?: string;
  created_at: string;
}

export interface BreedingMetrics {
  totalBirths: number;
  birthRate: number; // Porcentaje de vacas que han parido
  averageBirthWeight: number;
  calvingInterval: number; // Días promedio entre partos
  maternalEfficiency: number;
  recentBirths: BirthEvent[];
  topMothers: Array<{
    cow_id: string;
    cow_tag: string;
    cow_name: string;
    birth_count: number;
    average_birth_weight: number;
  }>;
  monthlyBirths: Array<{
    month: string;
    count: number;
  }>;
}

// Embriones - Eventos de embriones
export interface EmbryoEvent {
  id: string;
  business_id: string;
  cow_id: string;
  event_type: string; // 'implantation', 'collection', 'transfer', etc.
  event_date: string;
  embryo_grade?: string;
  notes?: string;
  created_at: string;
}

export interface EmbryoMetrics {
  totalEvents: number;
  successRate: number;
  gradeDistribution: {
    grade_a: number;
    grade_b: number;
    grade_c: number;
    grade_d: number;
  };
  eventTypeDistribution: {
    collection: number;
    transfer: number;
    implantation: number;
    other: number;
  };
  recentEvents: EmbryoEvent[];
  topDonors: Array<{
    cow_id: string;
    cow_tag: string;
    cow_name: string;
    event_count: number;
    success_rate: number;
  }>;
  monthlyActivity: Array<{
    month: string;
    events: number;
    success_rate: number;
  }>;
}

// Interfaces para componentes
export interface VerticalSpecializationProps {
  verticalId: string;
  businessId: string;
  verticalType: 'dairy' | 'fattening' | 'breeding' | 'embryo';
  pricePerUnit?: number;
  onPriceUpdate?: (newPrice: number) => void;
}

export interface DairySpecializationProps {
  livestockId: string;
  verticalId: string;
  onMetricsUpdate?: (metrics: DairyMetrics) => void;
}

export interface ChartDataPoint {
  date: string;
  value: number;
  label?: string;
}

export interface MetricsCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  trend?: 'up' | 'down' | 'stable';
  trendValue?: number;
  icon?: React.ReactNode;
  color?: 'blue' | 'green' | 'yellow' | 'red' | 'purple' | 'orange';
}
