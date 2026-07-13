import { verificarEdad } from './sample.js'

const edad = document.getElementById('edad')
const button = document.querySelector('#verificar')

button.addEventListener('click', () => {
    verificarEdad(edad.value)
}
)