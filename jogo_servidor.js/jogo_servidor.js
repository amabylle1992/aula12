require('dotenv').config(); 

const NOME_DO_MAPA = process.env.NOME_DO_MAPA || "Cidade_cyberpunk";
const MULTIPLICADOR_XP = Number(process.env.MULTIPLICADOR_XP) || 1;
const MODO_DE_JOGO = process.env.MODO_DE_JOGO || "NORMAL";

console.log(`\n=== SERVIDOR ONLINE ===`);
console.log(`Mapa Atual: ${NOME_DO_MAPA}`);

if (MODO_DE_JOGO === "MANUTENCAO") {
    console.log("STATUS: Servidor fechado para reparos. Erro 503.");
} else if (MODO_DE_JOGO === "EVENTO"){
    console.log(`STATUS: EVENTO ATIVO! Seu XP total modificado será: ${MULTIPLICADOR_XP * 2}`);
} else {
    console.log(`STATUS: Jogando normalmente. XP padrão: ${MULTIPLICADOR_XP}`);
}