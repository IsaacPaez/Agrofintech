"use client";

import React, { useState, useEffect, useCallback } from 'react';
import { createClient } from '@/lib/supabase/client';
import { Button } from '@/components/ui/button';

interface Movement {
  id: string;
  date: string;
  type: "ingreso" | "gasto";
  amount: number;
  vertical_id?: string;
  vertical?: { name: string } | null;
  description?: string;
  business_id?: string;
  created_at?: string;
}

interface Vertical {
  id: string;
  name: string;
}

interface MovementFormProps {
  businessId: string;
  movement?: Movement;
  onComplete: (newMovement?: Movement) => void;
}

export default function MovementForm({ businessId, movement, onComplete }: MovementFormProps) {
  const [loading, setLoading] = useState(false);
  const [verticals, setVerticals] = useState<Vertical[]>([]);
  const [formData, setFormData] = useState({
    date: movement?.date || new Date().toISOString().split('T')[0],
    type: movement?.type || 'ingreso' as 'ingreso' | 'gasto',
    amount: movement?.amount || 0,
    vertical_id: movement?.vertical_id || '',
    description: movement?.description || ''
  });

  const supabase = createClient();

  const loadVerticals = useCallback(async () => {
    const { data } = await supabase
      .from('verticals')
      .select('id, name')
      .eq('business_id', businessId)
      .eq('active', true);
    
    setVerticals(data || []);
  }, [businessId, supabase]);

  useEffect(() => {
    loadVerticals();
  }, [loadVerticals]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const payload = {
        date: formData.date,
        type: formData.type,
        amount: formData.amount,
        vertical_id: formData.vertical_id || null,
        description: formData.description,
        business_id: businessId
      };

      if (movement) {
        // Editar movimiento existente
        const { error } = await supabase
          .from('movements')
          .update(payload)
          .eq('id', movement.id);

        if (error) throw error;
        onComplete({ ...movement, ...payload, vertical_id: payload.vertical_id || undefined });
      } else {
        // Crear nuevo movimiento
        const { data, error } = await supabase
          .from('movements')
          .insert([payload])
          .select()
          .single();

        if (error) throw error;
        onComplete(data);
      }
    } catch (error) {
      console.error('Error guardando movimiento:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium mb-1">Fecha</label>
          <input
            type="date"
            value={formData.date}
            onChange={(e) => setFormData(prev => ({ ...prev, date: e.target.value }))}
            required
            className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Tipo</label>
          <select
            value={formData.type}
            onChange={(e) => setFormData(prev => ({ ...prev, type: e.target.value as 'ingreso' | 'gasto' }))}
            required
            className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="ingreso">Ingreso</option>
            <option value="gasto">Gasto</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Monto</label>
        <input
          type="number"
          value={formData.amount}
          onChange={(e) => setFormData(prev => ({ ...prev, amount: Number(e.target.value) }))}
          required
          min="0"
          step="0.01"
          className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Vertical (Opcional)</label>
        <select
          value={formData.vertical_id}
          onChange={(e) => setFormData(prev => ({ ...prev, vertical_id: e.target.value }))}
          className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="">Seleccionar vertical</option>
          {verticals.map(vertical => (
            <option key={vertical.id} value={vertical.id}>
              {vertical.name}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Descripción (Opcional)</label>
        <textarea
          value={formData.description}
          onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
          rows={3}
          className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
          placeholder="Describe este movimiento..."
        />
      </div>

      <div className="flex justify-end gap-2 pt-4">
        <Button
          type="submit"
          disabled={loading}
          className="bg-blue-600 hover:bg-blue-700 text-white"
        >
          {loading ? 'Guardando...' : movement ? 'Actualizar' : 'Crear'}
        </Button>
      </div>
    </form>
  );
}