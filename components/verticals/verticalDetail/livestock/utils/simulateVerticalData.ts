// simulateVerticalData.ts - Simulador de datos para testing
export function simulateVerticalAssignment() {
  return {
    // Simular que el animal tiene estos verticales asignados
    vertical_ids: ['vertical-lecheria-001', 'vertical-cria-001'],
    
    // Datos simulados de verticales
    verticals: [
      {
        id: 'vertical-lecheria-001',
        name: 'Lechería',
        type: 'dairy'
      },
      {
        id: 'vertical-cria-001', 
        name: 'Cría',
        type: 'breeding'
      }
    ]
  };
}

// Interceptar la llamada a Supabase para simular datos
export function mockSupabaseVerticalData() {
  // Esta función puede usarse para interceptar y simular datos
  console.log('🧪 Usando datos simulados para verticales');
  
  return {
    cow: {
      id: 'example-cow-001',
      vertical_ids: ['vertical-lecheria-001']
    },
    verticals: [
      {
        id: 'vertical-lecheria-001',
        name: 'Lechería', 
        type: 'dairy'
      }
    ]
  };
}
