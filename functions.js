//creamos los valores de las variables que usaremos del html
const botonInicio = document.querySelector(".boton-inicial")//el boton inicial
const form = document.querySelector(".datos-notas")//el menu para crear las notas
const nombreNota = document.querySelector(".nombre-nota")//el input del nombre
const descripNota = document.querySelector(".descrip-nota")//el input de la descripcion
const botonCrearNota = document.querySelector("#crear-nota")//el boton para crear las notas
const botonMenuTemp = document.querySelector("#agregar-temp")//el boton para mostrar el interfaz
const divMenuTemp = document.querySelector(".datos-temp")//el div que tiene el temporizador
const tempNota = document.querySelector(".temp-nota")//el temporizador del interfaz
//se ocultan los datos que no se van a mostrar al comienzo
form.classList.add("oculto")
divMenuTemp.classList.add("oculto")
//hacemos que el boton inicio muestre el form
botonInicio.addEventListener("click", () => {
    if (form.classList.contains("oculto")) {//si la lista contiene la clase oculto
        form.classList.remove("oculto")//se la quitara para mostrarla
        botonInicio.textContent = "Regresar"//le cambiamos el texto
    } else {//si no
        form.classList.add("oculto")//se la añadira para ocultarla
        divMenuTemp.classList.add("oculto")//en el caso de que dejemos el menu sin oculto
        botonInicio.textContent = "Agregar nota"//le regresamos el texto
    }
})
//ahora es lo mismo con el menu del temporizador
botonMenuTemp.addEventListener("click", () => {
    if (divMenuTemp.classList.contains("oculto")) {
        divMenuTemp.classList.remove("oculto")
        botonMenuTemp.textContent = "Ocultar temporizador"
    } else {
        divMenuTemp.classList.add("oculto")
        botonMenuTemp.textContent = "Agregar temporizador"
    }
})
//clase nota, con constructor de nombre, descripcion y temporizador nulo, para que funcione en ambos casos
class Nota {
    constructor(nombre, descrip, temp = null) {
        this.nombre = nombre
        this.descrip = descrip
        this.temp = temp
    }
    //metodo para asignar un color random al fondo del nombre de la nota
    colorRandom() {
        const colores = ["#f87171", "#fb923c", "#fbbf24", "#34d399", "#60a5fa", "#c084fc", "#f0fc84", "#fc84ca"]
        return colores[Math.floor(Math.random() * colores.length)]//esto dara un numero entre 0 y 7 para elegir por index
    }
    //metodo para crear una nota
    crearNotas() {
        const nota = document.createElement("div")//creamos un div para la nota
        this.nota = nota //esto para poder usar nota en otro metodo afuera de crearNota()
        nota.classList.add("nota")//le damos la clase nota
        const titulo = document.createElement("h1")//creamos el titulo de la nota
        const descripcion = document.createElement("p")//creamos la descripcion de la nota
        titulo.style.backgroundColor = this.colorRandom()//le asignamos un color random de fondo
        titulo.textContent = this.nombre//le agregamos lo que se tomo de los inputs
        descripcion.textContent = this.descrip
        titulo.classList.add("titulo")
        descripcion.classList.add("descripcion-nota")//le damos una clase a la descripcion
        const botonEliminar = document.createElement("button")//boton para eliminar la nota
        botonEliminar.textContent = "Eliminar nota"//le agregamos texto
        botonEliminar.addEventListener("click", () => nota.remove())//al darle click elimanara la nota
        //le agregamos un toggle para marcar si estan completas o no
        const label = document.createElement("label")//se crea un label
        label.classList.add("toggle")//le damos la clase toggle
        const inputToggle = document.createElement("input")//creamos un input para 
        inputToggle.type = "checkbox"//al input lo hacemos tipo checkbox
        inputToggle.classList.add("toggle-input")//le damos la clase toggle-input
        const slider = document.createElement("span")//creamos un slider como span
        slider.classList.add("toggle-slider")//le asignamos la clase toggle-slider
        label.appendChild(inputToggle)//metemos el inputToggle en el label
        label.appendChild(slider)//metemos el slider en el label
        inputToggle.addEventListener("change", () => {//si el inputToggle cambia aplicamos lo siguiente
            if (inputToggle.checked) {//si esta marcado
                clearInterval(this.intervalo)//apagamos el intervalo
                nota.classList.remove("nota-urgente")//si esta marcado dejara solo la clase nota-completada
                nota.classList.remove("nota-vencida")
                nota.classList.remove("nota")
                nota.classList.add("nota-completada")
                botonEliminar.classList.add("oculto")
            } else {
                this.diferenciaTiempo()//lo reanudamos
                nota.classList.remove("nota-completada")//le regresara su clasenota y le quitara la clase completada
                nota.classList.add("nota")
                botonEliminar.classList.remove("oculto")//volvemos a mostrar el boton eliminar
            }
        })
        //ahora en caso de que si haya ingresado un dato en el temporizador
        nota.append(titulo, descripcion,label, botonEliminar)//agregamos todos los elementos a la nota
        if (this.temp !== "" && this.temp !== null) {
            const fechaNota = document.createElement("p")//creara un p para la fecha
            const [fecha, hora] = this.temp.split("T")//le asignara fecha, hora del temporizador cortando en fechaThora
            const [año, mes, dia] = fecha.split("-")//el dato que nos daria seria año-mes-dia, asi que hacemos lo mismo que con fechaThora
            fechaNota.textContent = `${dia}/${mes}/${año} a las ${hora}`//le colocamos los datos en el contenido
            fechaNota.classList.add("fecha-nota")//le damos una clase
            nota.appendChild(fechaNota)//colocamos la fecha en la nota    
        }
        document.querySelector(".contenedor-notas").appendChild(nota)//agregamos la nota a contenedor-notas en html
    }
    //hacemos un temporizador para cuando le agregue el temporizador a la nota
    diferenciaTiempo() {
        const limite = new Date(this.temp)//creamos el limite del tiempo
        const intervalo = setInterval(() => {//creamos el intervalor
            const ahora = new Date()//cada cierto tiempo creara una variable
            const diferencia = limite - ahora//compararemos esa variable con el limte
            if (diferencia <= 0) {//si se acabo el tiempo
                clearInterval(intervalo)//termina el intervalo
                this.nota.classList.remove("nota-urgente")//quita la nota urgente
                this.nota.classList.add("nota-vencida")//la deja como vecida
            } else if (diferencia <= 30000) {//si llega a 30 segundos o menos
                this.nota.classList.add("nota-urgente")//la coloca como urgente
            } else {//si no solo quitara la nota-urgente
                this.nota.classList.remove("nota-urgente")
            }
        }, 1000)
        this.intervalo = intervalo//lo creamos como variable para manipularlo en otro metodo
    }
}
//creamos una arrow function para validar datos más rapido
const validarCampoTemp = (nombre, descripcion, temporizador) => {
    if (nombre.value === "" && descripcion.value === "" && temporizador.value === "") {
        validarCampos(nombre, descripcion)//validamos los campos del nombre y descripcion
        temporizador.classList.add("no-cumple")
    } else if (nombre.value === "" || descripcion.value === "" || temporizador.value === "") {
        validarCampos(nombre, descripcion)//comprobamos si es el nombre o la nota
        if (temporizador.value === "") {//si el que falta es el temporizador
            temporizador.classList.add("no-cumple")
        }
    }
    setTimeout(() => {
        nombre.classList.remove("no-cumple")
        descripcion.classList.remove("no-cumple")
        temporizador.classList.remove("no-cumple")
        nombre.placeholder = "Ingrese el nombre de la nota"
        descripcion.placeholder = "ingrese la descripcion de la nota"
    }, 3000)
}
const validarCampos = (nombre, descripcion) => {
    if (nombre.value === "" && descripcion.value === "") {
            nombre.classList.add("no-cumple")
            descripcion.classList.add("no-cumple")
            nombre.placeholder = "Ingrese un nombre para la nota"
            descripcion.placeholder = "Ingrese una descripcion para la nota"
        } else if (nombre.value === "" || descripcion.value === "") {
            if (nombre.value === "") {
                nombre.classList.add("no-cumple")
                nombre.placeholder = "Ingrese un nombre para la nota"
            } else {
                descripcion.classList.add("no-cumple")
                descripcion.placeholder = "Ingrese una descripcion para la nota"
            }
        }
    setTimeout(() => {
        nombre.classList.remove("no-cumple")
        descripcion.classList.remove("no-cumple")
        nombre.placeholder = "Ingrese el nombre de la nota"
        descripcion.placeholder = "ingrese la descripcion de la nota"
    }, 3000)//3 segundos
}
//hacemos el proceso del boton para crear notas
botonCrearNota.addEventListener("click", (t) => {
    t.preventDefault()
    if (divMenuTemp.classList.contains("oculto")) {//si esta oculto el menu del temporizador
        validarCampos(nombreNota, descripNota)
        if (nombreNota.value !== "" && descripNota.value !== "") {//si tienen datos los inputs
            const notaCreada = new Nota(nombreNota.value, descripNota.value)//le pasamos los datos
            notaCreada.crearNotas()//creamos la nota
            nombreNota.value = ""//lo regresamos a la normalidad
            descripNota.value = ""
        }
    } else {//si solo esta abierto el nombre y la descripcion de la nota
        validarCampoTemp(nombreNota, descripNota, tempNota)
        if (nombreNota.value !== "" && descripNota.value !== "" && tempNota.value !== "") {
            const notaTemp = new Nota(nombreNota.value, descripNota.value, tempNota.value)
            notaTemp.crearNotas()
            notaTemp.diferenciaTiempo()
            nombreNota.value = ""
            descripNota.value =""
            tempNota.value = ""
        }
    }
})