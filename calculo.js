
let saldo = 0;
let movimientos = [];

function Guardar() {
    localStorage.setItem('saldo', saldo);
    localStorage.setItem('movimientos', JSON.stringify(movimientos));
}

function depositar() {
    const cantidad = Number(document.getElementById('Depositar').value);

    saldo += cantidad;
    movimientos.push(`Depositaste $${cantidad}`);

    Guardar();
    mostrarSaldo();
    mostrarHistorial();
}

function retirar() {
    const cantidad = Number(document.getElementById('Retirar').value);

    saldo -= cantidad;
    movimientos.push(`Retiraste $${cantidad}`);

    Guardar();
    mostrarSaldo();
    mostrarHistorial();
}

function cargarDatos() {
    const Dineros = localStorage.getItem('saldo');
    const Historial = localStorage.getItem('movimientos');

    if (Dineros) {
        saldo = Number(Dineros);
        return;
    }

    if (Historial) {
        movimientos = JSON.parse(Historial);
        return;
    }

    mostrarSaldo();
    mostrarHistorial();
}

function mostrarSaldo() {
    if(saldo < 0){
        document.getElementById('saldo').textContent = 'saldo invalido $';
    }else{
    document.getElementById('saldo').textContent = saldo;
    }
}

function mostrarHistorial() {
    const lista = document.getElementById('historial');
    lista.innerHTML = '';

    movimientos.forEach(mov => {
        const li = document.createElement('li');
        li.textContent = mov;
        lista.appendChild(li);
    });
}

// en caso de no reiniciar de manera automatica
function reiniciar() {
    localStorage.getItem('saldo');
    localStorage.getItem('movimientos');

    saldo = 0;
    movimientos = [];

    mostrarHistorial();
    mostrarSaldo();
}


document.getElementById('btnGuardar').addEventListener('click', depositar);
document.getElementById('btnRetirar').addEventListener('click', retirar);
document.getElementById('btnreinicar').addEventListener('click', reiniciar);

cargarDatos();