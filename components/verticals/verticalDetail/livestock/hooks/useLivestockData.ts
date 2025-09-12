// hooks/useLivestockData.ts - Hook para gestión de datos de ganado
"use client";

import { useState, useEffect, useCallback } from 'react';
import { createClient } from '@/lib/supabase/client';
import { LivestockCow, LivestockStats, LivestockFilterOptions } from '../types';

export const useLivestockData = (businessId: string, verticalId?: string) => {
  const [cows, setCows] = useState<LivestockCow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [stats, setStats] = useState<LivestockStats | null>(null);
  const supabase = createClient();

  const fetchCows = useCallback(async (filters?: LivestockFilterOptions) => {
    try {
      setLoading(true);
      setError(null);

      let query = supabase
        .from('livestock_cows')
        .select('*')
        .eq('business_id', businessId);

      // Filtrar por vertical_id usando el array vertical_ids
      if (verticalId) {
        query = query.contains('vertical_ids', [verticalId]);
      }

      // Aplicar filtros
      if (filters?.status && filters.status !== 'all') {
        query = query.eq('status', filters.status);
      }

      if (filters?.breed) {
        query = query.ilike('breed', `%${filters.breed}%`);
      }

      if (filters?.acquisitionType && filters.acquisitionType !== 'all') {
        query = query.eq('acquisition_type', filters.acquisitionType);
      }

      // Aplicar ordenamiento
      const sortBy = filters?.sortBy || 'created_at';
      const sortOrder = filters?.sortOrder || 'desc';
      query = query.order(sortBy, { ascending: sortOrder === 'asc' });

      const { data, error: queryError } = await query;

      if (queryError) {
        console.error('Error fetching cows:', queryError);
        if (queryError.code === 'PGRST116' || queryError.code === '42P01') {
          setCows([]);
          return;
        }
        throw queryError;
      }

      const cowsData = data || [];
      setCows(cowsData);
      
      // Calcular estadísticas
      calculateStats(cowsData);

    } catch (error) {
      console.error('Error in fetchCows:', error);
      setError(error instanceof Error ? error.message : 'Error desconocido');
      setCows([]);
    } finally {
      setLoading(false);
    }
  }, [businessId, verticalId, supabase]);

  const calculateStats = useCallback((cowsData: LivestockCow[]) => {
    const now = new Date();
    const totalCows = cowsData.length;
    const activeCows = cowsData.filter(cow => cow.status === 'active').length;
    const pregnantCows = cowsData.filter(cow => cow.status === 'pregnant').length;
    
    // Calcular edad promedio y ganado joven (solo para animales con fecha de nacimiento)
    let totalAge = 0;
    let youngStock = 0;
    let cowsWithBirthDate = 0;
    
    cowsData.forEach(cow => {
      if (cow.birth_date) {
        try {
          const birthDate = new Date(cow.birth_date);
          if (!isNaN(birthDate.getTime())) {
            const ageInYears = (now.getTime() - birthDate.getTime()) / (1000 * 60 * 60 * 24 * 365.25);
            totalAge += ageInYears;
            cowsWithBirthDate++;
            
            if (ageInYears < 2) {
              youngStock++;
            }
          }
        } catch (error) {
          console.warn('Error calculando edad para animal:', cow.tag, error);
        }
      }
    });

    const avgAge = cowsWithBirthDate > 0 ? totalAge / cowsWithBirthDate : 0;
    
    // Calcular valor total
    const totalValue = cowsData.reduce((sum, cow) => {
      return sum + (cow.precio || 0);
    }, 0);

    setStats({
      totalCows,
      activeCows,
      pregnantCows,
      youngStock,
      avgAge,
      totalValue,
      monthlyExpenses: 0 // TODO: calcular gastos mensuales
    });
  }, []);

  const addCow = useCallback(async (cowData: Partial<LivestockCow>) => {
    try {
      // Validar que tenemos los datos necesarios
      if (!businessId) {
        throw new Error('businessId es requerido');
      }

      if (!cowData.tag || !cowData.name || !cowData.breed || !cowData.birth_date) {
        throw new Error('Faltan campos obligatorios');
      }

      // Mapear los datos correctamente según la estructura real de la base de datos
      const dbData: Record<string, unknown> = {
        business_id: businessId,
        tag: cowData.tag,
        name: cowData.name,
        breed: cowData.breed,
        birth_date: cowData.birth_date,
        status: cowData.status || 'active',
        acquisition_date: cowData.acquisition_date || new Date().toISOString().split('T')[0],
        notes: cowData.notes || null,
        // Solo usar el campo precio que existe en la DB
        precio: cowData.purchase_price || null
      };

      console.log('Insertando datos:', dbData);

      const { data, error } = await supabase
        .from('livestock_cows')
        .insert([dbData])
        .select()
        .single();

      if (error) {
        console.error('Error de Supabase:', error);
        throw new Error(`Error al insertar: ${error.message}`);
      }

      console.log('Datos insertados exitosamente:', data);

      // Si es un nacimiento y tenemos datos de padres, crear evento de nacimiento
      if (cowData.acquisition_type === 'birth' && (cowData.father_id || cowData.mother_id)) {
        try {
          const birthEventData = {
            business_id: businessId,
            calf_id: data.id,
            dam_id: cowData.mother_id || null, // madre
            sire_id: cowData.father_id || null, // padre
            birth_date: cowData.birth_date,
            notes: `Nacimiento registrado automáticamente para ${data.name}`
          };

          const { error: birthError } = await supabase
            .from('livestock_birth_events')
            .insert([birthEventData]);

          if (birthError) {
            console.warn('Error al crear evento de nacimiento:', birthError);
            // No fallar toda la operación si el evento de nacimiento falla
          }
        } catch (birthEventError) {
          console.warn('Error al registrar evento de nacimiento:', birthEventError);
        }
      }

      setCows(prev => [data, ...prev]);
      return data;
    } catch (error) {
      console.error('Error adding cow:', error);
      throw error;
    }
  }, [businessId, supabase]);

  const updateCow = useCallback(async (cowId: string, updates: Partial<LivestockCow>) => {
    try {
      // Filtrar solo los campos que existen en la base de datos
      const allowedFields = [
        'tag', 'name', 'breed', 'birth_date', 'status', 
        'acquisition_date', 'notes', 'precio'
      ];
      
      const filteredUpdates: Record<string, unknown> = {};
      allowedFields.forEach(field => {
        if (updates[field as keyof LivestockCow] !== undefined) {
          filteredUpdates[field] = updates[field as keyof LivestockCow];
        }
      });

      // Manejar campos especiales
      if (updates.purchase_price !== undefined) {
        filteredUpdates.precio = updates.purchase_price;
      }

      console.log('Datos a actualizar:', filteredUpdates);

      const { data, error } = await supabase
        .from('livestock_cows')
        .update(filteredUpdates)
        .eq('id', cowId)
        .select()
        .single();

      if (error) {
        console.error('Error de Supabase al actualizar:', error);
        throw error;
      }

      setCows(prev => prev.map(cow => cow.id === cowId ? data : cow));
      return data;
    } catch (error) {
      console.error('Error updating cow:', error);
      throw error;
    }
  }, [supabase]);

  const deleteCow = useCallback(async (cowId: string) => {
    try {
      const { error } = await supabase
        .from('livestock_cows')
        .delete()
        .eq('id', cowId);

      if (error) throw error;

      setCows(prev => prev.filter(cow => cow.id !== cowId));
    } catch (error) {
      console.error('Error deleting cow:', error);
      throw error;
    }
  }, [supabase]);

  useEffect(() => {
    fetchCows();
  }, [fetchCows]);

  return {
    cows,
    loading,
    error,
    stats,
    fetchCows,
    addCow,
    updateCow,
    deleteCow,
    refetch: () => fetchCows()
  };
};
