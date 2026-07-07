// Banco de dados dos Flashcards (Adicione ou modifique aqui!)
const flashcards = [
    {
        question: "Qual a profissão clássica da Barbie de 1965?",
        answer: "Astronauta! Ela foi à Lua antes mesmo do Neil Armstrong. 🚀"
    },
    {
        question: "Qual é o nome completo da Barbie?",
        answer: "Barbara Millicent Roberts. 💖"
    },
    {
        question: "Em que ano a Barbie foi lançada?",
        answer: "Ela estreou no dia 9 de março de 1959. ✨"
    },
    {
        question: "Qual é a cidade natal da Barbie?",
        answer: "Willows, no estado de Wisconsin (EUA). 🏙️"
    }
];

let currentIndex = 0;

// Seleção de Elementos do DOM
const flashcardEl = document.getElementById('flashcard');
const questionEl = document.getElementById('card-question');
const answerEl = document.getElementById('card-answer');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');

// Função para atualizar o conteúdo do card
function updateCard() {
    // Remove a animação de virado antes de trocar o texto
    flashcardEl.classList.remove('flip');
    
    // Pequeno delay para mudar o texto enquanto o card está desvirando
    setTimeout(() => {
        questionEl.textContent = flashcards[currentIndex].question;
        answerEl.textContent = flashcards[currentIndex].answer;
    }, 200);
}

// Evento para virar o card ao clicar
flashcardEl.addEventListener('click', () => {
    flashcardEl.classList.toggle('flip');
});

// Botão Avançar
nextBtn.addEventListener('click', (e) => {
    e.stopPropagation(); // Evita que o card vire ao clicar no botão
    currentIndex = (currentIndex + 1) % flashcards.length;
    updateCard();
});

// Botão Voltar
prevBtn.addEventListener('click', (e) => {
    e.stopPropagation(); // Evita que o card vire ao clicar no botão
    currentIndex = (currentIndex - 1 + flashcards.length) % flashcards.length;
    updateCard();
});

// Inicializa o primeiro card
updateCard();