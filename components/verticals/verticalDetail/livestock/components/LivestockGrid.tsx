// LivestockGrid.tsx - Vista en cuadrícula elegante
"use client";

import React from 'react';
import { LivestockCard } from './LivestockCard';
import { type LivestockCow } from '../types';

interface LivestockGridProps {
  cows: LivestockCow[];
  onViewDetails?: (cowId: string) => void;
  onAssignVerticals?: (cow: LivestockCow) => void;
  onEdit?: (cow: LivestockCow) => void;
  showActions?: boolean;
  loading?: boolean;
}

export function LivestockGrid({ 
  cows, 
  onViewDetails, 
  onAssignVerticals, 
  onEdit,
  showActions = true,
  loading = false 
}: LivestockGridProps) {
  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 p-4">
        {Array.from({ length: 8 }).map((_, index) => (
          <div
            key={index}
            className="h-48 bg-gray-100 rounded-lg animate-pulse"
          />
        ))}
      </div>
    );
  }

  if (cows.length === 0) {
    return (
      <div className="text-center py-12 px-4">
        <div className="text-gray-500">
          <svg 
            className="mx-auto h-12 w-12 text-gray-400 mb-4" 
            fill="none" 
            viewBox="0 0 24 24" 
            stroke="currentColor"
          >
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth={1} 
              d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2M4 13h2m13-8l-4 4m0 0l-4-4m4 4V3" 
            />
          </svg>
          <div className="text-lg font-medium mb-2">No hay animales registrados</div>
          <div className="text-sm">Comienza agregando tu primer animal al sistema</div>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 p-4">
      {cows.map((cow) => (
        <LivestockCard
          key={cow.id}
          cow={cow}
          onViewDetails={onViewDetails}
          onAssignVerticals={onAssignVerticals}
          onEdit={onEdit}
          showActions={showActions}
        />
      ))}
    </div>
  );
}
