// components/sections/AcquisitionSection.tsx - Sección de información de adquisición
"use client";

import React from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { 
  Select,
  // SelectContent,
  SelectItem,
  // SelectTrigger,
  // SelectValue,
} from '@/components/ui/select';

interface AcquisitionSectionProps {
  formData: {
    acquisition_type: 'purchase' | 'birth' | 'donation' | 'transfer';
    acquisition_date: string;
    purchase_price: string;
    seller_name: string;
  };
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onSelectChange: (name: string, value: string) => void;
}

export default function AcquisitionSection({ 
  formData, 
  onChange, 
  onSelectChange 
}: AcquisitionSectionProps) {
  return (
    <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border border-green-200">
      <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
        <div className="w-6 h-6 bg-green-500 rounded-md flex items-center justify-center">
          <span className="text-white text-xs">📅</span>
        </div>
        Información de Adquisición
      </h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label className="text-sm font-medium text-gray-700">
            Tipo de Adquisición
          </Label>
          <Select 
            value={formData.acquisition_type} 
            onValueChange={(value: string) => onSelectChange('acquisition_type', value)}
            className="h-11"
          >
            <SelectItem value="purchase">Compra</SelectItem>
            <SelectItem value="birth">Nacimiento</SelectItem>
            <SelectItem value="donation">Donación</SelectItem>
            <SelectItem value="transfer">Transferencia</SelectItem>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="acquisition_date" className="text-sm font-medium text-gray-700">
            Fecha de Adquisición
          </Label>
          <Input
            id="acquisition_date"
            name="acquisition_date"
            type="date"
            value={formData.acquisition_date || ''}
            onChange={onChange}
            className="text-base h-11 border-gray-300 focus:border-green-500 focus:ring-green-500/20"
          />
        </div>

        {formData.acquisition_type === 'purchase' && (
          <>
            <div className="space-y-2">
              <Label htmlFor="purchase_price" className="text-sm font-medium text-gray-700">
                Precio de Compra
              </Label>
              <Input
                id="purchase_price"
                name="purchase_price"
                type="text"
                value={formData.purchase_price || ''}
                onChange={onChange}
                placeholder="0"
                className="text-base h-11 border-gray-300 focus:border-green-500 focus:ring-green-500/20"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="seller_name" className="text-sm font-medium text-gray-700">
                Vendedor
              </Label>
              <Input
                id="seller_name"
                name="seller_name"
                value={formData.seller_name || ''}
                onChange={onChange}
                placeholder="Nombre del vendedor"
                className="text-base h-11 border-gray-300 focus:border-green-500 focus:ring-green-500/20"
              />
            </div>
          </>
        )}
      </div>
    </div>
  );
}
