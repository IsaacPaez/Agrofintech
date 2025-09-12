// ViewToggle.tsx - Control para cambiar entre vistas
"use client";

import React from 'react';
import { Grid3X3, List, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface ViewToggleProps {
  view: 'grid' | 'table';
  onViewChange: (view: 'grid' | 'table') => void;
  searchTerm: string;
  onSearchChange: (term: string) => void;
  showFilters: boolean;
  onToggleFilters: () => void;
  onAdd?: () => void;
  onExport?: () => void;
  totalCount: number;
  loading?: boolean;
}

export function ViewToggle({
  view,
  onViewChange,
  searchTerm,
  onSearchChange,
  showFilters,
  onToggleFilters,
  onAdd,
  onExport,
  totalCount,
  loading = false
}: ViewToggleProps) {
  return (
    <div className="bg-white border-b border-gray-200 p-4">
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        {/* Título y contador */}
        <div className="flex items-center gap-3">
          <h2 className="text-lg font-semibold text-gray-900">
            Lista de Ganado
          </h2>
          <span className="bg-blue-100 text-blue-800 text-sm font-medium px-2.5 py-0.5 rounded-full">
            {totalCount} {totalCount === 1 ? 'animal' : 'animales'}
          </span>
        </div>

        {/* Controles */}
        <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
          {/* Búsqueda */}
          <div className="relative min-w-0 flex-1 sm:w-64">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Buscar por arete, nombre..."
              value={searchTerm}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
            />
          </div>

          {/* Selector de vista */}
          <div className="flex items-center bg-gray-100 rounded-lg p-1">
            <button
              onClick={() => onViewChange('grid')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium transition-all ${
                view === 'grid'
                  ? 'bg-white text-blue-600 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <Grid3X3 className="h-4 w-4" />
              <span className="hidden sm:inline">Tarjetas</span>
            </button>
            <button
              onClick={() => onViewChange('table')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium transition-all ${
                view === 'table'
                  ? 'bg-white text-blue-600 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <List className="h-4 w-4" />
              <span className="hidden sm:inline">Tabla</span>
            </button>
          </div>

          {/* Botones de acción */}
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={onToggleFilters}
              className={showFilters ? 'bg-blue-50 border-blue-200' : ''}
            >
              Filtros
            </Button>
            
            {onExport && (
              <Button variant="outline" size="sm" onClick={onExport}>
                Exportar
              </Button>
            )}
            
            {onAdd && (
              <Button size="sm" onClick={onAdd} disabled={loading}>
                Agregar
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
