// useVerticalData.ts - Hook para obtener datos de la vertical desde la base de datos
import { useState, useEffect } from 'react';
import { createClient } from '@/lib/supabase/client';

interface VerticalData {
  id: string;
  name: string;
  price: number | null;
  description?: string;
}

interface UseVerticalDataReturn {
  vertical: VerticalData | null;
  loading: boolean;
  error: string | null;
  updatePrice: (newPrice: number) => Promise<void>;
  refetch: () => Promise<void>;
}

export function useVerticalData(verticalId: string): UseVerticalDataReturn {
  const [vertical, setVertical] = useState<VerticalData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  const supabase = createClient();

  const fetchVertical = async () => {
    try {
      setLoading(true);
      setError(null);
      
      console.log('🔍 Fetching vertical data for ID:', verticalId);
      
      const { data, error: fetchError } = await supabase
        .from('verticals')
        .select('id, name, price, description')
        .eq('id', verticalId)
        .single();

      if (fetchError) {
        console.error('❌ Error fetching vertical:', fetchError);
        setError(fetchError.message);
        setVertical(null);
        return;
      }

      console.log('✅ Vertical data fetched:', data);
      setVertical(data);
    } catch (err) {
      console.error('❌ Unexpected error:', err);
      setError(err instanceof Error ? err.message : 'Unknown error');
      setVertical(null);
    } finally {
      setLoading(false);
    }
  };

  const updatePrice = async (newPrice: number) => {
    try {
      console.log('💰 Updating price for vertical:', verticalId, 'New price:', newPrice);
      
      const { error: updateError } = await supabase
        .from('verticals')
        .update({ price: newPrice })
        .eq('id', verticalId);

      if (updateError) {
        console.error('❌ Error updating price:', updateError);
        throw new Error(updateError.message);
      }

      console.log('✅ Price updated successfully');
      
      // Actualizar el estado local
      if (vertical) {
        setVertical(prev => prev ? { ...prev, price: newPrice } : null);
      }
    } catch (err) {
      console.error('❌ Failed to update price:', err);
      throw err;
    }
  };

  const refetch = async () => {
    await fetchVertical();
  };

  useEffect(() => {
    if (verticalId) {
      fetchVertical();
    }
  }, [verticalId]);

  return {
    vertical,
    loading,
    error,
    updatePrice,
    refetch
  };
}