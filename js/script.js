import { verificarEdad } from './sample.js'
import { sumar, restar, multiplicar, dividir } from './sample.js'

const edad = document.getElementById('edad')
const button = document.querySelector('#verificar')

const num1 = document.getElementById('num1')
const num2 = document.getElementById('num2')
const resultado = document.getElementById('resultado')

const btnSumar = document.getElementById('btnSumar')
const btnRestar = document.getElementById('btnRestar')
const btnMultiplicar = document.getElementById('btnMultiplicar')
const btnDividir = document.getElementById('btnDividir')
const btnElevarAlCuadrado = document.getElementById('btnElevarAlCuadrado')

btnSumar.addEventListener("click", () => {
const resultado = sumar(num1.value, num2.value)
alert("El resultado de la suma es: " + resultado)
})

btnRestar.addEventListener("click", () => {
const resultado = restar(num1.value, num2.value)
alert("El resultado de la resta es: " + resultado)
})

btnMultiplicar.addEventListener("click", () => {
const resultado = multiplicar(num1.value, num2.value)
alert("El resultado de la multiplicación es: " + resultado)
})

btnDividir.addEventListener("click", () => {
const resultado = dividir(num1.value, num2.value)
alert("El resultado de la división es: " + resultado)
})

btnElevarAlCuadrado.addEventListener("click", () => {
const resultado = multiplicar(num1.value, num1.value)
alert("El resultado de elevar al cuadrado es: " + resultado)
})


