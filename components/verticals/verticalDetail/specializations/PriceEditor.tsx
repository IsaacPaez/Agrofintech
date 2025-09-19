// PriceEditor.tsx - Componente para editar precio por unidad
"use client";

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { DollarSign, Edit, Save, X } from 'lucide-react';

interface PriceEditorProps {
  currentPrice: number;
  unit: string; // 'litro', 'kg', 'evento', etc.
  verticalType: 'dairy' | 'fattening' | 'breeding' | 'embryo';
  onPriceUpdate: (newPrice: number) => Promise<void>;
  loading?: boolean;
}

export function PriceEditor({
  currentPrice,
  unit,
  verticalType,
  onPriceUpdate,
  loading = false
}: PriceEditorProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [tempPrice, setTempPrice] = useState(currentPrice.toString());
  const [updating, setUpdating] = useState(false);

  const getUnitLabel = () => {
    switch (verticalType) {
      case 'dairy':
        return 'por litro';
      case 'fattening':
        return 'por kg';
      case 'breeding':
        return 'por evento';
      case 'embryo':
        return 'por procedimiento';
      default:
        return `por ${unit}`;
    }
  };

  const handleSave = async () => {
    const newPrice = parseFloat(tempPrice);
    if (isNaN(newPrice) || newPrice < 0) {
      alert('Por favor ingresa un precio válido');
      return;
    }

    setUpdating(true);
    try {
      await onPriceUpdate(newPrice);
      setIsEditing(false);
    } catch (error) {
      console.error('Error updating price:', error);
      alert('Error al actualizar el precio');
    } finally {
      setUpdating(false);
    }
  };

  const handleCancel = () => {
    setTempPrice(currentPrice.toString());
    setIsEditing(false);
  };

  return (
    <Card className="w-full">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
        <CardTitle className="text-lg font-semibold text-gray-800 flex items-center gap-2">
          <DollarSign className="h-5 w-5 text-green-600" />
          Precio de Referencia
        </CardTitle>
        {!isEditing && (
          <Button
            variant="outline"
            size="sm"
            onClick={() => setIsEditing(true)}
            disabled={loading}
          >
            <Edit className="h-4 w-4" />
          </Button>
        )}
      </CardHeader>
      <CardContent>
        {isEditing ? (
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-gray-700 mb-1 block">
                Precio {getUnitLabel()}
              </label>
              <div className="flex items-center gap-2">
                <span className="text-lg font-medium text-gray-500">$</span>
                <Input
                  type="number"
                  value={tempPrice}
                  onChange={(e) => setTempPrice(e.target.value)}
                  placeholder="0.00"
                  min="0"
                  step="0.01"
                  className="flex-1"
                />
              </div>
            </div>
            <div className="flex gap-2">
              <Button
                onClick={handleSave}
                disabled={updating}
                size="sm"
                className="flex-1"
              >
                <Save className="h-4 w-4 mr-1" />
                {updating ? 'Guardando...' : 'Guardar'}
              </Button>
              <Button
                variant="outline"
                onClick={handleCancel}
                disabled={updating}
                size="sm"
                className="flex-1"
              >
                <X className="h-4 w-4 mr-1" />
                Cancelar
              </Button>
            </div>
          </div>
        ) : (
          <div className="space-y-2">
            <div className="flex items-baseline gap-1">
              <span className="text-3xl font-bold text-green-600">
                ${currentPrice.toFixed(2)}
              </span>
              <span className="text-sm text-gray-500">
                {getUnitLabel()}
              </span>
            </div>
            <p className="text-xs text-gray-600">
              Este precio se usa para calcular ingresos estimados
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
