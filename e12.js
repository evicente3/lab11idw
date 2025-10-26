const notas = [85, 92, 78, 95, 60, 88, 75, 100];
const N = notas.length;
let activo = true; 
function obtenerPromedio() {
    let suma = 0;
    for (let i = 0; i < N; i++) {
        suma += notas[i];
    }
    return suma / N;
}
alert("Sistema de Análisis de Notas.");
while (activo) {
    let opcionStr = prompt("NOTAS: " + (notas)+" \n"+"MENÚ. INGRESE OPCIÓN.\n1. Promedio\n2. Máximo\n3. Mínimo\n4. Pares/Impares en notas\n5. Encima del promedio\n6. Pares/Impares en rango\n7. Tabla de multiplicar\n8. Salir");
    let opcion = parseInt(opcionStr);
    if (isNaN(opcion)) {
        alert("Opción no numérica.");
        continue;
    }
    switch (opcion) {
        case 1: 
            let prom = obtenerPromedio();
            alert("PROMEDIO: " + prom.toFixed(2));
            break;
        case 2:
            let maximo = notas[0];
            for (let i = 1; i < N; i++) {
                if (notas[i] > maximo) {
                    maximo = notas[i];
                }
            }
            alert("VALOR MÁXIMO: " + maximo);
            break;
        case 3: 
            let minimo = notas[0];
            for (let i = 1; i < N; i++) {
                if (notas[i] < minimo) {
                    minimo = notas[i];
                }
            }
            alert("VALOR MÍNIMO: " + minimo);
            break;
        case 4:
            let paresNotas = 0;
            let imparesNotas = 0;
            for (let i = 0; i < N; i++) {
                if (notas[i] % 2 === 0) {
                    paresNotas++;
                } else {
                    imparesNotas++;
                }
            }
            alert("PARES: " + paresNotas + ", IMPARES: " + imparesNotas);
            break;
        case 5: 
            let promedioRef = obtenerPromedio();
            let encima = 0;
            for (let i = 0; i < N; i++) {
                if (notas[i] > promedioRef) {
                    encima++;
                }
            }
            alert("PROMEDIO: " + promedioRef.toFixed(2) + ". NOTAS ENCIMA: " + encima);
            break;
        case 6: 
            let inicio = parseInt(prompt("RANGO. Ingrese inicio:"));
            let fin = parseInt(prompt("RANGO. Ingrese fin:"));          
            if (isNaN(inicio) || isNaN(fin) || inicio > fin) {
                 alert("Rango inválido.");
                 break;
            }
            let paresRango = 0;
            let imparesRango = 0; 
            for (let i = inicio; i <= fin; i++) {
                if (i % 2 === 0) {
                    paresRango++;
                } else {
                    imparesRango++;
                }
            }
            alert(`RANGO [${inicio}-${fin}]: PARES=${paresRango}, IMPARES=${imparesRango}`);
            break;
        case 7: 
            let factor = parseInt(prompt("TABLA. Ingrese número:"));
            
            if (isNaN(factor)) {
                 alert("Número inválido.");
                 break;
            }
            
            let tabla = `TABLA DEL ${factor}:\n`;
            for (let i = 1; i <= 10; i++) {
                tabla += `${factor} x ${i} = ${factor * i}\n`;
            }
            alert(tabla);
            break;
        case 8: 
            alert("Programa finalizado.");
            activo = false; 
            break;
        default:
            alert("Opción fuera de rango (1-8).");
            break;
    
    }
}