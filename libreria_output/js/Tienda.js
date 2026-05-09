// ================================================================
//  Tienda.js  (ProductoController)
//  Orquesta: Catálogo + Carrito + DOM.
//  Maneja filtros, buscador, cards del catálogo y checkout.
//  Todos los selectores y clases CSS corresponden a index.html
//  y styles.css del proyecto PageTurn.
// ================================================================

class Tienda {
  /**
   * @param {Catalogo} catalogo
   * @param {Carrito}  carrito
   */
  constructor(catalogo, carrito) {
    this._catalogo      = catalogo;
    this._carrito       = carrito;
    this._filtroActivo  = "all";    // "all" | "libro" | "manga" | "cuaderno"
    this._busqueda      = "";
  }

  // ── Getters ───────────────────────────────────────────────────
  get catalogo() { return this._catalogo; }
  get carrito()  { return this._carrito; }

  // ── Renderizado del catálogo ──────────────────────────────────

  /**
   * Pinta las tarjetas de producto en #catalog-grid.
   * Respeta el filtro de categoría y el texto de búsqueda actuales.
   * @param {string} [filtro]   – categoría a mostrar ("all" para todos)
   * @param {string} [busqueda] – texto del buscador
   */
  renderizarCatalogo(filtro = this._filtroActivo, busqueda = this._busqueda) {
    this._filtroActivo = filtro;
    this._busqueda     = busqueda;

    const grid = document.getElementById("catalog-grid");
    if (!grid) return;

    // 1. Obtener lista según filtro
    let productos = filtro === "all"
      ? this._catalogo.obtenerTodos()
      : this._catalogo.filtrarPorCategoria(filtro);

    // 2. Aplicar búsqueda
    if (busqueda.trim()) {
      const term = busqueda.toLowerCase();
      productos = productos.filter(p => p.nombre.toLowerCase().includes(term));
    }

    // 3. Limpiar grilla
    grid.innerHTML = "";

    // 4. Sin resultados
    if (productos.length === 0) {
      grid.innerHTML = `
        <div class="catalog__empty">
          🔍 No se encontraron productos para "<strong>${busqueda || filtro}</strong>"
        </div>`;
      return;
    }

    // 5. Crear y montar cada tarjeta
    productos.forEach(producto => {
      grid.appendChild(this._crearCard(producto));
    });
  }

  /**
   * Construye el elemento DOM de una tarjeta de producto.
   * Usa las clases CSS: product-card, product-card__cover, etc.
   * @param {Producto} producto
   * @returns {HTMLElement}
   */
  _crearCard(producto) {
    const cat = producto.categoria; // "libro" | "manga" | "cuaderno"

    const card = document.createElement("div");
    card.className = "product-card";

    card.innerHTML = `
      <div class="product-card__cover product-card__cover--${cat}">
        <span class="product-card__cat cat--${cat}">${cat}</span>
        ${producto.imagen}
      </div>

      <div class="product-card__body">
        <div class="product-card__name">${producto.nombre}</div>
        <div class="product-card__author">${producto.obtenerInfo()}</div>

        <div class="product-card__footer">
          <span class="product-card__price">
            $${producto.precio.toLocaleString("es-CO", { minimumFractionDigits: 2 })}
          </span>
          <button
            class="product-card__btn js-agregar"
            data-id="${producto.id}"
            aria-label="Agregar ${producto.nombre} al carrito"
          >
            + Agregar
          </button>
        </div>
      </div>
    `;

    // Evento: agregar al carrito
    card.querySelector(".js-agregar").addEventListener("click", (e) => {
      this._agregarAlCarrito(producto, e.currentTarget);
    });

    return card;
  }

  /**
   * Agrega un producto al carrito y dispara el toast de confirmación.
   * @param {Producto}    producto
   * @param {HTMLElement} btn      – botón que disparó el evento
   */
  _agregarAlCarrito(producto, btn) {
    this._carrito.agregarProducto(producto);

    // Feedback visual en el botón
    const textoOriginal = btn.textContent;
    btn.textContent = "✓ Agregado";
    btn.disabled    = true;
    btn.style.background = "var(--olive)";

    setTimeout(() => {
      btn.textContent = textoOriginal;
      btn.disabled    = false;
      btn.style.background = "";
    }, 1000);

    // Toast de confirmación
    this._mostrarToast(`"${producto.nombre}" agregado al carrito 🛒`);
  }

