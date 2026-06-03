let idades = [];

for (let i = 0; i < 7; i++) {
    let idadesInput = parseInt(prompt("Digite a idade da pessoa " + (i + 1) + ":"));
    idades[i] = idadesInput;
}   

let posicoes = "";

// busca pelas idades maiores que 25 anos
for (let i = 0; i < 7; i++) {   
    if (idades[i] > 25) {
        posicoes += "\n" + (i + 1) + "\n"; // armazena as posições (1 a 7) em uma array
    }       
}

// exibe o resultado final para o usuário
if (posicoes) {
    alert("As pessoas com mais de 25 anos estão nas posições: " + posicoes);
} else {
    alert("Não há pessoas com mais de 25 anos.");
}