// ExampleUsage.tsx - Ejemplo de cómo integrar especializaciones
"use client";

import React, { useState } from 'react';
import { SpecializationRenderer } from './SpecializationRenderer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { DairyMetrics } from './types';

export function ExampleVerticalDetailWithSpecializations() {
  const [selectedVertical, setSelectedVertical] = useState<'dairy' | 'fattening' | 'breeding' | 'embryo'>('dairy');
  const [metrics, setMetrics] = useState<any>(null);

  const verticalTypes = [
    { key: 'dairy', label: 'Lechería', description: 'Producción de leche' },
    { key: 'fattening', label: 'Ceba', description: 'Engorde de ganado' },
    { key: 'breeding', label: 'Cría', description: 'Eventos de nacimiento' },
    { key: 'embryo', label: 'Embriones', description: 'Manejo de embriones' }
  ] as const;

  const handleMetricsUpdate = (newMetrics: DairyMetrics | any) => {
    setMetrics(newMetrics);
    console.log('Métricas actualizadas:', newMetrics);
  };

  return (
    <div className="p-6 space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Ejemplo de Integración - Especializaciones de Verticales</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <h3 className="text-lg font-semibold mb-2">Seleccionar Especialización:</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                {verticalTypes.map((type) => (
                  <Button
                    key={type.key}
                    variant={selectedVertical === type.key ? "default" : "outline"}
                    onClick={() => setSelectedVertical(type.key)}
                    className="flex flex-col h-auto p-3 text-left"
                  >
                    <span className="font-medium">{type.label}</span>
                    <span className="text-xs opacity-70">{type.description}</span>
                  </Button>
                ))}
              </div>
            </div>

            {metrics && (
              <div className="p-4 bg-gray-50 rounded-lg">
                <h4 className="font-medium mb-2">Últimas métricas calculadas:</h4>
                <pre className="text-sm text-gray-600 overflow-auto">
                  {JSON.stringify(metrics, null, 2)}
                </pre>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      <div>
        <h2 className="text-xl font-bold mb-4">
          Especialización: {verticalTypes.find(v => v.key === selectedVertical)?.label}
        </h2>
        
        <SpecializationRenderer
          verticalType={selectedVertical}
          livestockId="example-livestock-001"
          verticalId="example-vertical-001"
          onMetricsUpdate={handleMetricsUpdate}
        />
      </div>
    </div>
  );
}
