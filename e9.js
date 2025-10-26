let numero=prompt("ingrese el limite n , para omitir los multiplos de 5");
let suma=0;
console.log("los numeros hasta el limite "+numero+" sin contar los multiplos de 5 son:");
for (let i=1;i<numero;i++){
    let resto=i%5;
    if (resto!=0){
    suma+=i;
    console.log(i);
}
}
console.log("la suma de los numeros hasta el limite "+numero+" sin contar los multiplos de 5 es "+suma);