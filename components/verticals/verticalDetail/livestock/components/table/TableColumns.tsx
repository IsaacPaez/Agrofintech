// components/table/TableColumns.tsx - Configuración de columnas de la tabla
"use client";

import React from 'react';
import { Button } from '@/components/ui/button';
import { ChevronUp, ChevronDown } from 'lucide-react';

interface ColumnConfig {
  [key: string]: {
    label: string;
    sortable: boolean;
  };
}

interface TableColumnsProps {
  columns: string[];
  showActions: boolean;
  sortBy: string;
  sortOrder: 'asc' | 'desc';
  onSort: (column: string) => void;
}

export default function TableColumns({
  columns,
  showActions,
  sortBy,
  sortOrder,
  onSort
}: TableColumnsProps) {
  const columnConfig: ColumnConfig = {
    tag: { label: 'Etiqueta', sortable: true },
    name: { label: 'Nombre', sortable: true },
    breed: { label: 'Raza', sortable: true },
    age: { label: 'Edad', sortable: true },
    status: { label: 'Estado', sortable: true },
    price: { label: 'Precio', sortable: true },
    acquisition_date: { label: 'Fecha Adquisición', sortable: true },
    verticals: { label: 'Verticales', sortable: false }
  };

  const SortIcon = ({ column }: { column: string }) => {
    if (sortBy !== column) return null;
    
    return sortOrder === 'asc' ? (
      <ChevronUp className="h-4 w-4" />
    ) : (
      <ChevronDown className="h-4 w-4" />
    );
  };

  return (
    <thead className="bg-gray-50 border-b border-gray-200">
      <tr>
        {columns.map((column) => {
          const config = columnConfig[column];
          return (
            <th key={column} className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
              {config?.sortable ? (
                <Button
                  variant="ghost"
                  className="h-auto p-0 font-semibold text-xs uppercase tracking-wider text-gray-700 hover:text-gray-900"
                  onClick={() => onSort(column)}
                >
                  <div className="flex items-center gap-1">
                    {config.label}
                    <SortIcon column={column} />
                  </div>
                </Button>
              ) : (
                config?.label || column
              )}
            </th>
          );
        })}
        
        {showActions && (
          <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
            Acciones
          </th>
        )}
      </tr>
    </thead>
  );
}
