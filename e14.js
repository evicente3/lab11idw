
let presupuesto_str = prompt("ingrese su limite de presupuesto:");
let presupuesto = parseFloat(presupuesto_str);
if (isNaN(presupuesto) || presupuesto <= 0) {
    alert("presupuesto invalido o no establecido la compra seguira sin limite");
    presupuesto = Infinity; 
} else {
    alert("presupuesto establecido: " + presupuesto.toFixed(2));
}
let total_parcial = 0; 
let seguir_comprando = true;
alert("carrito con presupuesto");
while (seguir_comprando) {
    let producto_str = prompt("total actual: " + total_parcial.toFixed(2) + " (limite: " + presupuesto.toFixed(2) + ") ingrese precio del producto (o n para terminar):");
    if (producto_str === null || producto_str.toLowerCase() === 'n') {
        seguir_comprando = false;
        continue;
    }
    let precio = parseFloat(producto_str);
    if (isNaN(precio) || precio <= 0) {
        alert("precio invalido intente de nuevo");
        continue;
    }
    if (total_parcial + precio > presupuesto) {
        alert("advertencia este producto excede el presupuesto el producto no se agregara");
        continue; 
    }

    total_parcial += precio;
    alert("producto agregado nuevo total: " + total_parcial.toFixed(2));
}
let total_final = total_parcial;
let mensaje = "";
let descuento = 0;
if (total_parcial > 100) {
    descuento = 0.10;
    mensaje = "tiene un descuento del 10% y aplicar el descuento";
} else if (total_parcial >= 50) { 
    descuento = 0.05;
    mensaje = "gana un cupon de 5% y aplicar el descuento";
} else {
    mensaje = "no aplica descuento";
}
if (descuento > 0) {
    total_final = total_parcial * (1 - descuento);
}
alert("resumen de la compra");
alert("el total parcial a pagar: " + total_parcial.toFixed(2));
alert(mensaje);
alert("el total final a pagar: " + total_final.toFixed(2));
alert("fin de la compra con presupuesto");