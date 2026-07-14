let pantalla = document.getElementById('pantalla');
let expresion = '';

function actualizarPantalla() {
  pantalla.textContent = expresion === '' ? '0' : expresion;
}

function agregarNumero(num) {
  expresion += num;
  actualizarPantalla();
}

function agregarOperador(op) {
  if (expresion === '') return;
  let ultimo = expresion[expresion.length - 1];
  if ('+-*/'.includes(ultimo)) {
    expresion = expresion.slice(0, -1) + op;
  } else {
    expresion += op;
  }
  actualizarPantalla();
}

function borrarTodo() {
  expresion = '';
  actualizarPantalla();
}

function borrarUltimo() {
  expresion = expresion.slice(0, -1);
  actualizarPantalla();
}

function calcular() {
  try {
    expresion = eval(expresion).toString();
  } catch (e) {
    expresion = 'Error';
  }
  actualizarPantalla();
}