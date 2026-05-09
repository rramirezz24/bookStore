// ================================================================
//  Compra.js
//  Registra el método de pago, el monto y el estado de la
//  transacción. Sigue el modelo del diagrama UML.
// ================================================================

class Compra {
  /**
   * @param {string} metodoPago  – ej. "Tarjeta de crédito", "PSE"
   * @param {number} monto       – total a cobrar
   */
  constructor(metodoPago, monto) {
    this._metodoPago = metodoPago;
    this._monto      = monto;
    this._estado     = false; // false = pendiente, true = confirmada
  }

  // ── Getters ───────────────────────────────────────────────────
  get metodoPago() { return this._metodoPago; }
  get monto()      { return this._monto; }
  get estado()     { return this._estado; }

  // ── Métodos de ciclo de vida ──────────────────────────────────

  /** Marca la compra como exitosa y la registra en consola. */
  confirmar() {
    this._estado = true;
    console.info(
      `✅ Compra confirmada | Método: ${this._metodoPago} | Monto: $${this._monto.toFixed(2)}`
    );
  }

  /** Cancela la compra (estado vuelve a false). */
  cancelar() {
    this._estado = false;
    console.info("❌ Compra cancelada.");
  }

  /**
   * Indica si la compra fue realizada correctamente.
   * @returns {boolean}
   */
  esExitosa() {
    return this._estado;
  }

  toString() {
    const estado = this._estado ? "Confirmada" : "Pendiente";
    return `Compra [${estado}] | ${this._metodoPago} | $${this._monto.toFixed(2)}`;
  }
}
