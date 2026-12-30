(function () {
  const cfg = window.ENERGIA_CONFIG;
  const form = document.getElementById("form-aerotermia");
  if (!form) return;

  document.getElementById("precio-elec").value = cfg.aerotermia.precioKwhElec;
  document.getElementById("precio-gas").value = cfg.aerotermia.precioKwhGas;
  document.getElementById("scop").value = cfg.aerotermia.scopDefecto;
  document.getElementById("eficiencia-gas").value = Math.round(cfg.aerotermia.eficienciaGasDefecto * 100);

  function eur(n) {
    return new Intl.NumberFormat("es-ES", { style: "currency", currency: "EUR" }).format(n);
  }

  function actualizar() {
    const m2 = Math.max(20, parseFloat(document.getElementById("m2").value) || 0);
    const demandaM2 = parseFloat(document.getElementById("zona").value) || 70; // kWh térmicos/m²·año
    const scop = Math.max(1.5, parseFloat(document.getElementById("scop").value) || 3.6);
    const eficGas = Math.min(1.05, Math.max(0.5, (parseFloat(document.getElementById("eficiencia-gas").value) || 90) / 100));
    const precioElec = Math.max(0, parseFloat(document.getElementById("precio-elec").value) || 0);
    const precioGas = Math.max(0, parseFloat(document.getElementById("precio-gas").value) || 0);
    const inversion = Math.max(0, parseFloat(document.getElementById("inversion").value) || 0);

    const demandaTermica = m2 * demandaM2; // kWh/año necesarios en vivienda
    const kwhGas = demandaTermica / eficGas;
    const kwhElec = demandaTermica / scop;

    const costeGas = kwhGas * precioGas;
    const costeAero = kwhElec * precioElec;
    const ahorroAnual = costeGas - costeAero;
    const payback = ahorroAnual > 0 ? inversion / ahorroAnual : null;

    document.getElementById("res-ahorro-anual").textContent = eur(ahorroAnual);
    document.getElementById("res-demanda").textContent = Math.round(demandaTermica).toLocaleString("es-ES") + " kWh/año";
    document.getElementById("res-coste-gas").textContent = eur(costeGas);
    document.getElementById("res-coste-aero").textContent = eur(costeAero);
    document.getElementById("res-kwh-gas").textContent = Math.round(kwhGas).toLocaleString("es-ES") + " kWh";
    document.getElementById("res-kwh-aero").textContent = Math.round(kwhElec).toLocaleString("es-ES") + " kWh";
    document.getElementById("res-payback").textContent = payback
      ? payback.toFixed(1).replace(".", ",") + " años"
      : "No se amortiza con estos precios";
  }

  form.addEventListener("input", actualizar);
  form.addEventListener("submit", (e) => { e.preventDefault(); actualizar(); });
  actualizar();
})();
