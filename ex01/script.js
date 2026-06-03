let idades = [];
let soma = 0;   

for (let i = 0; i < 8; i++) {
    let idadesInput = parseInt(prompt("Digite a idade da pessoa " + (i + 1) + ":"));
    idades[i] = idadesInput;
    soma += idadesInput; // vai acumulando a soma a cada rodada
}
let media = soma / 8; 

alert("A média de idade das pessoas cadastradas é: " + media + " anos.");