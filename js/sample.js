export function verificarEdad(edad) {
    if (edad >= 18) {
        alert("Eres mayor de edad")
    } else {
        alert("Eres menor de edad")
    }
}

export function sumar(num1, num2) {
    return num1 + num2;
}

export function restar(num1, num2) {
    return num1 - num2;
}

export function multiplicar(num1, num2) {
    return num1 * num2;
}

export function dividir(num1, num2) {
    if (num2 === 0) {
        return "Error: division por cero";
    }
    return num1 / num2;
}

