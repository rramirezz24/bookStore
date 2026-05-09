const form = document.getElementById("checkout-form");

const totalGuardado = localStorage.getItem("totalCompra") || 0;

document.getElementById("total-precio").textContent =
  `$${Number(totalGuardado).toLocaleString("es-CO")}`;

form.addEventListener("submit", function(e){

  e.preventDefault();

  const nombre = document.getElementById("nombre").value;
  const direccion = document.getElementById("direccion").value;
  const metodo = document.getElementById("metodo").value;

  alert(
    `✅ Compra realizada con éxito\n\n` +
    `Cliente: ${nombre}\n` +
    `Dirección: ${direccion}\n` +
    `Método de pago: ${metodo}\n` +
    `Total pagado: $${Number(totalGuardado).toLocaleString("es-CO")}\n\n` +
    `Gracias por comprar en PageTurn 📚`
  );

  // Limpiar total guardado
  localStorage.removeItem("totalCompra");

  form.reset();

});