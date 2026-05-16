// Operaciones de la calculadora

var operaciones = {
    'sumar':       function(a, b) { return a + b; },
    'restar':      function(a, b) { return a - b; },
    'multiplicar': function(a, b) { return a * b; },
    'dividir':     function(a, b) { return a / b; }
};

function calcular(num1, num2, operacion) {
    if (!operaciones[operacion]) {
        return "Operación no válida";
    }

    if (operacion === 'dividir' && num2 === 0) {
        return "No se puede dividir entre cero";
    }

    var resultado = operaciones[operacion](num1, num2);
    return resultado;
}

document.addEventListener('DOMContentLoaded', function() {
    var formulario = document.getElementById('formCalculadora');

    if (formulario) {
        formulario.addEventListener('submit', function(e) {
            e.preventDefault();

            var num1 = parseFloat(document.getElementById('num1').value);
            var num2 = parseFloat(document.getElementById('num2').value);
            var operacion = document.getElementById('operacion').value;

            var resultado = calcular(num1, num2, operacion);

            document.getElementById('resultado').textContent = "Resultado: " + resultado;
            document.getElementById('resultado').style.display = 'block';
        });
    }
});
