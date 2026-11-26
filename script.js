const questions = [
    {
        question: "Which language is used to create web page structure?",
        options: ["CSS", "HTML", "Java", "Python"],
        answer: "HTML"
    },
    {
        question: "Which language is used for styling?",
        options: ["HTML", "Java", "CSS", "C"],
        answer: "CSS"
    },
    {
        question: "Which keyword declares a variable?",
        options: ["let", "int", "float", "char"],
        answer: "let"
    },
    {
        question: "Which method selects an element by ID?",
        options: ["getElementById()", "query()", "getClass()", "select()"],
        answer: "getElementById()"
    },
    {
        question: "Which symbol is used for comments in JavaScript?",
        options: ["<!-- -->", "//", "#", "**"],
        answer: "//"
    }
];

let currentIndex = 0;
let score = 0;




const questionElement = document.getElementById("question");
const optionsDiv = document.getElementById("options");
const progress = document.getElementById("progress");
const nextBtn = document.getElementById("next-btn");
const quiz = document.getElementById("quiz");
const result = document.getElementById("result");
const scoreText = document.getElementById("score-text");
const restartBtn = document.getElementById("restart-btn");



function loadQuestion(index) {

    const q = questions[index];

    questionElement.textContent = q.question;

    progress.textContent = `Question ${index + 1} of ${questions.length}`;

    optionsDiv.innerHTML = "";

    nextBtn.style.display = "none";

    for (let i = 0; i < q.options.length; i++) {

        const btn = document.createElement("button");

        btn.textContent = q.options[i];

        btn.classList.add("option-btn");

        btn.addEventListener("click", function() {

            checkAnswer(btn, q.answer);

        });

        optionsDiv.appendChild(btn);
    }
}



function checkAnswer(btn, correctAnswer) {

    if (btn.textContent === correctAnswer) {

        btn.classList.add("correct");

        score++;

    } else {

        btn.classList.add("wrong");

    }

    const allButtons = document.querySelectorAll(".option-btn");

    allButtons.forEach(function(button) {

        button.disabled = true;

        if (button.textContent === correctAnswer) {

            button.classList.add("correct");

        }

    });

    nextBtn.style.display = "block";

}




nextBtn.addEventListener("click", function() {

    currentIndex++;

    if (currentIndex < questions.length) {

        loadQuestion(currentIndex);

    } else {

        showResult();

    }

});




function showResult() {

    quiz.style.display = "none";

    result.style.display = "block";

    scoreText.textContent = `You scored ${score} / ${questions.length}`;

}




function restartQuiz() {

    currentIndex = 0;

    score = 0;

    result.style.display = "none";

    quiz.style.display = "block";

    loadQuestion(0);

}

restartBtn.addEventListener("click", restartQuiz);




result.style.display = "none";

loadQuestion(0);