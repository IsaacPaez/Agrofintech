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
    <div className="flex items-center justify-between p-6 border-b bg-gradient-to-r from-blue-600 to-blue-700">
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
          <span className="text-white text-xl">🐄</span>
        </div>
        <div>
          <h2 className="text-xl font-semibold text-white">
            {cow.name || 'Sin nombre'}
          </h2>
          <p className="text-blue-100 font-mono">#{cow.tag}</p>
        </div>
      </div>
      
      <div className="flex items-center gap-2">
        {onEdit && (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onEdit(cow)}
            className="text-white hover:bg-white/20"
          >
            <Edit className="h-4 w-4 mr-1" />
            Editar
          </Button>
        )}
        
        {onDelete && (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onDelete(cow.id)}
            className="text-white hover:bg-red-500/20"
          >
            <Trash2 className="h-4 w-4 mr-1" />
            Eliminar
          </Button>
        )}
        
        <button
          onClick={onClose}
          className="text-white hover:text-gray-200 transition-colors p-2"
        >
          <X className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}
