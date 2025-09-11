# Sistema de Gestión de Livestock

## Descripción

Este es un sistema completo y modular para la gestión de ganado que puede ser utilizado como plantilla base para todas las verticales ganaderas (lechería, engorde, cría, apicultura, etc.). El sistema está diseñado con responsabilidades únicas para cada componente y está completamente tipado.

## Características Principales

### 🐄 Gestión de Animales
- **Registro completo**: Etiqueta, nombre, raza, fecha de nacimiento, estado
- **Tipos de adquisición**: Compra, nacimiento, donación, transferencia
- **Estados**: Activo, preñada, inactivo, vendido, fallecido
- **Información económica**: Precio de compra, valor estimado

### 🧬 Genealogía
- **Registro de padres**: Padre (toro) y madre (vaca)
- **Árbol genealógico**: Visualización de ancestros y descendencia
- **Eventos de nacimiento**: Registro detallado de nacimientos
- **Relaciones familiares**: Seguimiento de líneas genéticas

### 📊 Estadísticas y Análisis
- **KPIs principales**: Total de animales, activos, preñadas, ganado joven
- **Métricas financieras**: Valor total del inventario, gastos mensuales
- **Análisis de edad**: Edad promedio del rebaño, distribución etaria
- **Reportes exportables**: CSV con información completa

### 💰 Gestión Económica
- **Registro de gastos**: Compra, alimentación, veterinaria, mantenimiento
- **Tracking financiero**: Asociación de gastos por animal
- **Valoración**: Cálculo automático del valor del inventario

## Arquitectura del Sistema

### Estructura de Archivos

```
livestock/
├── types.ts                     # Definiciones de tipos TypeScript
├── utils.ts                     # Utilidades y funciones helper
├── LivestockDashboard.tsx       # Componente principal del dashboard
├── index.ts                     # Exportaciones del módulo
├── hooks/
│   ├── useLivestockData.ts      # Hook para gestión de datos
│   └── useGenealogy.ts          # Hook para genealogía
└── components/
    ├── LivestockStats.tsx       # Componente de estadísticas
    ├── LivestockTable.tsx       # Tabla principal de animales
    ├── LivestockForm.tsx        # Formulario de agregar/editar
    └── LivestockDetail.tsx      # Vista detallada de animal
```

### Principios de Diseño

1. **Responsabilidad Única**: Cada componente tiene una función específica
2. **Composición**: Los componentes se pueden combinar para crear interfaces personalizadas
3. **Reutilización**: El sistema sirve como plantilla para múltiples verticales
4. **Tipado Completo**: Todo el código está tipado con TypeScript
5. **Hooks Personalizados**: Lógica de negocio separada de la presentación

## Uso del Sistema

### Implementación Básica

```tsx
import { LivestockDashboard } from '@/components/verticals/verticalDetail/livestock';

export default function VerticalPage() {
  return (
    <LivestockDashboard
      businessId="business-123"
      verticalId="vertical-456"
      verticalName="Lechería"
    />
  );
}
```

### Personalización por Vertical

```tsx
<LivestockDashboard
  businessId={businessId}
  verticalId={verticalId}
  verticalName="Engorde"
  customization={{
    title: "Gestión de Engorde",
    description: "Control de ganado en proceso de engorde",
    enabledFeatures: ['analytics', 'expenses'],
    customColumns: ['tag', 'name', 'breed', 'weight', 'status']
  }}
/>
```

### Uso de Componentes Individuales

```tsx
import { 
  LivestockTable, 
  LivestockStats, 
  useLivestockData 
} from '@/components/verticals/verticalDetail/livestock';

export default function CustomDashboard() {
  const { cows, stats, loading } = useLivestockData(businessId, verticalId);
  
  return (
    <div>
      <LivestockStats stats={stats} loading={loading} />
      <LivestockTable
        cows={cows}
        businessId={businessId}
        verticalId={verticalId}
        columns={['tag', 'name', 'breed', 'age']}
        onRefresh={() => {}}
      />
    </div>
  );
}
```

## Esquema de Base de Datos

### Tabla livestock_cows

