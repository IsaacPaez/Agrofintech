// hooks/useGenealogy.ts - Hook para gestión de genealogía
"use client";

import { useState, useCallback } from 'react';
import { createClient } from '@/lib/supabase/client';
import { type LivestockBirthEvent, type GenealogyNode } from '../types';

export const useGenealogy = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const supabase = createClient();

  const getParents = useCallback(async (cowId: string) => {
    try {
      setLoading(true);
      setError(null);

      // Primero buscar en livestock_birth_events donde calf_id sea este cowId
      const { data: birthEvent, error: birthError } = await supabase
        .from('livestock_birth_events')
        .select('*')
        .eq('calf_id', cowId)
        .single();

      if (birthError && birthError.code !== 'PGRST116') {
        console.error('Error fetching birth event:', birthError);
      }

      let father = null;
      let mother = null;

      if (birthEvent) {
        // Obtener datos del padre si existe
        if (birthEvent.sire_id) {
          const { data: fatherData } = await supabase
            .from('livestock_cows')
            .select('id, tag, name, breed, birth_date')
            .eq('id', birthEvent.sire_id)
            .single();
          father = fatherData;
        }

        // Obtener datos de la madre
        if (birthEvent.dam_id) {
          const { data: motherData } = await supabase
            .from('livestock_cows')
            .select('id, tag, name, breed, birth_date')
            .eq('id', birthEvent.dam_id)
            .single();
          mother = motherData;
        }
      }

      return { father, mother };

    } catch (error) {
      console.error('Error in getParents:', error);
      setError(error instanceof Error ? error.message : 'Error desconocido');
      return { father: null, mother: null };
    } finally {
      setLoading(false);
    }
  }, [supabase]);

  const getChildren = useCallback(async (cowId: string) => {
    try {
      setLoading(true);
      setError(null);

      const children = [];

      // Buscar hijos donde este animal sea el padre (sire_id)
      const { data: childrenAsFather, error: fatherError } = await supabase
        .from('livestock_birth_events')
        .select('calf_id')
        .eq('sire_id', cowId);

      if (fatherError) {
        console.error('Error fetching children as father:', fatherError);
      }

      // Buscar hijos donde este animal sea la madre (dam_id)
      const { data: childrenAsMother, error: motherError } = await supabase
        .from('livestock_birth_events')
        .select('calf_id')
        .eq('dam_id', cowId);

      if (motherError) {
        console.error('Error fetching children as mother:', motherError);
      }

      // Obtener todos los IDs de los hijos
      const childIds = [
        ...(childrenAsFather?.map(event => event.calf_id) || []),
        ...(childrenAsMother?.map(event => event.calf_id) || [])
      ];

      // Eliminar duplicados
      const uniqueChildIds = [...new Set(childIds)];

      // Obtener información completa de los hijos
      if (uniqueChildIds.length > 0) {
        const { data: childrenData, error: childrenError } = await supabase
          .from('livestock_cows')
          .select('id, tag, name, breed, birth_date')
          .in('id', uniqueChildIds);

        if (childrenError) {
          console.error('Error fetching children data:', childrenError);
        } else {
          children.push(...(childrenData || []));
        }
      }

      return children;

    } catch (error) {
      console.error('Error in getChildren:', error);
      setError(error instanceof Error ? error.message : 'Error desconocido');
      return [];
    } finally {
      setLoading(false);
    }
  }, [supabase]);

  const getGenealogyTree = useCallback(async (cowId: string, generations: number = 2) => {
    try {
      setLoading(true);
      setError(null);

      const buildTree = async (id: string, depth: number): Promise<GenealogyNode | null> => {
        if (depth <= 0) return null;

        // Obtener información básica de la vaca
        const { data: cow, error: cowError } = await supabase
          .from('livestock_cows')
          .select('id, tag, name, breed, birth_date')
          .eq('id', id)
          .single();

        if (cowError || !cow) return null;

        const node: GenealogyNode = {
          id: cow.id,
          tag: cow.tag,
          name: cow.name,
          breed: cow.breed,
          birth_date: cow.birth_date
        };

        if (depth > 1) {
          // Obtener padres
          const parents = await getParents(id);
          if (parents.father) {
            const fatherNode = await buildTree(parents.father.id, depth - 1);
            if (fatherNode) node.father = fatherNode;
          }
          if (parents.mother) {
            const motherNode = await buildTree(parents.mother.id, depth - 1);
            if (motherNode) node.mother = motherNode;
          }

          // Obtener hijos
          const children = await getChildren(id);
          if (children.length > 0) {
            node.children = children.map(child => ({
              id: child.id,
              tag: child.tag,
              name: child.name,
              breed: child.breed,
              birth_date: child.birth_date
            }));
          }
        }

        return node;
      };

      const tree = await buildTree(cowId, generations);
      return tree;

    } catch (error) {
      console.error('Error in getGenealogyTree:', error);
      setError(error instanceof Error ? error.message : 'Error desconocido');
      return null;
    } finally {
      setLoading(false);
    }
  }, [supabase, getParents, getChildren]);

  const createBirthEvent = useCallback(async (birthData: Partial<LivestockBirthEvent>) => {
    try {
      const { data, error } = await supabase
        .from('livestock_birth_events')
        .insert([birthData])
        .select()
        .single();

      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Error creating birth event:', error);
      throw error;
    }
  }, [supabase]);

  return {
    loading,
    error,
    getParents,
    getChildren,
    getGenealogyTree,
    createBirthEvent
  };
};
