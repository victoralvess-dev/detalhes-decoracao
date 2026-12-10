const slides = document.querySelectorAll('.slide');
const botaoAnterior = document.querySelector('.anterior');
const botaoProximo = document.querySelector('.proximo');
let atual = 0;

function mostrarSlide(indice) {
    slides[atual].classList.remove('ativo');
    atual = (indice + slides.length) % slides.length;
    slides[atual].classList.add('ativo');
}

if (slides.length > 0) {
    botaoProximo.addEventListener('click', () => mostrarSlide(atual + 1));
    botaoAnterior.addEventListener('click', () => mostrarSlide(atual - 1));
}

// Formulário de orçamento: envia o pedido para o WhatsApp
const WHATSAPP_NUMERO = "5584999332412";

const formulario = document.querySelector('#form-orcamento');

function textoDoSelect(select) {
    if (select.value === "") {
        return "Não informado";
    }
    return select.options[select.selectedIndex].text.trim();
}

function formatarData(valor) {
    if (!valor) {
        return "Não informada";
    }
    const [ano, mes, dia] = valor.split('-');
    return `${dia}/${mes}/${ano}`;
}

if (formulario) {
    formulario.addEventListener('submit', (evento) => {
        evento.preventDefault();

        const dados = new FormData(formulario);

        const nome = dados.get('nome');
        const telefone = dados.get('tel');
        const email = dados.get('email') || "Não informado";
        const localizacao = dados.get('localizacao') || "Não informada";
        const area = dados.get('area') ? dados.get('area') + " m²" : "Não informada";
        const dataEvento = formatarData(dados.get('data'));
        const foco = textoDoSelect(formulario.elements['foco']);
        const espaco = dados.get('espaco') || "Não informado";
        const investimento = textoDoSelect(formulario.elements['orcamento']);
        const contatos = dados.getAll('contato').join(', ') || "Não informado";
        const observacoes = dados.get('observacoes') || "Nenhuma";

        const mensagem =
`Olá! Gostaria de pedir um orçamento.

*Nome:* ${nome}
*Telefone:* ${telefone}
*E-mail:* ${email}
*Localização:* ${localizacao}
*Área aproximada:* ${area}
*Data/prazo:* ${dataEvento}
*Foco de atendimento:* ${foco}
*Tipo de espaço:* ${espaco}
*Investimento estimado:* ${investimento}
*Prefere resposta por:* ${contatos}
*Observações:* ${observacoes}`;

        const link = `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(mensagem)}`;
        window.open(link, '_blank');
    });
}

// Menu hambúrguer (celular)
const botaoMenu = document.querySelector(".menu-toggle");
const menu = document.querySelector(".nav-menu");

if (botaoMenu && menu) {
    botaoMenu.addEventListener("click", function () {
        const aberto = menu.classList.toggle("aberto");
        botaoMenu.setAttribute("aria-expanded", aberto);
        botaoMenu.setAttribute("aria-label", aberto ? "Fechar menu" : "Abrir menu");
        botaoMenu.textContent = aberto ? "✕" : "☰";
    });
}