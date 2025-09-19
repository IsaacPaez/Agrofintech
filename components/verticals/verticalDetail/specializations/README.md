# Especializaciones de Verticales

Este módulo contiene componentes especializados para diferentes tipos de verticales ganaderos.

## Estructura

```
specializations/
├── index.ts                    # Exportaciones principales
├── types.ts                    # Tipos TypeScript compartidos
├── MetricsCard.tsx            # Componente base para métricas
├── PriceEditor.tsx            # Editor de precios por unidad
├── SpecializationRenderer.tsx # Renderizador principal
├── ExampleUsage.tsx           # Ejemplo de uso
└── dairy/
    └── DairySpecialization.tsx # Especialización de lechería
```

## Tipos de Especializaciones

### 1. Lechería (Dairy)
- **Métricas**: Producción total, promedio diario, mejor día, ingresos estimados
- **Registros**: Litros por día, calidad de leche
- **Precio**: Por litro

### 2. Ceba (Fattening) - *En desarrollo*
- **Métricas**: Peso promedio, ganancia de peso, valor total
- **Registros**: Peso por fecha
- **Precio**: Por kilogramo

### 3. Cría (Breeding) - *En desarrollo*
- **Métricas**: Tasa de natalidad, peso al nacer, eficiencia maternal
- **Registros**: Eventos de nacimiento
- **Precio**: Por evento

### 4. Embriones (Embryo) - *En desarrollo*
- **Métricas**: Tasa de éxito, distribución por grado
- **Registros**: Eventos de transferencia, colección
- **Precio**: Por procedimiento

## Uso Básico

```tsx
import { SpecializationRenderer } from '@/components/verticals/verticalDetail/specializations';

function VerticalDetail({ livestock, vertical }) {
  const handleMetricsUpdate = (metrics) => {
    console.log('Nuevas métricas:', metrics);
  };

  return (
    <SpecializationRenderer
      verticalType={vertical.type} // 'dairy' | 'fattening' | 'breeding' | 'embryo'
      livestockId={livestock.id}
      verticalId={vertical.id}
      onMetricsUpdate={handleMetricsUpdate}
    />
  );
}
```

## Componentes Individuales

### MetricsCard
Componente reutilizable para mostrar métricas:

```tsx
<MetricsCard
  title="Producción Total"
  value="125.5 L"
  trend="up"
  color="blue"
  icon={<Milk className="h-5 w-5" />}
/>
```

### PriceEditor
Editor de precios por unidad:

```tsx
<PriceEditor
  currentPrice={2.50}
  unit="litro"
  verticalType="dairy"
  onPriceUpdate={handlePriceUpdate}
/>
```

## Datos Simulados

Actualmente los componentes usan datos simulados. Para integrar con Supabase:

1. Reemplazar las funciones `loadDairyData()` con llamadas reales a la API
2. Implementar las funciones de guardado en `handleAddRecord()`
3. Conectar con las tablas: `livestock_milk_records`, `livestock_weight_records`, etc.

## Tablas de Base de Datos

```sql
-- Registros de leche
CREATE TABLE livestock_milk_records (
  id TEXT PRIMARY KEY,
  livestock_id TEXT NOT NULL,
  vertical_id TEXT NOT NULL,
  date DATE NOT NULL,
  liters DECIMAL(10,2) NOT NULL,
  quality TEXT CHECK (quality IN ('excelente', 'buena', 'regular')),
  notes TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Registros de peso (para ceba)
CREATE TABLE livestock_weight_records (
  id TEXT PRIMARY KEY,
  livestock_id TEXT NOT NULL,
  vertical_id TEXT NOT NULL,
  date DATE NOT NULL,
  weight_kg DECIMAL(10,2) NOT NULL,
  notes TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Eventos de nacimiento (para cría)
CREATE TABLE livestock_birth_events (
  id TEXT PRIMARY KEY,
  livestock_id TEXT NOT NULL, -- madre
  vertical_id TEXT NOT NULL,
  birth_date DATE NOT NULL,
  calf_id TEXT, -- ternero
  birth_weight DECIMAL(10,2),
  notes TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Eventos de embriones
CREATE TABLE livestock_embryo_events (
  id TEXT PRIMARY KEY,
  livestock_id TEXT NOT NULL,
  vertical_id TEXT NOT NULL,
  event_type TEXT NOT NULL,
  event_date DATE NOT NULL,
  embryo_grade TEXT,
  notes TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);
```

## Extensión

Para agregar nuevas especializaciones:

1. Crear interfaces en `types.ts`
2. Crear componente en nueva carpeta (ej: `poultry/PoultrySpecialization.tsx`)
3. Agregar case en `SpecializationRenderer.tsx`
4. Exportar en `index.ts`

## Estado de Desarrollo

- ✅ **Lechería**: Completamente funcional con datos simulados
- ⚠️ **Ceba**: Estructura creada, pendiente implementación
- ⚠️ **Cría**: Estructura creada, pendiente implementación  
- ⚠️ **Embriones**: Estructura creada, pendiente implementación
