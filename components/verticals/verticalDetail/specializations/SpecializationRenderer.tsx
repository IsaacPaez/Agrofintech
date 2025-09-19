// SpecializationRenderer.tsx - Renderizador de especializaciones
"use client";

import React from 'react';
import { DairySpecialization } from './dairy/DairySpecialization';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { AlertCircle } from 'lucide-react';

interface SpecializationRendererProps {
  verticalType: 'dairy' | 'fattening' | 'breeding' | 'embryo';
  livestockId: string;
  verticalId: string;
  onMetricsUpdate?: (metrics: any) => void;
}

export function SpecializationRenderer({
  verticalType,
  livestockId,
  verticalId,
  onMetricsUpdate
}: SpecializationRendererProps) {
  const renderSpecialization = () => {
    switch (verticalType) {
      case 'dairy':
        return (
          <DairySpecialization
            livestockId={livestockId}
            verticalId={verticalId}
            onMetricsUpdate={onMetricsUpdate}
          />
        );
      
      case 'fattening':
        return (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertCircle className="h-5 w-5 text-orange-600" />
                Especialización de Ceba
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">
                Componente de ceba en desarrollo. Mostrará métricas de peso, 
                ganancia de peso y valor por kilogramo.
              </p>
            </CardContent>
          </Card>
        );
      
      case 'breeding':
        return (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertCircle className="h-5 w-5 text-pink-600" />
                Especialización de Cría
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">
                Componente de cría en desarrollo. Mostrará eventos de nacimiento, 
                tasas de natalidad y eficiencia maternal.
              </p>
            </CardContent>
          </Card>
        );
      
      case 'embryo':
        return (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertCircle className="h-5 w-5 text-purple-600" />
                Manejo de Embriones
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">
                Componente de embriones en desarrollo. Mostrará eventos de 
                transferencia, colección y tasas de éxito.
              </p>
            </CardContent>
          </Card>
        );
      
      default:
        return (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertCircle className="h-5 w-5 text-gray-600" />
                Especialización No Reconocida
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">
                Tipo de especialización "{verticalType}" no implementado.
              </p>
            </CardContent>
          </Card>
        );
    }
  };

  return (
    <div className="space-y-6">
      {renderSpecialization()}
    </div>
  );
}
