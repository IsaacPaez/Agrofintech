// CompactTable.tsx - Tabla compacta y elegante
"use client";

import React from 'react';
import { Badge } from '@/components/ui/badge';
import { Eye, Settings, Edit } from 'lucide-react';
import { type LivestockCow } from '../types';

interface CompactTableProps {
  cows: LivestockCow[];
  onViewDetails?: (cowId: string) => void;
  onAssignVerticals?: (cow: LivestockCow) => void;
  onEdit?: (cow: LivestockCow) => void;
  showActions?: boolean;
  loading?: boolean;
}

export function CompactTable({
  cows,
  onViewDetails,
  onAssignVerticals,
  onEdit,
  showActions = true,
  loading = false
}: CompactTableProps) {
  const getStatusColor = (status: string) => {
    const colors = {
      'active': 'bg-green-100 text-green-800',
      'sold': 'bg-blue-100 text-blue-800',
      'deceased': 'bg-red-100 text-red-800',
      'transferred': 'bg-yellow-100 text-yellow-800'
    };
    return colors[status as keyof typeof colors] || 'bg-gray-100 text-gray-800';
  };

  const calculateAge = (birthDate: string | null) => {
    if (!birthDate) return 'N/A';
    const birth = new Date(birthDate);
    const today = new Date();
    const diffTime = Math.abs(today.getTime() - birth.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays < 30) return `${diffDays}d`;
    if (diffDays < 365) return `${Math.floor(diffDays / 30)}m`;
    return `${Math.floor(diffDays / 365)}a`;
  };

  if (loading) {
    return (
      <div className="overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Animal
              </th>
              <th className="hidden sm:table-cell px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Raza
              </th>
              <th className="hidden md:table-cell px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Edad
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Estado
              </th>
              {showActions && (
                <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Acciones
                </th>
              )}
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {Array.from({ length: 5 }).map((_, index) => (
              <tr key={index}>
                <td className="px-4 py-4">
                  <div className="h-4 bg-gray-200 rounded animate-pulse w-24"></div>
                </td>
                <td className="hidden sm:table-cell px-4 py-4">
                  <div className="h-4 bg-gray-200 rounded animate-pulse w-16"></div>
                </td>
                <td className="hidden md:table-cell px-4 py-4">
                  <div className="h-4 bg-gray-200 rounded animate-pulse w-12"></div>
                </td>
                <td className="px-4 py-4">
                  <div className="h-6 bg-gray-200 rounded animate-pulse w-16"></div>
                </td>
                {showActions && (
                  <td className="px-4 py-4">
                    <div className="h-8 bg-gray-200 rounded animate-pulse w-16 ml-auto"></div>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  if (cows.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-gray-500">
          <div className="text-lg font-medium mb-2">No hay animales registrados</div>
          <div className="text-sm">Los animales aparecerán aquí cuando los agregues</div>
        </div>
      </div>
    );
  }

  return (
    <div className="overflow-hidden">
      <table className="w-full">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Animal
            </th>
            <th className="hidden sm:table-cell px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Raza
            </th>
            <th className="hidden md:table-cell px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Edad
            </th>
            <th className="hidden lg:table-cell px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Verticales
            </th>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Estado
            </th>
            {showActions && (
              <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                Acciones
              </th>
            )}
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {cows.map((cow) => (
            <tr key={cow.id} className="hover:bg-gray-50 transition-colors">
              <td className="px-4 py-4">
                <div className="flex items-center">
                  <div>
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className="font-mono text-xs">
                        {cow.tag}
                      </Badge>
                    </div>
                    {cow.name && (
                      <div className="text-sm font-medium text-gray-900 mt-1">
                        {cow.name}
                      </div>
                    )}
                  </div>
                </div>
              </td>
              
              <td className="hidden sm:table-cell px-4 py-4 text-sm text-gray-900">
                {cow.breed}
              </td>
              
              <td className="hidden md:table-cell px-4 py-4 text-sm text-gray-900">
                {calculateAge(cow.birth_date)}
              </td>
              
              <td className="hidden lg:table-cell px-4 py-4">
                {cow.vertical_ids && cow.vertical_ids.length > 0 ? (
                  <div className="flex flex-wrap gap-1">
                    {cow.vertical_ids.slice(0, 2).map((verticalId) => (
                      <Badge 
                        key={verticalId} 
                        variant="secondary"
                        className="text-xs bg-purple-50 text-purple-700"
                      >
                        {verticalId.slice(0, 8)}...
                      </Badge>
                    ))}
                    {cow.vertical_ids.length > 2 && (
                      <span className="text-xs text-gray-500">
                        +{cow.vertical_ids.length - 2}
                      </span>
                    )}
                  </div>
                ) : (
                  <span className="text-xs text-gray-400">Sin asignar</span>
                )}
              </td>
              
              <td className="px-4 py-4">
                <Badge className={`text-xs ${getStatusColor(cow.status)}`}>
                  {cow.status}
                </Badge>
              </td>
              
              {showActions && (
                <td className="px-4 py-4 text-right">
                  <div className="flex items-center justify-end gap-2">
                    {onViewDetails && (
                      <button
                        onClick={() => onViewDetails(cow.id)}
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-full transition-colors"
                        title="Ver detalles"
                      >
                        <Eye className="h-4 w-4" />
                      </button>
                    )}
                    {onEdit && (
                      <button
                        onClick={() => onEdit(cow)}
                        className="p-2 text-green-600 hover:bg-green-50 rounded-full transition-colors"
                        title="Editar"
                      >
                        <Edit className="h-4 w-4" />
                      </button>
                    )}
                    {onAssignVerticals && (
                      <button
                        onClick={() => onAssignVerticals(cow)}
                        className="p-2 text-purple-600 hover:bg-purple-50 rounded-full transition-colors"
                        title="Asignar verticales"
                      >
                        <Settings className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
