// utils.ts - Utilidades para el sistema livestock
import { LivestockCow } from './types';

export const calculateAge = (birthDate: string | null): string => {
  // Verificar si tenemos una fecha de nacimiento válida
  if (!birthDate || birthDate.trim() === '') {
    return 'Sin fecha';
  }

  try {
    const birth = new Date(birthDate);
    
    // Verificar si la fecha es válida
    if (isNaN(birth.getTime())) {
      return 'Fecha inválida';
    }

    // Usar la zona horaria de Colombia (UTC-5)
    const now = new Date();
    const colombiaOffset = -5 * 60; // Colombia UTC-5 en minutos
    const localOffset = now.getTimezoneOffset();
    const colombiaTime = new Date(now.getTime() + (localOffset + colombiaOffset) * 60000);
    
    let years = colombiaTime.getFullYear() - birth.getFullYear();
    let months = colombiaTime.getMonth() - birth.getMonth();
    let days = colombiaTime.getDate() - birth.getDate();
    
    // Ajustar si el día actual es menor que el día de nacimiento
    if (days < 0) {
      months--;
      const lastMonth = new Date(colombiaTime.getFullYear(), colombiaTime.getMonth(), 0);
      days += lastMonth.getDate();
    }
    
    // Ajustar si el mes actual es menor que el mes de nacimiento
    if (months < 0) {
      years--;
      months += 12;
    }
    
    // Formatear la salida
    if (years > 0) {
      if (months > 0) {
        return `${years} año${years !== 1 ? 's' : ''} ${months} mes${months !== 1 ? 'es' : ''}`;
      } else {
        return `${years} año${years !== 1 ? 's' : ''}`;
      }
    } else if (months > 0) {
      return `${months} mes${months !== 1 ? 'es' : ''}`;
    } else {
      return `${days} día${days !== 1 ? 's' : ''}`;
    }
  } catch (error) {
    console.error('Error calculando edad:', error);
    return 'Error en fecha';
  }
};

export const formatCurrency = (amount: number, currency: string = 'COP'): string => {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(amount);
};

export const formatDate = (dateString: string | null): string => {
  // Verificar si tenemos una fecha válida
  if (!dateString || dateString.trim() === '') {
    return 'Sin fecha';
  }

  try {
    const date = new Date(dateString);
    
    // Verificar si la fecha es válida
    if (isNaN(date.getTime())) {
      return 'Fecha inválida';
    }

    return new Intl.DateTimeFormat('es-CO', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    }).format(date);
  } catch (error) {
    console.error('Error formateando fecha:', error);
    return 'Error en fecha';
  }
};

export const parseFormattedNumber = (formattedString: string): number => {
  const cleanString = formattedString.replace(/[^\d.-]/g, '');
  return parseFloat(cleanString) || 0;
};

export const getStatusBadgeVariant = (status: string) => {
  switch (status) {
    case 'active':
      return 'default';
    case 'pregnant':
      return 'secondary';
    case 'inactive':
      return 'outline';
    case 'sold':
      return 'destructive';
    case 'deceased':
      return 'destructive';
    default:
      return 'outline';
  }
};

export const getStatusLabel = (status: string): string => {
  const labels: Record<string, string> = {
    active: 'Activo',
    pregnant: 'Preñada',
    inactive: 'Inactivo',
    sold: 'Vendido',
    deceased: 'Fallecido'
  };
  return labels[status] || status;
};

export const getAcquisitionTypeLabel = (type: string): string => {
  const labels: Record<string, string> = {
    purchase: 'Compra',
    birth: 'Nacimiento',
    donation: 'Donación',
    transfer: 'Transferencia'
  };
  return labels[type] || type;
};

