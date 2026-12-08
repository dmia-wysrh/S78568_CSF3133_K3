// Questions Array: stores question text, multiple-choice options, and correct answer
const questions = [
    {
        question: "Which Studio Ghibli film features soot sprites (Susuwatari) and a bathhouse for spirits?",
        options: ["My Neighbor Totoro", "Spirited Away", "Kiki's Delivery Service", "Ponyo"],
        answer: "Spirited Away"
    },
    {
        question: "In CSS, which property changes the background color of an element?",
        options: ["color", "bgcolor", "background-color", "surface-tint"],
        answer: "background-color"
    },
    {
        question: "Which HTML tag is used to define a standalone thematic section of a page?",
        options: ["<section>", "<marquee>", "<blink>", "<script>"],
        answer: "〈section〉".replace("〈", "<").replace("〉", ">")
    },
    {
        question: "What does JavaScript's clearInterval() function do?",
        options: [
            "Deletes an array element",
            "Stops a repeating timer started with setInterval()",
            "Reloads the web page",
            "Shuffles an array in place"
        ],
        answer: "Stops a repeating timer started with setInterval()"
    },
    {
        question: "In My Neighbor Totoro, where do Mei and Satsuki move at the start of the story?",
        options: [
            "A bustling coastal harbor",
            "A house in the countryside near a camphor forest",
            "A floating castle in the sky",
            "A bakery in Koriko"
        ],
        answer: "A house in the countryside near a camphor forest"
    }
];

// Quiz state variables
let shuffledQuestions = [];
let currentIndex = 0;
let score = 0;
let timeLeft = 15;
let timerId = null;
let answeredCurrent = false;

// Randomly shuffles the questions array using Fisher-Yates
function shuffleQuestions() {
    shuffledQuestions = [...questions];
    for (let i = shuffledQuestions.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const temp = shuffledQuestions[i];
        shuffledQuestions[i] = shuffledQuestions[j];
        shuffledQuestions[j] = temp;
    }
}

// Sets a countdown timer for answering the current question
function startTimer() {
    clearInterval(timerId);
    timeLeft = 15;

    const timerEl = document.getElementById("timer");
    timerEl.textContent = "Time: " + timeLeft + "s";
    timerEl.classList.remove("urgent");

    timerId = setInterval(function () {
        timeLeft--;
        timerEl.textContent = "Time: " + timeLeft + "s";

        if (timeLeft <= 5) {
            timerEl.classList.add("urgent");
        }

        if (timeLeft <= 0) {
            clearInterval(timerId);
            if (!answeredCurrent) {
                answeredCurrent = true;
                disableOptions();
                document.getElementById("submitBtn").disabled = true;
                document.getElementById("nextBtn").disabled = false;

                const feedbackEl = document.getElementById("feedback");
                const correctAns = shuffledQuestions[currentIndex].answer;
                feedbackEl.textContent = "Time's up! The correct answer was: " + correctAns;
                feedbackEl.className = "feedback-text feedback-wrong";
            }
        }
    }, 1000);
}

// Displays the current question and its radio answer options
function displayQuestion() {
    answeredCurrent = false;
    const currentQ = shuffledQuestions[currentIndex];

    document.getElementById("questionProgress").textContent =
        "Question " + (currentIndex + 1) + " of " + shuffledQuestions.length;
    document.getElementById("questionText").textContent = currentQ.question;

    const optionsContainer = document.getElementById("optionsContainer");
    optionsContainer.innerHTML = "";

    for (let i = 0; i < currentQ.options.length; i++) {
        const optionValue = currentQ.options[i];
        const optionId = "opt_" + i;

        const label = document.createElement("label");
        label.className = "option-label";
        label.setAttribute("for", optionId);

        const radio = document.createElement("input");
        radio.type = "radio";
        radio.name = "quizOption";
        radio.id = optionId;
        radio.value = optionValue;

        const span = document.createElement("span");
        span.textContent = optionValue;

        label.appendChild(radio);
        label.appendChild(span);
        optionsContainer.appendChild(label);
    }

    const feedbackEl = document.getElementById("feedback");
    feedbackEl.textContent = "Select an option and click Submit Answer.";
    feedbackEl.className = "feedback-text";

    document.getElementById("submitBtn").disabled = false;
    document.getElementById("nextBtn").disabled = true;

    startTimer();
}

// Helper to prevent changing radio options after submitting or timing out
function disableOptions() {
    const radios = document.getElementsByName("quizOption");
    for (let i = 0; i < radios.length; i++) {
        radios[i].disabled = true;
    }
}

// Checks whether the selected answer is correct and updates score and feedback
function checkAnswer() {
    if (answeredCurrent) {
        return;
    }

    const radios = document.getElementsByName("quizOption");
    let selectedValue = null;

    for (let i = 0; i < radios.length; i++) {
        if (radios[i].checked) {
            selectedValue = radios[i].value;
            break;
        }
    }

    if (selectedValue === null) {
        const feedbackEl = document.getElementById("feedback");
        feedbackEl.textContent = "Please choose an answer before submitting.";
        feedbackEl.className = "feedback-text feedback-wrong";
        return;
    }

    clearInterval(timerId);
    answeredCurrent = true;
    disableOptions();

    const correctAnswer = shuffledQuestions[currentIndex].answer;
    const feedbackEl = document.getElementById("feedback");

    if (selectedValue === correctAnswer) {
        score++;
        feedbackEl.textContent = "Correct! '" + correctAnswer + "' is right.";
        feedbackEl.className = "feedback-text feedback-correct";
    } else {
        feedbackEl.textContent = "Incorrect. You chose '" + selectedValue + "', but the answer is '" + correctAnswer + "'.";
        feedbackEl.className = "feedback-text feedback-wrong";
    }

    document.getElementById("scoreDisplay").textContent =
        "Current Score: " + score + " / " + shuffledQuestions.length;
    document.getElementById("submitBtn").disabled = true;
    document.getElementById("nextBtn").disabled = false;
}

// Moves to the next question, resets the timer, and updates score/finish state
function nextQuestion() {
    clearInterval(timerId);
    currentIndex++;

    if (currentIndex < shuffledQuestions.length) {
        displayQuestion();
    } else {
        document.getElementById("questionProgress").textContent = "Quiz Complete";
        document.getElementById("questionText").textContent =
            "Your forest adventure is complete!";
        document.getElementById("optionsContainer").innerHTML =
            "<p>Click <strong>Start Quiz</strong> in the header to play again with a fresh shuffle.</p>";
        document.getElementById("timer").textContent = "Time: --";
        document.getElementById("timer").classList.remove("urgent");
        document.getElementById("submitBtn").disabled = true;
        document.getElementById("nextBtn").disabled = true;

        document.getElementById("scoreDisplay").textContent =
            "Final Score: " + score + " / " + shuffledQuestions.length;
    }
}

// Starts or restarts the quiz by shuffling questions, showing the first one, and starting the timer
function startQuiz() {
    clearInterval(timerId);
    currentIndex = 0;
    score = 0;
    shuffleQuestions();
    document.getElementById("scoreDisplay").textContent =
        "Score: 0 / " + shuffledQuestions.length;
    displayQuestion();
}