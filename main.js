// <-- Main Selectors -->

let startPopup = document.getElementById("game-start"),
    startBtn = document.getElementById("start-btn"),
    usernameInput = document.getElementById("username-input"),
    questionTitle = document.getElementById("question"),
    timer = document.getElementById("timer"),
    optionsHolder = document.getElementById("options"),
    nextBtn = document.getElementById("next-btn"),
    questionNumber = document.getElementById("question-number"),
    questionsCount = document.getElementById("questions-count"),
    score = document.getElementById("score");

// <-- Main Variable -->

const questions = [
    {
        question:
            "Which of the following is the correct way to declare a function in JavaScript named `calculate`?",
        options: [
            "function = calculate()",
            "function calculate()",
            "const calculate = function_name()",
            "declare function calculate()",
        ],
        answer: "function calculate()",
    },
    {
        question:
            "Which operator is used for strict equality comparison (compares both value and type)?",
        options: ["==", "===", "=", "!="],
        answer: "===",
    },
    {
        question: "What will `console.log(typeof null)` output?",
        options: ["'null'", "'undefined'", "'object'", "'string'"],
        answer: "'object'",
    },
    {
        question:
            "Which array method creates a new array with the results of calling a provided function on every element in the calling array?",
        options: ["filter()", "forEach()", "map()", "reduce()"],
        answer: "map()",
    },
    {
        question: "What does the `NaN` value represent in JavaScript?",
        options: [
            "Null and Negative",
            "Not a Number",
            "New Array Notation",
            "No Assignment Null",
        ],
        answer: "Not a Number",
    },
    {
        question:
            "Which syntax is used to create an object literal with a property named `name` and value `Alice`?",
        options: [
            "var obj = {name: 'Alice'};",
            "var obj = new Object('name', 'Alice');",
            "var obj = [name: 'Alice'];",
            "var obj = ('name': 'Alice');",
        ],
        answer: "var obj = {name: 'Alice'};",
    },
];

let username = "",
    currentQuestionIndex = 0,
    currentScore = 0,
    stats = [];

// <-- Functions -->

// Handle clicking on start button
function handleStart() {
    // Get username
    username = usernameInput.value;

    // Start the game after the user enter the username
    if (username != "") {
        // Close the pop up
        startPopup.classList.add("close");
        setTimeout(() => {
            startPopup.remove();
        }, 300);

        // Get the previous stats
        getPreviousStats();

        // Start the game
        start();
    } else {
        alert("You have to enter a username!");
    }
}

function start() {
    setQuestionsOnPage();
    questionsCount.innerHTML = questions.length;

    nextBtn.addEventListener("click", handleNext);
}

// Set question in the html page
function setQuestionsOnPage() {
    let currentQuestion = questions[currentQuestionIndex];

    // Set main elements
    questionTitle.innerHTML = currentQuestion.question;
    questionNumber.innerHTML = currentQuestionIndex + 1;
    score.innerHTML = currentScore;

    // Set options
    optionsHolder.innerHTML = "";
    for (let option of currentQuestion.options) {
        let span = document.createElement("span");
        span.innerHTML = option;

        span.addEventListener("click", handleAnswer);

        optionsHolder.appendChild(span);
    }
}

// handle click on next button
function handleNext() {
    currentQuestionIndex++;

    if (currentQuestionIndex >= questions.length) {
        nextBtn.classList.add("disabled");
        gameOver();
        return;
    }

    setQuestionsOnPage();
}

// Handle answer on question
function handleAnswer() {
    let currentAnswer = this.textContent,
        correctAnswer = questions[currentQuestionIndex].answer;

    // Check if the answer is correct or not and update the score
    if (currentAnswer == correctAnswer) {
        this.classList.add("correct");

        currentScore++;
    } else {
        this.classList.add("wrong");

        // Find the correct option and set the correct class on it
        document.querySelectorAll("#options span").forEach((span) => {
            if (span.textContent == correctAnswer) {
                span.classList.add("correct");
                return;
            }
        });
    }

    // Disable clicking again on options
    document.querySelectorAll("#options span").forEach((span) => {
        span.style.pointerEvents = "none";
    });
}

// Handle game over
function gameOver() {
    document.body.innerHTML += `
        <div class="game-over">
            <div class="container">
                <div class="result">
                    <h2>Your Score:</h2>
                    <p id="final-score">${currentScore}</p>
                </div>
                <button class="main-btn" id="restart-btn" onclick="restartGame()">Restart</button>
                <button class="main-btn" id="stats-btn" onclick="showStats()">Stats</button>
            </div>
        </div>
    `;

    // Set Current username and score in localstorage
    handleLocalStorage();

    // Get previous stats from localstorage
    getPreviousStats();
}

// Handle clicking on restart button
function restartGame() {
    window.location.reload();
}

// Get previous Stats from localstorage
function getPreviousStats() {
    if (localStorage.getItem("stats")) {
        stats = JSON.parse(localStorage.getItem("stats"));
    }
}

// Handle localstorage
function handleLocalStorage() {
    // Set data in localstorage
    stats.push({
        username: username,
        score: currentScore,
    });

    localStorage.setItem("stats", JSON.stringify(stats));
}

// Show stats
function showStats() {
    let content = "";

    // Get stats
    for (const stat of stats) {
        content += `
        <tr>
            <td class="username-col">${stat.username}</td>
            <td>${stat.score}</td>
        </tr>
        `;
    }

    // Set stat in the page
    document.body.innerHTML += `
        <div id="stats-popup">
            <div class="container">
                <h2>Stats</h2>
                <table>
                    <thead>
                        <tr>
                            <th class="username-col">Username</th>
                            <th>Score</th>
                        </tr>
                    </thead>
                    <tbody>${content}</tbody>
                </table>
                <button id="close-stats" class="main-btn">Close</button>
            </div>
        </div>
    `;

    // Close the stats pop up
    document.getElementById("close-stats").addEventListener("click", () => {
        document.getElementById("stats-popup").remove();
    });
}

// <-- Start the program -->

startBtn.addEventListener("click", handleStart);
