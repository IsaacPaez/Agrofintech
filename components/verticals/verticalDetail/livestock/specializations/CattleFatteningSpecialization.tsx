// CattleFatteningSpecialization.tsx - Componente para manejo de Ceba de Ganado
"use client";

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { 
  Scale, 
  TrendingUp, 
  Calendar,
  Plus,
  BarChart3,
  Target
} from 'lucide-react';
import { createClient } from '@/lib/supabase/client';

interface WeightRecord {
  id: string;
  cow_id: string;
  weight_kg: number;
  date: string;
  notes?: string;
  created_at: string;
}

interface CowWithWeights {
  id: string;
  name: string;
  tag: string;
  current_weight: number;
  initial_weight: number;
  weight_gain: number;
  last_weigh_date: string;
}

interface CattleFatteningSpecializationProps {
  verticalId: string;
  businessId: string;
}

export function CattleFatteningSpecialization({ 
  verticalId, 
  businessId 
}: CattleFatteningSpecializationProps) {
  const [weightRecords, setWeightRecords] = useState<WeightRecord[]>([]);
  const [cowsData, setCowsData] = useState<CowWithWeights[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newWeight, setNewWeight] = useState({
    cow_id: '',
    weight_kg: '',
    date: new Date().toISOString().split('T')[0],
    notes: ''
  });

  const supabase = createClient();

  useEffect(() => {
    fetchData();
  }, [verticalId, businessId]);

  const fetchData = async () => {
    try {
      setLoading(true);

      // Obtener registros de peso recientes
      const { data: weights, error: weightsError } = await supabase
        .from('livestock_weight_records')
        .select(`
          id,
          cow_id,
          weight_kg,
          date,
          notes,
          created_at,
          livestock_cows!inner(name, tag)
        `)
        .eq('business_id', businessId)
        .order('date', { ascending: false })
        .limit(10);

      if (weightsError) {
        console.error('Error fetching weight records:', weightsError);
      } else {
        setWeightRecords(weights || []);
      }

      // Obtener datos procesados de vacas con ganancias de peso
      await fetchCowsWithWeightGains();

    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchCowsWithWeightGains = async () => {
    try {
      // Simular datos mientras implementamos la lógica compleja de SQL
      const simulatedData: CowWithWeights[] = [
        {
          id: '1',
          name: 'Toro Fuerte',
          tag: 'FIN-175641703480-001',
          current_weight: 520,
          initial_weight: 380,
          weight_gain: 140,
          last_weigh_date: '2024-09-10'
        },
        {
          id: '2',
          name: 'Novillo Bravo',
          tag: 'FIN-175641703480-002',
          current_weight: 485,
          initial_weight: 350,
          weight_gain: 135,
          last_weigh_date: '2024-09-08'
        },
        {
          id: '3',
          name: 'Ganador',
          tag: 'FIN-175641703480-003',
          current_weight: 445,
          initial_weight: 340,
          weight_gain: 105,
          last_weigh_date: '2024-09-12'
        }
      ];
      setCowsData(simulatedData);
    } catch (error) {
      console.error('Error processing cow weight data:', error);
    }
  };

  const handleAddWeight = async () => {
    try {
      const { error } = await supabase
        .from('livestock_weight_records')
        .insert({
          business_id: businessId,
          cow_id: newWeight.cow_id,
          weight_kg: parseFloat(newWeight.weight_kg),
          date: newWeight.date,
          notes: newWeight.notes || null
        });

      if (error) {
        console.error('Error adding weight record:', error);
        alert('Error al guardar el registro de peso');
        return;
      }

      setShowAddForm(false);
      setNewWeight({
        cow_id: '',
        weight_kg: '',
        date: new Date().toISOString().split('T')[0],
        notes: ''
      });
      
      await fetchData();
    } catch (error) {
      console.error('Error:', error);
      alert('Error inesperado');
    }
  };

  // Calcular métricas
  const totalAnimals = cowsData.length;
  const averageWeight = cowsData.reduce((sum, cow) => sum + cow.current_weight, 0) / totalAnimals || 0;
  const totalWeightGain = cowsData.reduce((sum, cow) => sum + cow.weight_gain, 0);
  const averageGain = totalWeightGain / totalAnimals || 0;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="p-3 bg-orange-50 rounded-lg">
          <Scale className="h-8 w-8 text-orange-600" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Gestión de Ceba de Ganado</h2>
          <p className="text-gray-600">Control de peso y ganancia para optimizar el engorde</p>
        </div>
      </div>

      {/* Métricas principales */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Animales en Ceba</CardTitle>
            <Scale className="h-4 w-4 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalAnimals}</div>
            <p className="text-xs text-muted-foreground">
              En proceso de engorde
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Peso Promedio</CardTitle>
            <Target className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{averageWeight.toFixed(0)} kg</div>
            <p className="text-xs text-muted-foreground">
              Peso actual promedio
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Ganancia Total</CardTitle>
            <TrendingUp className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalWeightGain} kg</div>
            <p className="text-xs text-muted-foreground">
              Ganancia acumulada
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Ganancia Promedio</CardTitle>
            <BarChart3 className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{averageGain.toFixed(1)} kg</div>
            <p className="text-xs text-muted-foreground">
              Por animal
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Progreso de animales */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Progreso de Animales en Ceba</CardTitle>
            <p className="text-sm text-gray-600">Seguimiento de peso y ganancia por animal</p>
          </div>
          <Button onClick={() => setShowAddForm(true)}>
            <Plus className="h-4 w-4 mr-2" />
            Registrar Peso
          </Button>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="space-y-3">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="animate-pulse">
                  <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                  <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              {cowsData.map((cow) => (
                <div key={cow.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-4">
                    <div className="p-2 bg-white rounded-lg">
                      <Scale className="h-4 w-4 text-orange-600" />
                    </div>
                    <div>
                      <p className="font-medium">{cow.name}</p>
                      <p className="text-sm text-gray-600">#{cow.tag}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-lg">{cow.current_weight} kg</p>
                    <p className="text-sm text-green-600">+{cow.weight_gain} kg ganados</p>
                    <p className="text-xs text-gray-500">Último pesaje: {cow.last_weigh_date}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Registros recientes */}
      <Card>
        <CardHeader>
          <CardTitle>Registros de Peso Recientes</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {weightRecords.length > 0 ? (
              weightRecords.slice(0, 5).map((record) => (
                <div key={record.id} className="flex items-center justify-between p-3 border rounded-lg">
                  <div>
                    <p className="font-medium">Animal #{record.cow_id}</p>
                    <p className="text-sm text-gray-600">{record.date}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold">{record.weight_kg} kg</p>
                    {record.notes && (
                      <p className="text-sm text-gray-500">{record.notes}</p>
                    )}
                  </div>
                </div>
              ))
            ) : (
              <p className="text-gray-500 text-center py-4">
                No hay registros de peso aún
              </p>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Modal para agregar peso */}
      {showAddForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <Card className="w-full max-w-md mx-4">
            <CardHeader>
              <CardTitle>Registrar Nuevo Peso</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="cow_id">ID del Animal</Label>
                <Input
                  id="cow_id"
                  value={newWeight.cow_id}
                  onChange={(e) => setNewWeight(prev => ({ ...prev, cow_id: e.target.value }))}
                  placeholder="ID del animal"
                />
              </div>
              <div>
                <Label htmlFor="weight">Peso (kg)</Label>
                <Input
                  id="weight"
                  type="number"
                  value={newWeight.weight_kg}
                  onChange={(e) => setNewWeight(prev => ({ ...prev, weight_kg: e.target.value }))}
                  placeholder="Peso en kilogramos"
                />
              </div>
              <div>
                <Label htmlFor="date">Fecha</Label>
                <Input
                  id="date"
                  type="date"
                  value={newWeight.date}
                  onChange={(e) => setNewWeight(prev => ({ ...prev, date: e.target.value }))}
                />
              </div>
              <div>
                <Label htmlFor="notes">Notas (opcional)</Label>
                <Input
                  id="notes"
                  value={newWeight.notes}
                  onChange={(e) => setNewWeight(prev => ({ ...prev, notes: e.target.value }))}
                  placeholder="Observaciones adicionales"
                />
              </div>
              <div className="flex gap-2">
                <Button onClick={handleAddWeight} className="flex-1">
                  Guardar Registro
                </Button>
                <Button 
                  variant="outline" 
                  onClick={() => setShowAddForm(false)}
                  className="flex-1"
                >
                  Cancelar
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}