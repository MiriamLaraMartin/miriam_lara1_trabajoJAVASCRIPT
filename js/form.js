window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
      navbar.classList.add('navbar-scrolled');
    } else {
      navbar.classList.remove('navbar-scrolled');
    }

});



const nombreInput = document.getElementById('nombre')
const apellidoInput = document.getElementById('apellido')
const telefonoInput = document.getElementById('telefono')
const emailInput = document.getElementById('email')
const formulario = document.getElementById('formulario')


function validarNombre() {
    const nombre = nombreInput.value
    const nombrePattern = /^[a-zA-Z][a-zA-Z]{0,14}$/;
    if (nombre.length >= 3 && nombrePattern.test(nombre)) {
        nombreInput.classList.add('valido')
        nombreInput.classList.remove('invalido')
        document.getElementById('nombreError').textContent = ''
    } else {
        nombreInput.classList.add('invalido')
        nombreInput.classList.remove('valido')
        document.getElementById('nombreError').textContent = 'Debe tener máximo 15 caracteres'
    }
}

function validarApellido() {
    const apellido = apellidoInput.value
    const apellidoPattern = /^[a-zA-Z][a-zA-Z]{0,40}$/
    if (apellido.length >= 3 && apellidoPattern.test(apellido)) {
        apellidoInput.classList.add('valido')
        apellidoInput.classList.remove('invalido')
        document.getElementById('apellidoError').textContent = ''
    } else {
        apellidoInput.classList.add('invalido')
        apellidoInput.classList.remove('valido')
        document.getElementById('apellidoError').textContent = 'Debe tener máximo 40 caracteres'
    }
}


function validarTelefono() {
    const telefono = telefonoInput.value
    const telefonoPattern = /^\d{9}$/
    if (telefonoPattern.test(telefono)) {
        telefonoInput.classList.add('valido')
        telefonoInput.classList.remove('invalido')
        document.getElementById('telefonoError').textContent = ''
    } else {
        telefonoInput.classList.add('invalido')
        telefonoInput.classList.remove('valido')
        document.getElementById('telefonoError').textContent = 'Solo debe contener 9 dígitos.'
    }
}


function validarEmail() {
    const email = emailInput.value
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (emailPattern.test(email)) {
        emailInput.classList.add('valido')
        emailInput.classList.remove('invalido')
        document.getElementById('emailError').textContent = ''
    } else {
        emailInput.classList.add('invalido')
        emailInput.classList.remove('valido')
        document.getElementById('emailError').textContent = 'Ingrese un correo electrónico válido.'
    }
}




function resetFormulario() {
    formulario.reset()
    nombreInput.classList.remove('valido')
    apellidoInput.classList.remove('valido')
    telefonoInput.classList.remove('valido')
    emailInput.classList.remove('valido')
}

    nombreInput.addEventListener('input', validarNombre)
    apellidoInput.addEventListener('input', validarApellido)
    telefonoInput.addEventListener('input', validarTelefono)
    emailInput.addEventListener('input', validarEmail)

    formulario.addEventListener('submit', function(event) {
        event.preventDefault()
        validarNombre()
        validarApellido()
        validarTelefono()
        validarEmail()


        if (nombreInput.classList.contains('valido') 
            && apellidoInput.classList.contains('valido') 
            && telefonoInput.classList.contains('valido') 
            && emailInput.classList.contains('valido')) {
            alert('Formulario enviado correctamente')
            resetFormulario()

        } else {
            alert('Por favor, corrija los errores en el formulario')
        }
    })








let carrito = []

const selectorProducto = document.getElementById("seleccion-producto")
const botonAniadirCarrito = document.getElementById("añadir-al-carrito")
const contenedorArticulosCarrito = document.getElementById("articulos-carrito")
const elementoTotalFinal = document.getElementById("total-final")
const inputDias = document.getElementById("dias")
const txtDescuento = document.getElementById("resultado-descuento")


