// components/sections/BasicInfoSection.tsx - Sección de información básica del animal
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

interface BasicInfoSectionProps {
  formData: {
    tag: string;
    name: string;
    breed: string;
    birth_date: string;
    status: 'active' | 'inactive' | 'sold' | 'deceased' | 'pregnant';
  };
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onSelectChange: (name: string, value: string) => void;
}

export default function BasicInfoSection({ 
  formData, 
  onChange, 
  onSelectChange 
}: BasicInfoSectionProps) {
  return (
    <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 border border-blue-200">
      <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
        <div className="w-6 h-6 bg-blue-500 rounded-md flex items-center justify-center">
          <span className="text-white text-xs">ℹ️</span>
        </div>
        Información Básica
      </h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="space-y-2">
          <Label htmlFor="tag" className="text-sm font-medium text-gray-700">
            Etiqueta *
          </Label>
          <Input
            id="tag"
            name="tag"
            value={formData.tag || ''}
            onChange={onChange}
            required
            placeholder="C001"
            className="text-base h-11 border-gray-300 focus:border-blue-500 focus:ring-blue-500/20"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="name" className="text-sm font-medium text-gray-700">
            Nombre *
          </Label>
          <Input
            id="name"
            name="name"
            value={formData.name || ''}
            onChange={onChange}
            required
            placeholder="Nombre del animal"
            className="text-base h-11 border-gray-300 focus:border-blue-500 focus:ring-blue-500/20"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="breed" className="text-sm font-medium text-gray-700">
            Raza *
          </Label>
          <Input
            id="breed"
            name="breed"
            value={formData.breed || ''}
            onChange={onChange}
            required
            placeholder="Ej: Holstein"
            className="text-base h-11 border-gray-300 focus:border-blue-500 focus:ring-blue-500/20"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="birth_date" className="text-sm font-medium text-gray-700">
            Fecha de Nacimiento *
          </Label>
          <Input
            id="birth_date"
            name="birth_date"
            type="date"
            value={formData.birth_date || ''}
            onChange={onChange}
            required
            className="text-base h-11 border-gray-300 focus:border-blue-500 focus:ring-blue-500/20"
          />
        </div>

        <div className="space-y-2">
          <Label className="text-sm font-medium text-gray-700">
            Estado
          </Label>
          <Select 
            value={formData.status} 
            onValueChange={(value: string) => onSelectChange('status', value)}
            className="h-11"
          >
            <SelectItem value="active">Activo</SelectItem>
            <SelectItem value="pregnant">Preñada</SelectItem>
            <SelectItem value="inactive">Inactivo</SelectItem>
            <SelectItem value="sold">Vendido</SelectItem>
            <SelectItem value="deceased">Fallecido</SelectItem>
          </Select>
        </div>
      </div>
    </div>
  );
}
