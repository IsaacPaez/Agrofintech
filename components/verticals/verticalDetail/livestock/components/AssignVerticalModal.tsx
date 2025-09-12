// components/AssignVerticalModal.tsx - Modal para asignar vacas a verticales
"use client";

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { X, Building2, Check } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { LivestockCow } from '../types';

interface AssignVerticalModalProps {
  isOpen: boolean;
  onClose: () => void;
  cow: LivestockCow;
  businessId: string;
  onSuccess: () => void;
}

interface Vertical {
  id: string;
  name: string;
  description?: string;
}

export default function AssignVerticalModal({
  isOpen,
  onClose,
  cow,
  businessId,
  onSuccess
}: AssignVerticalModalProps) {
  const [verticals, setVerticals] = useState<Vertical[]>([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const supabase = createClient();

  useEffect(() => {
    if (isOpen) {
      fetchVerticals();
    }
  }, [isOpen, businessId]);

  const fetchVerticals = async () => {
    setLoading(true);
    try {
      const { data } = await supabase
        .from('verticals')
        .select('id, name, description')
        .eq('business_id', businessId)
        .eq('active', true)
        .order('name');

      setVerticals(data || []);
    } catch (error) {
      console.error('Error fetching verticals:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleToggleVertical = async (verticalId: string) => {
    setSaving(true);
    try {
      const currentVerticalIds = cow.vertical_ids || [];
      let newVerticalIds;

      if (currentVerticalIds.includes(verticalId)) {
        // Remover de la vertical
        newVerticalIds = currentVerticalIds.filter(id => id !== verticalId);
      } else {
        // Agregar a la vertical
        newVerticalIds = [...currentVerticalIds, verticalId];
      }

      const { error } = await supabase
        .from('livestock_cows')
        .update({ vertical_ids: newVerticalIds })
        .eq('id', cow.id);

      if (error) throw error;

      // Actualizar el estado local
      cow.vertical_ids = newVerticalIds;
      
    } catch (error) {
      console.error('Error updating vertical assignment:', error);
    } finally {
      setSaving(false);
    }
  };

  const handleSave = () => {
    onSuccess();
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg w-full max-w-2xl max-h-[80vh] overflow-hidden">
        <div className="flex items-center justify-between p-6 border-b">
          <div>
            <h2 className="text-xl font-semibold flex items-center gap-2">
              <Building2 className="h-6 w-6 text-blue-600" />
              Asignar Verticales
            </h2>
            <p className="text-sm text-gray-600 mt-1">
              Animal: <span className="font-medium">{cow.tag} - {cow.name}</span>
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto max-h-96">
          {loading ? (
            <div className="text-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 mx-auto"></div>
              <p className="text-sm text-gray-600 mt-2">Cargando verticales...</p>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="mb-4">
                <h3 className="text-sm font-medium text-gray-700 mb-2">
                  Verticales asignadas actualmente:
                </h3>
                <div className="flex flex-wrap gap-2">
                  {cow.vertical_ids && cow.vertical_ids.length > 0 ? (
                    cow.vertical_ids.map((verticalId) => {
                      const vertical = verticals.find(v => v.id === verticalId);
                      return (
                        <Badge key={verticalId} variant="default">
                          {vertical?.name || 'Vertical desconocida'}
                        </Badge>
                      );
                    })
                  ) : (
                    <span className="text-sm text-gray-500 italic">
                      No hay verticales asignadas
                    </span>
                  )}
                </div>
              </div>

              <div className="border-t pt-4">
                <h3 className="text-sm font-medium text-gray-700 mb-3">
                  Seleccionar verticales:
                </h3>
                <div className="grid grid-cols-1 gap-2">
                  {verticals.map((vertical) => {
                    const isAssigned = cow.vertical_ids?.includes(vertical.id) || false;
                    
                    return (
                      <div
                        key={vertical.id}
                        className={`
                          flex items-center justify-between p-3 rounded-lg border-2 cursor-pointer transition-all
                          ${isAssigned 
                            ? 'border-blue-200 bg-blue-50' 
                            : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                          }
                          ${saving ? 'opacity-50 cursor-not-allowed' : ''}
                        `}
                        onClick={() => !saving && handleToggleVertical(vertical.id)}
                      >
                        <div>
                          <div className="font-medium text-gray-900">
                            {vertical.name}
                          </div>
                          {vertical.description && (
                            <div className="text-sm text-gray-600">
                              {vertical.description}
                            </div>
                          )}
                        </div>
                        
                        <div className={`
                          w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all
                          ${isAssigned 
                            ? 'border-blue-500 bg-blue-500' 
                            : 'border-gray-300'
                          }
                        `}>
                          {isAssigned && (
                            <Check className="h-4 w-4 text-white" />
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="flex justify-end gap-3 p-6 border-t bg-gray-50">
          <Button
            variant="outline"
            onClick={onClose}
            disabled={saving}
          >
            Cancelar
          </Button>
          <Button
            onClick={handleSave}
            disabled={saving}
            className="bg-blue-600 hover:bg-blue-700"
          >
            {saving ? 'Guardando...' : 'Guardar Cambios'}
          </Button>
        </div>
      </div>
    </div>
  );
}
