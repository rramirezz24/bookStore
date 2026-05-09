// ================================================================
//  Carrito.js
//  Gestiona los artículos seleccionados.
//  Renderiza en el DOM usando las clases CSS del proyecto PageTurn.
// ================================================================

class Carrito {
  constructor() {
    /** @type {Map<number, ItemCarrito>} */
    this._items             = new Map();
    this._cantidadArticulos = 0;
  }

  // ── Getters ───────────────────────────────────────────────────
  get cantidadArticulos() { return this._cantidadArticulos; }

  /** @returns {ItemCarrito[]} */
  obtenerArticulos() {
    return Array.from(this._items.values());
  }

  obtenerCantidadArticulos() {
    return this._cantidadArticulos;
  }

  // ── Métodos principales ───────────────────────────────────────

  /**
   * Agrega un producto al carrito o incrementa su cantidad si ya existe.
   * @param {Producto} producto
   * @param {number}   cantidad
   */
  agregarProducto(producto, cantidad = 1) {
    if (!(producto instanceof Producto)) {
      throw new TypeError("Solo se pueden agregar instancias de Producto.");
    }
    if (cantidad <= 0) throw new RangeError("La cantidad debe ser mayor a 0.");

    if (this._items.has(producto.id)) {
      // Producto ya existe → solo incrementar cantidad
      this._items.get(producto.id).cantidad += cantidad;
    } else {
      // Producto nuevo → crear ItemCarrito
      this._items.set(producto.id, new ItemCarrito(producto, cantidad));
    }

    this._cantidadArticulos += cantidad;
    this.renderizar();
  }

  /**
   * Elimina completamente un producto del carrito por su id.
   * @param {number} id
   */
  eliminarProducto(id) {
    if (!this._items.has(id)) {
      console.warn(`Producto con id ${id} no encontrado en el carrito.`);
      return;
    }
    this._cantidadArticulos -= this._items.get(id).cantidad;
    this._items.delete(id);
    this.renderizar();
  }

  /**
   * Calcula el total acumulado de todos los items.
   * @returns {number}
   */
  calcularTotal() {
    let total = 0;
    for (const item of this._items.values()) {
      total += item.subtotal;
    }
    return total;
  }

  /** Vacía completamente el carrito y actualiza el DOM. */
  vaciarCarrito() {
    this._items.clear();
    this._cantidadArticulos = 0;
    this.renderizar();
  }

  /**
   * Retorna listas paralelas de nombres, precios y el total general.
   * (Método "calcularTotales" según UML)
   * @returns {{ nombres: string[], precios: number[], total: number }}
   */
  calcularTotales() {
    const nombres = [];
    const precios = [];
    for (const item of this._items.values()) {
      nombres.push(item.producto.nombre);
      precios.push(item.subtotal);
    }
    return { nombres, precios, total: this.calcularTotal() };
  }

  // ── Renderizado DOM ───────────────────────────────────────────

  /**
   * Pinta el carrito en el DOM usando las clases CSS del proyecto.
   * Selecciona: #cart-items, #cart-empty, #subtotal, #total-val, #cart-count
   */
  renderizar() {
    const contenedor  = document.getElementById("cart-items");
    const vacio       = document.getElementById("cart-empty");
    const subtotalEl  = document.getElementById("subtotal");
    const totalEl     = document.getElementById("total-val");
    const badgeEl     = document.getElementById("cart-count");

    if (!contenedor) return;

    // Limpiar items anteriores (sin tocar el div #cart-empty)
    contenedor.querySelectorAll(".cart__item").forEach(el => el.remove());

    const hayItems = this._items.size > 0;

    // Mostrar u ocultar estado vacío
    if (vacio) vacio.style.display = hayItems ? "none" : "";

    if (hayItems) {
      for (const item of this._items.values()) {
        contenedor.appendChild(this._crearElementoItem(item));
      }
    }

    // Actualizar totales y badge
    const total = this.calcularTotal();
    const fmt   = (n) => `$${n.toLocaleString("es-CO", { minimumFractionDigits: 2 })}`;

    if (subtotalEl) subtotalEl.textContent = fmt(total);
    if (totalEl)    totalEl.textContent    = fmt(total);
    if (badgeEl)    badgeEl.textContent    = this._cantidadArticulos;
  }

  /**
   * Crea el elemento DOM de un item del carrito.
   * Utiliza las clases CSS: cart__item, cart__item-emoji, etc.
   * @param {ItemCarrito} item
   * @returns {HTMLElement}
   */
  _crearElementoItem(item) {
    const { producto, cantidad, subtotal } = item;

    const div = document.createElement("div");
    div.className    = "cart__item";
    div.dataset.id   = producto.id;

    div.innerHTML = `
      <span class="cart__item-emoji">${producto.imagen}</span>

      <div class="cart__item-info">
        <div class="cart__item-name">${producto.nombre}</div>
        <div class="cart__item-qty">
          <button class="cart__qty-btn js-dec" data-id="${producto.id}" aria-label="Reducir cantidad">−</button>
          <span  class="cart__qty-val">${cantidad}</span>
          <button class="cart__qty-btn js-inc" data-id="${producto.id}" aria-label="Aumentar cantidad">+</button>
        </div>
      </div>

      <span class="cart__item-price">
        $${subtotal.toLocaleString("es-CO", { minimumFractionDigits: 2 })}
      </span>

      <button class="cart__item-del js-del" data-id="${producto.id}" aria-label="Eliminar producto">✕</button>
    `;

    // ── Eventos internos del item ──────────────────────────────
    div.querySelector(".js-inc").addEventListener("click", () => {
      item.cantidad += 1;
      this._cantidadArticulos += 1;
      this.renderizar();
    });

    div.querySelector(".js-dec").addEventListener("click", () => {
      if (item.cantidad <= 1) {
        this.eliminarProducto(producto.id);
      } else {
        item.cantidad -= 1;
        this._cantidadArticulos -= 1;
        this.renderizar();
      }
    });

    div.querySelector(".js-del").addEventListener("click", () => {
      this.eliminarProducto(producto.id);
    });

    return div;
  }
}
