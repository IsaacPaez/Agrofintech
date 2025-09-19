// LivestockDashboard.tsx - Dashboard principal del sistema livestock
"use client";

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Plus, 
  BarChart3, 
  Users, 
  DollarSign,
  Activity,
  ArrowLeft
} from 'lucide-react';
import { useRouter } from 'next/navigation';
import { type LivestockCow, type LivestockFilterOptions } from './types';
import { useLivestockData } from './hooks/useLivestockData';
import { useVerticalData } from './hooks/useVerticalData';
import LivestockStatsComponent from './components/LivestockStats';
import LivestockTable from './components/LivestockTable';
import LivestockForm from './components/LivestockForm';
import LivestockDetail from './components/LivestockDetail';
import { DairySpecializationSimple } from './specializations/DairySpecializationSimple';
import { CattleFatteningSpecialization } from './specializations/CattleFatteningSpecialization';
import { EmbryoSpecialization } from './specializations/EmbryoSpecialization';
import { BreedingSpecialization } from './specializations/BreedingSpecialization';
import { mapVerticalNameToType, getVerticalDisplayName } from './utils/verticalMapping';

interface LivestockDashboardProps {
  businessId: string;
  verticalId: string; // Requerido para obtener datos de la vertical
  customization?: {
    title?: string;
    description?: string;
    enabledFeatures?: string[];
    customColumns?: string[];
  };
}

