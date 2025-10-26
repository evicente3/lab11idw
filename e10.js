let activacion=true;
do{
    let opcion=parseInt(prompt("Ingrese 1 para calcular el área de un círculo.\nIngrese 2 para calcular el área de un rectángulo.\nIngrese 3 para salir.\ningrese su opcion"));
switch (opcion){
    case 1:
        alert("Calculo de area de un circulo");
        let radio=parseInt(prompt("ingrese el radio"));
        let areacirculo=Math.pow(radio,2)*Math.PI;
        alert("el area del circulo de radio "+(radio)+" es : "+(areacirculo));
        break;
    case 2:
        alert("Calculo de area de un rectangulo");
        let largo=parseInt(prompt("ingrese el largo "));
         let ancho=parseInt(prompt("ingrese el ancho "));
        let arearectangulo=largo*ancho;
        alert("el area del rectangulo con largo "+(largo)+" y ancho  "+(ancho)+" es :"+(arearectangulo));
        break;
    case 3:
        alert("saliendo del menu")
         activacion=false;
         break;
}
} while(activacion);