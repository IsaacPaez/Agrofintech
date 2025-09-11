// components/sections/ParentSelector.tsx - Selector de padres para genealogía
"use client";

import React, { useState } from 'react';
// Comentados hasta implementar
// import { 
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Search, X } from 'lucide-react';
import { type LivestockCow } from '../../types';
import { calculateAge, formatDate } from '../../utils';

interface ParentSelectorProps {
  cows: LivestockCow[];
  selectedParent: LivestockCow | null;
  onParentSelect: (parent: LivestockCow | null) => void;
  // placeholder: string; // no se usa
  label: string;
  currentCowId?: string; // Para evitar seleccionar a sí mismo
}

export default function ParentSelector({
  cows,
  selectedParent,
  onParentSelect,
  // placeholder, // no se usa
  label,
  currentCowId
}: ParentSelectorProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [isOpen, setIsOpen] = useState(false);

  // Filtrar animales disponibles (excluyendo el animal actual si está en modo edición)
  const availableCows = cows.filter(cow => 
    cow.id !== currentCowId &&
    (cow.tag.toLowerCase().includes(searchTerm.toLowerCase()) ||
     cow.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
     cow.breed.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const handleSelect = (cow: LivestockCow) => {
    onParentSelect(cow);
    setIsOpen(false);
    setSearchTerm('');
  };

  const handleClear = (e: React.MouseEvent) => {
    e.stopPropagation();
    onParentSelect(null);
    setSearchTerm('');
  };

  const handleInputClick = () => {
    setIsOpen(true);
  };

  return (
    <div className="space-y-2 relative">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-gray-700">{label}</span>
        {selectedParent && (
          <button
            type="button"
            onClick={handleClear}
            className="text-gray-400 hover:text-gray-600 p-1 rounded"
            title="Limpiar selección"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {selectedParent ? (
        // Mostrar animal seleccionado
        <div 
          className="border rounded-lg p-3 bg-blue-50 border-blue-200 cursor-pointer hover:bg-blue-100 transition-colors"
          onClick={() => setIsOpen(true)}
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <span className="text-blue-600 text-lg">🐄</span>
            </div>
            <div className="flex-1">
              <div className="font-semibold text-gray-900">
                {selectedParent.name || 'Sin nombre'}
              </div>
              <div className="text-sm text-gray-600 font-mono">
                #{selectedParent.tag} • {selectedParent.breed}
              </div>
              <div className="text-xs text-gray-500">
                {calculateAge(selectedParent.birth_date || '')} años • {formatDate(selectedParent.birth_date)}
              </div>
            </div>
            <div className="text-blue-500">
              <span className="text-sm">Cambiar</span>
            </div>
          </div>
        </div>
      ) : (
        // Selector de animal
        <div className="relative">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input
              placeholder={`Buscar ${label.toLowerCase()}...`}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onClick={handleInputClick}
              className="pl-10 h-10 border-gray-300 focus:border-purple-500 focus:ring-purple-500/20"
            />
          </div>
        </div>
      )}

      {/* Lista de animales */}
      {isOpen && (
        <div className="absolute top-full left-0 right-0 z-20 mt-1 border rounded-lg bg-white shadow-lg max-h-48 overflow-y-auto">
          {availableCows.length > 0 ? (
            <div className="py-1">
              {availableCows.slice(0, 10).map((cow) => (
                <button
                  key={cow.id}
                  type="button"
                  onClick={() => handleSelect(cow)}
                  className="w-full text-left px-3 py-2 hover:bg-blue-50 flex items-center gap-3 transition-colors"
                >
                  <div className="w-8 h-8 bg-blue-100 rounded-md flex items-center justify-center">
                    <span className="text-blue-600 text-sm">🐄</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-medium text-gray-900 truncate">
                      {cow.name || 'Sin nombre'}
                    </div>
                    <div className="text-sm text-gray-600 truncate">
                      #{cow.tag} • {cow.breed} • {calculateAge(cow.birth_date)} años
                    </div>
                  </div>
                </button>
              ))}
              {availableCows.length > 10 && (
                <div className="px-3 py-2 text-xs text-gray-500 border-t bg-gray-50">
                  Mostrando 10 de {availableCows.length} resultados
                </div>
              )}
            </div>
          ) : (
            <div className="px-3 py-4 text-center text-gray-500 text-sm">
              {searchTerm ? 'No se encontraron animales' : 'No hay animales disponibles'}
            </div>
          )}
        </div>
      )}

      {/* Overlay para cerrar el dropdown */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-10" 
          onClick={() => setIsOpen(false)}
        />
      )}
    </div>
  );
}
