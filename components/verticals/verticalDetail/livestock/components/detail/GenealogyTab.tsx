// components/detail/GenealogyTab.tsx - Pestaña de genealogía con árbol visual
"use client";

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, Baby } from 'lucide-react';
import { type LivestockCow } from '../../types';
import AnimalNode from './AnimalNode';
import { TreeConnector, HorizontalConnector, UnknownParentNode } from './TreeConnectors';

interface AnimalInfo {
  id: string;
  tag: string;
  name: string;
  breed: string;
  birth_date: string | null;
}

interface GenealogyTabProps {
  cow: LivestockCow;
  parents: { father: AnimalInfo | null; mother: AnimalInfo | null } | null;
  offspring: AnimalInfo[];
  loading: boolean;
}

export default function GenealogyTab({
  cow,
  parents,
  offspring,
  loading
}: GenealogyTabProps) {

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-gray-500">Cargando árbol genealógico...</div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Árbol Genealógico de Padres */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-gray-800">
            <Users className="h-5 w-5 text-purple-600" />
            Árbol Genealógico
          </CardTitle>
        </CardHeader>
        <CardContent className="p-8">
          <div className="max-w-4xl mx-auto">
            {/* Nivel de Padres */}
            {parents && (parents.father || parents.mother) ? (
              <>
                <div className="grid grid-cols-3 gap-8 items-end mb-6">
                  {/* Padre */}
                  <div className="flex justify-center">
                    {parents.father ? (
                      <AnimalNode 
                        animal={parents.father} 
                        relationship="Padre" 
                        position="left"
                        size="normal"
                      />
                    ) : (
                      <UnknownParentNode gender="male" />
                    )}
                  </div>

                  {/* Conector central */}
                  <div className="flex flex-col items-center">
                    <HorizontalConnector />
                  </div>

                  {/* Madre */}
                  <div className="flex justify-center">
                    {parents.mother ? (
                      <AnimalNode 
                        animal={parents.mother} 
                        relationship="Madre" 
                        position="right"
                        size="normal"
                      />
                    ) : (
                      <UnknownParentNode gender="female" />
                    )}
                  </div>
                </div>

                {/* Conector vertical hacia el animal actual */}
                <div className="flex justify-center mb-6">
                  <TreeConnector />
                </div>
              </>
            ) : (
              <div className="text-center py-4 mb-6">
                <div className="text-gray-400 text-sm">No hay información de los padres</div>
              </div>
            )}

            {/* Animal Actual (Centro) */}
            <div className="flex justify-center mb-8">
              <AnimalNode 
                animal={cow} 
                relationship="Animal Actual" 
                position="center"
                size="large"
              />
            </div>

            {/* Conector hacia descendencia */}
            {offspring.length > 0 && (
              <div className="flex justify-center mb-6">
                <TreeConnector />
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Descendencia */}
      {offspring.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-gray-800">
              <Baby className="h-5 w-5 text-green-600" />
              Descendencia ({offspring.length})
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {offspring.map((child: AnimalInfo, index: number) => (
                <AnimalNode 
                  key={child.id} 
                  animal={child} 
                  relationship={`Hijo ${index + 1}`}
                  position="center"
                  size="small"
                />
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Stats de Genealogía */}
      <Card>
        <CardHeader>
          <CardTitle className="text-gray-800">Estadísticas Genealógicas</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <div className="text-2xl font-bold text-blue-600">
                {parents?.father ? '1' : '0'}
              </div>
              <div className="text-sm text-blue-600">Padre</div>
            </div>
            
            <div className="text-center p-4 bg-pink-50 rounded-lg">
              <div className="text-2xl font-bold text-pink-600">
                {parents?.mother ? '1' : '0'}
              </div>
              <div className="text-sm text-pink-600">Madre</div>
            </div>
            
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <div className="text-2xl font-bold text-green-600">
                {offspring.length}
              </div>
              <div className="text-sm text-green-600">Descendientes</div>
            </div>
            
            <div className="text-center p-4 bg-purple-50 rounded-lg">
              <div className="text-2xl font-bold text-purple-600">
                {(parents?.father ? 1 : 0) + (parents?.mother ? 1 : 0) + offspring.length}
              </div>
              <div className="text-sm text-purple-600">Total Familia</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
