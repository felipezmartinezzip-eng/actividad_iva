//Desarrollar el siguiente programa usando algoritmos en javascript. Los detalles después de presionar el botón de agregar entrega

//Se requiere que desarrollen una o varias funciones que guarden la información de una lista de productos, cada producto tiene: un nombre y un precio. Lo que se necesita es que el programa deduzca el valor de cada producto y su sub total que es la suma del producto mas el impuesto al valor agregado (IVA), este impuesto debe ser dinámico, es decir, no debe estar quemado en el código sino guardado en una variable porque debe aplicarse de acuerdo con la regla fiscal de cualquier país.
//Adicionalmente se requiere también que: 
//Mínimo hayan 10 productos (con su nombre y precio).
//Se devuelva la sumatoria total de todos los precios de los productos (con su impuesto aplicado).
//El promedio del valor de todos los productos.
//Si el promedio de los productos es mayor a 1’000.000 se debe entregar un mensaje que advierta que hay que aplicar retención en la fuente, sino, un mensaje que diga lo contrario
let productos = [];
let iva = 0.19; // IVA del 19%

function agregarProducto(nombre, precio) {
    if (nombre && precio > 0) {
        productos.push({ nombre: nombre, precio: precio });
        console.log(`Producto agregado: ${nombre} - Precio: ${precio}`);
    } else {
        console.log("Por favor ingrese un nombre válido y un precio mayor a 0.");
    }
}

function calcularTotales() {
    let total = 0;
    productos.forEach(producto => {
        total += producto.precio * (1 + iva);
    });
    return total;
}

function calcularPromedio() {
    if (productos.length === 0) return 0;
    let total = productos.reduce((sum, producto) => sum + producto.precio, 0);
    return total / productos.length;
}

function verificarRetencion(promedio) {
    if (promedio > 1000000) {
        return "Advertencia: Hay que aplicar retención en la fuente.";
    }
    return "No es necesario aplicar retención en la fuente.";
}

agregarProducto("Producto 1", 500000);
agregarProducto("Producto 2", 300000);
agregarProducto("Producto 3", 250000);
agregarProducto("Producto 4", 150000);
agregarProducto("Producto 5", 200000);


let total = calcularTotales();
let promedio = calcularPromedio();
let mensajeRetencion = verificarRetencion(promedio);
console.log(`Total con IVA: ${total}`);
console.log(`Promedio de precios: ${promedio}`);
console.log(mensajeRetencion);

