const questions = [
    {
        question: "Which language is used for styling web pages?",
        options: ["HTML", "JQuery", "CSS", "XML"],
        answer: "CSS"
    },
    {
        question: "Which is not a JavaScript framework?",
        options: ["React", "Angular", "Vue", "Django"],
        answer: "Django"
    },
    {
        question: "Which tag is used to link JavaScript file?",
        options: ["<script>", "<link>", "<js>", "<style>"],
        answer: "<script>"
    }
];

let currentQuestion = 0;
let score = 0;

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("next-btn");
const resultEl = document.getElementById("result");
const scoreEl = document.getElementById("score");

loadQuestion();

function loadQuestion() {
    resetOptions();
    const q = questions[currentQuestion];
    questionEl.innerText = q.question;

    q.options.forEach(option => {
        const btn = document.createElement("button");
        btn.innerText = option;
        btn.onclick = () => selectAnswer(btn, q.answer);
        optionsEl.appendChild(btn);
    });
}

function selectAnswer(button, correctAnswer) {
    const buttons = optionsEl.querySelectorAll("button");

    buttons.forEach(btn => {
        btn.disabled = true;
        if (btn.innerText === correctAnswer) {
            btn.classList.add("correct");
        }
    });

    if (button.innerText === correctAnswer) {
        score++;
    } else {
        button.classList.add("wrong");
    }
}

function resetOptions() {
    optionsEl.innerHTML = "";
}

nextBtn.addEventListener("click", () => {
    currentQuestion++;
    if (currentQuestion < questions.length) {
        loadQuestion();
    } else {
        showResult();
    }
});

function showResult() {
    document.getElementById("question-container").classList.add("hide");
    nextBtn.classList.add("hide");
    resultEl.classList.remove("hide");
    scoreEl.innerText = `${score} / ${questions.length}`;
}
