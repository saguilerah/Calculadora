const pantalla = document.getElementById('result');
const botones = document.querySelectorAll('button');

// 1. Lógica central: Procesa los valores vengan de donde vengan
function procesarEntrada(valor) {
    if (valor === 'C') {
        pantalla.value = '';
    } 
    else if (valor === '=') {
        try {
            // Solo calcula si hay algo en la pantalla
            if (pantalla.value !== '') {
                pantalla.value = eval(pantalla.value);
            }
        } catch (error) {
            pantalla.value = 'Error';
            // Limpia el error automáticamente después de 1 segundo
            setTimeout(() => { pantalla.value = ''; }, 1000);
        }
    } 
    else if (valor === 'Backspace') {
        // Borra solo el último carácter
        pantalla.value = pantalla.value.slice(0, -1);
    }
    else {
        pantalla.value += valor;
    }
}

// 2. Escuchar los clics del ratón
botones.forEach(boton => {
    boton.addEventListener('click', () => {
        procesarEntrada(boton.dataset.value); 
    });
});

// 3. Escuchar el teclado físico
document.addEventListener('keydown', (evento) => {
    const tecla = evento.key;
    
    // Lista de teclas matemáticas permitidas
    const teclasValidas = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', '+', '-', '*', '/'];

    if (teclasValidas.includes(tecla)) {
        procesarEntrada(tecla);
    } else if (tecla === 'Enter') {
        evento.preventDefault(); // Evita comportamientos extraños del navegador
        procesarEntrada('=');
    } else if (tecla === 'Escape') {
        procesarEntrada('C');
    } else if (tecla === 'Backspace') {
        procesarEntrada('Backspace');
    }
});