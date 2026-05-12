function atualizarRelogio() {
    const agora = new Date();

    // Pegar hora, minutos e segundos
    let horas = agora.getHours();
    let minutos = agora.getMinutes();
    let segundos = agora.getSeconds();

    // Formatar com zero à esquerda
    horas = horas < 10 ? '0' + horas : horas;
    minutos = minutos < 10 ? '0' + minutos : minutos;
    segundos = segundos < 10 ? '0' + segundos : segundos;

    // Atualizar no HTML
    document.getElementById('horas').textContent = horas;
    document.getElementById('minutos').textContent = minutos;
    document.getElementById('segundos').textContent = segundos;

    // Atualizar saudação
    atualizarSaudacao(agora.getHours());

    // Atualizar plano de fundo
    atualizarFundo(agora.getHours());

    // Atualizar data completa
    atualizarData(agora);
}

function atualizarSaudacao(hora) {
    let saudacao;

    if (hora >= 5 && hora < 12) {
        saudacao = '☀️ Bom dia!';
    } else if (hora >= 12 && hora < 18) {
        saudacao = '🌤️ Boa tarde!';
    } else {
        saudacao = '🌙 Boa noite!';
    }

    document.getElementById('saudacao').textContent = saudacao;
}

function atualizarFundo(hora) {
    const body = document.body;

    // Remove classes antigas
    body.classList.remove('manha', 'tarde', 'noite');

    // Adiciona classe conforme horário
    if (hora >= 5 && hora < 12) {
        body.classList.add('manha');
    } else if (hora >= 12 && hora < 18) {
        body.classList.add('tarde');
    } else {
        body.classList.add('noite');
    }
}

function atualizarData(data) {
    const diasSemana = ['Domingo', 'Segunda-feira', 'Terça-feira', 'Quarta-feira',
        'Quinta-feira', 'Sexta-feira', 'Sábado'];

    const meses = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
        'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];

    const diaSemana = diasSemana[data.getDay()];
    const dia = data.getDate();
    const mes = meses[data.getMonth()];
    const ano = data.getFullYear();

    const dataFormatada = `${diaSemana}, ${dia} de ${mes} de ${ano}`;

    document.getElementById('dataCompleta').textContent = dataFormatada;
}

// Atualizar imediatamente e depois a cada segundo
atualizarRelogio();
setInterval(atualizarRelogio, 1000);