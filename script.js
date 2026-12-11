
const questions = [
    {
        id: 1,
        question: "Which keyword is used to declare a variable in JavaScript?",
        options: [
            "int",
            "var",
            "string",
            "float"
        ],
        answer: "var"
    },
    {
        id: 2,
        question: "Which symbol is used for single-line comments in JavaScript?",
        options: [
            "&lt;!-- --&gt;",
            "/* */",
            "//",
            "#"
        ],
        answer: "//"
    },
    {
        id: 3,
        question: "What is the output of typeof 'Hello'?",
        options: [
            "number",
            "boolean",
            "string",
            "object"
        ],
        answer: "string"
    },
    {
        id: 4,
        question: "Which method is used to add an element at the end of an array?",
        options: [
            "push()",
            "pop()",
            "shift()",
            "unshift()"
        ],
        answer: "push()"
    },
    {
        id: 5,
        question: "Which operator is used to compare both value and data type?",
        options: [
            "==",
            "=",
            "===",
            "!="
        ],
        answer: "==="
    }
];

let currentQus = 0;

const displayQuestion = document.getElementById('question');
const answers = document.getElementById('answers'); // options display

const nextQuestion = () => {

    if (currentQus == questions.length) {
        return quizResult();
    }

    displayQuestion.textContent = questions[currentQus].question;

    const optionArr = questions[currentQus].options;

    answers.innerHTML = '';
    optionArr.forEach((option) => {
        answers.innerHTML += `
            <label class="answer-option">
                <input type="radio" name="answer" data-index="${currentQus}" value="${option}">
                ${option}
            </label>
        `
    })

    const optionInputs = document.querySelectorAll('input[name="answer"]');

    optionInputs.forEach((input) => {
        input.addEventListener('change', function (e) {
            questions[this.dataset.index].yourans = this.value;
        })
    })

    if (currentQus < questions.length) {
        currentQus++;
    }
}

nextQuestion();

const resultModal = document.getElementById('resultModal');
const totalQuestions = document.getElementById('totalQuestions');
const correctAnswers = document.getElementById('correctAnswers');
const wrongAnswers = document.getElementById('wrongAnswers');
const percentage = document.getElementById('percentage');


const quizResult = () => {
    let finalResult = questions.reduce((result, val) => {
        if (val.answer == val.yourans) {
            return result += 1;
        }
        return result;
    }, 0)

    totalQuestions.textContent = questions.length;
    correctAnswers.textContent = finalResult;
    wrongAnswers.textContent =  questions.length - finalResult;
    percentage.textContent =  (finalResult / questions.length) * 100 + "%";

    resultModal.classList.add('show');
    resultModal.style.display = "block";
}