export const validateCowData = (cow: Partial<LivestockCow>): string[] => {
  const errors: string[] = [];

  if (!cow.tag?.trim()) {
    errors.push('La etiqueta es obligatoria');
  }

  if (!cow.name?.trim()) {
    errors.push('El nombre es obligatorio');
  }

  if (!cow.breed?.trim()) {
    errors.push('La raza es obligatoria');
  }

  if (!cow.birth_date) {
    errors.push('La fecha de nacimiento es obligatoria');
  } else {
    const birthDate = new Date(cow.birth_date);
    const now = new Date();
    if (birthDate > now) {
      errors.push('La fecha de nacimiento no puede ser futura');
    }
  }

  if (cow.purchase_price && cow.purchase_price < 0) {
    errors.push('El precio de compra no puede ser negativo');
  }

  return errors;
};

export const filterCows = (cows: LivestockCow[], searchTerm: string): LivestockCow[] => {
  if (!searchTerm.trim()) return cows;
  
  const term = searchTerm.toLowerCase();
  return cows.filter(cow =>
    cow.tag.toLowerCase().includes(term) ||
    cow.name.toLowerCase().includes(term) ||
    cow.breed.toLowerCase().includes(term)
  );
};

export const sortCows = (cows: LivestockCow[], sortBy: string, sortOrder: 'asc' | 'desc'): LivestockCow[] => {
  return [...cows].sort((a, b) => {
    let aValue: string | number | Date;
    let bValue: string | number | Date;

    switch (sortBy) {
      case 'age':
        // Manejar fechas nulas - colocarlas al final
        if (!a.birth_date && !b.birth_date) return 0;
        if (!a.birth_date) return sortOrder === 'asc' ? 1 : -1;
        if (!b.birth_date) return sortOrder === 'asc' ? -1 : 1;
        
        aValue = new Date(a.birth_date).getTime();
        bValue = new Date(b.birth_date).getTime();
        break;
      case 'acquisition_date':
        aValue = new Date(a.acquisition_date || a.created_at).getTime();
        bValue = new Date(b.acquisition_date || b.created_at).getTime();
        break;
      case 'price':
        aValue = a.purchase_price || a.precio || 0;
        bValue = b.purchase_price || b.precio || 0;
        break;
      default:
        aValue = (a as unknown as Record<string, unknown>)[sortBy] as string || '';
        bValue = (b as unknown as Record<string, unknown>)[sortBy] as string || '';
    }

    if (typeof aValue === 'string') {
      aValue = aValue.toLowerCase();
      bValue = (bValue as string).toLowerCase();
    }

    if (sortOrder === 'asc') {
      return aValue < bValue ? -1 : aValue > bValue ? 1 : 0;
    } else {
      return aValue > bValue ? -1 : aValue < bValue ? 1 : 0;
    }
  });
};

export const generateCowTag = (existingTags: string[], prefix: string = 'C'): string => {
  let counter = 1;
  let tag = `${prefix}${counter.toString().padStart(3, '0')}`;
  
  while (existingTags.includes(tag)) {
    counter++;
    tag = `${prefix}${counter.toString().padStart(3, '0')}`;
  }
  
  return tag;
};

export const exportCowsToCSV = (cows: LivestockCow[]): string => {
  const headers = [
    'Etiqueta',
    'Nombre',
    'Raza',
    'Fecha Nacimiento',
    'Edad',
    'Estado',
    'Tipo Adquisición',
    'Fecha Adquisición',
    'Precio Compra',
    'Vendedor',
    'Notas'
  ];

  const rows = cows.map(cow => [
    cow.tag,
    cow.name,
    cow.breed,
    cow.birth_date || 'Sin fecha',
    calculateAge(cow.birth_date),
    getStatusLabel(cow.status),
    cow.acquisition_type ? getAcquisitionTypeLabel(cow.acquisition_type) : '',
    cow.acquisition_date || '',
    cow.purchase_price || cow.precio || '',
    cow.seller_name || '',
    cow.notes || ''
  ]);

  const csvContent = [headers, ...rows]
    .map(row => row.map(cell => `"${cell}"`).join(','))
    .join('\n');

  return csvContent;
};

export const downloadCSV = (content: string, filename: string): void => {
  const blob = new Blob([content], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  
  link.setAttribute('href', url);
  link.setAttribute('download', filename);
  link.style.visibility = 'hidden';
  
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};
