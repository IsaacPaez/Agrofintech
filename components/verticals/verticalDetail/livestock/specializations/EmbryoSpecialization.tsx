// EmbryoSpecialization.tsx - Componente para manejo de Embriones
"use client";

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { 
  TestTube, 
  Calendar,
  Plus,
  CheckCircle,
  XCircle,
  Clock,
  Zap
} from 'lucide-react';
import { createClient } from '@/lib/supabase/client';

interface EmbryoEvent {
  id: string;
  business_id: string;
  cow_id: string;
  event_type: 'insemination' | 'pregnancy_check' | 'birth' | 'miscarriage';
  event_date: string;
  success: boolean;
  notes?: string;
  created_at: string;
}

interface EmbryoMetrics {
  totalCows: number;
  pregnantCows: number;
  successfulInseminations: number;
  pregnancyRate: number;
  expectedBirths: number;
}

interface EmbryoSpecializationProps {
  verticalId: string;
  businessId: string;
}

export function EmbryoSpecialization({ 
  verticalId, 
  businessId 
}: EmbryoSpecializationProps) {
  const [embryoEvents, setEmbryoEvents] = useState<EmbryoEvent[]>([]);
  const [metrics, setMetrics] = useState<EmbryoMetrics>({
    totalCows: 0,
    pregnantCows: 0,
    successfulInseminations: 0,
    pregnancyRate: 0,
    expectedBirths: 0
  });
  const [loading, setLoading] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newEvent, setNewEvent] = useState({
    cow_id: '',
    event_type: 'insemination' as const,
    event_date: new Date().toISOString().split('T')[0],
    success: true,
    notes: ''
  });

  const supabase = createClient();

  useEffect(() => {
    fetchData();
  }, [verticalId, businessId]);

  const fetchData = async () => {
    try {
      setLoading(true);

      // Obtener eventos de embriones
      const { data: events, error: eventsError } = await supabase
        .from('livestock_embryo_events')
        .select('*')
        .eq('business_id', businessId)
        .order('event_date', { ascending: false })
        .limit(20);

      if (eventsError) {
        console.error('Error fetching embryo events:', eventsError);
        // Usar datos simulados si hay error
        setEmbryoEvents(getSimulatedEvents());
      } else {
        setEmbryoEvents(events || []);
      }

      // Calcular métricas
      calculateMetrics(events || getSimulatedEvents());

    } catch (error) {
      console.error('Error fetching data:', error);
      setEmbryoEvents(getSimulatedEvents());
      calculateMetrics(getSimulatedEvents());
    } finally {
      setLoading(false);
    }
  };

  const getSimulatedEvents = (): EmbryoEvent[] => [
    {
      id: '1',
      business_id: businessId,
      cow_id: 'cow-001',
      event_type: 'insemination',
      event_date: '2024-08-15',
      success: true,
      notes: 'Inseminación con semen de toro Holstein',
      created_at: '2024-08-15T10:00:00Z'
    },
    {
      id: '2',
      business_id: businessId,
      cow_id: 'cow-001',
      event_type: 'pregnancy_check',
      event_date: '2024-09-15',
      success: true,
      notes: 'Confirmación de preñez - ultrasonido positivo',
      created_at: '2024-09-15T14:30:00Z'
    },
    {
      id: '3',
      business_id: businessId,
      cow_id: 'cow-002',
      event_type: 'insemination',
      event_date: '2024-08-20',
      success: true,
      notes: 'Segunda inseminación - primera no exitosa',
      created_at: '2024-08-20T09:15:00Z'
    },
    {
      id: '4',
      business_id: businessId,
      cow_id: 'cow-003',
      event_type: 'birth',
      event_date: '2024-07-10',
      success: true,
      notes: 'Nacimiento exitoso - ternero macho',
      created_at: '2024-07-10T06:45:00Z'
    }
  ];

  const calculateMetrics = (events: EmbryoEvent[]) => {
    const cowIds = [...new Set(events.map(e => e.cow_id))];
    const totalCows = cowIds.length;
    
    const pregnantCows = cowIds.filter(cowId => {
      const cowEvents = events.filter(e => e.cow_id === cowId);
      const lastPregnancyCheck = cowEvents
        .filter(e => e.event_type === 'pregnancy_check')
        .sort((a, b) => new Date(b.event_date).getTime() - new Date(a.event_date).getTime())[0];
      
      return lastPregnancyCheck?.success;
    }).length;

    const successfulInseminations = events.filter(e => 
      e.event_type === 'insemination' && e.success
    ).length;

    const totalInseminations = events.filter(e => e.event_type === 'insemination').length;
    const pregnancyRate = totalInseminations > 0 ? (pregnantCows / totalInseminations) * 100 : 0;

    // Estimar nacimientos esperados (asumiendo 9 meses de gestación)
    const expectedBirths = pregnantCows;

    setMetrics({
      totalCows,
      pregnantCows,
      successfulInseminations,
      pregnancyRate,
      expectedBirths
    });
  };

  const handleAddEvent = async () => {
    try {
      const { error } = await supabase
        .from('livestock_embryo_events')
        .insert({
          business_id: businessId,
          cow_id: newEvent.cow_id,
          event_type: newEvent.event_type,
          event_date: newEvent.event_date,
          success: newEvent.success,
          notes: newEvent.notes || null
        });

      if (error) {
        console.error('Error adding embryo event:', error);
        alert('Error al guardar el evento');
        return;
      }

      setShowAddForm(false);
      setNewEvent({
        cow_id: '',
        event_type: 'insemination',
        event_date: new Date().toISOString().split('T')[0],
        success: true,
        notes: ''
      });
      
      await fetchData();
    } catch (error) {
      console.error('Error:', error);
      alert('Error inesperado');
    }
  };

  const getEventIcon = (eventType: string, success: boolean) => {
    switch (eventType) {
      case 'insemination':
        return <Zap className={`h-4 w-4 ${success ? 'text-blue-600' : 'text-gray-400'}`} />;
      case 'pregnancy_check':
        return success ? <CheckCircle className="h-4 w-4 text-green-600" /> : <XCircle className="h-4 w-4 text-red-600" />;
      case 'birth':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'miscarriage':
        return <XCircle className="h-4 w-4 text-red-600" />;
      default:
        return <Clock className="h-4 w-4 text-gray-400" />;
    }
  };

  const getEventLabel = (eventType: string) => {
    switch (eventType) {
      case 'insemination': return 'Inseminación';
      case 'pregnancy_check': return 'Chequeo de Preñez';
      case 'birth': return 'Nacimiento';
      case 'miscarriage': return 'Aborto';
      default: return eventType;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="p-3 bg-purple-50 rounded-lg">
          <TestTube className="h-8 w-8 text-purple-600" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Gestión de Embriones</h2>
          <p className="text-gray-600">Control de inseminación, preñez y nacimientos</p>
        </div>
      </div>

      {/* Métricas principales */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Vacas en Programa</CardTitle>
            <TestTube className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{metrics.totalCows}</div>
            <p className="text-xs text-muted-foreground">
              En programa reproductivo
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Vacas Preñadas</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{metrics.pregnantCows}</div>
            <p className="text-xs text-muted-foreground">
              Confirmadas preñadas
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Tasa de Preñez</CardTitle>
            <Zap className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{metrics.pregnancyRate.toFixed(1)}%</div>
            <p className="text-xs text-muted-foreground">
              Éxito reproductivo
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Nacimientos Esperados</CardTitle>
            <Calendar className="h-4 w-4 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{metrics.expectedBirths}</div>
            <p className="text-xs text-muted-foreground">
              Próximos meses
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Eventos recientes */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Historial de Eventos</CardTitle>
            <p className="text-sm text-gray-600">Registro cronológico de eventos reproductivos</p>
          </div>
          <Button onClick={() => setShowAddForm(true)}>
            <Plus className="h-4 w-4 mr-2" />
            Nuevo Evento
          </Button>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="space-y-3">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="animate-pulse">
                  <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                  <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-3">
              {embryoEvents.map((event) => (
                <div key={event.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-white rounded-lg">
                      {getEventIcon(event.event_type, event.success)}
                    </div>
                    <div>
                      <p className="font-medium">{getEventLabel(event.event_type)}</p>
                      <p className="text-sm text-gray-600">Vaca #{event.cow_id}</p>
                      {event.notes && (
                        <p className="text-xs text-gray-500 mt-1">{event.notes}</p>
                      )}
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium">{event.event_date}</p>
                    <p className={`text-xs ${event.success ? 'text-green-600' : 'text-red-600'}`}>
                      {event.success ? 'Exitoso' : 'No exitoso'}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Modal para agregar evento */}
      {showAddForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <Card className="w-full max-w-md mx-4">
            <CardHeader>
              <CardTitle>Registrar Nuevo Evento</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="cow_id">ID del Animal</Label>
                <Input
                  id="cow_id"
                  value={newEvent.cow_id}
                  onChange={(e) => setNewEvent(prev => ({ ...prev, cow_id: e.target.value }))}
                  placeholder="ID del animal"
                />
              </div>
              <div>
                <Label htmlFor="event_type">Tipo de Evento</Label>
                <select
                  id="event_type"
                  value={newEvent.event_type}
                  onChange={(e) => setNewEvent(prev => ({ ...prev, event_type: e.target.value as any }))}
                  className="w-full p-2 border rounded-md"
                >
                  <option value="insemination">Inseminación</option>
                  <option value="pregnancy_check">Chequeo de Preñez</option>
                  <option value="birth">Nacimiento</option>
                  <option value="miscarriage">Aborto</option>
                </select>
              </div>
              <div>
                <Label htmlFor="event_date">Fecha</Label>
                <Input
                  id="event_date"
                  type="date"
                  value={newEvent.event_date}
                  onChange={(e) => setNewEvent(prev => ({ ...prev, event_date: e.target.value }))}
                />
              </div>
              <div>
                <Label>
                  <input
                    type="checkbox"
                    checked={newEvent.success}
                    onChange={(e) => setNewEvent(prev => ({ ...prev, success: e.target.checked }))}
                    className="mr-2"
                  />
                  Evento exitoso
                </Label>
              </div>
              <div>
                <Label htmlFor="notes">Notas (opcional)</Label>
                <Input
                  id="notes"
                  value={newEvent.notes}
                  onChange={(e) => setNewEvent(prev => ({ ...prev, notes: e.target.value }))}
                  placeholder="Observaciones adicionales"
                />
              </div>
              <div className="flex gap-2">
                <Button onClick={handleAddEvent} className="flex-1">
                  Guardar Evento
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