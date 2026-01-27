/* Configuração */
const CONFIG = {
    telefone: '5563999999999' // Coloque um número aqui
};

/* Seleção de Elementos (IDs em Português) */
const botaoMenu = document.getElementById('botao-menu-mobile');
const menuNavegacao = document.getElementById('menu-navegacao');
const formularioContato = document.getElementById('formulario-contato');
const botaoWhatsapp = document.getElementById('botao-whatsapp');
const feedback = document.getElementById('feedback-formulario');

/* --- Menu Mobile (Off Canvas) --- */
botaoMenu.addEventListener('click', () => {
    // Alterna a classe 'aberto' em vez de 'open'
    menuNavegacao.classList.toggle('aberto');
    const estaAberto = menuNavegacao.classList.contains('aberto');
    botaoMenu.setAttribute('aria-expanded', estaAberto);
});

/* --- Fechar Menu com tecla ESC --- */
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menuNavegacao.classList.contains('aberto')) {
        menuNavegacao.classList.remove('aberto');
        botaoMenu.setAttribute('aria-expanded', 'false');
    }
});

/* --- Função de Validação --- */
function validarFormulario() {
    const nome = document.getElementById('campo-nome').value.trim();
    const email = document.getElementById('campo-email').value.trim();
    const mensagem = document.getElementById('campo-mensagem').value.trim();

    if (nome.length < 3) return "Por favor, digite seu nome completo.";
    if (!email.includes('@') || !email.includes('.')) return "E-mail inválido.";
    if (mensagem.length < 10) return "A mensagem precisa ser mais detalhada.";
    
    return null; // Sem erros
}

/* --- Envio do Formulário (Simulação Visual) --- */
formularioContato.addEventListener('submit', (e) => {
    e.preventDefault();
    const erro = validarFormulario();
    
    if (erro) {
        feedback.textContent = erro;
        feedback.style.color = '#ef4444'; // Vermelho
    } else {
        feedback.textContent = "Mensagem enviada com sucesso!";
        feedback.style.color = '#22c55e'; // Verde
        formularioContato.reset();
    }
});

/* --- Integração WhatsApp --- */
botaoWhatsapp.addEventListener('click', () => {
    const erro = validarFormulario();
    
    if (erro) {
        feedback.textContent = "Preencha os campos antes de enviar para o WhatsApp: " + erro;
        feedback.style.color = '#ef4444';
        return;
    }

    const nome = document.getElementById('campo-nome').value;
    const mensagem = document.getElementById('campo-mensagem').value;
    
    // Formatar texto para URL
    const textoFormatado = `Olá! Me chamo *${nome}*. \n\n${mensagem}`;
    const url = `https://wa.me/${CONFIG.telefone}?text=${encodeURIComponent(textoFormatado)}`;
    
    window.open(url, '_blank');
});