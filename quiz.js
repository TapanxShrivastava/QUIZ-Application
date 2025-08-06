const questions = [
    {
        question: "What is the capital of France?",
        answers: [
            { text: "Paris", correct: true },
            { text: "Madrid", correct: false },
            { text: "Berlin", correct: false },
            { text: "Rome", correct: false }
        ]
    },
    {
        question: "Which planet is known as the Red Planet?",
        answers: [
            { text: "Earth", correct: false },
            { text: "Jupiter", correct: false },
            { text:"Mars", correct: true },
            { text: "Saturn", correct: false }
        ]
    },
    {
        question: "How many world cup India have won( cricket all format)?",
        answers: [
            { text: "5", correct: false },
            { text: "4", correct: true },
            { text: "6", correct: false },
            { text: "3", correct: false }
        ]
    }
];

let currentQuestionIndex = 0;
let score = 0;
let selected = null;

const questionElement = document.getElementById('question');
const answerButtons = document.getElementById('answer-buttons');
const nextButton = document.getElementById('next-btn');
const resultElement = document.getElementById('result');

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    resultElement.style.display = 'none';
    nextButton.innerText = 'Next';
    showQuestion();
}

function showQuestion() {
    resetState();
    let currentQuestion = questions[currentQuestionIndex];
    questionElement.innerText = currentQuestion.question;
    currentQuestion.answers.forEach((answer, idx) => {
        const button = document.createElement('button');
        button.innerText = answer.text;
        button.classList.add('btn');
        button.addEventListener('click', () => selectAnswer(button, answer.correct));
        answerButtons.appendChild(button);
    });
    nextButton.disabled = true;
}

function resetState() {
    while (answerButtons.firstChild) {
        answerButtons.removeChild(answerButtons.firstChild);
    }
    selected = null;
}

function selectAnswer(button, correct) {
    Array.from(answerButtons.children).forEach(btn => btn.classList.remove('selected'));
    button.classList.add('selected');
    selected = correct;
    nextButton.disabled = false;
}

nextButton.addEventListener('click', () => {
    if (selected === null) return;
    if (selected) score++;
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
});

function showResult() {
    questionElement.innerText = '';
    answerButtons.innerHTML = '';
    nextButton.style.display = 'none';
    resultElement.style.display = 'block';
    resultElement.innerText = ` Congratulation Quiz Finished! Your score: ${score} / ${questions.length}`;
    setTimeout(() => {
        nextButton.innerText = 'Restart';
        nextButton.style.display = 'inline-block';
        nextButton.disabled = false;
        nextButton.onclick = startQuiz;
    }, 1000);
}

startQuiz();