  // ── Actualizar contadores de filtros ──────────────────────────

  /**
   * Actualiza los badges numéricos de los botones de filtro
   * para reflejar cuántos productos hay en cada categoría.
   */
  _actualizarContadoresFiltros() {
    const conteos = this._catalogo.contarPorCategoria();
    const total   = this._catalogo.totalProductos;

    const mapIds = {
      all:      "count-all",
      libro:    "count-libro",
      manga:    "count-manga",
      cuaderno: "count-cuaderno",
    };

    Object.entries(mapIds).forEach(([cat, elId]) => {
      const el = document.getElementById(elId);
      if (el) el.textContent = cat === "all" ? total : (conteos[cat] || 0);
    });
  }

  // ── Toast ─────────────────────────────────────────────────────

  /**
   * Muestra una notificación toast temporal.
   * Usa #toast y #toast-msg del HTML, y la clase CSS .show.
   * @param {string} mensaje
   * @param {number} [duracion=2200] – ms antes de ocultar
   */
  _mostrarToast(mensaje, duracion = 2200) {
    const toast   = document.getElementById("toast");
    const toastMsg = document.getElementById("toast-msg");
    if (!toast || !toastMsg) return;

    toastMsg.textContent = mensaje;
    toast.classList.add("show");

    clearTimeout(this._toastTimer);
    this._toastTimer = setTimeout(() => toast.classList.remove("show"), duracion);
  }

  // ── Registro de eventos globales ──────────────────────────────

  /**
   * Registra todos los listeners del DOM.
   * Se llama UNA sola vez en app.js al inicializar.
   */
  _registrarEventos() {
    // Botones de filtro: data-cat="all|libro|manga|cuaderno"
    document.querySelectorAll(".filters__btn").forEach(btn => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".filters__btn").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        this.renderizarCatalogo(btn.dataset.cat, this._busqueda);
      });
    });

    // Buscador en tiempo real
    const buscador = document.getElementById("search-input");
    if (buscador) {
      buscador.addEventListener("input", () => {
        this.renderizarCatalogo(this._filtroActivo, buscador.value);
      });
    }

    // Toggle sidebar del carrito (botón del header)
    const btnToggle  = document.getElementById("cart-toggle-btn");
    const sidebar    = document.getElementById("cart-sidebar");
    if (btnToggle && sidebar) {
      btnToggle.addEventListener("click", () => {
        sidebar.classList.toggle("cart-open");
      });
    }

    // Vaciar carrito
    const btnVaciar = document.getElementById("vaciar-btn");
    if (btnVaciar) {
      btnVaciar.addEventListener("click", () => {
        if (this._carrito.obtenerCantidadArticulos() === 0) {
          this._mostrarToast("El carrito ya está vacío.");
          return;
        }
        if (confirm("¿Deseas vaciar el carrito?")) {
          this._carrito.vaciarCarrito();
          this._mostrarToast("Carrito vaciado.");
        }
      });
    }

    // Finalizar compra
    const btnCheckout = document.querySelector(".cart__checkout-btn");
    if (btnCheckout) {
      btnCheckout.addEventListener("click", () => {
        const total = this._carrito.calcularTotal();
        if (total === 0) {
          this._mostrarToast("Agrega productos antes de comprar.");
          return;
        }

        const compra = new Compra("Tarjeta de crédito", total);
        compra.confirmar();

        alert(
          `✅ ¡Compra realizada con éxito!\n` +
          `Total: $${total.toLocaleString("es-CO", { minimumFractionDigits: 2 })}\n` +
          `Método: ${compra.metodoPago}\n\n¡Gracias por tu compra!`
        );

        this._carrito.vaciarCarrito();
        sidebar?.classList.remove("cart-open");
      });
    }
  }

  // ── Punto de entrada ──────────────────────────────────────────

  /**
   * Inicializa la tienda: registra eventos y hace el primer render.
   * Llamar desde app.js después de crear instancias.
   */
  inicializar() {
    this._registrarEventos();
    this._actualizarContadoresFiltros();
    this.renderizarCatalogo();
    this._carrito.renderizar();
  }
}
