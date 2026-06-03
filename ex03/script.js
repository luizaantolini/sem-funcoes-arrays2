let numeros = [];

for (let i = 0; i < 15; i++) {
    let numeroInput = parseInt(prompt("Digite o número " + (i + 1) + ":"));
    numeros[i] = numeroInput;
}
let multiplos10 = "";

for (let i = 0; i < 15; i++) {  
    if (numeros[i] % 10 === 0) {
        multiplos10 += "\n"+ (i + 1) + "\n"; // armazena as posições (1 a 15) em uma array
    }
}

if (multiplos10) {
    alert("Os números múltiplos de 10 estão nas posições: " + multiplos10);
} else {
    alert("Não há números múltiplos de 10.");
}   
