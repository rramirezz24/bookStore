// ================================================================
//  datos.js
//  Datos del catálogo de la librería PageTurn.
//  Separar los datos del código de lógica permite cambiarlos
//  fácilmente sin tocar las clases.
// ================================================================

/**
 * Carga y retorna el catálogo con todos los productos del inventario.
 * @returns {Catalogo}
 */
function crearCatalogo() {
  const catalogo = new Catalogo();

  // ── Libros ──────────────────────────────────────────────────
  catalogo.agregarProducto(new Libro(
    1, "El Principito", 1943, "Infantil", 32990,
    "Antoine de Saint-Exupéry", "📗"
  ));
  catalogo.agregarProducto(new Libro(
    2, "Cien Años de Soledad", 1967, "Realismo Mágico", 45000,
    "Gabriel García Márquez", "📗"
  ));
  catalogo.agregarProducto(new Libro(
    3, "1984", 1949, "Distopía", 38500,
    "George Orwell", "📗"
  ));

  // ── Mangas ──────────────────────────────────────────────────
  catalogo.agregarProducto(new Manga(
    4, "Naruto", 1999, "Shonen", 24900, 1, "🍥"
  ));
  catalogo.agregarProducto(new Manga(
    5, "Attack on Titan", 2009, "Shonen", 27500, 34, "⚔️"
  ));
  catalogo.agregarProducto(new Manga(
    6, "One Piece", 1997, "Aventura", 24900, 105, "🏴‍☠️"
  ));

  // ── Cuadernos / Revistas / Otros ────────────────────────────
  catalogo.agregarProducto(new Revista(
    7, "National Geographic", 2024, "Ciencia", 19900, 312, "🌍"
  ));
  catalogo.agregarProducto(new Otros(
    8, "Agenda 2025", 2025, "Papelería", 18500,
    "Agenda con espiral tamaño A5", "📓"
  ));
  catalogo.agregarProducto(new Novela(
    9, "Don Quijote de la Mancha", 1605, "Clásico", 55000,
    "Alfaguara", "📕"
  ));

  return catalogo;
}
