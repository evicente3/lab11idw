let total_parcial = 0; 
let seguir_comprando = true;
alert(" carrito de compras");
while (seguir_comprando) {
    let producto_str = prompt("total actual: " + total_parcial.toFixed(2) + " ingrese precio del producto (o n para terminar):");
    if (producto_str === null || producto_str.toLowerCase() === 'n') {
        seguir_comprando = false;
        continue;
   }
    let precio = parseFloat(producto_str);
    if (isNaN(precio) || precio <= 0) {
        alert("precio invalido intente de nuevo");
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
alert("fin de la compra");