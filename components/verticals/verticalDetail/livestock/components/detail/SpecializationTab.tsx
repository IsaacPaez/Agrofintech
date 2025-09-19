// SpecializationTab.tsx - Pestaña de especialización en LivestockDetail
"use client";

import React from 'react';
import { SpecializationRenderer } from '../../../specializations/SpecializationRenderer';
import { mapVerticalNameToType, getVerticalDisplayName } from '../../utils/verticalMapping';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { AlertCircle } from 'lucide-react';
import { type VerticalInfo } from '../../types';

interface SpecializationTabProps {
  livestockId: string;
  verticals: VerticalInfo[];
  onMetricsUpdate?: (verticalId: string, metrics: any) => void;
}

export default function SpecializationTab({
  livestockId,
  verticals,
  onMetricsUpdate
}: SpecializationTabProps) {
  // Filtrar solo verticales que tienen especialización
  const specializationVerticals = verticals
    .map(vertical => ({
      ...vertical,
      specialType: mapVerticalNameToType(vertical.name)
    }))
    .filter(vertical => vertical.specialType !== null);

  if (specializationVerticals.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertCircle className="h-5 w-5 text-gray-600" />
            Sin Especializaciones
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-600">
            Este animal no tiene asignados verticales con especializaciones disponibles.
          </p>
          <p className="text-sm text-gray-500 mt-2">
            Verticales asignados: {verticals.map(v => v.name).join(', ') || 'Ninguno'}
          </p>
        </CardContent>
      </Card>
    );
  }

  const handleMetricsUpdate = (metrics: any) => {
    // Si hay múltiples verticales, tomamos el primero para el callback
    if (specializationVerticals.length > 0) {
      onMetricsUpdate?.(specializationVerticals[0].id, metrics);
    }
  };

  return (
    <div className="space-y-6">
      {specializationVerticals.map((vertical, index) => (
        <div key={vertical.id}>
          {specializationVerticals.length > 1 && (
            <div className="mb-4">
              <h3 className="text-lg font-semibold text-gray-800">
                {getVerticalDisplayName(vertical.specialType!)}
              </h3>
              <p className="text-sm text-gray-600">
                Vertical: {vertical.name}
              </p>
            </div>
          )}
          
          <SpecializationRenderer
            verticalType={vertical.specialType!}
            livestockId={livestockId}
            verticalId={vertical.id}
            onMetricsUpdate={handleMetricsUpdate}
          />
          
          {index < specializationVerticals.length - 1 && (
            <hr className="border-gray-200 my-8" />
          )}
        </div>
      ))}
    </div>
  );
}
