function calcularNivel(numVitorias, numDerrotas) {
    let saldoPartidas = numVitorias - numDerrotas;
    let nivel = "";

if (numVitorias < 10) {
    nivel = "Ferro";
} else if (numVitorias >= 20) {
    nivel = "Bronze";
} else if (numVitorias >= 50) {
    nivel = "Prata";
} else if (numVitorias >= 80) {
    nivel = "Ouro";
} else if (numVitorias >= 90) {
    nivel = "Diamante";
} else if (numVitorias >= 100) {
    nivel = "Lendário";
} else (numVitorias >= 101) {
    nivel = "Imortal";
}

console.log("O Herói tem saldo de ${saldoPartidas} e está no nível ${nivel}.");
}
