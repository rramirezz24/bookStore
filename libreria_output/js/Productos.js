// ================================================================
//  productos/
//  Subclases concretas que extienden Producto.
//  Cada una agrega sus atributos específicos según el UML
//  e implementa el método abstracto obtenerInfo().
// ================================================================

// ── Libro ────────────────────────────────────────────────────────
class Libro extends Producto {
  /**
   * @param {number} id
   * @param {string} nombre
   * @param {number} año
   * @param {string} genero
   * @param {number} precio
   * @param {string} autor
   * @param {string} imagen
   */
  constructor(id, nombre, año, genero, precio, autor, imagen = "📗") {
    super(id, nombre, año, genero, precio, imagen, "libro");
    this._autor = autor;
  }

  get autor() { return this._autor; }

  obtenerAutor() { return this._autor; }

  obtenerInfo() {
    return `${this._autor} · ${this._año} · ${this._genero}`;
  }
}


// ── Revista ──────────────────────────────────────────────────────
class Revista extends Producto {
  /**
   * @param {number} id
   * @param {string} nombre
   * @param {number} año
   * @param {string} genero
   * @param {number} precio
   * @param {number} numeroEdicion
   * @param {string} imagen
   */
  constructor(id, nombre, año, genero, precio, numeroEdicion, imagen = "📰") {
    super(id, nombre, año, genero, precio, imagen, "cuaderno");
    this._numeroEdicion = numeroEdicion;
  }

  get numeroEdicion() { return this._numeroEdicion; }

  obtenerEdicion() { return this._numeroEdicion; }

  obtenerInfo() {
    return `Edición #${this._numeroEdicion} · ${this._año} · ${this._genero}`;
  }
}


// ── Novela ───────────────────────────────────────────────────────
class Novela extends Producto {
  /**
   * @param {number} id
   * @param {string} nombre
   * @param {number} año
   * @param {string} genero
   * @param {number} precio
   * @param {string} editorial
   * @param {string} imagen
   */
  constructor(id, nombre, año, genero, precio, editorial, imagen = "📕") {
    super(id, nombre, año, genero, precio, imagen, "libro");
    this._editorial = editorial;
  }

  get editorial() { return this._editorial; }

  obtenerEditorial() { return this._editorial; }

  obtenerInfo() {
    return `${this._editorial} · ${this._año} · ${this._genero}`;
  }
}


// ── Manga ────────────────────────────────────────────────────────
class Manga extends Producto {
  /**
   * @param {number} id
   * @param {string} nombre
   * @param {number} año
   * @param {string} genero
   * @param {number} precio
   * @param {number} volumen
   * @param {string} imagen
   */
  constructor(id, nombre, año, genero, precio, volumen, imagen = "📘") {
    super(id, nombre, año, genero, precio, imagen, "manga");
    this._volumen = volumen;
  }

  get volumen() { return this._volumen; }

  obtenerVolumen() { return this._volumen; }

  obtenerInfo() {
    return `Vol. ${this._volumen} · ${this._año} · ${this._genero}`;
  }
}


// ── Otros ────────────────────────────────────────────────────────
class Otros extends Producto {
  /**
   * @param {number} id
   * @param {string} nombre
   * @param {number} año
   * @param {string} genero
   * @param {number} precio
   * @param {string} descripcion
   * @param {string} imagen
   */
  constructor(id, nombre, año, genero, precio, descripcion, imagen = "📦") {
    super(id, nombre, año, genero, precio, imagen, "cuaderno");
    this._descripcion = descripcion;
  }

  get descripcion() { return this._descripcion; }

  obtenerDescripcion() { return this._descripcion; }

  obtenerInfo() {
    return `${this._descripcion} · ${this._año}`;
  }
}
