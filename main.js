// 1. Validação principal do exercício: Campo B deve ser maior que Campo A
const formValidacao = document.getElementById('form-validacao');
const campoA = document.getElementById('campo-a');
const campoB = document.getElementById('campo-b');
const mensagemResultado = document.getElementById('mensagem-resultado');

formValidacao.addEventListener('submit', function (e) {
    e.preventDefault();

    const valorA = Number(campoA.value);
    const valorB = Number(campoB.value);

    mensagemResultado.classList.remove('sucesso', 'erro');

    if (valorB > valorA) {
        mensagemResultado.textContent = `Válido! O Campo B (${valorB}) é maior que o Campo A (${valorA}).`;
        mensagemResultado.classList.add('sucesso');
    } else {
        mensagemResultado.textContent = `Inválido! O Campo B (${valorB}) precisa ser maior que o Campo A (${valorA}).`;
        mensagemResultado.classList.add('erro');
    }
});

// 2. Formulário completo (envio ou saída sem inscrição)
const formCompleto = document.getElementById('form-completo');

formCompleto.addEventListener('submit', function (e) {
    e.preventDefault();

    const nomeCompleto = document.getElementById('nome-completo').value.trim();
    const email = document.getElementById('email').value.trim();

    if (!nomeCompleto || !email) {
        alert('Preencha pelo menos o seu nome completo e e-mail ou clique em "Indo embora sem se inscrever".');
        return;
    }

    alert(`Obrigado, ${nomeCompleto}! Seu registro de visita foi recebido.`);
    formCompleto.reset();
});

// 3. Ação de "sair sem se inscrever"
const linksSair = document.querySelectorAll('a[href="#sair"]');

linksSair.forEach(function (link) {
    link.addEventListener('click', function (e) {
        e.preventDefault();
        alert('Tudo bem! Você está saindo sem se inscrever. Até a próxima!');
    });
});