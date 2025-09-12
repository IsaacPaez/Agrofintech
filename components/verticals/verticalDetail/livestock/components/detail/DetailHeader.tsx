// components/detail/DetailHeader.tsx - Header del modal de detalle
"use client";

import React from 'react';
import { Button } from '@/components/ui/button';
import { X, Edit, Trash2 } from 'lucide-react';
import { type LivestockCow } from '../../types';

interface DetailHeaderProps {
  cow: LivestockCow | null;
  onClose: () => void;
  onEdit?: (cow: LivestockCow) => void;
  onDelete?: (cowId: string) => void;
}

export default function DetailHeader({
  cow,
  onClose,
  onEdit,
  onDelete
}: DetailHeaderProps) {
  if (!cow) return null;

  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between p-4 sm:p-6 border-b bg-gradient-to-r from-blue-600 to-blue-700">
      <div className="flex items-center gap-4 mb-4 sm:mb-0">
        <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white/20 rounded-lg flex items-center justify-center">
          <span className="text-white text-lg sm:text-xl">🐄</span>
        </div>
        <div>
          <h2 className="text-lg sm:text-xl font-semibold text-white">
            {cow.name || 'Sin nombre'}
          </h2>
          <p className="text-blue-100 font-mono text-sm">#{cow.tag}</p>
        </div>
      </div>
      
      <div className="flex items-center gap-2">
        {onEdit && (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onEdit(cow)}
            className="text-white hover:bg-white/20 text-xs sm:text-sm"
          >
            <Edit className="h-4 w-4 sm:mr-1" />
            <span className="hidden sm:inline">Editar</span>
          </Button>
        )}
        
        {onDelete && (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onDelete(cow.id)}
            className="text-white hover:bg-red-500/20 text-xs sm:text-sm"
          >
            <Trash2 className="h-4 w-4 sm:mr-1" />
            <span className="hidden sm:inline">Eliminar</span>
          </Button>
        )}
        
        <button
          onClick={onClose}
          className="text-white hover:text-gray-200 transition-colors p-2"
        >
          <X className="h-4 w-4 sm:h-5 sm:w-5" />
        </button>
      </div>
    </div>
  );
}
