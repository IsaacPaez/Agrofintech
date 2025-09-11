// components/LivestockTable.tsx - Tabla principal de ganado
"use client";

import React, { useState, useMemo } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { type LivestockCow, type LivestockTableProps } from '../types';
import { 
  filterCows,
  sortCows,
  exportCowsToCSV,
  downloadCSV
} from '../utils';
import { 
  TableHeader,
  TableFilters,
  TableColumns,
  TableRows
} from './table';

interface ExtendedLivestockTableProps extends LivestockTableProps {
  cows: LivestockCow[];
  loading?: boolean;
  onAdd?: () => void;
  onEdit?: (cow: LivestockCow) => void;
  onDelete?: (cowId: string) => void;
  onViewDetails?: (cowId: string) => void;
}

interface FilterValues {
  status?: string;
  breed?: string;
  minAge?: number;
  maxAge?: number;
}

export default function LivestockTable({
  cows,
  loading,
  filters: externalFilters,
  showActions = true,
  columns = ['tag', 'name', 'breed', 'age', 'status', 'price', 'acquisition_date'],
  onAdd,
  onEdit,
  onDelete,
  onViewDetails,
  onRefresh
}: ExtendedLivestockTableProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState<string>('created_at');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [showFilters, setShowFilters] = useState(false);
  const [internalFilters, setInternalFilters] = useState<FilterValues>({});

  // Combinar filtros externos e internos
  const combinedFilters = useMemo(() => ({ ...externalFilters, ...internalFilters }), [externalFilters, internalFilters]);

  // Obtener razas disponibles para el filtro
  const availableBreeds = useMemo(() => {
    const breeds = [...new Set(cows.map(cow => cow.breed))];
    return breeds.sort();
  }, [cows]);

  // Filtrar y ordenar datos
  const processedCows = useMemo(() => {
    let filtered = filterCows(cows, searchTerm);
    
    // Aplicar filtros de estado
    if (combinedFilters?.status && combinedFilters.status !== 'all') {
      filtered = filtered.filter(cow => cow.status === combinedFilters.status);
    }
    
    // Aplicar filtros de raza
    if (combinedFilters?.breed) {
      filtered = filtered.filter(cow => 
        cow.breed.toLowerCase().includes(combinedFilters.breed!.toLowerCase())
      );
    }

    // Aplicar filtros de edad
    if (combinedFilters?.minAge !== undefined) {
      filtered = filtered.filter(cow => {
        if (!cow.birth_date) return false; // Excluir animales sin fecha de nacimiento
        try {
          const birthDate = new Date(cow.birth_date);
          if (isNaN(birthDate.getTime())) return false; // Excluir fechas inválidas
          const age = new Date().getFullYear() - birthDate.getFullYear();
          return age >= combinedFilters.minAge!;
        } catch {
          return false;
        }
      });
    }

    if (combinedFilters?.maxAge !== undefined) {
      filtered = filtered.filter(cow => {
        if (!cow.birth_date) return false; // Excluir animales sin fecha de nacimiento
        try {
          const birthDate = new Date(cow.birth_date);
          if (isNaN(birthDate.getTime())) return false; // Excluir fechas inválidas
          const age = new Date().getFullYear() - birthDate.getFullYear();
          return age <= combinedFilters.maxAge!;
        } catch {
          return false;
        }
      });
    }

    return sortCows(filtered, sortBy, sortOrder);
  }, [cows, searchTerm, combinedFilters, sortBy, sortOrder]);

  const handleSort = (column: string) => {
    if (sortBy === column) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(column);
      setSortOrder('asc');
    }
  };

  const handleExport = () => {
    const csvContent = exportCowsToCSV(processedCows);
    const filename = `ganado-${new Date().toISOString().split('T')[0]}.csv`;
    downloadCSV(csvContent, filename);
  };

  if (loading) {
    return (
      <Card className="w-full">
        <CardContent className="p-6">
          <div className="flex items-center justify-center h-64">
            <div className="text-gray-500">Cargando...</div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="w-full">
      <TableHeader
        title="Lista de Ganado"
        totalCount={processedCows.length}
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        showFilters={showFilters}
        onToggleFilters={() => setShowFilters(!showFilters)}
        onAdd={onAdd}
        onExport={handleExport}
        onRefresh={onRefresh}
        loading={loading}
      />

      {showFilters && (
        <TableFilters
          filters={internalFilters}
          onFiltersChange={setInternalFilters}
          availableBreeds={availableBreeds}
        />
      )}

      <CardContent className="p-0">
        <div className="overflow-x-auto">
          <table className="w-full">
            <TableColumns
              columns={columns}
              showActions={showActions}
              sortBy={sortBy}
              sortOrder={sortOrder}
              onSort={handleSort}
            />
            <tbody className="bg-white divide-y divide-gray-200">
              <TableRows
                cows={processedCows}
                columns={columns}
                showActions={showActions}
                onEdit={onEdit}
                onDelete={onDelete}
                onViewDetails={onViewDetails}
              />
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}
