// ================================================================
//  ItemCarrito.js
//  Representa un producto dentro del carrito junto a su cantidad.
//  Calcula el subtotal de forma encapsulada.
// ================================================================

class ItemCarrito {
  /**
   * @param {Producto} producto  – instancia de cualquier subclase de Producto
   * @param {number}   cantidad  – unidades seleccionadas (mínimo 1)
   */
  constructor(producto, cantidad = 1) {
    this._producto = producto;
    this._cantidad = cantidad;
  }

  // ── Getters ───────────────────────────────────────────────────
  get producto() { return this._producto; }
  get cantidad()  { return this._cantidad; }

  /** Setter con validación: la cantidad nunca puede ser negativa. */
  set cantidad(valor) {
    if (valor < 0) throw new RangeError("La cantidad no puede ser negativa.");
    this._cantidad = valor;
  }

  /** Subtotal calculado: precio unitario × cantidad. */
  get subtotal() {
    return this._producto.obtenerPrecio() * this._cantidad;
  }
}
