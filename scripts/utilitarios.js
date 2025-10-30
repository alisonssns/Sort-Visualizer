const velocidadePadrao = time;
let tempoGasto = 0;

function marcarTempoOrdenacao(algoritmo) {
    const inicio = Date.now();

    return function finalizar() {
        tempoGasto = Date.now() - inicio;
        console.log(`Tempo gasto na ordenação (${algoritmo}): ${tempoGasto} ms`);

        const output = document.getElementById("tempo-ordenacao");
        if (output) {
            output.textContent = `Tempo da ordenação (${algoritmo}): ${tempoGasto} ms`;
        }
    };
}

function getTranslateY(elem) {
    const transform = elem.style.transform;
    const match = /translateY\(([-\d.]+)px\)/.exec(transform);
    return match ? parseFloat(match[1]) : 0;
}

function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

function alteraVelocidade(vel) {
    document.getElementById("valorVelocidade").textContent = vel + "x";
    if(vel >= 25){
        time = 0;
    }else{
        time = velocidadePadrao / vel;
    }
}

function getInnerValue(holder) {
    return Number(holder.querySelector("b").textContent);
}