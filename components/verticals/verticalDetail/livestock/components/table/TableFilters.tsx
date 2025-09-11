// components/table/TableFilters.tsx - Panel de filtros de la tabla
"use client";

import React from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

interface FilterValues {
  status?: string;
  breed?: string;
  minAge?: number;
  maxAge?: number;
}

interface TableFiltersProps {
  filters: FilterValues;
  onFiltersChange: (filters: FilterValues) => void;
  availableBreeds: string[];
}

export default function TableFilters({
  filters,
  onFiltersChange,
  availableBreeds
}: TableFiltersProps) {
  const handleFilterChange = (key: keyof FilterValues, value: string | number | undefined) => {
    onFiltersChange({
      ...filters,
      [key]: value
    });
  };

  return (
    <div className="border-t bg-gray-50 p-4">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="space-y-2">
          <Label className="text-sm font-medium text-gray-700">
            Estado
          </Label>
          <Select 
            value={filters.status || 'all'} 
            onValueChange={(value) => handleFilterChange('status', value === 'all' ? undefined : value)}
          >
            <SelectTrigger className="h-9">
              <SelectValue placeholder="Todos" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos</SelectItem>
              <SelectItem value="active">Activo</SelectItem>
              <SelectItem value="pregnant">Preñada</SelectItem>
              <SelectItem value="inactive">Inactivo</SelectItem>
              <SelectItem value="sold">Vendido</SelectItem>
              <SelectItem value="deceased">Fallecido</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label className="text-sm font-medium text-gray-700">
            Raza
          </Label>
          <Select 
            value={filters.breed || 'all'} 
            onValueChange={(value) => handleFilterChange('breed', value === 'all' ? undefined : value)}
          >
            <SelectTrigger className="h-9">
              <SelectValue placeholder="Todas" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todas</SelectItem>
              {availableBreeds.map(breed => (
                <SelectItem key={breed} value={breed}>{breed}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="minAge" className="text-sm font-medium text-gray-700">
            Edad Mínima (años)
          </Label>
          <Input
            id="minAge"
            type="number"
            placeholder="0"
            value={filters.minAge || ''}
            onChange={(e) => handleFilterChange('minAge', e.target.value ? parseInt(e.target.value) : undefined)}
            className="h-9 border-gray-300 focus:border-blue-500 focus:ring-blue-500/20"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="maxAge" className="text-sm font-medium text-gray-700">
            Edad Máxima (años)
          </Label>
          <Input
            id="maxAge"
            type="number"
            placeholder="20"
            value={filters.maxAge || ''}
            onChange={(e) => handleFilterChange('maxAge', e.target.value ? parseInt(e.target.value) : undefined)}
            className="h-9 border-gray-300 focus:border-blue-500 focus:ring-blue-500/20"
          />
        </div>
      </div>
    </div>
  );
}
