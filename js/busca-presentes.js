// Busca na lista de presentes: filtra os cards da Amazon e do PIX pelo nome.
(() => {
    const input = document.getElementById("busca-presentes");
    const status = document.getElementById("busca-presentes-status");
    const listas = ["amazon-gifts-container", "gifts-container"]
        .map(id => document.getElementById(id))
        .filter(Boolean);
    if (!input || !status) return;

    // Ignora maiúsculas e acentos: "lencol" encontra "Lençol".
    const normalizar = texto => texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

    // Tira o "s" final para "panelas" também encontrar "Panela".
    const obterTermos = () => normalizar(input.value).split(/\s+/).filter(Boolean)
        .map(t => t.length > 3 ? t.replace(/s$/, "") : t);

    function filtrarPresentes() {
        const termos = obterTermos();
        const cards = listas.flatMap(lista => [...lista.querySelectorAll(".gift-card")]);
        let encontrados = 0;

        cards.forEach(card => {
            const nome = normalizar(card.querySelector("h4")?.textContent || "");
            const visivel = termos.every(t => nome.includes(t));
            card.classList.toggle("busca-oculto", !visivel);
            if (visivel) encontrados++;
        });

        // Esconde a seção inteira quando nenhum presente dela combina com a busca.
        document.querySelectorAll("#presentes .category-group").forEach(grupo => {
            const temCards = grupo.querySelector(".gift-card");
            const temVisivel = grupo.querySelector(".gift-card:not(.busca-oculto)");
            grupo.classList.toggle("busca-oculto", Boolean(termos.length && temCards && !temVisivel));
        });

        if (!termos.length || !cards.length) status.textContent = "";
        else if (!encontrados) status.textContent = "Nenhum presente encontrado. Tente outra palavra.";
        else status.textContent = encontrados === 1 ? "1 presente encontrado" : `${encontrados} presentes encontrados`;
    }

    input.addEventListener("input", filtrarPresentes);

    // As listas são redesenhadas periodicamente; reaplica a busca sempre que isso acontecer.
    const observador = new MutationObserver(filtrarPresentes);
    listas.forEach(lista => observador.observe(lista, { childList: true }));

    filtrarPresentes();
})();
