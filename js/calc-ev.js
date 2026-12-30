(function () {
  const form = document.getElementById("calc-form");
  if (!form) return;

  const fmtEur = (n) =>
    new Intl.NumberFormat("es-ES", { style: "currency", currency: "EUR" }).format(n);

  function calcular() {
    const km = Math.max(0, Number(document.getElementById("km-ano").value) || 0);
    const kwh100 = Math.max(0, Number(document.getElementById("kwh-100").value) || 0);
    const precioKwh = Math.max(0, Number(document.getElementById("precio-kwh").value) || 0);
    const perdidas = Math.min(90, Math.max(0, Number(document.getElementById("perdidas-pct").value) || 0)) / 100;
    const litros100 = Math.max(0, Number(document.getElementById("litros-100").value) || 0);
    const precioLitro = Math.max(0, Number(document.getElementById("precio-litro").value) || 0);

    const ev100 = (kwh100 / (1 - perdidas)) * precioKwh;
    const gas100 = litros100 * precioLitro;
    const evAnual = (km / 100) * ev100;
    const gasAnual = (km / 100) * gas100;
    const ahorroAnual = gasAnual - evAnual;

    document.getElementById("res-ev-100").textContent = fmtEur(ev100);
    document.getElementById("res-gas-100").textContent = fmtEur(gas100);
    document.getElementById("res-ev-anual").textContent = fmtEur(evAnual);
    document.getElementById("res-gas-anual").textContent = fmtEur(gasAnual);
    document.getElementById("res-ahorro-anual").textContent = fmtEur(ahorroAnual);
  }

  form.addEventListener("input", calcular);
  document.addEventListener("DOMContentLoaded", calcular);
  calcular();
})();
