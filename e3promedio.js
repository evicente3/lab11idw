let suma=0;
for (let i=0;i<5;i++){
   let notas = parseInt(prompt("ingrese la nota "+(i+1)));
   suma += notas;
}
let promedio=(suma)/5;
console.log("el promedio de las 5 notas es "+promedio)
