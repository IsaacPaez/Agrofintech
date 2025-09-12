// components/LivestockDetail.tsx - Vista detallada de un animal
"use client";

import React, { useState, useEffect, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { type LivestockCow, type LivestockDetailProps } from '../types';
import { useGenealogy } from '../hooks/useGenealogy';
import { createClient } from '@/lib/supabase/client';
import {
  DetailHeader,
  DetailTabs,
  GeneralInfoTab,
  GenealogyTab,
  ExpensesTab
} from './detail';

interface AnimalInfo {
  id: string;
  tag: string;
  name: string;
  breed: string;
  birth_date: string | null;
}

interface ExpenseItem {
  id: string;
  amount: number;
  description: string;
  date: string;
  expense_type: string;
  supplier_name?: string;
  category?: string;
  created_at?: string;
}

export default function LivestockDetail({
  cowId,
  isOpen,
  onClose,
  onEdit,
  onDelete
}: LivestockDetailProps & {
  onEdit?: (cow: LivestockCow) => void;
  onDelete?: (cowId: string) => void;
}) {
  const [cow, setCow] = useState<LivestockCow | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'general' | 'genealogy' | 'expenses'>('general');
  const [expenses] = useState<ExpenseItem[]>([]);
  const [expensesLoading] = useState(false);
  
  const { getParents, getChildren, loading: genealogyLoading } = useGenealogy();
  const [parents, setParents] = useState<{ father: AnimalInfo | null; mother: AnimalInfo | null } | null>(null);
  const [children, setChildren] = useState<AnimalInfo[]>([]);
  
  const supabase = createClient();

  const fetchCowDetails = useCallback(async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('livestock_cows')
        .select('*')
        .eq('id', cowId)
        .single();

      if (error) {
        console.error('Error fetching cow details:', error);
        return;
      }

      setCow(data);
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  }, [cowId, supabase]);

  const fetchGenealogyData = useCallback(async () => {
    try {
      const parentsData = await getParents(cowId);
      const childrenData = await getChildren(cowId);
      
      setParents(parentsData);
      setChildren(childrenData);
    } catch (error) {
      console.error('Error fetching genealogy:', error);
    }
  }, [cowId, getParents, getChildren]);

  useEffect(() => {
    if (isOpen && cowId) {
      fetchCowDetails();
      fetchGenealogyData();
      // No cargar expenses por ahora ya que la tabla no existe
      // fetchExpenses();
    }
  }, [isOpen, cowId, fetchCowDetails, fetchGenealogyData]);

  // const fetchExpenses = async () => {
  //   try {
  //     setExpensesLoading(true);
  //     // Por ahora, retornar array vacío ya que la tabla livestock_expenses no existe
  //     setExpenses([]);
  //     /*
  //     const { data, error } = await supabase
  //       .from('livestock_expenses')
  //       .select('*')
  //       .eq('cow_id', cowId)
  //       .order('date', { ascending: false });

  //     if (error) {
  //       console.error('Error fetching expenses:', error);
  //       return;
  //     }

  //     setExpenses(data || []);
  //     */
  //   } catch (error) {
  //     console.error('Error:', error);
  //   } finally {
  //     setExpensesLoading(false);
  //   }
  // };

  if (!isOpen) return null;

  if (loading) {
    return (
      <div className="fixed inset-0 z-50 overflow-y-auto">
        <div className="flex min-h-screen items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/25" onClick={onClose} />
          <div className="relative bg-white rounded-xl shadow-2xl w-full max-w-4xl">
            <div className="p-8 text-center">
              <p className="text-gray-600">Cargando información del animal...</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!cow) {
    return (
      <div className="fixed inset-0 z-50 overflow-y-auto">
        <div className="flex min-h-screen items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/25" onClick={onClose} />
          <div className="relative bg-white rounded-xl shadow-2xl w-full max-w-4xl">
            <div className="p-8 text-center">
              <p className="text-gray-600">No se pudo cargar la información del animal.</p>
              <Button onClick={onClose} className="mt-4">Cerrar</Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const renderTabContent = () => {
    switch (activeTab) {
      case 'general':
        return <GeneralInfoTab cow={cow} />;
      case 'genealogy':
        return (
          <GenealogyTab
            cow={cow}
            parents={parents}
            offspring={children}
            loading={genealogyLoading}
          />
        );
      case 'expenses':
        return (
          <ExpensesTab
            expenses={expenses}
            loading={expensesLoading}
          />
        );
      default:
        return <GeneralInfoTab cow={cow} />;
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex min-h-screen items-center justify-center p-2 sm:p-4">
        <div className="fixed inset-0 bg-black/25" onClick={onClose} />
        
        <div className="relative bg-white rounded-lg sm:rounded-xl shadow-2xl w-full max-w-6xl max-h-[95vh] sm:max-h-[90vh] overflow-hidden">
          <DetailHeader
            cow={cow}
            onClose={onClose}
            onEdit={onEdit}
            onDelete={onDelete}
          />

          <DetailTabs
            activeTab={activeTab}
            onTabChange={setActiveTab}
          />

          <div className="p-4 sm:p-6 overflow-y-auto max-h-[calc(95vh-200px)] sm:max-h-[calc(90vh-200px)]">
            {renderTabContent()}
          </div>
        </div>
      </div>
    </div>
  );
}
