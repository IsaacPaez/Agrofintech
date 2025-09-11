// index.ts - Exportaciones principales del sistema livestock
export { default as LivestockDashboard } from './LivestockDashboard';
export { default as LivestockStatsComponent } from './components/LivestockStats';
export { default as LivestockTable } from './components/LivestockTable';
export { default as LivestockForm } from './components/LivestockForm';
export { default as LivestockDetail } from './components/LivestockDetail';

// Hooks
export { useLivestockData } from './hooks/useLivestockData';
export { useGenealogy } from './hooks/useGenealogy';

// Types
export type {
  LivestockCow,
  LivestockBirthEvent,
  LivestockExpense,
  GenealogyNode,
  LivestockStats,
  LivestockFilterOptions,
  LivestockTableProps,
  LivestockFormProps,
  LivestockDetailProps
} from './types';

// Utils
export {
  calculateAge,
  formatCurrency,
  formatDate,
  parseFormattedNumber,
  getStatusBadgeVariant,
  getStatusLabel,
  getAcquisitionTypeLabel,
  validateCowData,
  filterCows,
  sortCows,
  generateCowTag,
  exportCowsToCSV,
  downloadCSV
} from './utils';
