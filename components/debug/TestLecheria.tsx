"use client";

import React, { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export function TestLecheria() {
  const [activeTab, setActiveTab] = useState('lecheria');
  
  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">🧪 PRUEBA DE LECHERÍA</h1>
      
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="resumen">Resumen</TabsTrigger>
          <TabsTrigger value="lecheria">🥛 Lechería</TabsTrigger>
          <TabsTrigger value="animales">Animales</TabsTrigger>
        </TabsList>
        
        <TabsContent value="resumen" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Resumen General</CardTitle>
            </CardHeader>
            <CardContent>
              <p>Información general del rebaño</p>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="lecheria" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>🥛 Gestión de Lechería</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 border rounded-lg">
                  <h3 className="font-semibold">Producción Diaria</h3>
                  <p className="text-2xl font-bold">450 L</p>
                </div>
                <div className="p-4 border rounded-lg">
                  <h3 className="font-semibold">Precio por Litro</h3>
                  <p className="text-2xl font-bold">$1,200</p>
                </div>
                <div className="p-4 border rounded-lg">
                  <h3 className="font-semibold">Ingresos Diarios</h3>
                  <p className="text-2xl font-bold">$540,000</p>
                </div>
              </div>
              
              <div className="mt-6">
                <h3 className="font-semibold mb-2">Vacas en Producción</h3>
                <div className="space-y-2">
                  <div className="flex justify-between p-2 border rounded">
                    <span>Botopia (#FIN-175641703480-005)</span>
                    <span>25 L/día</span>
                  </div>
                  <div className="flex justify-between p-2 border rounded">
                    <span>Vaca Simulada 1</span>
                    <span>22 L/día</span>
                  </div>
                  <div className="flex justify-between p-2 border rounded">
                    <span>Vaca Simulada 2</span>
                    <span>28 L/día</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="animales" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Lista de Animales</CardTitle>
            </CardHeader>
            <CardContent>
              <p>Lista completa de animales</p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
