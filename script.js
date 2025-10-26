const resultados = JSON.parse(localStorage.getItem('resultadosVoz')) || {
    'Sim': 0,
    'Mais ou Menos': 0,
    'Não': 0
};
let jaVotou = localStorage.getItem('jaVotou') === 'true';

const opcoes = ['Sim', 'Mais ou Menos', 'Não'];
const cores = ['#28a745', '#ffc107', '#dc3545']; // Verde, Amarelo, Vermelho
let meuGrafico;

document.addEventListener('DOMContentLoaded', () => {
    // Inicializa o gráfico ao carregar a página
    atualizarGrafico();
    
    // Desabilita botões se o usuário já votou
    if (jaVotou) {
        desabilitarVotos();
    }
});

function desabilitarVotos() {
    document.querySelectorAll('#opcoes-voto button').forEach(btn => {
        btn.disabled = true;
    });
    document.getElementById('msg-voto').textContent = "Obrigado por votar! Você pode ver os resultados abaixo.";
}

function votar(botao) {
    if (jaVotou) return;

    const opcao = botao.getAttribute('data-opcao');
    resultados[opcao]++;
    
    localStorage.setItem('resultadosVoz', JSON.stringify(resultados));
    localStorage.setItem('jaVotou', 'true');
    jaVotou = true;

    atualizarGrafico();
    desabilitarVotos();
}

function atualizarGrafico() {
    const ctx = document.getElementById('graficoResultados').getContext('2d');
    const dadosVotos = opcoes.map(op => resultados[op]);
    const totalVotos = dadosVotos.reduce((a, b) => a + b, 0);

    document.getElementById('total-votos').textContent = totalVotos;

    if (meuGrafico) {
        meuGrafico.destroy();
    }

    meuGrafico = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: opcoes,
            datasets: [{
                label: 'Número de Votos',
                data: dadosVotos,
                backgroundColor: cores,
                borderColor: cores.map(c => c.replace('0.', '1.')),
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false, // Permite que o gráfico ajuste seu tamanho
            scales: {
                y: {
                    beginAtZero: true,
                    title: {
                        display: true,
                        text: 'Votos'
                    }
                }
            },
            plugins: {
                legend: {
                    display: false
                }
            }
        }
    });
}