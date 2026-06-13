"use strict";
// =============================================
//  PARIS 7 — Dashboard Script (dashscript.ts)
//  CRUD completo de mesas com localStorage
// =============================================
// ── Estado global ──────────────────────────
const STORAGE_KEY = "paris7_mesas";
let mesas = [];
let currentFilter = "todas";
// ── Persistência ───────────────────────────
function carregarMesas() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        return raw ? JSON.parse(raw) : gerarMesasIniciais();
    }
    catch {
        return gerarMesasIniciais();
    }
}
function salvarMesas() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(mesas));
}
function gerarMesasIniciais() {
    const iniciais = [
        { id: 1, numero: 1, capacidade: 2, localizacao: "Varanda", status: "disponivel" },
        { id: 2, numero: 2, capacidade: 4, localizacao: "Salão Principal", status: "reservado" },
        { id: 3, numero: 3, capacidade: 6, localizacao: "Salão Principal", status: "disponivel" },
        { id: 4, numero: 4, capacidade: 2, localizacao: "Mezanino", status: "ocupado" },
        { id: 5, numero: 5, capacidade: 8, localizacao: "Salão Privativo", status: "disponivel" },
        { id: 6, numero: 6, capacidade: 4, localizacao: "Jardim", status: "reservado" },
    ];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(iniciais));
    return iniciais;
}
// ── Métricas ───────────────────────────────
function atualizarMetricas() {
    const totalMesas = mesas.length;
    const totalAssentos = mesas.reduce((acc, m) => acc + m.capacidade, 0);
    const assentosLivres = mesas
        .filter(m => m.status === "disponivel")
        .reduce((acc, m) => acc + m.capacidade, 0);
    const el = (id) => document.getElementById(id);
    const setNum = (id, val) => {
        const el2 = el(id);
        if (el2)
            el2.textContent = String(val);
    };
    setNum("totalMesas", totalMesas);
    setNum("totalAssentos", totalAssentos);
    setNum("assentosDisponiveis", assentosLivres);
}
// ── Renderização do Grid ───────────────────
function statusLabel(status) {
    const labels = {
        disponivel: "Disponível",
        reservado: "Reservado",
        ocupado: "Ocupado",
    };
    return labels[status];
}
function proximoStatus(current) {
    const ciclo = {
        disponivel: "reservado",
        reservado: "ocupado",
        ocupado: "disponivel",
    };
    return ciclo[current];
}
function proximoStatusLabel(current) {
    const labels = {
        disponivel: "→ Reservar",
        reservado: "→ Ocupar",
        ocupado: "→ Liberar",
    };
    return labels[current];
}
function renderizarGrid() {
    const grid = document.getElementById("gridMesas");
    if (!grid)
        return;
    const mesasFiltradas = currentFilter === "todas"
        ? mesas
        : currentFilter === "disponivel"
            ? mesas.filter(m => m.status === "disponivel")
            : mesas.filter(m => m.status === "reservado" || m.status === "ocupado");
    if (mesasFiltradas.length === 0) {
        grid.innerHTML = `
            <div class="empty-state">
                <p>Nenhuma mesa encontrada</p>
                <button class="btn-add" onclick="abrirModalNova()">+ Adicionar Mesa</button>
            </div>`;
        return;
    }
    grid.innerHTML = mesasFiltradas.map(mesa => `
        <div class="mesa-card status-${mesa.status}" data-id="${mesa.id}">
            <span class="mesa-badge badge-${mesa.status}">${statusLabel(mesa.status)}</span>

            <div class="mesa-numero">
                ${mesa.numero}
                <span>Mesa</span>
            </div>

            <div class="mesa-info">
                <span class="mesa-info-icon">◈</span>
                ${mesa.capacidade} ${mesa.capacidade === 1 ? "assento" : "assentos"}
            </div>
            <div class="mesa-info">
                <span class="mesa-info-icon">◎</span>
                ${mesa.localizacao}
            </div>

            <div class="card-actions">
                <button class="btn-edit" onclick="abrirModalEditar(${mesa.id})">Editar</button>
                <button class="btn-delete" onclick="confirmarExclusao(${mesa.id})">Excluir</button>
                <button class="btn-status" onclick="alterarStatus(${mesa.id})">${proximoStatusLabel(mesa.status)}</button>
            </div>
        </div>
    `).join("");
}
function renderizar() {
    atualizarMetricas();
    renderizarGrid();
}
// ── CRUD ───────────────────────────────────
function gerarId() {
    return mesas.length > 0 ? Math.max(...mesas.map(m => m.id)) + 1 : 1;
}
function adicionarMesa(numero, capacidade, localizacao) {
    const existe = mesas.find(m => m.numero === numero);
    if (existe) {
        mostrarToast(`Mesa ${numero} já existe.`, "error");
        return;
    }
    const nova = {
        id: gerarId(),
        numero,
        capacidade,
        localizacao,
        status: "disponivel",
    };
    mesas.push(nova);
    salvarMesas();
    renderizar();
    mostrarToast(`Mesa ${numero} criada com sucesso.`, "success");
}
function editarMesa(id, numero, capacidade, localizacao) {
    const idx = mesas.findIndex(m => m.id === id);
    if (idx === -1)
        return;
    const conflito = mesas.find(m => m.numero === numero && m.id !== id);
    if (conflito) {
        mostrarToast(`Mesa ${numero} já existe.`, "error");
        return;
    }
    mesas[idx] = { ...mesas[idx], numero, capacidade, localizacao };
    salvarMesas();
    renderizar();
    mostrarToast(`Mesa ${numero} atualizada.`, "success");
}
function excluirMesa(id) {
    const mesa = mesas.find(m => m.id === id);
    if (!mesa)
        return;
    mesas = mesas.filter(m => m.id !== id);
    salvarMesas();
    renderizar();
    mostrarToast(`Mesa ${mesa.numero} removida.`, "info");
}
function alterarStatus(id) {
    const idx = mesas.findIndex(m => m.id === id);
    if (idx === -1)
        return;
    const anterior = mesas[idx].status;
    mesas[idx].status = proximoStatus(anterior);
    salvarMesas();
    renderizar();
    mostrarToast(`Mesa ${mesas[idx].numero}: ${statusLabel(anterior)} → ${statusLabel(mesas[idx].status)}`, "info");
}
// ── Modal ──────────────────────────────────
function abrirModal() {
    const modal = document.getElementById("mesaModal");
    if (modal)
        modal.classList.add("active");
}
function fecharModal() {
    const modal = document.getElementById("mesaModal");
    if (modal)
        modal.classList.remove("active");
    limparForm();
}
function limparForm() {
    const setVal = (id, val) => {
        const el = document.getElementById(id);
        if (el)
            el.value = val;
    };
    setVal("mesaId", "");
    setVal("mesaNumero", "");
    setVal("mesaCapacidade", "");
    setVal("mesaLocalizacao", "");
}
function abrirModalNova() {
    const titulo = document.getElementById("modalTitle");
    if (titulo)
        titulo.textContent = "Nova Mesa";
    limparForm();
    abrirModal();
}
function abrirModalEditar(id) {
    const mesa = mesas.find(m => m.id === id);
    if (!mesa)
        return;
    const titulo = document.getElementById("modalTitle");
    if (titulo)
        titulo.textContent = `Editar Mesa ${mesa.numero}`;
    document.getElementById("mesaId").value = String(mesa.id);
    document.getElementById("mesaNumero").value = String(mesa.numero);
    document.getElementById("mesaCapacidade").value = String(mesa.capacidade);
    document.getElementById("mesaLocalizacao").value = mesa.localizacao;
    abrirModal();
}
// ── Confirmação de exclusão ────────────────
function confirmarExclusao(id) {
    const mesa = mesas.find(m => m.id === id);
    if (!mesa)
        return;
    const confirmado = window.confirm(`Excluir Mesa ${mesa.numero} (${mesa.localizacao})?\n\nEsta ação não pode ser desfeita.`);
    if (confirmado)
        excluirMesa(id);
}
// ── Toast ──────────────────────────────────
function mostrarToast(mensagem, tipo = "info") {
    let toast = document.getElementById("toast-global");
    if (!toast) {
        toast = document.createElement("div");
        toast.id = "toast-global";
        toast.className = "toast";
        document.body.appendChild(toast);
    }
    toast.textContent = mensagem;
    toast.className = `toast ${tipo}`;
    // Força reflow para reiniciar animação
    void toast.offsetWidth;
    toast.classList.add("show");
    setTimeout(() => {
        toast.classList.remove("show");
    }, 2800);
}
// ── Filtros ────────────────────────────────
function configurarFiltros() {
    const botoes = document.querySelectorAll(".filter-btn");
    botoes.forEach(btn => {
        btn.addEventListener("click", () => {
            botoes.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            currentFilter = btn.dataset.filter ?? "todas";
            renderizarGrid();
        });
    });
}
// ── Formulário do Modal ────────────────────
function configurarForm() {
    const form = document.getElementById("formMesa");
    if (!form)
        return;
    form.addEventListener("submit", (e) => {
        e.preventDefault();
        const idVal = document.getElementById("mesaId").value;
        const numero = parseInt(document.getElementById("mesaNumero").value);
        const capacidade = parseInt(document.getElementById("mesaCapacidade").value);
        const localizacao = document.getElementById("mesaLocalizacao").value.trim();
        if (!numero || !capacidade || !localizacao) {
            mostrarToast("Preencha todos os campos.", "error");
            return;
        }
        if (idVal) {
            editarMesa(parseInt(idVal), numero, capacidade, localizacao);
        }
        else {
            adicionarMesa(numero, capacidade, localizacao);
        }
        fecharModal();
    });
}
// ── Inicialização ──────────────────────────
function init() {
    mesas = carregarMesas();
    // Botão "Nova Mesa"
    document.getElementById("btnNovaMesa")?.addEventListener("click", abrirModalNova);
    // Fechar modal
    document.getElementById("closeModal")?.addEventListener("click", fecharModal);
    // Fechar clicando fora
    document.getElementById("mesaModal")?.addEventListener("click", (e) => {
        if (e.target.id === "mesaModal")
            fecharModal();
    });
    // Fechar com Esc
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape")
            fecharModal();
    });
    configurarFiltros();
    configurarForm();
    renderizar();
}
// Expõe funções chamadas inline nos cards
window.abrirModalEditar = abrirModalEditar;
window.confirmarExclusao = confirmarExclusao;
window.alterarStatus = alterarStatus;
window.abrirModalNova = abrirModalNova;
document.addEventListener("DOMContentLoaded", init);
