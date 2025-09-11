// components/table/TableHeader.tsx - Header de la tabla con controles
"use client";

import React from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { CardHeader, CardTitle } from '@/components/ui/card';
import { 
  Search,
  Download,
  Filter,
  Plus,
  RefreshCw
} from 'lucide-react';

interface TableHeaderProps {
  title: string;
  totalCount: number;
  searchTerm: string;
  onSearchChange: (value: string) => void;
  showFilters: boolean;
  onToggleFilters: () => void;
  onAdd?: () => void;
  onExport?: () => void;
  onRefresh?: () => void;
  loading?: boolean;
}

export default function TableHeader({
  title,
  totalCount,
  searchTerm,
  onSearchChange,
  showFilters,
  onToggleFilters,
  onAdd,
  onExport,
  onRefresh,
  loading
}: TableHeaderProps) {
  return (
    <CardHeader className="bg-gradient-to-r from-gray-50 to-gray-100 border-b">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <CardTitle className="text-xl font-semibold text-gray-900 flex items-center gap-2">
          {title}
          <span className="text-sm font-normal text-gray-500">
            ({totalCount} animales)
          </span>
        </CardTitle>
        
        <div className="flex flex-col sm:flex-row gap-3">
          {/* Búsqueda */}
          <div className="relative flex-1 min-w-[250px]">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input
              placeholder="Buscar por etiqueta, nombre o raza..."
              value={searchTerm}
              onChange={(e) => onSearchChange(e.target.value)}
              className="pl-10 h-10 border-gray-300 focus:border-blue-500 focus:ring-blue-500/20"
            />
          </div>
          
          {/* Botones de acción */}
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={onToggleFilters}
              className={showFilters ? 'bg-blue-50 border-blue-300' : ''}
            >
              <Filter className="h-4 w-4 mr-1" />
              Filtros
            </Button>
            
            {onExport && (
              <Button variant="outline" size="sm" onClick={onExport}>
                <Download className="h-4 w-4 mr-1" />
                Exportar
              </Button>
            )}
            
            {onRefresh && (
              <Button 
                variant="outline" 
                size="sm" 
                onClick={onRefresh}
                disabled={loading}
              >
                <RefreshCw className={`h-4 w-4 mr-1 ${loading ? 'animate-spin' : ''}`} />
                Actualizar
              </Button>
            )}
            
            {onAdd && (
              <Button size="sm" onClick={onAdd}>
                <Plus className="h-4 w-4 mr-1" />
                Agregar
              </Button>
            )}
          </div>
        </div>
      </div>
    </CardHeader>
  );
}
