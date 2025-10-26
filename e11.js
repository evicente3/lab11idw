let numeroStr = prompt("Ingrese un número para verificar si es Armstrong:");
const original = parseInt(numeroStr);
const n = numeroStr.length;
    let suma = 0;
    let temp = original;
    console.log(`Verificando ${original} (Potencia: ${n}):`);
    while (temp > 0) {
        const digito = temp % 10;
        const potencia = digito ** n;
        suma += potencia;
        console.log(`Paso: ${digito}^${n} = ${potencia}`);
        temp = Math.floor(temp / 10);
    }
    if (suma === original) {
        console.log(`El número ${original} es Armstrong (Suma total: ${suma})`);
    } else {
        console.log(`El número ${original} no es Armstrong (Suma total: ${suma})`);
    }
