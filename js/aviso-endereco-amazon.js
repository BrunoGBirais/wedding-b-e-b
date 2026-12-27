// Antes de abrir qualquer link de loja (Amazon ou Camicado) no site, mostra o endereço de entrega dos noivos.
// Funciona para todos os links (cards da lista, wizard de presença, lista completa),
// inclusive os criados dinamicamente, porque intercepta o clique no documento inteiro.

const ENDERECO_ENTREGA = {
    linha1: "Rua Gurupi, 80",
    linha2: "Bairro Nova Gerty",
    cidade: "São Caetano do Sul - SP",
    cep: "09572-460"
};

let linkAmazonPendente = null;

function enderecoEmTexto() {
    const e = ENDERECO_ENTREGA;
    return `${e.linha1} - ${e.linha2}, ${e.cidade}, CEP ${e.cep}`;
}

function criarModalEndereco() {
    const e = ENDERECO_ENTREGA;
    const overlay = document.createElement("div");
    overlay.className = "modal-overlay";
    overlay.id = "popup-endereco-amazon";
    overlay.innerHTML = `
        <div class="modal endereco-modal" role="dialog" aria-modal="true" aria-labelledby="endereco-titulo">
            <button class="close-modal" type="button" aria-label="Fechar">×</button>
            <div style="font-size: 2.2rem; margin-bottom: 8px;">📦</div>
            <h3 id="endereco-titulo" class="reserva-titulo">Endereço para entrega</h3>
            <p class="reserva-texto">Ao finalizar a compra na <span class="endereco-loja"></span>, use este endereço para o presente chegar até nós:</p>
            <div class="endereco-box">
                <strong>${e.linha1}</strong><br>
                ${e.linha2}<br>
                ${e.cidade}<br>
                CEP ${e.cep}
            </div>
            <button type="button" class="btn-reserva-secundario endereco-copiar">Copiar endereço</button>
            <div class="reserva-botoes" style="margin-top: 20px;">
                <button type="button" class="btn-reserva-secundario endereco-cancelar">Voltar</button>
                <button type="button" class="btn-reserva-primario endereco-continuar">Continuar para a <span class="endereco-loja"></span> ↗</button>
            </div>
        </div>
    `;
    document.body.appendChild(overlay);

    overlay.querySelector(".close-modal").onclick = fecharModalEndereco;
    overlay.querySelector(".endereco-cancelar").onclick = fecharModalEndereco;
    overlay.addEventListener("click", ev => { if (ev.target === overlay) fecharModalEndereco(); });

    overlay.querySelector(".endereco-copiar").onclick = ev => {
        const btn = ev.currentTarget;
        navigator.clipboard?.writeText(enderecoEmTexto())
            .then(() => { btn.textContent = "Endereço copiado ✓"; })
            .catch(() => {});
    };

    overlay.querySelector(".endereco-continuar").onclick = () => {
        if (linkAmazonPendente) window.open(linkAmazonPendente, "_blank", "noopener,noreferrer");
        fecharModalEndereco();
    };

    return overlay;
}

function abrirModalEndereco(url) {
    linkAmazonPendente = url;
    const overlay = document.getElementById("popup-endereco-amazon") || criarModalEndereco();
    overlay.querySelector(".endereco-copiar").textContent = "Copiar endereço";
    overlay.querySelectorAll(".endereco-loja").forEach(el => { el.textContent = nomeDaLoja(url); });
    overlay.style.display = "flex";
    overlay.querySelector(".endereco-continuar").focus();
}

function fecharModalEndereco() {
    const overlay = document.getElementById("popup-endereco-amazon");
    if (overlay) overlay.style.display = "none";
    linkAmazonPendente = null;
}

document.addEventListener("click", ev => {
    const link = ev.target.closest("a[href]");
    if (!link) return;
    if (!nomeDaLoja(link.href)) return;

    ev.preventDefault();
    abrirModalEndereco(link.href);
});

document.addEventListener("keydown", ev => {
    if (ev.key === "Escape") fecharModalEndereco();
});
