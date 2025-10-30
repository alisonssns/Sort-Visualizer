async function bubble() {
    if (sorting) return alert("Ordenação em andamento");
    sorting = true;
    const finalizar = marcarTempoOrdenacao("Bubble Sort");

    for (let i = 0; i < holders.length - 1; ++i) {
        for (let j = 0; j < holders.length - i - 1; ++j) {
            if (getInnerValue(holders[j]) > getInnerValue(holders[j + 1])) {
                await swap(holders[j], holders[j + 1]);
                await sleep(time);
            }
        }
    }
    finalizar();
    sorting = false;
}

async function selection() {
    if (sorting) return alert("Ordenação em andamento");
    sorting = true;

    let seta = document.createElement("div")
    seta.className = "seta";
    seta.textContent = "↓"
    document.body.appendChild(seta)

    const finalizar = marcarTempoOrdenacao("selection Sort");

    for (let i = 0; i < holders.length - 1; ++i) {
        let min = i;
        holders[min].querySelector(".bar").classList.add("highlight");

        seta.style.left = `${bars[min].offsetLeft + bars[min].offsetWidth / 2}px`
        seta.style.top = `${bars[min].offsetTop - 60}px`

        for (let j = i + 1; j < holders.length; ++j) {
            holders[j].querySelector(".bar").classList.add("selected");
            await sleep(time);

            if (getInnerValue(holders[j]) < getInnerValue(holders[min])) {
                holders[min].querySelector(".bar").classList.remove("highlight");
                min = j;
                holders[min].querySelector(".bar").classList.add("highlight");
                seta.style.left = `${holders[min].querySelector(".bar").offsetLeft + holders[min].querySelector(".bar").offsetWidth / 2}px`
                seta.style.top = `${holders[min].querySelector(".bar").offsetTop - 60}px`
            }

            holders[j].querySelector(".bar").classList.remove("selected");
        }

        holders[min].querySelector(".bar").classList.remove("highlight");
        await swap(holders[i], holders[min]);
    }

    finalizar();
    sorting = false;
}

async function insertion() {
    if (sorting) return alert("Ordenação em andamento");
    sorting = true;
    const finalizar = marcarTempoOrdenacao("insertion Sort");

    for (let i = 1; i < holders.length; ++i) {
        let chave = holders[i];
        chave.querySelector(".bar").classList.add("insertion");
        await sleep(time);

        let j = i - 1;
        while (j >= 0 && getInnerValue(holders[j]) > getInnerValue(chave)) {
            await swap(chave, holders[j]);
            chave.querySelector(".bar").classList.remove("insertion");
            chave = holders[j];
            chave.querySelector(".bar").classList.add("insertion");
            --j;
        }

        chave.querySelector(".bar").classList.remove("insertion");
    }

    finalizar();
    sorting = false;
}

async function merge() {
    if (sorting) return alert("Ordenação em andamento");
    sorting = true;

    const finalizar = marcarTempoOrdenacao("Merge Sort Visual");

    await mergeSort(0, holders.length - 1);

    finalizar();
    sorting = false;
}

const coresNivel = ["#ffd700", "#ffa500", "#ff8c00", "#ff4500", "#dc143c", "#8b0000"];

async function mergeSort(inicio, fim, nivel = 0) {
    if (inicio >= fim) return;

    let meio = Math.floor((inicio + fim) / 2);

    const deslocamento = 20;
    const cor = coresNivel[nivel % coresNivel.length];

    for (let i = inicio; i <= fim; i++) {
        holders[i].querySelector(".bar").style.transform = `translateY(-${(nivel + 1) * deslocamento}px)`;
        holders[i].querySelector(".bar").style.background = cor;
    }

    await sleep(time);

    await mergeSort(inicio, meio, nivel + 1);
    await mergeSort(meio + 1, fim, nivel + 1);

    await juntar(inicio, meio, fim);

    for (let i = inicio; i <= fim; i++) {
        holders[i].querySelector(".bar").style.transform = `translateY(-${nivel * deslocamento}px)`;
        holders[i].querySelector(".bar").style.background = cor;
    }

    await sleep(time / 2);

    if (nivel === 0) {
        for (let i = inicio; i <= fim; i++) {
            holders[i].querySelector(".bar").style.transform = `translateY(0)`;
            holders[i].querySelector(".bar").style.background = `linear-gradient(to top, hsl(${Number(holders[i].textContent) % 360}, 70%, 45%), hsl(${Number(holders[i].textContent) % 360}, 70%, 60%))`;
        }
    }
}

async function juntar(inicio, meio, fim) {
    let l = [];
    let r = [];

    for (let i = inicio; i <= meio; i++) {
        let a = document.createElement("div");
        a.innerHTML = holders[i].innerHTML;
        l.push(a);
    }
    for (let i = meio + 1; i <= fim; i++) {
        let a = document.createElement("div");
        a.innerHTML = holders[i].innerHTML;
        r.push(a);
    }

    let i = 0, j = 0, k = inicio;

    while (i < l.length && j < r.length) {
        if (getInnerValue(l[i]) <= getInnerValue(r[j])) {
            holders[k].innerHTML = l[i].innerHTML;
            i++;
        } else {
            holders[k].innerHTML = r[j].innerHTML;
            j++;
        }
        k++;
    }
    
    while (i < l.length) {
        holders[k].innerHTML = l[i++].innerHTML;
        await sleep(time);
        k++;
    }

    while (j < r.length) {
        holders[k].innerHTML = r[j++].innerHTML;
        await sleep(time);
        k++;
    }
}