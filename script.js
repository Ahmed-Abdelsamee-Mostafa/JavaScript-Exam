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

let questions = [];
let userAnswers = [];



function displayQuestion(){

    questionText.innerText = questions[currentQuestion].id + ". " +
                             questions[currentQuestion].question
    answers.innerHTML = ""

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

    for(let i = 0;i < questions[currentQuestion].options.length;i++) {

        let answerDiv = document.createElement("div");
        let radio = document.createElement("input");

        radio.type = "radio";
        radio.name = "answer";
        radio.value = questions[currentQuestion].options[i]
        radio.id = "answer" + i;


        let label = document.createElement("label");
        label.innerText = questions[currentQuestion].options[i];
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

    else 
    {
   
   finishExam();
    }

})

previousButton.addEventListener("click", function () {

    if (currentQuestion > 0 ) 
        {

        currentQuestion--;

        displayQuestion();
        }

})



    function calculateScore() {
    score = 0;

    for (let i = 0; i < questions.length; i++) {

        if (userAnswers[i] === questions[i].correctAnswer) {
            score++;
        }

    }
}


let minutes = 2;
let seconds = 0;

function updateTimer() {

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

let theTime;

function startTimer() {
    theTime = setInterval(updateTimer, 1000);
}

function finishExam() {

    clearInterval(theTime);

    calculateScore()


    let radios = answers.querySelectorAll("input");

    radios.forEach(function(radio) {
    radio.disabled = true;
    });


    let percentage = (score / questions.length) * 100;

    if (percentage < 60) {
        result.innerText = "❌ You Failed Your Score is: " + percentage.toFixed(2) + "%";
        result.style.color = "red";
    }
    else
        {
        result.innerText = "✅ You Success Your Score is: " + percentage.toFixed(2) + "%";
        result.style.color = "green";
    }

    result.hidden = false;

    previousButton.disabled= true;
    nextButton.disabled = true;
}

startButton.addEventListener("click", function() {

    if (username.value.trim() === "") {
alert("Please enter your name before starting the exam");
    }
    else {
          xhr = new XMLHttpRequest();

          xhr.open("GET", "data.json", true);

          xhr.send("");
          xhr.onreadystatechange = function(){

                if(xhr.readyState == 4 && xhr.status ==200){
                    questions = JSON.parse(xhr.responseText);

                    startScreen.hidden = true;
                examScreen.hidden = false;

                displayQuestion();
                startTimer();
                }

          }
         

    }
})