```sql
CREATE TABLE livestock_cows (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    business_id UUID NOT NULL,
    vertical_id UUID,
    tag VARCHAR NOT NULL,
    name VARCHAR NOT NULL,
    breed VARCHAR NOT NULL,
    birth_date DATE NOT NULL,
    status VARCHAR DEFAULT 'active',
    acquisition_type VARCHAR DEFAULT 'purchase',
    acquisition_date DATE,
    purchase_price DECIMAL(10,2),
    seller_name VARCHAR(255),
    father_id UUID REFERENCES livestock_cows(id),
    mother_id UUID REFERENCES livestock_cows(id),
    notes TEXT,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);
```

### Tabla livestock_birth_events

```sql
CREATE TABLE livestock_birth_events (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    business_id UUID NOT NULL,
    calf_id UUID REFERENCES livestock_cows(id),
    dam_id UUID REFERENCES livestock_cows(id),
    sire_id UUID REFERENCES livestock_cows(id),
    birth_date DATE NOT NULL,
    birth_weight DECIMAL(10,2),
    notes TEXT,
    created_at TIMESTAMP DEFAULT NOW()
);
```

### Tabla livestock_expenses

```sql
CREATE TABLE livestock_expenses (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    business_id UUID NOT NULL,
    vertical_id UUID NOT NULL,
    cow_id UUID REFERENCES livestock_cows(id),
    expense_type VARCHAR(50) NOT NULL,
    amount DECIMAL(10,2) NOT NULL,
    description TEXT,
    date DATE NOT NULL,
    supplier_name VARCHAR(255),
    notes TEXT,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);
```

## Customización por Vertical

### Lechería (Dairy)
- Enfoque en producción de leche
- Registro de ordeños
- Control de vacas lactantes
- Métricas de producción diaria

### Engorde (Fattening)
- Control de peso y ganancia
- Seguimiento de alimentación
- Métricas de conversión alimenticia
- Proyecciones de venta

### Cría (Breeding)
- Programa reproductivo
- Control de servicios y gestación
- Registro de partos
- Selección genética

### Apicultura (Beekeeping)
- Gestión de colmenas
- Producción de miel
- Control sanitario
- Registro de reinas

## Hooks Disponibles

### useLivestockData
Gestión completa de datos de ganado:
- `cows`: Array de animales
- `loading`: Estado de carga
- `stats`: Estadísticas calculadas
- `addCow()`: Agregar animal
- `updateCow()`: Actualizar animal
- `deleteCow()`: Eliminar animal
- `refetch()`: Recargar datos

### useGenealogy
Gestión de información genealógica:
- `getParents()`: Obtener padres de un animal
- `getChildren()`: Obtener hijos de un animal
- `getGenealogyTree()`: Construir árbol genealógico
- `createBirthEvent()`: Registrar nacimiento

## Utilidades Disponibles

- `calculateAge()`: Calcular edad a partir de fecha de nacimiento
- `formatCurrency()`: Formatear valores monetarios
- `formatDate()`: Formatear fechas
- `validateCowData()`: Validar datos de animal
- `exportCowsToCSV()`: Exportar datos a CSV
- `generateCowTag()`: Generar etiquetas automáticas

## Próximas Funcionalidades

### Versión 2.0
- [ ] Sistema de alertas (vacunación, servicio, parto)
- [ ] Integración con balanzas para peso automático
- [ ] Reportes avanzados con gráficos
- [ ] Módulo de inventario de alimentos
- [ ] API para dispositivos móviles

### Versión 2.1
- [ ] Integración con sistemas de ordeño
- [ ] Análisis genético avanzado
- [ ] Predicciones con IA
- [ ] Integración con sistemas veterinarios
- [ ] Marketplace para venta de animales

## Instalación y Setup

1. **Instalar dependencias**:
   ```bash
   npm install @supabase/supabase-js lucide-react
   ```

2. **Configurar base de datos**:
   - Ejecutar scripts SQL del directorio `database/`
   - Configurar políticas RLS en Supabase

3. **Importar componentes**:
   ```tsx
   import { LivestockDashboard } from '@/components/verticals/verticalDetail/livestock';
   ```

4. **Implementar en la página de vertical**:
   - Usar el componente principal `LivestockDashboard`
   - Personalizar según el tipo de vertical

## Contribución

Para contribuir al sistema:

1. Mantener el principio de responsabilidad única
2. Documentar todos los tipos TypeScript
3. Incluir pruebas para funciones críticas
4. Seguir el patrón de hooks para lógica de negocio
5. Mantener compatibilidad con las verticales existentes

## Soporte

Para soporte técnico o preguntas sobre implementación, consultar la documentación interna del proyecto o contactar al equipo de desarrollo.
