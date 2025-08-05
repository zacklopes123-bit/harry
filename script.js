// Dados do quiz
const quizData = [
    {
        question: "1. Qual criatura mágica você escolheria como animal de estimação?",
        answers: {
            a: { text: "Um hipogrifo majestoso.", Gryffindor: 1, Slytherin: 0, Ravenclaw: 0, Hufflepuff: 0 },
            b: { text: "Uma cobra astuta e inteligente.", Gryffindor: 0, Slytherin: 1, Ravenclaw: 0, Hufflepuff: 0 },
            c: { text: "Uma coruja-das-torres sábia.", Gryffindor: 0, Slytherin: 0, Ravenclaw: 1, Hufflepuff: 0 },
            d: { text: "Um texugo leal e trabalhador.", Gryffindor: 0, Slytherin: 0, Ravenclaw: 0, Hufflepuff: 1 }
        }
    },
    {
        question: "2. Qual é a sua maior ambição?",
        answers: {
            a: { text: "Viver uma vida cheia de aventuras e desafios.", Gryffindor: 1, Slytherin: 0, Ravenclaw: 0, Hufflepuff: 0 },
            b: { text: "Alcançar o poder e a liderança.", Gryffindor: 0, Slytherin: 1, Ravenclaw: 0, Hufflepuff: 0 },
            c: { text: "Descobrir a verdade sobre o universo e o conhecimento.", Gryffindor: 0, Slytherin: 0, Ravenclaw: 1, Hufflepuff: 0 },
            d: { text: "Ser uma pessoa justa e ajudar os outros.", Gryffindor: 0, Slytherin: 0, Ravenclaw: 0, Hufflepuff: 1 }
        }
    },
    {
        question: "3. Qual é o seu maior medo?",
        answers: {
            a: { text: "Falhar em uma situação perigosa.", Gryffindor: 1, Slytherin: 0, Ravenclaw: 0, Hufflepuff: 0 },
            b: { text: "Ser ignorado(a) ou não ter influência.", Gryffindor: 0, Slytherin: 1, Ravenclaw: 0, Hufflepuff: 0 },
            c: { text: "Ser chamado(a) de tolo(a).", Gryffindor: 0, Slytherin: 0, Ravenclaw: 1, Hufflepuff: 0 },
            d: { text: "Ficar sozinho(a).", Gryffindor: 0, Slytherin: 0, Ravenclaw: 0, Hufflepuff: 1 }
        }
    }
];

// Elementos da página
const questionArea = document.getElementById('question-area');
const questionText = document.getElementById('question-text');
const answersContainer = document.getElementById('answers-container');
const resultArea = document.getElementById('result-area');
const houseName = document.getElementById('house-name');
const houseDescription = document.getElementById('house-description');
const restartButton = document.getElementById('restart-button');

// Variáveis de estado do quiz
let currentQuestionIndex = 0;
let scores = {
    Gryffindor: 0,
    Slytherin: 0,
    Ravenclaw: 0,
    Hufflepuff: 0
};

// Descrições das casas para o resultado
const houseDescriptions = {
    Gryffindor: "Valores: Coragem, ousadia e cavalheirismo. Os membros desta casa são conhecidos por sua bravura.",
    Slytherin: "Valores: Ambição, astúcia e liderança. Os membros desta casa são líderes natos e determinados.",
    Ravenclaw: "Valores: Sabedoria, inteligência e aprendizado. Os membros desta casa valorizam o conhecimento acima de tudo.",
    Hufflepuff: "Valores: Dedicação, paciência e lealdade. Os membros desta casa são conhecidos por sua bondade e justiça."
};

// Função para exibir a próxima pergunta
function displayQuestion() {
    if (currentQuestionIndex < quizData.length) {
        const questionData = quizData[currentQuestionIndex];
        questionText.textContent = questionData.question;
        answersContainer.innerHTML = ''; // Limpa os botões anteriores

        for (const [key, answer] of Object.entries(questionData.answers)) {
            const button = document.createElement('button');
            button.className = 'answer-button';
            button.textContent = answer.text;
            button.dataset.house = JSON.stringify({
                Gryffindor: answer.Gryffindor,
                Slytherin: answer.Slytherin,
                Ravenclaw: answer.Ravenclaw,
                Hufflepuff: answer.Hufflepuff
            });
            button.addEventListener('click', handleAnswerClick);
            answersContainer.appendChild(button);
        }
    } else {
        showResult();
    }
}

// Lida com o clique de um botão de resposta
function handleAnswerClick(event) {
    const points = JSON.parse(event.target.dataset.house);
    
    // Adiciona os pontos da resposta às pontuações
    for (const house in points) {
        scores[house] += points[house];
    }
    
    currentQuestionIndex++;
    displayQuestion();
}

// Mostra o resultado final
function showResult() {
    // Encontra a casa com a maior pontuação
    let house;
    let maxScore = -1;
    let tiedHouses = [];

    for (const [key, value] of Object.entries(scores)) {
        if (value > maxScore) {
            maxScore = value;
            house = key;
            tiedHouses = [key];
        } else if (value === maxScore) {
            tiedHouses.push(key);
        }
    }

    // Se houver empate, escolhe aleatoriamente entre as casas empatadas
    if (tiedHouses.length > 1) {
        house = tiedHouses[Math.floor(Math.random() * tiedHouses.length)];
    }

    questionArea.classList.add('hidden');
    resultArea.classList.remove('hidden');

    houseName.textContent = house;
    houseName.className = house; // Adiciona a classe para a cor da casa
    houseDescription.textContent = houseDescriptions[house];

    restartButton.addEventListener('click', restartQuiz);
}

// Reinicia o quiz
function restartQuiz() {
    currentQuestionIndex = 0;
    scores = {
        Gryffindor: 0,
        Slytherin: 0,
        Ravenclaw: 0,
        Hufflepuff: 0
    };
    
    resultArea.classList.add('hidden');
    questionArea.classList.remove('hidden');
    
    displayQuestion();
}

// Inicia o quiz ao carregar a página
displayQuestion();