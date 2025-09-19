// types.ts - Tipos comunes para el sistema livestock
export interface LivestockCow {
  id: string;
  business_id: string;
  vertical_id?: string; // Mantenemos para compatibilidad
  vertical_ids?: string[]; // Nuevo campo array
  tag: string;
  name: string;
  breed: string;
  birth_date: string | null;
  status: 'active' | 'inactive' | 'sold' | 'deceased' | 'pregnant';
  acquisition_type?: 'purchase' | 'birth' | 'donation' | 'transfer';
  acquisition_date?: string;
  purchase_price?: number;
  seller_name?: string;
  father_id?: string;
  mother_id?: string;
  notes?: string;
  precio?: number; // Campo legacy de compatibilidad
  created_at: string;
  updated_at: string;
}

export interface LivestockBirthEvent {
  id: string;
  business_id: string;
  calf_id: string;
  dam_id?: string; // madre
  sire_id?: string; // padre
  birth_date: string;
  birth_weight?: number;
  notes?: string;
  created_at: string;
}

export interface LivestockExpense {
  id: string;
  business_id: string;
  vertical_id: string;
  cow_id?: string;
  expense_type: 'purchase' | 'feed' | 'veterinary' | 'maintenance' | 'other';
  amount: number;
  description?: string;
  date: string;
  supplier_name?: string;
  notes?: string;
  created_at: string;
  updated_at: string;
}

export interface GenealogyNode {
  id: string;
  tag: string;
  name: string;
  breed: string;
  birth_date: string;
  father?: GenealogyNode;
  mother?: GenealogyNode;
  children?: GenealogyNode[];
}

export interface LivestockStats {
  totalCows: number;
  activeCows: number;
  pregnantCows: number;
  youngStock: number; // menores de 2 años
  avgAge: number;
  totalValue: number;
  monthlyExpenses: number;
}

export interface LivestockFilterOptions {
  status?: 'all' | 'active' | 'inactive' | 'pregnant' | 'sold' | 'deceased';
  breed?: string;
  ageRange?: {
    min: number;
    max: number;
  };
  acquisitionType?: 'all' | 'purchase' | 'birth' | 'donation' | 'transfer';
  sortBy?: 'tag' | 'name' | 'age' | 'acquisition_date' | 'created_at';
  sortOrder?: 'asc' | 'desc';
}

// Props para componentes comunes
export interface LivestockTableProps {
  businessId: string;
  verticalId?: string; // Opcional
  refreshTrigger: number;
  onRefresh: () => void;
  filters?: LivestockFilterOptions;
  showActions?: boolean;
  columns?: string[]; // columnas específicas a mostrar
}

export interface LivestockFormProps {
  businessId: string;
  verticalId?: string; // Opcional
  cow?: LivestockCow; // para edición
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (cow: LivestockCow) => void;
}

export interface LivestockDetailProps {
  cowId: string;
  businessId: string;
  isOpen: boolean;
  onClose: () => void;
}

export interface VerticalInfo {
  id: string;
  name: string;
  type?: string;
}
