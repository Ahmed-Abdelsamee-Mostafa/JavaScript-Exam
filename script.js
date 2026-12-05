let questions = [
    {
        question: "Which keyword declares a constant in JavaScript?",
        answers: ["var", "let", "const", "define"],
        correctAnswer: "const"
    },
    {
        question: "What is the result of typeof null?",
        answers: ["null", "undefined", "object", "number"],
        correctAnswer: "object"
    },
    {
        question: "Which method converts JSON string into an object?",
        answers: ["JSON.parse()", "JSON.stringify()", "parse.JSON()", "toObject()"],
        correctAnswer: "JSON.parse()"
    },
    {
        question: "Which symbol is used for single-line comments?",
        answers: ["//", "#", "/* */", "<!-- -->"],
        correctAnswer: "//"
    },
    {
        question: "Which operator checks both value and type?",
        answers: ["==", "!=", "===", "!=="],
        correctAnswer: "==="
    },
    {
        question: "Which company developed JavaScript?",
        answers: ["Microsoft", "Netscape", "Google", "Oracle"],
        correctAnswer: "Netscape"
    },
    {
        question: "Which function adds an element to the end of an array?",
        answers: ["push()", "pop()", "shift()", "unshift()"],
        correctAnswer: "push()"
    },
    {
        question: "Which keyword defines a class in ES6?",
        answers: ["function", "class", "constructor", "object"],
        correctAnswer: "class"
    },
    {
        question: "What is the default value of uninitialized variables?",
        answers: ["null", "undefined", "0", "NaN"],
        correctAnswer: "undefined"
    },
    {
        question: "Which method joins all array elements into a string?",
        answers: ["join()", "push()", "pop()", "slice()"],
        correctAnswer: "join()"
    },
    {
        question: "Which loop runs at least once?",
        answers: ["for", "while", "do...while", "for...in"],
        correctAnswer: "do...while"
    },
    {
        question: "Which object is the top-level object in browsers?",
        answers: ["document", "window", "global", "this"],
        correctAnswer: "window"
    },
    {
        question: "Which method converts a number to a string?",
        answers: ["toString()", "String()", "Number()", "parseInt()"],
        correctAnswer: "toString()"
    },
    {
        question: "What does isNaN('text') return?",
        answers: ["true", "false", "NaN", "undefined"],
        correctAnswer: "true"
    },
    {
        question: "Which event fires when a user clicks a button?",
        answers: ["onmouseover", "onclick", "onchange", "onload"],
        correctAnswer: "onclick"
    }
];

let questionText = document.getElementById("questionText");
let answers = document.getElementById("answers");

let nextButton = document.getElementById("nextBtn");
let previousButton = document.getElementById("prevBtn");

let result = document.getElementById("result");

let timer = document.getElementById("timer");

let startScreen = document.getElementById("startScreen");
let startButton = document.getElementById("startBtn");
let username = document.getElementById("username");

let examScreen = document.getElementById("examScreen");

let currentQuestion = 0;

let userAnswers = [];

function displayQuestion() {

    questionText.innerText = questions[currentQuestion].question;

    answers.innerHTML = "";

    if (currentQuestion === 0) {
        prevBtn.hidden = true;
    }
    else {
        prevBtn.hidden = false;
    }

    if (currentQuestion === questions.length - 1) {
        nextButton.innerText = "Submit";
    } 

    else {
        nextButton.innerText = "Next";
    }

    for (let i = 0; i < questions[currentQuestion].answers.length; i++) {

        console.log(questions[currentQuestion].answers[i]);

        let answerDiv = document.createElement("div");

        let radio = document.createElement("input");
        radio.type = "radio";
        radio.name = "answer";
        radio.value = questions[currentQuestion].answers[i];
        radio.id = "answer" + i;

        let label = document.createElement("label");
        label.innerText = questions[currentQuestion].answers[i];
        label.htmlFor = "answer" + i;

        answerDiv.appendChild(radio);
        answerDiv.appendChild(label);

        answers.appendChild(answerDiv);

        radio.addEventListener("change", function () {
            userAnswers[currentQuestion] = radio.value;
        });

        if (userAnswers[currentQuestion] === radio.value) {
            radio.checked = true;
        }

    }
}

let score = 0;

nextButton.addEventListener("click", function () {

    if (currentQuestion < questions.length - 1) {

        currentQuestion++;

        displayQuestion();
    }

    else {
   /*console.log("Exam Submitted");
        calculateScore();
        console.log("Your Score: " + score);

        result.innerText = "Your Score: " + score + " / " + questions.length;
        result.hidden = false;

        questionText.hidden = true;
        answers.hidden = true;
        previousButton.hidden = true;
        nextButton.hidden = true;
    } */
   //clearInterval(timeInterval);
   finishExam();
    }

});


previousButton.addEventListener("click", function () {

    if (currentQuestion > 0) {

        currentQuestion--;

        displayQuestion();
    }

});

function calculateScore() {

    score = 0;

    for (let i = 0; i < questions.length; i++) {

        if (userAnswers[i] === questions[i].correctAnswer) {
            score++;
        }

    }
}

// let timeLeft = 120;

let minutes = 2;
let seconds = 0;

function updateTimer() {

    // let minutes = Math.floor(timerLeft / 60);
    // let seconds = timeLeft % 60;

    // timer.innerText = "Time Left: " + minutes + ":" + seconds;

    // timeLeft--;

    if (seconds === 0 && minutes === 0) {
        finishExam();
        return;
    }

    if (seconds === 0) {
        minutes--;
        seconds = 59;
    }
    else {
        seconds--;
    }

    if (seconds < 10) {
        timer.innerText = "Time Left: " + minutes + ":0" + seconds;
    }
    else {
        timer.innerText = "Time Left: " + minutes + ":" + seconds;
    }
}


let timeInterval;

function startTimer() {
    timeInterval = setInterval(updateTimer, 1000);
}

function finishExam() {

    clearInterval(timeInterval);

    calculateScore();

    result.innerText = "Your Score: " + score + " / " + questions.length;
    result.hidden = false;

    questionText.hidden = true;
    answers.hidden = true;
    previousButton.hidden = true;
    nextButton.hidden = true;
}

startButton.addEventListener("click", function() {

   

    if (username.value.trim() === "") {
alert("Please enter your name before starting the exam");
    }
    else {
         startScreen.hidden = true;
    examScreen.hidden = false;

    displayQuestion();

    startTimer();
    }
});



