// components/sections/GenealogySection.tsx - Sección de genealogía del animal
"use client";

import React from 'react';
import { type LivestockCow } from '../../types';
import ParentSelector from './ParentSelector';

interface GenealogySectionProps {
  cows: LivestockCow[];
  selectedFather: LivestockCow | null;
  selectedMother: LivestockCow | null;
  onFatherSelect: (father: LivestockCow | null) => void;
  onMotherSelect: (mother: LivestockCow | null) => void;
  showGenealogySection: boolean;
  currentCowId?: string; // Para evitar seleccionar a sí mismo en modo edición
}

export default function GenealogySection({ 
  cows,
  selectedFather,
  selectedMother,
  onFatherSelect,
  onMotherSelect,
  showGenealogySection,
  currentCowId
}: GenealogySectionProps) {
  // Solo mostrar cuando está habilitada
  if (!showGenealogySection) return null;

  return (
    <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-200">
      <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
        <div className="w-6 h-6 bg-purple-500 rounded-md flex items-center justify-center">
          <span className="text-white text-xs">🧬</span>
        </div>
        Genealogía
      </h3>
      
      <div className="text-sm text-purple-700 bg-purple-100 rounded-lg p-3 mb-6">
        <p className="font-medium mb-1">💡 Información de genealogía</p>
        <p>
          Selecciona los padres de este animal si conoces su información genealógica. 
          Esto te ayudará a hacer un seguimiento de la genética de tu ganado.
        </p>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ParentSelector
          cows={cows}
          selectedParent={selectedFather}
          onParentSelect={onFatherSelect}
          label="Padre (Toro)"
          currentCowId={currentCowId}
        />

        <ParentSelector
          cows={cows}
          selectedParent={selectedMother}
          onParentSelect={onMotherSelect}
          label="Madre (Vaca)"
          currentCowId={currentCowId}
        />
      </div>

      {(selectedFather || selectedMother) && (
        <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-lg">
          <p className="text-green-800 text-sm">
            ✓ Información genealógica configurada. Esta información se guardará junto con el animal.
          </p>
        </div>
      )}
    </div>
  );
}
