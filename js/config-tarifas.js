window.ENERGIA_CONFIG = {
  ultimaRevision: "2026-12",
  // Impuestos y recargos orientativos sobre electricidad (España)
  iee: 0.0511269632, // Impuesto Especial sobre la Electricidad (~5,11%)
  iva: 0.21,         // IVA general (21%)
  // Valores orientativos editables por el usuario en las calculadoras
  potencia: {
    precioP1Dia: 0.085, // €/kW·día (punta)
    precioP2Dia: 0.025  // €/kW·día (valle)
  },
  aerotermia: {
    precioKwhElec: 0.16,      // €/kWh
    precioKwhGas: 0.075,      // €/kWh
    scopDefecto: 3.6,         // SCOP aerotermia
    eficienciaGasDefecto: 0.9 // Caldera condensación
  }
};
