// IntegrationExample.tsx - Ejemplo de integración completa
"use client";

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import LivestockDetail from './components/LivestockDetail';

export function IntegrationExample() {
  const [selectedCowId, setSelectedCowId] = useState<string | null>(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);

  // Datos simulados de animales con verticales
  const exampleCows = [
    {
      id: 'cow-001',
      tag: 'V001',
      name: 'Lucero',
      breed: 'Holstein',
      verticals: ['Lechería', 'Cría']
    },
    {
      id: 'cow-002', 
      tag: 'V002',
      name: 'Paloma',
      breed: 'Jersey',
      verticals: ['Ceba de Ganado']
    },
    {
      id: 'cow-003',
      tag: 'V003', 
      name: 'Estrella',
      breed: 'Brahman',
      verticals: ['Embriones', 'Cría']
    },
    {
      id: 'cow-004',
      tag: 'V004',
      name: 'Luna',
      breed: 'Angus',
      verticals: ['Sin vertical especializado']
    }
  ];

  const handleOpenDetail = (cowId: string) => {
    setSelectedCowId(cowId);
    setIsDetailOpen(true);
  };

  const handleCloseDetail = () => {
    setIsDetailOpen(false);
    setSelectedCowId(null);
  };

  return (
    <div className="p-6 space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>🐄 Ejemplo de Integración - Especializaciones en LivestockDetail</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-600 mb-4">
            Haz clic en cualquier animal para ver cómo se integran las especializaciones 
            en el modal de detalle. Si el animal tiene verticales con especialización 
            (Lechería, Ceba, Cría, Embriones), verás la pestaña correspondiente.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {exampleCows.map((cow) => (
              <Card 
                key={cow.id} 
                className="cursor-pointer hover:shadow-md transition-shadow border-2 hover:border-blue-200"
                onClick={() => handleOpenDetail(cow.id)}
              >
                <CardContent className="p-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-lg">{cow.tag}</span>
                      <span className="text-sm text-gray-500">{cow.breed}</span>
                    </div>
                    <div className="font-medium text-gray-800">{cow.name}</div>
                    <div className="text-sm">
                      <span className="font-medium">Verticales:</span>
                      <div className="mt-1">
                        {cow.verticals.map((vertical, index) => (
                          <span
                            key={index}
                            className={`inline-block px-2 py-1 rounded-full text-xs mr-1 mb-1 ${
                              ['Lechería', 'Ceba de Ganado', 'Cría', 'Embriones'].includes(vertical)
                                ? 'bg-blue-100 text-blue-800'
                                : 'bg-gray-100 text-gray-600'
                            }`}
                          >
                            {vertical}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-6 p-4 bg-blue-50 rounded-lg">
            <h4 className="font-medium mb-2">💡 Comportamiento esperado:</h4>
            <ul className="text-sm text-gray-700 space-y-1">
              <li>• <strong>Lucero (V001)</strong> - Abrirá en pestaña "Lechería" por defecto</li>
              <li>• <strong>Paloma (V002)</strong> - Abrirá en pestaña "Ceba de Ganado" por defecto</li>
              <li>• <strong>Estrella (V003)</strong> - Abrirá en pestaña "Embriones" por defecto</li>
              <li>• <strong>Luna (V004)</strong> - Abrirá en pestaña "Información General" (sin especialización)</li>
            </ul>
          </div>
        </CardContent>
      </Card>

      {/* Modal de detalle integrado */}
      {selectedCowId && (
        <LivestockDetail
          cowId={selectedCowId}
          businessId="example-business-001"
          isOpen={isDetailOpen}
          onClose={handleCloseDetail}
        />
      )}
    </div>
  );
}
