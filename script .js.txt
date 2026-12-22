
const questions = [
    {
        question: "What is the capital of India?",
        options: ["Mumbai", "Delhi", "Chennai", "Hyderabad"],
        answer: "Delhi"
    },
    {
        question: "Which language is used for web styling?",
        options: ["HTML", "Python", "CSS", "Java"],
        answer: "CSS"
    },
    {
        question: "What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Hyper Tool Multi Language",
            "Home Text Markup Language"
        ],
        answer: "Hyper Text Markup Language"
    },
    {
        question: "Which company developed Java?",
        options: ["Google", "Microsoft", "Sun Microsystems", "Apple"],
        answer: "Sun Microsystems"
    },
    {
        question: "Which symbol is used for comments in JavaScript?",
        options: ["//", "##", "<!-- -->", "**"],
        answer: "//"
    },
    {
        question: "Which of these is a JavaScript data type?",
        options: ["Number", "Browser", "Website", "Folder"],
        answer: "Number"
    },
    {
        question: "What does CPU stand for?",
        options: [
            "Central Processing Unit",
            "Computer Personal Unit",
            "Central Program Utility",
            "Control Processing User"
        ],
        answer: "Central Processing Unit"
    },
    {
        question: "Which tag creates a hyperlink in HTML?",
        options: ["<p>", "<a>", "<h1>", "<img>"],
        answer: "<a>"
    },
    {
        question: "Which keyword declares a variable in JavaScript?",
        options: ["int", "string", "let", "define"],
        answer: "let"
    },
    {
        question: "Which method displays a message in the console?",
        options: [
            "console.log()",
            "print()",
            "display()",
            "message()"
        ],
        answer: "console.log()"
    }
];

let currentQuestion = 0;
let score = 0;
let answered = false;

const questionElement = document.getElementById("question");
const optionsElement = document.getElementById("options");
const questionNumber = document.getElementById("question-number");
const scoreElement = document.getElementById("score");

function loadQuestion() {
    answered = false;

    const q = questions[currentQuestion];

    questionNumber.textContent =
        `Question ${currentQuestion + 1}/${questions.length}`;

    scoreElement.textContent = `Score: ${score}`;
    questionElement.textContent = q.question;

    optionsElement.innerHTML = "";

    q.options.forEach(option => {
        const button = document.createElement("button");

        button.textContent = option;
        button.className = "option";

        button.onclick = () => selectAnswer(button, option);

        optionsElement.appendChild(button);
    });

    document.getElementById("nextBtn").textContent =
        currentQuestion === questions.length - 1
        ? "Finish Quiz"
        : "Next Question";
}

function selectAnswer(button, selected) {
    if (answered) return;

    answered = true;

    const correctAnswer = questions[currentQuestion].answer;
    const allOptions = document.querySelectorAll(".option");

    allOptions.forEach(option => {
        option.disabled = true;

        if (option.textContent === correctAnswer) {
            option.classList.add("correct");
        }
    });

    if (selected === correctAnswer) {
        score++;
    } else {
        button.classList.add("wrong");
    }

    scoreElement.textContent = `Score: ${score}`;
}

function nextQuestion() {
    if (!answered) {
        alert("Please select an answer!");
        return;
    }

    currentQuestion++;

    if (currentQuestion < questions.length) {
        loadQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    document.getElementById("quiz").classList.add("hidden");
    document.getElementById("result").classList.remove("hidden");

    document.getElementById("final-score").textContent =
        `Your Score: ${score}/${questions.length}`;

    document.getElementById("message").textContent =
        score >= 7 ? "Excellent! Well done!" : "Good try! Keep practicing!";
}

function restartQuiz() {
    currentQuestion = 0;
    score = 0;

    document.getElementById("quiz").classList.remove("hidden");
    document.getElementById("result").classList.add("hidden");

    loadQuestion();
}

loadQuestion();
