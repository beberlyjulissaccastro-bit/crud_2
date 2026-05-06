let nombre = document.getElementById("nombre")
let dpi = document.getElementById("dpi")
let correo = document.getElementById("correo")
let boton = document.getElementById("boton")
let cajita = document.getElementById("cajita")
let arreglo = []

boton.addEventListener("click", mostrar)

function mostrar (){

    let n=nombre.value 
    let d = dpi.value 
    let c = correo.value 


    const objeto={

        nombre1: n,
        dpi1: d,
        correo1: c
    }

    arreglo.push(objeto)
cajita.innerHTML=cajita.innerHTML+

 
     
    `<div>

        <p>${objeto.nombre1}</p>
        <p>${objeto.dpi1}</p>
        <p>${objeto.correo1}</p>
    </div>`



}