export default function LivestockDashboard({
  businessId,
  verticalId,
  customization = {}
}: LivestockDashboardProps) {
  const router = useRouter();
  
  // Obtener datos reales de la vertical desde la base de datos
  const { 
    vertical, 
    loading: verticalLoading, 
    error: verticalError, 
    updatePrice: updateVerticalPrice 
  } = useVerticalData(verticalId);
  
  const { 
    cows, 
    loading, 
    error, 
    stats, 
    // addCow, // comentado hasta que se use
    updateCow, 
    deleteCow, 
    refetch 
  } = useLivestockData(businessId, verticalId);
  
  // Determinar si hay especialización disponible basado en los datos reales de la vertical
  const verticalName = vertical?.name || '';
  const specializationType = verticalName ? mapVerticalNameToType(verticalName) : null;
  const hasSpecialization = specializationType !== null;
  const specializationLabel = specializationType ? getVerticalDisplayName(specializationType) : 'Especialización';
  
  // 🔍 DEBUG: Logs para verificar la especialización
  console.log('🔍 LivestockDashboard DEBUG:', {
    vertical,
    verticalName,
    specializationType,
    hasSpecialization,
    specializationLabel
  });
  
  // Establecer pestaña por defecto (especialización si está disponible)
  const defaultTab = hasSpecialization ? 'specialization' : 'overview';
  const [activeTab, setActiveTab] = useState<'overview' | 'specialization' | 'animals' | 'analytics'>(defaultTab);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingCow, setEditingCow] = useState<LivestockCow | null>(null);
  const [selectedCowId, setSelectedCowId] = useState<string | null>(null);
  const [filters] = useState<LivestockFilterOptions>({});

  const handleAddCow = async (/* cowData: LivestockCow */) => {
    try {
      // La función addCow del hook ya maneja la inserción
      // Solo necesitamos cerrar el formulario, el hook actualizará el estado
      setShowAddForm(false);
      // Refrescar los datos para asegurar sincronización
      await refetch();
    } catch (error) {
      console.error('Error adding cow:', error);
    }
  };

  const handleEditCow = async (cowData: LivestockCow) => {
    if (!editingCow) return;
    
    try {
      await updateCow(editingCow.id, cowData);
      setEditingCow(null);
    } catch (error) {
      console.error('Error updating cow:', error);
    }
  };

  const handleDeleteCow = async (cowId: string) => {
    if (!confirm('¿Estás seguro de que quieres eliminar este animal?')) return;
    
    try {
      await deleteCow(cowId);
    } catch (error) {
      console.error('Error deleting cow:', error);
    }
  };

  const defaultColumns = ['tag', 'name', 'breed', 'age', 'status', 'verticals', 'acquisition_date'];
  const tableColumns = customization.customColumns || defaultColumns;

  // Manejo de errores
  if (error || verticalError) {
    return (
      <Card>
        <CardContent className="text-center py-8">
          <p className="text-red-600">Error: {error || verticalError}</p>
          <Button onClick={refetch} className="mt-4">
            Reintentar
          </Button>
        </CardContent>
      </Card>
    );
  }

  // Mostrar loading si aún está cargando datos críticos
  if (verticalLoading) {
    return (
      <Card>
        <CardContent className="text-center py-8">
          <p className="text-gray-600">Cargando información de la vertical...</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4 sm:space-y-6 p-4 sm:p-0">
      {/* Header */}
      <div className="space-y-3 sm:space-y-4">
        {/* Back button */}
        <div className="flex items-center">
          <Button
            variant="ghost"
            onClick={() => router.push(`/business/${businessId}/verticals`)}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900 px-0 text-sm sm:text-base"
          >
            <ArrowLeft className="h-4 w-4" />
            <span className="hidden sm:inline">Volver al negocio</span>
            <span className="sm:hidden">Volver</span>
          </Button>
        </div>
        
        {/* Title section */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4">
          <div className="min-w-0 flex-1">
            <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 truncate">
              {customization.title || `Gestión de ${verticalName || 'Ganado'}`}
            </h1>
            {customization.description ? (
              <p className="text-gray-600 mt-1">{customization.description}</p>
            ) : (
              <p className="text-gray-600 mt-1 text-sm sm:text-base">Sistema integral para la gestión de tu rebaño</p>
            )}
          </div>
          <div className="flex-shrink-0">
            <Button 
              onClick={() => setShowAddForm(true)} 
              className="flex items-center gap-2 w-full sm:w-auto text-sm sm:text-base"
              size="sm"
            >
              <Plus className="h-4 w-4" />
              <span className="hidden sm:inline">Agregar Animal</span>
              <span className="sm:hidden">Agregar</span>
            </Button>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as 'overview' | 'specialization' | 'animals' | 'analytics')}>
        <TabsList className={`grid w-full ${hasSpecialization ? 'grid-cols-4' : 'grid-cols-3'} h-auto`}>
          <TabsTrigger value="overview" className="flex items-center gap-1 sm:gap-2 py-2 sm:py-3 text-xs sm:text-sm">
            <Activity className="h-3 w-3 sm:h-4 sm:w-4" />
            <span>Resumen</span>
          </TabsTrigger>
          {hasSpecialization && (
            <TabsTrigger value="specialization" className="flex items-center gap-1 sm:gap-2 py-2 sm:py-3 text-xs sm:text-sm">
              <DollarSign className="h-3 w-3 sm:h-4 sm:w-4" />
              <span className="hidden sm:inline">{specializationLabel}</span>
              <span className="sm:hidden">Esp.</span>
            </TabsTrigger>
          )}
          <TabsTrigger value="animals" className="flex items-center gap-1 sm:gap-2 py-2 sm:py-3 text-xs sm:text-sm">
            <Users className="h-3 w-3 sm:h-4 sm:w-4" />
            <span>Animales</span>
          </TabsTrigger>
          <TabsTrigger value="analytics" className="flex items-center gap-1 sm:gap-2 py-2 sm:py-3 text-xs sm:text-sm">
            <BarChart3 className="h-3 w-3 sm:h-4 sm:w-4" />
            <span>Análisis</span>
          </TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
          {/* Statistics */}
          <LivestockStatsComponent stats={stats} loading={loading} />

          {/* Recent Activity */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Animales Recientes</CardTitle>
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
                ) : cows.length > 0 ? (
                  <div className="space-y-3">
                    {cows.slice(0, 5).map((cow: LivestockCow) => (
                      <div key={cow.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div>
                          <p className="font-medium">{cow.name || 'Sin nombre'}</p>
                          <p className="text-sm text-gray-600">#{cow.tag} • {cow.breed}</p>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setSelectedCowId(cow.id)}
                        >
                          Ver
                        </Button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-500 text-center py-4">
                    No hay animales registrados aún
                  </p>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Acciones Rápidas</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button 
                  variant="outline" 
                  className="w-full justify-start"
                  onClick={() => setShowAddForm(true)}
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Registrar Nuevo Animal
                </Button>
                <Button 
                  variant="outline" 
                  className="w-full justify-start"
                  onClick={() => setActiveTab('animals')}
                >
                  <Users className="h-4 w-4 mr-2" />
                  Ver Todos los Animales
                </Button>
                <Button 
                  variant="outline" 
                  className="w-full justify-start"
                  onClick={() => setActiveTab('analytics')}
                >
                  <BarChart3 className="h-4 w-4 mr-2" />
                  Ver Reportes
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Specialization Tab */}
        {hasSpecialization && (
          <TabsContent value="specialization" className="space-y-6">
            <div className="bg-white rounded-lg border">
              <div className="border-b border-gray-200 p-6">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-blue-50 rounded-lg">
                    <DollarSign className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <h2 className="text-xl font-semibold text-gray-800">
                      Gestión de {specializationLabel}
                    </h2>
                    <p className="text-gray-600 text-sm">
                      Métricas específicas y registros detallados para tu vertical de {specializationLabel.toLowerCase()}
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="p-6">
                {/* RENDERIZADO DINÁMICO DE ESPECIALIZACIÓN */}
                {specializationType === 'dairy' && (
                  <DairySpecializationSimple 
                    verticalId={verticalId}
                    businessId={businessId}
                    verticalPrice={vertical?.price}
                    onPriceUpdate={updateVerticalPrice}
                  />
                )}
                {specializationType === 'fattening' && (
                  <CattleFatteningSpecialization
                    verticalId={verticalId}
                    businessId={businessId}
                  />
                )}
                {specializationType === 'embryo' && (
                  <EmbryoSpecialization
                    verticalId={verticalId}
                    businessId={businessId}
                  />
                )}
                {specializationType === 'breeding' && (
                  <BreedingSpecialization
                    verticalId={verticalId}
                    businessId={businessId}
                  />
                )}
              </div>
            </div>
          </TabsContent>
        )}

        {/* Animals Tab */}
        <TabsContent value="animals" className="space-y-6">
          <LivestockTable
            cows={cows}
            loading={loading}
            businessId={businessId}
            verticalId={verticalId}
            filters={filters}
            columns={tableColumns}
            refreshTrigger={0}
            onRefresh={refetch}
            onAdd={() => setShowAddForm(true)}
            onEdit={setEditingCow}
            onDelete={handleDeleteCow}
            onViewDetails={setSelectedCowId}
          />
        </TabsContent>

        {/* Analytics Tab */}
        <TabsContent value="analytics" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Distribución por Estado</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8 text-gray-500">
                  <BarChart3 className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p>Gráficos de análisis en desarrollo</p>
                  <p className="text-sm mt-2">
                    Próximamente: distribución por edad, raza, estado reproductivo, etc.
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Tendencias de Crecimiento</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8 text-gray-500">
                  <DollarSign className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p>Análisis financiero en desarrollo</p>
                  <p className="text-sm mt-2">
                    Próximamente: ROI, costos por animal, proyecciones, etc.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      {/* Modals */}
      <LivestockForm
        businessId={businessId}
        verticalId={verticalId || undefined}
        isOpen={showAddForm}
        onClose={() => setShowAddForm(false)}
        onSuccess={handleAddCow}
      />

      <LivestockForm
        businessId={businessId}
        verticalId={verticalId || undefined}
        cow={editingCow || undefined}
        isOpen={!!editingCow}
        onClose={() => setEditingCow(null)}
        onSuccess={handleEditCow}
      />

      {selectedCowId && (
        <LivestockDetail
          cowId={selectedCowId}
          businessId={businessId}
          isOpen={!!selectedCowId}
          onClose={() => setSelectedCowId(null)}
        />
      )}
    </div>
  );
}
