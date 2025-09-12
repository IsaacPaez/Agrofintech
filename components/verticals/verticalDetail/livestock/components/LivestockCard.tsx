// LivestockCard.tsx - Tarjeta elegante para mostrar ganado
"use client";

import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Eye, Settings, Calendar, Weight, Edit } from 'lucide-react';
import { type LivestockCow } from '../types';
import { formatDate } from '../utils';

interface LivestockCardProps {
  cow: LivestockCow;
  onViewDetails?: (cowId: string) => void;
  onAssignVerticals?: (cow: LivestockCow) => void;
  onEdit?: (cow: LivestockCow) => void;
  showActions?: boolean;
}

export function LivestockCard({ 
  cow, 
  onViewDetails, 
  onAssignVerticals, 
  onEdit,
  showActions = true 
}: LivestockCardProps) {
  const getStatusColor = (status: string) => {
    const colors = {
      'active': 'bg-green-100 text-green-800 border-green-200',
      'sold': 'bg-blue-100 text-blue-800 border-blue-200',
      'deceased': 'bg-red-100 text-red-800 border-red-200',
      'transferred': 'bg-yellow-100 text-yellow-800 border-yellow-200'
    };
    return colors[status as keyof typeof colors] || 'bg-gray-100 text-gray-800 border-gray-200';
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

  return (
    <Card className="group hover:shadow-md transition-all duration-200 border border-gray-200 hover:border-blue-300">
      <CardContent className="p-4">
        {/* Header con Tag y Nombre */}
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <Badge variant="outline" className="font-mono text-xs bg-blue-50 text-blue-700 border-blue-200">
                {cow.tag}
              </Badge>
              {cow.name && (
                <h3 className="font-semibold text-gray-900 truncate text-sm">
                  {cow.name}
                </h3>
              )}
            </div>
            <p className="text-xs text-gray-600 font-medium">{cow.breed}</p>
          </div>
          
          {/* Estado */}
          <Badge className={`text-xs font-medium border ${getStatusColor(cow.status)}`}>
            {cow.status}
          </Badge>
        </div>

        {/* Información detallada */}
        <div className="grid grid-cols-2 gap-3 mb-3">
          <div className="flex items-center gap-2">
            <Calendar className="h-3 w-3 text-gray-400" />
            <div>
              <p className="text-xs text-gray-500">Edad</p>
              <p className="text-xs font-medium text-gray-900">
                {calculateAge(cow.birth_date)}
              </p>
            </div>
          </div>
          
          {cow.purchase_price && (
            <div className="flex items-center gap-2">
              <Weight className="h-3 w-3 text-gray-400" />
              <div>
                <p className="text-xs text-gray-500">Precio</p>
                <p className="text-xs font-medium text-gray-900">${cow.purchase_price}</p>
              </div>
            </div>
          )}
        </div>

        {/* Verticales asignadas */}
        {cow.vertical_ids && cow.vertical_ids.length > 0 && (
          <div className="mb-3">
            <p className="text-xs text-gray-500 mb-1">Verticales</p>
            <div className="flex flex-wrap gap-1">
              {cow.vertical_ids.slice(0, 2).map((verticalId) => (
                <Badge 
                  key={verticalId} 
                  variant="secondary" 
                  className="text-xs bg-purple-50 text-purple-700 border-purple-200"
                >
                  {verticalId.slice(0, 8)}...
                </Badge>
              ))}
              {cow.vertical_ids.length > 2 && (
                <span className="text-xs text-gray-500 self-center">
                  +{cow.vertical_ids.length - 2}
                </span>
              )}
            </div>
          </div>
        )}

        {/* Fecha de adquisición */}
        {cow.acquisition_date && (
          <div className="mb-3">
            <p className="text-xs text-gray-500">Adquirido</p>
            <p className="text-xs text-gray-700">{formatDate(cow.acquisition_date)}</p>
          </div>
        )}

        {/* Acciones */}
        {showActions && (
          <div className="flex items-center justify-end gap-2 pt-2 border-t border-gray-100">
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
        )}
      </CardContent>
    </Card>
  );
}
