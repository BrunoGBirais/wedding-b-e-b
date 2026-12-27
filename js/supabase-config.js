// Configuração compartilhada do Supabase.
// A chave publicável é pública por design; a segurança está nas regras do banco (RLS + funções).
const SUPABASE_URL = "https://kclmutqvluvbvpbbjzsj.supabase.co";
const SUPABASE_KEY = "sb_publishable_gpc1yaw3dzj8l3lRjszJTg_OMMhvWiE";
const CHAVE_PIX_NOIVA = "44533749844";

async function supabaseFetch(path, options = {}) {
    const resp = await fetch(`${SUPABASE_URL}/rest/v1/${path}`, {
        ...options,
        headers: {
            apikey: SUPABASE_KEY,
            "Content-Type": "application/json",
            ...(options.headers || {})
        }
    });
    if (!resp.ok) {
        const erro = await resp.json().catch(() => ({}));
        throw new Error(erro.message || `Erro ${resp.status}`);
    }
    return resp.json();
}

function escapeHtml(texto) {
    return String(texto ?? "").replace(/[&<>"']/g, c => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[c]));
}

// Nome da loja a partir do link do presente (a lista aceita Amazon e Camicado).
function nomeDaLoja(url) {
    try {
        const host = new URL(url).hostname;
        if (/(^|\.)amazon\.com\.br$/.test(host)) return "Amazon";
        if (/(^|\.)camicado\.com\.br$/.test(host)) return "Camicado";
    } catch {}
    return null;
}

function formatarPreco(valor) {
    return valor != null
        ? "Aprox. R$ " + Number(valor).toLocaleString("pt-BR", { minimumFractionDigits: 2 })
        : "Ver preço na Amazon";
}
