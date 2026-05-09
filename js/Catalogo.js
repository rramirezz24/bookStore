// ================================================================
//  Catalogo.js
//  Almacena y gestiona el inventario de productos disponibles.
//  Provee búsqueda por nombre y filtrado por categoría.
// ================================================================

class Catalogo {
  constructor() {
    /** @type {Producto[]} */
    this._productos      = [];
    this._totalProductos = 0;
  }

  // ── Getters ───────────────────────────────────────────────────
  get totalProductos() { return this._totalProductos; }

  // ── Métodos CRUD ──────────────────────────────────────────────

  /**
   * Agrega un producto al catálogo.
   * @param {Producto} producto
   */
  agregarProducto(producto) {
    if (!(producto instanceof Producto)) {
      throw new TypeError("Solo se pueden agregar instancias de Producto.");
    }
    this._productos.push(producto);
    this._totalProductos++;
  }

  /**
   * Elimina un producto del catálogo por su id.
   * @param {number} id
   */
  eliminarProducto(id) {
    const antes = this._productos.length;
    this._productos = this._productos.filter(p => p.id !== id);
    if (this._productos.length < antes) this._totalProductos--;
  }

  // ── Búsqueda y filtrado ───────────────────────────────────────

  /**
   * Busca productos cuyo nombre contenga el término (sin importar mayúsculas).
   * @param {string} nombre
   * @returns {Producto[]}
   */
  buscarProducto(nombre) {
    const termino = nombre.toLowerCase().trim();
    return this._productos.filter(p =>
      p.nombre.toLowerCase().includes(termino)
    );
  }

  /**
   * Filtra productos por categoría exacta (case-insensitive).
   * @param {string} categoria  – "libro" | "manga" | "cuaderno"
   * @returns {Producto[]}
   */
  filtrarPorCategoria(categoria) {
    return this._productos.filter(p =>
      p.categoria.toLowerCase() === categoria.toLowerCase()
    );
  }

  /**
   * Devuelve una copia del arreglo completo para evitar mutaciones externas.
   * @returns {Producto[]}
   */
  obtenerTodos() {
    return [...this._productos];
  }

  /**
   * Busca un producto por id.
   * @param {number} id
   * @returns {Producto|undefined}
   */
  obtenerPorId(id) {
    return this._productos.find(p => p.id === id);
  }

  /**
   * Cuenta cuántos productos hay en cada categoría.
   * @returns {Object.<string, number>}
   */
  contarPorCategoria() {
    return this._productos.reduce((acc, p) => {
      acc[p.categoria] = (acc[p.categoria] || 0) + 1;
      return acc;
    }, {});
  }
}
