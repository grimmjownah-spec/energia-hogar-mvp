(function () {
  const cfg = window.ENERGIA_CONFIG;
  const form = document.getElementById("form-potencia");
  if (!form) return;

  const setVal = (id, val) => { document.getElementById(id).value = val; };
  setVal("precio-p1", cfg.potencia.precioP1Dia);
  setVal("precio-p2", cfg.potencia.precioP2Dia);

  function eur(n) {
    return new Intl.NumberFormat("es-ES", { style: "currency", currency: "EUR" }).format(n);
  }

  function calcularAnual(p1, p2, precioP1, precioP2) {
    const base = (p1 * precioP1 + p2 * precioP2) * 365;
    const conIee = base * (1 + cfg.iee);
    const total = conIee * (1 + cfg.iva);
    return { base, total };
  }

  function actualizar() {
    const p1Actual = Math.max(0, parseFloat(document.getElementById("p1-actual").value) || 0);
    const p2Actual = Math.max(0, parseFloat(document.getElementById("p2-actual").value) || 0);
    const p1Nueva = Math.max(0, parseFloat(document.getElementById("p1-nueva").value) || 0);
    const p2Nueva = Math.max(0, parseFloat(document.getElementById("p2-nueva").value) || 0);
    const precioP1 = Math.max(0, parseFloat(document.getElementById("precio-p1").value) || 0);
    const precioP2 = Math.max(0, parseFloat(document.getElementById("precio-p2").value) || 0);

    const actual = calcularAnual(p1Actual, p2Actual, precioP1, precioP2);
    const nueva = calcularAnual(p1Nueva, p2Nueva, precioP1, precioP2);
    const ahorroAnual = actual.total - nueva.total;
    const ahorroMensual = ahorroAnual / 12;

    const kpiEl = document.getElementById("res-ahorro-anual");
    const estadoEl = document.getElementById("res-estado");
    kpiEl.textContent = eur(ahorroAnual);
    estadoEl.textContent = ahorroAnual >= 0
      ? "Ahorro anual estimado (impuestos incluidos)"
      : "Sobrecoste anual estimado (impuestos incluidos)";

    document.getElementById("res-actual-anual").textContent = eur(actual.total);
    document.getElementById("res-nueva-anual").textContent = eur(nueva.total);
    document.getElementById("res-ahorro-mes").textContent = eur(ahorroMensual);
    document.getElementById("res-base-actual").textContent = eur(actual.base);
    document.getElementById("res-base-nueva").textContent = eur(nueva.base);
  }

  form.addEventListener("input", actualizar);
  form.addEventListener("submit", (e) => { e.preventDefault(); actualizar(); });
  actualizar();
})();
