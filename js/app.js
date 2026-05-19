
let carrito = [];

const INPUT = document.getElementById("producto-input");
const PRECIO = document.getElementById("precio-input");

const LISTA = document.getElementById("lista-compras");
const PRODUCTOS = document.getElementById("num-prod");
const MENSAJE = document.getElementById("mensaje");



function agregar() {

  let producto = INPUT.value.toUpperCase();
  let precio = Number(PRECIO.value);

  if (producto === "" || isNaN(precio) || precio <= 0) {
    MENSAJE.innerHTML = "Completa producto y precio.";
    return;
  }

  let existe = carrito.some(item => item.producto === producto);

  if (existe) {
    MENSAJE.innerHTML = "Ese producto ya existe.";
    return;
  }

  carrito.push({
    producto: producto,
    precio: precio
  });

  actualizarLista();

  MENSAJE.innerHTML =
    `Agregado: ${producto} - €${precio.toFixed(2)}`;

  INPUT.value = "";
  PRECIO.value = "";
}




function eliminar() {

  let posicion =
    Number(document.getElementById("eliminar-producto").value);

  if (
    isNaN(posicion) ||
    posicion < 0 ||
    posicion >= carrito.length
  ) {
    MENSAJE.innerHTML = "Posición no válida";
    return;
  }

  let eliminado = carrito[posicion];

  carrito = [
    ...carrito.slice(0, posicion),
    ...carrito.slice(posicion + 1)
  ];

  actualizarLista();

  MENSAJE.innerHTML =
    `Eliminado: ${eliminado.producto}`;
}




function vaciar() {

  carrito = [];

  actualizarLista();

  MENSAJE.innerHTML = "Carrito vacío";
}




function totalCompras() {

  let total = 0;

  for (let item of carrito) {
    total += item.precio;
  }

  MENSAJE.innerHTML =
    `Total de compras: €${total.toFixed(2)}`;
}




function actualizarLista() {

  LISTA.innerHTML = "";

  carrito.forEach((item, index) => {

    let elemento = `
      <li>
        ${index}. ${item.producto},
        €${item.precio.toFixed(2)}
      </li>
    `;

    LISTA.insertAdjacentHTML("beforeend", elemento);
  });

  PRODUCTOS.innerHTML = carrito.length;
}

