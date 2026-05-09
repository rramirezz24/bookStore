// ================================================================
//  Producto.js
//  Clase abstracta base para todos los artículos de la librería.
//  No puede instanciarse directamente (patrón abstracto en JS).
// ================================================================

class Producto {
  /**
   * @param {number} id
   * @param {string} nombre
   * @param {number} año
   * @param {string} genero
   * @param {number} precio
   * @param {string} imagen    – emoji representativo
   * @param {string} categoria – tipo de producto para filtros y carrito
   */
  constructor(id, nombre, año, genero, precio, imagen = "📦", categoria = genero) {
    // Patrón clase abstracta: impide instanciar Producto directamente
    if (new.target === Producto) {
      throw new Error("Producto es una clase abstracta y no puede instanciarse directamente.");
    }

    this._id       = id;
    this._nombre   = nombre;
    this._año      = año;
    this._genero   = genero;
    this._precio   = precio;
    this._imagen   = imagen;
    this._categoria = categoria;
  }

  // ── Getters (acceso controlado a propiedades privadas) ────────
  get id()        { return this._id; }
  get nombre()    { return this._nombre; }
  get año()       { return this._año; }
  get genero()    { return this._genero; }
  get precio()    { return this._precio; }
  get imagen()    { return this._imagen; }
  get categoria() { return this._categoria; }

  // ── Métodos de instancia ──────────────────────────────────────
  obtenerPrecio() {
    return this._precio;
  }

  /**
   * Método abstracto: cada subclase DEBE sobreescribirlo.
   * Lanza error si la subclase no lo implementa.
   */
  obtenerInfo() {
    throw new Error(`${this.constructor.name} debe implementar obtenerInfo().`);
  }

  toString() {
    return `[${this.constructor.name}] ${this._nombre} (${this._año}) — $${this._precio.toFixed(2)}`;
  }
}
