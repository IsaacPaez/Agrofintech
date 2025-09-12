// LivestockTable.tsx - Componente principal elegante y responsive
"use client";

import React, { useState, useMemo } from 'react';
import { Card } from '@/components/ui/card';
import { type LivestockCow, type LivestockTableProps } from '../types';
import { ViewToggle } from './ViewToggle';
import { LivestockGrid } from './LivestockGrid';
import { CompactTable } from './CompactTable';
import TableFilters from './table/TableFilters';
import { TablePagination } from './TablePagination';
import AssignVerticalModal from './AssignVerticalModal';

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
  businessId,
  filters: externalFilters,
  showActions = true,
  onAdd,
  onEdit,
  onViewDetails,
  onRefresh
}: ExtendedLivestockTableProps) {
  // Estados principales
  const [view, setView] = useState<'grid' | 'table'>('grid');
  const [searchTerm, setSearchTerm] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [internalFilters, setInternalFilters] = useState<FilterValues>({});
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(12);
  const [selectedCowForVerticals, setSelectedCowForVerticals] = useState<LivestockCow | null>(null);

  // Combinar filtros externos e internos
  const combinedFilters = useMemo(() => ({
    ...externalFilters,
    ...internalFilters
  }), [externalFilters, internalFilters]);

  // Obtener razas disponibles para filtros
  const availableBreeds = useMemo(() => {
    const breeds = [...new Set(cows.map(cow => cow.breed).filter(Boolean))];
    return breeds.sort();
  }, [cows]);

  // Procesar datos: filtrar, buscar y ordenar
  const processedCows = useMemo(() => {
    let filtered = cows.filter((cow: LivestockCow) => {
      // Filtrar por estado si está especificado
      if (combinedFilters.status && cow.status !== combinedFilters.status) {
        return false;
      }
      
      // Filtrar por raza si está especificado
      if (combinedFilters.breed && cow.breed !== combinedFilters.breed) {
        return false;
      }
      
      return true;
    });
    
    // Aplicar búsqueda
    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase();
      filtered = filtered.filter((cow: LivestockCow) =>
        cow.tag.toLowerCase().includes(term) ||
        cow.name?.toLowerCase().includes(term) ||
        cow.breed.toLowerCase().includes(term)
      );
    }

    // Aplicar ordenamiento por fecha de creación (más recientes primero)
    return filtered.sort((a: LivestockCow, b: LivestockCow) => {
      const aDate = new Date(a.created_at);
      const bDate = new Date(b.created_at);
      return bDate.getTime() - aDate.getTime();
    });
  }, [cows, combinedFilters, searchTerm]);

  // Paginación
  const totalItems = processedCows.length;
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedCows = processedCows.slice(startIndex, startIndex + itemsPerPage);

  // Resetear página cuando cambian los filtros
  React.useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, internalFilters]);

  // Manejadores
  const handleExport = () => {
    // Implementar exportación
    console.log('Exporting data...');
  };

  const handleItemsPerPageChange = (newItemsPerPage: number) => {
    setItemsPerPage(newItemsPerPage);
    setCurrentPage(1);
  };

  return (
    <Card className="w-full overflow-hidden shadow-sm">
      {/* Header con controles */}
      <ViewToggle
        view={view}
        onViewChange={setView}
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        showFilters={showFilters}
        onToggleFilters={() => setShowFilters(!showFilters)}
        onAdd={onAdd}
        onExport={handleExport}
        totalCount={totalItems}
        loading={loading}
      />

      {/* Filtros */}
      {showFilters && (
        <div className="border-t border-gray-200 bg-gray-50">
          <TableFilters
            filters={internalFilters}
            onFiltersChange={setInternalFilters}
            availableBreeds={availableBreeds}
          />
        </div>
      )}

      {/* Contenido principal */}
      <div className="bg-white">
        {view === 'grid' ? (
          <LivestockGrid
            cows={paginatedCows}
            onViewDetails={onViewDetails}
            onAssignVerticals={setSelectedCowForVerticals}
            onEdit={onEdit}
            showActions={showActions}
            loading={loading}
          />
        ) : (
          <CompactTable
            cows={paginatedCows}
            onViewDetails={onViewDetails}
            onAssignVerticals={setSelectedCowForVerticals}
            onEdit={onEdit}
            showActions={showActions}
            loading={loading}
          />
        )}
      </div>

      {/* Paginación */}
      {totalItems > 0 && (
        <div className="border-t border-gray-200 bg-white">
          <TablePagination
            totalItems={totalItems}
            itemsPerPage={itemsPerPage}
            currentPage={currentPage}
            onPageChange={setCurrentPage}
            onItemsPerPageChange={handleItemsPerPageChange}
          />
        </div>
      )}

      {/* Modal para asignar verticales */}
      {selectedCowForVerticals && (
        <AssignVerticalModal
          isOpen={!!selectedCowForVerticals}
          onClose={() => setSelectedCowForVerticals(null)}
          cow={selectedCowForVerticals}
          businessId={businessId}
          onSuccess={() => {
            onRefresh?.();
            setSelectedCowForVerticals(null);
          }}
        />
      )}
    </Card>
  );
}
