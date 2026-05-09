// ================================================================
//  app.js  — Punto de entrada de la aplicación
//  Responsabilidad única: crear instancias y arrancar la tienda.
//  No contiene lógica de negocio ni manipulación del DOM directa.
// ================================================================

document.addEventListener("DOMContentLoaded", () => {

  // 1. Crear catálogo con los datos del inventario
  const catalogo = crearCatalogo();   // definido en datos.js

  // 2. Crear carrito vacío
  const carrito = new Carrito();

  // 3. Crear la tienda (controlador principal) y arrancar
  const tienda = new Tienda(catalogo, carrito);
  tienda.inicializar();

  // 4. Exponer globalmente para pruebas desde la consola del navegador
  window.__app = { tienda, catalogo, carrito };

  console.info("📚 PageTurn iniciado. Accede a window.__app para depurar.");
});
