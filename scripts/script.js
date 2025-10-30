let bars = [];
let holders = [];
let conjuntoOriginal = [];
let num = 60;
let time = 500;
let sorting = false;

document.addEventListener("DOMContentLoaded", () => criar());
function criar() {
    const barsHolder = document.querySelector(".bars");
    barsHolder.innerHTML = "";

    const fragment = document.createDocumentFragment();

    for (let i = 0; i < num; ++i) {
        const valor =  conjuntoOriginal[i] ?? Math.floor(Math.random() * 200);
        if(conjuntoOriginal.length < num){conjuntoOriginal[i] = valor};

        const b = document.createElement("b");
        b.textContent = valor;

        const div = document.createElement("div");
        div.className = "bar";
        div.style.height = `${valor * 2}px`;
        
        div.style.background = `linear-gradient(to top, hsl(${valor % 360}, 70%, 45%), hsl(${valor % 360}, 70%, 60%))`
        div.appendChild(b);

        const holder = document.createElement("div");
        holder.className = "holder";
        holder.appendChild(div);

        fragment.appendChild(holder);
    }

    barsHolder.appendChild(fragment);
    inicializar();
}

function resetar() {
    if (sorting) return alert("Aguarde a ordenação terminar");
    criar();
}

function inicializar() {
    holders = document.querySelectorAll(".holder");
    bars = document.querySelectorAll(".bar")
}

function swap(first, second) {
    return new Promise(resolve => {
        const firstX = first.offsetLeft;
        const secondX = second.offsetLeft;
        const distance = secondX - firstX;

        [first, second].forEach(el => {
            el.style.transition = `transform ${time / 1000}s ease-in-out`;
        });

        first.style.transform = `translateX(${distance}px)`;
        second.style.transform = `translateX(${-distance}px)`;

        setTimeout(() => {
            [first.style.transition, second.style.transition] = ["", ""];

            first.style.transform = "";
            second.style.transform = "";

            const temp = first.innerHTML;
            first.innerHTML = second.innerHTML;
            second.innerHTML = temp;

            resolve();
        }, time);
    });
}