// 1. Definição das Perguntas
const questions = [
    {
        id: 'q1',
        text: 'Qual é o seu nome?', // AJUSTADO: Removido negrito (**)
        type: 'text',
        key: 'Nome' 
    },
    {
        id: 'q2',
        text: 'Qual é o seu objetivo principal neste momento?', // AJUSTADO
        type: 'radio',
        key: 'Objetivo',
        options: [
            { text: 'Ganhar massa muscular', value: 'Massa Muscular' },
            { text: 'Perder peso / Gordura', value: 'Perder Peso' },
            { text: 'Melhorar a saúde e bem-estar geral', value: 'Saúde Geral' },
            { text: 'Outro', value: 'Outro' }
        ]
    },
    {
        id: 'q3',
        text: 'Quantas vezes por semana você consegue treinar?', // AJUSTADO
        type: 'radio',
        key: 'Frequencia',
        options: [
            { text: '2 a 3 vezes', value: '2-3 vezes' },
            { text: '4 a 5 vezes', value: '4-5 vezes' },
            { text: '6 ou mais vezes', value: '6+ vezes' }
        ]
    },
    {
        id: 'q4',
        text: 'Qual é a sua maior dificuldade hoje?', // AJUSTADO
        type: 'radio',
        key: 'Dificuldade',
        options: [
            { text: 'Falta de motivação / Consistência', value: 'Falta de Motivação' },
            { text: 'Falta de conhecimento sobre exercícios', value: 'Falta de Conhecimento' },
            { text: 'Falta de tempo', value: 'Falta de Tempo' }
        ]
    }
    // Você pode adicionar mais perguntas aqui!
];

// 2. Variáveis de Estado
let currentQuestionIndex = 0;
const answers = {};
// Número de WhatsApp ajustado
const PERSONAL_WHATSAPP = '5511914876585'; 

// 3. Seleção de Elementos DOM
const quizContainer = document.getElementById('question-card');
const nextButton = document.getElementById('next-btn');
const resultCard = document.getElementById('result-card');
const summaryDiv = document.getElementById('summary');
const whatsappLink = document.getElementById('whatsapp-link');

// 4. Funções Principais

// Função para renderizar a pergunta atual no ecrã
function renderQuestion() {
    const q = questions[currentQuestionIndex];
    if (!q) return;

    // Limpa o conteúdo anterior
    quizContainer.innerHTML = '';
    
    // Título da Pergunta
    const questionTitle = document.createElement('h3');
    
    // *** AJUSTE CRÍTICO: Usamos textContent em vez de innerHTML ***
    // textContent garante que o texto seja exibido como está (sem negrito ou asteriscos)
    questionTitle.textContent = q.text; 
    quizContainer.appendChild(questionTitle);

    if (q.type === 'text') {
        // Campo de Texto (para Nome)
        const input = document.createElement('input');
        input.type = 'text';
        input.id = q.id + '-input';
        input.placeholder = 'Digite aqui...';
        input.value = answers[q.key] || ''; // Mantém o valor se já foi digitado
        quizContainer.appendChild(input);

        nextButton.style.display = 'block'; 
        
    } else if (q.type === 'radio') {
        // Opções de Escolha (Radio Buttons)
        let optionSelected = answers[q.key] ? true : false; 
        
        q.options.forEach(option => {
            const label = document.createElement('label');
            label.className = 'option-label';

            const input = document.createElement('input');
            input.type = 'radio';
            input.name = q.id;
            input.value = option.value;
            
            // Marca a opção se já foi selecionada
            if (answers[q.key] === option.value) {
                label.classList.add('selected');
                input.checked = true;
            }

            // Adiciona um evento para selecionar a opção e mostrar o botão
            label.addEventListener('click', () => {
                // Remove a classe 'selected' de todos os irmãos
                document.querySelectorAll('.option-label').forEach(lbl => lbl.classList.remove('selected'));
                // Adiciona a classe 'selected' na opção clicada
                label.classList.add('selected'); 
                input.checked = true;
                nextButton.style.display = 'block'; // Mostra o botão após a seleção
            });

            label.appendChild(input);
            label.appendChild(document.createTextNode(option.text));
            quizContainer.appendChild(label);
        });

        if (!optionSelected) {
             nextButton.style.display = 'none';
        } else {
             nextButton.style.display = 'block';
        }
    }
}


// Função para guardar a resposta e avançar
function saveAnswerAndAdvance() {
    const q = questions[currentQuestionIndex];
    if (!q) return;

    let response = null;

    if (q.type === 'text') {
        // Guarda a resposta do campo de texto
        const input = document.getElementById(q.id + '-input');
        response = input.value.trim();

        if (response === '') {
            alert('Por favor, digite o seu nome para continuar.');
            return;
        }

    } else if (q.type === 'radio') {
        // Guarda a resposta do radio button selecionado
        const selectedOption = document.querySelector(`input[name="${q.id}"]:checked`);
        if (!selectedOption) {
            alert('Por favor, selecione uma opção antes de continuar.');
            return;
        }
        response = selectedOption.value;
    }

    // Armazena a resposta
    answers[q.key] = response;

    currentQuestionIndex++;

    if (currentQuestionIndex < questions.length) {
        // Próxima Pergunta
        renderQuestion();
    } else {
        // Fim do Questionário
        showResults();
    }
}

// Função para exibir o resultado final
function showResults() {
    // Oculta o contentor de perguntas e o botão 'Próxima'
    quizContainer.classList.add('hidden');
    nextButton.style.display = 'none';
    
    // Exibe o cartão de resultados
    resultCard.classList.remove('hidden');

    // 5. Construção do Resumo e do Link do WhatsApp

    let summaryHTML = '<ul>';
    let whatsappMessage = `Olá, Personal Juliano! Acabei de preencher a minha Anamnese Interativa. Seguem as minhas respostas:\n\n`;

    // Itera sobre todas as respostas guardadas
    for (const key in answers) {
        if (answers.hasOwnProperty(key)) {
            const value = answers[key];
            
            // Adiciona ao resumo que será exibido no ecrã
            summaryHTML += `<li><strong>${key}:</strong> ${value}</li>`;
            
            // Adiciona à mensagem do WhatsApp
            whatsappMessage += `*${key}*: ${value}\n`;
        }
    }

    summaryHTML += '</ul>';
    summaryDiv.innerHTML = summaryHTML;


    // Formatação final da mensagem
    whatsappMessage += `\nEstou pronto(a) para começar!`;

    // Codifica a mensagem para URL (necessário para links de WhatsApp)
    const encodedMessage = encodeURIComponent(whatsappMessage);
    
    // Constrói o link do WhatsApp
    whatsappLink.href = `https://wa.me/${PERSONAL_WHATSAPP}?text=${encodedMessage}`;
}

// 6. Inicialização do App
document.addEventListener('DOMContentLoaded', () => {
    // Liga o evento do botão ao avançar/guardar
    nextButton.addEventListener('click', saveAnswerAndAdvance);
    
    // Inicia o app com a primeira pergunta
    renderQuestion();
});