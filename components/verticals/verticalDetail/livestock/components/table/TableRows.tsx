// components/table/TableRows.tsx - Filas de la tabla de ganado
"use client";

import React from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Edit, Trash2, Eye, Building2 } from 'lucide-react';
import { type LivestockCow } from '../../types';
import { 
  calculateAge, 
  formatCurrency, 
  formatDate, 
  getStatusBadgeVariant,
  getStatusLabel
} from '../../utils';

interface TableRowsProps {
  cows: LivestockCow[];
  columns: string[];
  showActions: boolean;
  onEdit?: (cow: LivestockCow) => void;
  onDelete?: (cowId: string) => void;
  onViewDetails?: (cowId: string) => void;
  onAssignVerticals?: (cow: LivestockCow) => void;
}

export default function TableRows({
  cows,
  columns,
  showActions,
  onEdit,
  onDelete,
  onViewDetails,
  onAssignVerticals
}: TableRowsProps) {
  const renderCellContent = (cow: LivestockCow, column: string) => {
    switch (column) {
      case 'tag':
        return (
          <span className="font-semibold text-blue-600">
            {cow.tag}
          </span>
        );
      
      case 'name':
        return (
          <span className="font-medium text-gray-900">
            {cow.name}
          </span>
        );
      
      case 'breed':
        return (
          <span className="text-gray-700">
            {cow.breed}
          </span>
        );
      
      case 'age':
        return (
          <span className="text-gray-700">
            {calculateAge(cow.birth_date)}
          </span>
        );
      
      case 'status':
        return (
          <Badge variant={getStatusBadgeVariant(cow.status)} className="font-normal">
            {getStatusLabel(cow.status)}
          </Badge>
        );
      
      case 'price':
        return (
          <span className="font-medium text-gray-900">
            {cow.purchase_price || cow.precio ? 
              formatCurrency(cow.purchase_price || cow.precio!) : 
              '-'
            }
          </span>
        );
      
      case 'acquisition_date':
        return (
          <span className="text-gray-700">
            {formatDate(cow.acquisition_date || cow.created_at || null)}
          </span>
        );
      
      case 'verticals':
        return (
          <div className="flex flex-wrap gap-1 max-w-48">
            {cow.vertical_ids && cow.vertical_ids.length > 0 ? (
              cow.vertical_ids.map((verticalId) => (
                <Badge 
                  key={verticalId} 
                  variant="outline" 
                  className="text-xs font-normal"
                >
                  {verticalId.slice(0, 8)}...
                </Badge>
              ))
            ) : (
              <span className="text-gray-400 text-sm italic">Sin asignar</span>
            )}
          </div>
        );
      
      default:
        return '-';
    }
  };

  if (cows.length === 0) {
    return (
      <tr>
        <td colSpan={columns.length + (showActions ? 1 : 0)} className="px-6 py-12 text-center">
          <div className="text-gray-500">
            <div className="text-lg font-medium mb-2">No hay animales registrados</div>
            <div className="text-sm">Comienza agregando tu primer animal</div>
          </div>
        </td>
      </tr>
    );
  }

  return (
    <>
      {cows.map((cow) => (
        <tr 
          key={cow.id} 
          className="hover:bg-gray-50 transition-colors border-b border-gray-200"
        >
          {columns.map((column) => (
            <td key={column} className="px-6 py-4 text-sm">
              {renderCellContent(cow, column)}
            </td>
          ))}
          
          {showActions && (
            <td className="px-6 py-4 text-sm">
              <div className="flex items-center gap-2">
                {onViewDetails && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onViewDetails(cow.id)}
                    className="h-8 w-8 p-0 text-blue-600 hover:text-blue-700 hover:bg-blue-50"
                  >
                    <Eye className="h-4 w-4" />
                  </Button>
                )}
                
                {onAssignVerticals && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onAssignVerticals(cow)}
                    className="h-8 w-8 p-0 text-purple-600 hover:text-purple-700 hover:bg-purple-50"
                    title="Asignar a verticales"
                  >
                    <Building2 className="h-4 w-4" />
                  </Button>
                )}
                
                {onEdit && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onEdit(cow)}
                    className="h-8 w-8 p-0 text-gray-600 hover:text-gray-700 hover:bg-gray-100"
                  >
                    <Edit className="h-4 w-4" />
                  </Button>
                )}
                
                {onDelete && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onDelete(cow.id)}
                    className="h-8 w-8 p-0 text-red-600 hover:text-red-700 hover:bg-red-50"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                )}
              </div>
            </td>
          )}
        </tr>
      ))}
    </>
  );
}
