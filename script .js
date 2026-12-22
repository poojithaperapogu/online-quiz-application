const questions = [
    {
        question: "Which language is used for web development?",
        options: ["HTML", "Python", "C", "Java"],
        answer: "HTML"
    },
    {
        question: "What does CSS stand for?",
        options: [
            "Computer Style Sheet",
            "Cascading Style Sheets",
            "Creative Style System",
            "Colorful Style Sheet"
        ],
        answer: "Cascading Style Sheets"
    },
    {
        question: "Which is a programming language?",
        options: ["HTML", "CSS", "JavaScript", "XML"],
        answer: "JavaScript"
    },
    {
        question: "Which company developed Java?",
        options: ["Google", "Microsoft", "Sun Microsystems", "Apple"],
        answer: "Sun Microsystems"
    },
    {
        question: "Which tag is used for a heading in HTML?",
        options: ["<p>", "<h1>", "<br>", "<img>"],
        answer: "<h1>"
    }
];

let currentQuestion = 0;
let score = 0;
let selectedAnswer = "";
let time = 15;
let timerInterval;

function startQuiz() {
    document.getElementById("start-screen").style.display = "none";
    document.getElementById("quiz-screen").style.display = "block";
    showQuestion();
}

function showQuestion() {
    clearInterval(timerInterval);

    selectedAnswer = "";
    time = 15;

    const q = questions[currentQuestion];

    document.getElementById("question").innerText =
        `Question ${currentQuestion + 1}: ${q.question}`;

    const optionsDiv = document.getElementById("options");
    optionsDiv.innerHTML = "";

    q.options.forEach(option => {
        const btn = document.createElement("button");

        btn.innerText = option;
        btn.className = "option";

        btn.onclick = () => {
            selectedAnswer = option;

            document.querySelectorAll(".option").forEach(b => {
                b.classList.remove("selected");
            });

            btn.classList.add("selected");
        };

        optionsDiv.appendChild(btn);
    });

    document.getElementById("next-btn").innerText =
        currentQuestion === questions.length - 1 ? "Finish Quiz" : "Next";

    updateTimer();
    timerInterval = setInterval(() => {
        time--;
        updateTimer();

        if (time <= 0) {
            clearInterval(timerInterval);
            nextQuestion();
        }
    }, 1000);
}

function updateTimer() {
    document.getElementById("timer").innerText =
        "Time: " + time + " seconds";
}

function nextQuestion() {
    clearInterval(timerInterval);

    if (selectedAnswer === questions[currentQuestion].answer) {
        score++;
    }

    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    clearInterval(timerInterval);

    document.getElementById("quiz-screen").style.display = "none";
    document.getElementById("result-screen").style.display = "block";

    document.getElementById("score").innerText =
        `Your Score: ${score} / ${questions.length}`;
}

function restartQuiz() {
    currentQuestion = 0;
    score = 0;

    document.getElementById("result-screen").style.display = "none";
    document.getElementById("start-screen").style.display = "block";
}
   


