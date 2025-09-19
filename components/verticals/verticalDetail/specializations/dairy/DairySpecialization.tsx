// DairySpecialization.tsx - Especialización para ganado lechero
"use client";

import React, { useState, useEffect } from 'react';
import { MetricsCard } from '../MetricsCard';
import { PriceEditor } from '../PriceEditor';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Milk, TrendingUp, Calendar, Plus, BarChart3 } from 'lucide-react';
import { 
  DairyMetrics, 
  MilkRecord, 
  DairySpecializationProps 
} from '../types';

export function DairySpecialization({
  livestockId,
  verticalId,
  onMetricsUpdate
}: DairySpecializationProps) {
  const [metrics, setMetrics] = useState<DairyMetrics>({
    totalProduction: 0,
    averageDaily: 0,
    lastRecord: 0,
    recordsCount: 0,
    bestDay: 0,
    trend: 'stable',
    averageProductionPerCow: 0,
    totalRevenue: 0,
    averageLitersPerDay: 0,
    productiveCows: 0,
    lastProductionDate: new Date().toISOString().split('T')[0]
  });
  
  const [milkRecords, setMilkRecords] = useState<MilkRecord[]>([]);
  const [pricePerLiter, setPricePerLiter] = useState(2.50);
  const [loading, setLoading] = useState(true);
  const [addingRecord, setAddingRecord] = useState(false);
  const [activeTab, setActiveTab] = useState('records');
  
  // Form para nuevo registro
  const [newRecord, setNewRecord] = useState({
    date: new Date().toISOString().split('T')[0],
    liters: '',
    quality: 'buena' as 'excelente' | 'buena' | 'regular'
  });

  useEffect(() => {
    loadDairyData();
  }, [livestockId, verticalId]);

  const loadDairyData = async () => {
    try {
      setLoading(true);
      // Simular carga de datos - aquí irían las llamadas a Supabase
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Datos simulados
      const simulatedRecords: MilkRecord[] = [
        {
          id: '1',
          livestock_id: livestockId,
          vertical_id: verticalId,
          date: '2024-01-15',
          liters: 25.5,
          quality: 'excelente',
          created_at: '2024-01-15T10:00:00Z'
        },
        {
          id: '2',
          livestock_id: livestockId,
          vertical_id: verticalId,
          date: '2024-01-14',
          liters: 23.2,
          quality: 'buena',
          created_at: '2024-01-14T10:00:00Z'
        },
        {
          id: '3',
          livestock_id: livestockId,
          vertical_id: verticalId,
          date: '2024-01-13',
          liters: 26.8,
          quality: 'excelente',
          created_at: '2024-01-13T10:00:00Z'
        }
      ];
      
      setMilkRecords(simulatedRecords);
      calculateMetrics(simulatedRecords);
    } catch (error) {
      console.error('Error loading dairy data:', error);
    } finally {
      setLoading(false);
    }
  };

  const calculateMetrics = (records: MilkRecord[]) => {
    if (records.length === 0) {
      setMetrics({
        totalProduction: 0,
        averageDaily: 0,
        lastRecord: 0,
        recordsCount: 0,
        bestDay: 0,
        trend: 'stable',
        averageProductionPerCow: 0,
        totalRevenue: 0,
        averageLitersPerDay: 0,
        productiveCows: 1,
        lastProductionDate: new Date().toISOString().split('T')[0]
      });
      return;
    }

    const totalProduction = records.reduce((sum, record) => sum + record.liters, 0);
    const averageDaily = totalProduction / records.length;
    const lastRecord = records[0]?.liters || 0;
    const bestDay = Math.max(...records.map(r => r.liters));
    const totalRevenue = totalProduction * pricePerLiter;
    
    // Calcular tendencia comparando últimos 3 vs anteriores
    let trend: 'up' | 'down' | 'stable' = 'stable';
    if (records.length >= 6) {
      const recent = records.slice(0, 3).reduce((sum, r) => sum + r.liters, 0) / 3;
      const previous = records.slice(3, 6).reduce((sum, r) => sum + r.liters, 0) / 3;
      const difference = ((recent - previous) / previous) * 100;
      
      if (difference > 5) trend = 'up';
      else if (difference < -5) trend = 'down';
    }

    const newMetrics: DairyMetrics = {
      totalProduction,
      averageDaily,
      lastRecord,
      recordsCount: records.length,
      bestDay,
      trend,
      averageProductionPerCow: averageDaily,
      totalRevenue,
      averageLitersPerDay: averageDaily,
      productiveCows: 1,
      lastProductionDate: records[0]?.date || new Date().toISOString().split('T')[0]
    };

    setMetrics(newMetrics);
    onMetricsUpdate?.(newMetrics);
  };

  const handleAddRecord = async () => {
    if (!newRecord.liters || parseFloat(newRecord.liters) <= 0) {
      alert('Por favor ingresa una cantidad válida de litros');
      return;
    }

    try {
      setAddingRecord(true);
      
      const record: MilkRecord = {
        id: Date.now().toString(),
        livestock_id: livestockId,
        vertical_id: verticalId,
        date: newRecord.date,
        liters: parseFloat(newRecord.liters),
        quality: newRecord.quality,
        created_at: new Date().toISOString()
      };

      // Aquí iría la llamada a Supabase para guardar
      const updatedRecords = [record, ...milkRecords];
      setMilkRecords(updatedRecords);
      calculateMetrics(updatedRecords);
      
      // Resetear form
      setNewRecord({
        date: new Date().toISOString().split('T')[0],
        liters: '',
        quality: 'buena'
      });
      
    } catch (error) {
      console.error('Error adding record:', error);
      alert('Error al agregar el registro');
    } finally {
      setAddingRecord(false);
    }
  };

  const handlePriceUpdate = async (newPrice: number) => {
    // Aquí iría la llamada a Supabase para actualizar el precio
    setPricePerLiter(newPrice);
  };

  const getQualityColor = (quality: string) => {
    switch (quality) {
      case 'excelente': return 'text-green-600 bg-green-50';
      case 'buena': return 'text-blue-600 bg-blue-50';
      case 'regular': return 'text-orange-600 bg-orange-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  if (loading) {
    return (
      <div className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-32 bg-gray-100 rounded-lg animate-pulse" />
          ))}
        </div>
      </div>
    );
  }

  const estimatedIncome = metrics.totalProduction * pricePerLiter;

  return (
    <div className="space-y-6">
      {/* Métricas principales */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricsCard
          title="Producción Total"
          value={`${metrics.totalProduction.toFixed(1)} L`}
          trend={metrics.trend}
          color="blue"
          icon={<Milk className="h-5 w-5" />}
        />
        <MetricsCard
          title="Promedio Diario"
          value={`${metrics.averageDaily.toFixed(1)} L`}
          trend={metrics.trend}
          color="green"
          icon={<TrendingUp className="h-5 w-5" />}
        />
        <MetricsCard
          title="Mejor Día"
          value={`${metrics.bestDay.toFixed(1)} L`}
          color="purple"
          icon={<BarChart3 className="h-5 w-5" />}
        />
        <MetricsCard
          title="Ingresos Estimados"
          value={`$${estimatedIncome.toFixed(2)}`}
          color="orange"
          icon={<Calendar className="h-5 w-5" />}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Editor de precio */}
        <div>
          <PriceEditor
            currentPrice={pricePerLiter}
            unit="litro"
            verticalType="dairy"
            onPriceUpdate={handlePriceUpdate}
            loading={loading}
          />
        </div>

        {/* Registros y formulario */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <Milk className="h-5 w-5 text-blue-600" />
                  Registros de Producción
                </span>
                <span className="text-sm font-normal text-gray-500">
                  {metrics.recordsCount} registros
                </span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="records">Historial</TabsTrigger>
                  <TabsTrigger value="add">Agregar</TabsTrigger>
                </TabsList>
                
                <TabsContent value="records" className="space-y-4">
                  <div className="max-h-64 overflow-y-auto space-y-2">
                    {milkRecords.map((record) => (
                      <div
                        key={record.id}
                        className="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50"
                      >
                        <div className="flex items-center gap-3">
                          <div className="text-sm font-medium">
                            {new Date(record.date).toLocaleDateString()}
                          </div>
                          <div className="text-lg font-semibold text-blue-600">
                            {record.liters.toFixed(1)}L
                          </div>
                        </div>
                        <div className={`px-2 py-1 rounded-full text-xs font-medium ${getQualityColor(record.quality || 'regular')}`}>
                          {record.quality || 'Sin calidad'}
                        </div>
                      </div>
                    ))}
                  </div>
                </TabsContent>
                
                <TabsContent value="add" className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-1">Fecha</label>
                      <Input
                        type="date"
                        value={newRecord.date}
                        onChange={(e) => setNewRecord(prev => ({ ...prev, date: e.target.value }))}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Litros</label>
                      <Input
                        type="number"
                        value={newRecord.liters}
                        onChange={(e) => setNewRecord(prev => ({ ...prev, liters: e.target.value }))}
                        placeholder="0.0"
                        min="0"
                        step="0.1"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Calidad</label>
                      <select
                        value={newRecord.quality}
                        onChange={(e) => setNewRecord(prev => ({ ...prev, quality: e.target.value as any }))}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      >
                        <option value="excelente">Excelente</option>
                        <option value="buena">Buena</option>
                        <option value="regular">Regular</option>
                      </select>
                    </div>
                  </div>
                  <Button
                    onClick={handleAddRecord}
                    disabled={addingRecord}
                    className="w-full"
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    {addingRecord ? 'Agregando...' : 'Agregar Registro'}
                  </Button>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