botonAniadirCarrito.addEventListener('click', () => {
    const opcionSeleccionada = selectorProducto.options[selectorProducto.selectedIndex]
    const valorSeleccionado = opcionSeleccionada.value

    if(!valorSeleccionado) {
        alert('Selecciona un producto valido')
        return
    }


    const [nombreProducto, precioProducto] = valorSeleccionado.split(":")
    const precio = parseFloat(precioProducto)

    carrito.push({ nombre:nombreProducto, precio  })

    actualizarCarrito()
})


function actualizarCarrito() {

    contenedorArticulosCarrito.innerHTML = ''
    
    let totalCarrito = 0

    carrito.forEach((producto, index) => {
        totalCarrito += producto.precio


        const articuloCarrito = document.createElement('div')
        articuloCarrito.classList.add('articulo-carrito')
        articuloCarrito.innerHTML = `
            ${producto.nombre} - ${producto.precio.toFixed(2)}
            <button class='eliminar-articulo' data-index='${index}'>Eliminar</button>
            `

            contenedorArticulosCarrito.appendChild(articuloCarrito)
    })

    document.querySelectorAll('.eliminar-articulo').forEach((boton) => {
        boton.addEventListener('click', (e) => {
            const index = e.target.dataset.index
            eliminarArticulo(index)
        })
    })

    actualizarTotalFinal()
}



function eliminarArticulo(index) {
    carrito.splice(index, 1)
    
    actualizarCarrito()
}

function actualizarTotalFinal() {
    let total = carrito.reduce((suma, item) => suma + item.precio, 0)


    const extrasSeleccionados = document.querySelectorAll(".checkbox-extra:checked")
    extrasSeleccionados.forEach((checkbox) => {
        const [, precioExtra] = checkbox.value.split(':')
        total += parseFloat(precioExtra)
    })

    elementoTotalFinal.textContent = `Total final : ${total.toFixed(2)}€`
}

const checkboxesExtra = document.querySelectorAll(".checkbox-extra")
checkboxesExtra.forEach((checkbox) => {
    checkbox.addEventListener('change', actualizarTotalFinal)
})



function calcularPresupuesto() {
    if (selectorProducto.value === "") {
        txtDescuento.textContent = "Descuento aplicado: 0%";
        elementoTotalFinal.textContent = "Total final: 0€";
        return;
    }

    // Extraemos el precio base del destino (ej: "Destino1:1000" -> 1000)
    const valorSeleccionado = selectorProducto.value;
    const partes = valorSeleccionado.split(':'); 
    const precioBase10Dias = parseFloat(partes[1]); 

    // Obtenemos los días (10, 20 o 30)
    const dias = parseInt(inputDias.value);

    let factorMultiplicador = 1;
    let porcentajeDescuento = 0;

    // Lógica corregida: a más días, más coste total, pero más descuento
    if (dias === 10) {
        factorMultiplicador = 1;     
        porcentajeDescuento = 10;    // 10%
    } else if (dias === 20) {
        factorMultiplicador = 2;     
        porcentajeDescuento = 20;    // 20%
    } else if (dias === 30) {
        factorMultiplicador = 3;     
        porcentajeDescuento = 30;    // 30%
    }

    // Cálculos
    const costeSegunDias = precioBase10Dias * factorMultiplicador;
    const descuentoDinero = costeSegunDias * (porcentajeDescuento / 100);
    const totalFinal = costeSegunDias - descuentoDinero;

    // Actualizamos los textos en el HTML
    txtDescuento.textContent = `Descuento aplicado: ${porcentajeDescuento}%`;
    elementoTotalFinal.textContent = `Total final: ${totalFinal.toFixed(0)}€`;
}

// Escuchamos los cambios en el destino y en los días para recalcular al momento
selectorProducto.addEventListener('change', calcularPresupuesto);
inputDias.addEventListener('input', calcularPresupuesto);
