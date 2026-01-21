// src/utils/data.js

export const LUGARES_COMUNES = [
  "TEXTIMAX", "LANDEO", "SANTA ANITA", "SURCO", "MIRAFLORES",
  "CHORRILLOS", "SAN ISIDRO", "LA MOLINA", "SAN MIGUEL"
];

export const RUTAS_INICIALES = [
  { id: 1, origen: "TEXTIMAX", destino: "LANDEO", tipo: "IDA", peaje: 0, ruta: 18, km: 8 },
  { id: 2, origen: "TEXTIMAX", destino: "LANDEO", tipo: "IDA Y VUELTA", peaje: 6, ruta: 36, km: 16 }
];

export const CENTROS_INICIALES = [
  { id: "LAVANDERIA", nombre: "LAVANDERIA", usuario: "BETSABE", aprueba: "BETSABE" },
  { id: "LOGISTICA", nombre: "LOGISTICA", usuario: "JUAN", aprueba: "JUAN" },
  { id: "UDP", nombre: "UDP", usuario: "MARIA", aprueba: "MARIA" },
  { id: "ESTAMPADO", nombre: "ESTAMPADO", usuario: "LUISA", aprueba: "LUISA" },
  { id: "COMERCIAL", nombre: "COMERCIAL", usuario: "PEDRO", aprueba: "PEDRO" }
];

// --- NUEVO: DEFINICIÓN DE REGLAS ---
export const REGLAS_INICIALES = [
  { id: "REGLA_CENTROS", nombre: "Asignación de Centro de Costos", obligatorio: true, descripcion: "Vincula usuario y aprobador." },
  { id: "REGLA_RUTAS", nombre: "Autocompletado de Rutas", obligatorio: false, descripcion: "Sugiere precios y KM según origen/destino." }
];

export const KILOMETRAJE_INICIO = 7500;