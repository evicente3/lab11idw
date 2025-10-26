let limite = parseInt(prompt("Ingrese un número para encontrar todos los números primos hasta ese límite:"));
console.log("Números primos entre 1 y "+{limite}+":");
    for (let i = 2; i <= limite; i++) {
        let esPrimo = true; 
        for (let j = 2; j * j <= i; j++) {
            if (i % j === 0) {
                esPrimo = false;
                break; 
            }
        }
        if (esPrimo) {
            console.log(i);
        }
    }
