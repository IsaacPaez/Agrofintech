// utils/verticalMapping.ts - Mapeo de nombres de verticales a tipos de especialización
export function mapVerticalNameToType(verticalName: string): 'dairy' | 'fattening' | 'breeding' | 'embryo' | null {
  const nameMap: Record<string, 'dairy' | 'fattening' | 'breeding' | 'embryo'> = {
    'Lechería': 'dairy',
    'Lecheria': 'dairy', // sin tilde
    'dairy': 'dairy',
    'lechería': 'dairy',
    'lecheria': 'dairy',
    
    'Ceba de Ganado': 'fattening',
    'Ceba': 'fattening',
    'ceba': 'fattening',
    'fattening': 'fattening',
    'engorde': 'fattening',
    'Engorde': 'fattening',
    
    'Cría': 'breeding',
    'Cria': 'breeding', // sin tilde
    'cría': 'breeding',
    'cria': 'breeding',
    'breeding': 'breeding',
    'reproducción': 'breeding',
    'Reproducción': 'breeding',
    
    'Embriones': 'embryo',
    'embriones': 'embryo',
    'embryo': 'embryo',
    'transferencia embrionaria': 'embryo',
    'Transferencia Embrionaria': 'embryo'
  };
  
  return nameMap[verticalName] || null;
}

export function getVerticalDisplayName(type: 'dairy' | 'fattening' | 'breeding' | 'embryo'): string {
  const displayNames = {
    dairy: 'Lechería',
    fattening: 'Ceba de Ganado', 
    breeding: 'Cría',
    embryo: 'Embriones'
  };
  
  return displayNames[type];
}
