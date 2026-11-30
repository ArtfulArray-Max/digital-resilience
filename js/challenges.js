/* FAKE NEWS DETECTIVE QUIZ */

const detectiveCases = [
    {
        title: "The suspicious streaming website",
        heading: "FREE MOVIES — NO SUBSCRIPTION!",
        description: "A website claims you can watch the latest movies for free. It asks you to install a special video player before watching.",
        source: "Shared through a social media link",
        question: "What is the safest thing to do?",
        options: [
            "Install the player to access the movies",
            "Avoid the download and check whether the website is legitimate",
            "Share the link with friends first"
        ],
        answer: 1,
        explanation: "Unknown video players can contain malware. Avoid installing unfamiliar software just to access a streaming website."
    },
    {
        title: "The viral TikTok claim",
        heading: "THIS VIDEO PROVES IT!",
        description: "A TikTok video claims that a major event happened yesterday. It has thousands of likes, but the footage has no date, location or source.",
        source: "Viral TikTok video",
        question: "How should you check whether the video is genuine?",
        options: [
            "Believe it because so many people liked it",
            "Read the comments to see what most people think",
            "Check trusted news sources and look for the original footage"
        ],
        answer: 2,
        explanation: "Likes and views don't prove accuracy. Old footage can be reposted as if it shows a recent event."
    },
    {
        title: "The Instagram impersonator",
        heading: "YOUR ACCOUNT WILL BE DELETED!",
        description: "An account using Instagram's logo messages you. It says your account will be suspended unless you send a six-digit verification code.",
        source: "Unexpected Instagram direct message",
        question: "What should you do?",
        options: [
            "Send the code so your account stays active",
            "Don't share the code; report the account and check your account status through the official app",
            "Reply asking them to prove they work for Instagram"
        ],
        answer: 1,
        explanation: "Verification codes are private. Scammers can use them to access your account. Never send login codes through direct messages."
    },
    {
        title: "The WhatsApp giveaway",
        heading: "FREE MOBILE DATA FOR EVERYONE!",
        description: "A forwarded WhatsApp message promises free mobile data. It asks you to enter your phone number and a verification code on an unfamiliar website.",
        source: "Forwarded WhatsApp message",
        question: "Which response is safest?",
        options: [
            "Enter the details quickly before the offer expires",
            "Forward it to friends so they can benefit too",
            "Ignore the link and verify the offer through your mobile provider's official channels"
        ],
        answer: 2,
        explanation: "Unverified offers can be used to steal personal information or hijack accounts. Check promotions directly with your mobile provider."
    }
];

// QUIZ VARIABLES
let currentCase = 0;
let detectiveScore = 0;
let answered = false;

// HTML ELEMENTS
const caseNumber = document.getElementById("case-number");
const caseTitle = document.getElementById("case-title");
const postHeading = document.getElementById("post-heading");
const postDescription = document.getElementById("post-description");
const postSource = document.getElementById("post-source");
const questionText = document.getElementById("question-text");
const optionsContainer = document.getElementById("detective-options");
const feedback = document.getElementById("detective-feedback");
const nextButton = document.getElementById("next-case");

// DISPLAY CASE
function displayCase() {
    const current = detectiveCases[currentCase];

    answered = false;

    caseNumber.textContent =
        `CASE ${String(currentCase + 1).padStart(2, "0")} / ${detectiveCases.length}`;

    caseTitle.textContent = current.title;
    postHeading.textContent = current.heading;
    postDescription.textContent = current.description;
    postSource.textContent = current.source;
    questionText.textContent = current.question;

    feedback.textContent = "";
    nextButton.hidden = true;
    optionsContainer.innerHTML = "";

    current.options.forEach((option, index) => {
        const button = document.createElement("button");

        button.type = "button";
        button.textContent =
            `${String.fromCharCode(65 + index)}. ${option}`;

        button.addEventListener("click", () => checkAnswer(index));

        optionsContainer.appendChild(button);
    });
}

// CHECK ANSWER
function checkAnswer(selectedIndex) {
    if (answered) return;

    answered = true;

    const current = detectiveCases[currentCase];
    const buttons = optionsContainer.querySelectorAll("button");

    if (selectedIndex === current.answer) {
        detectiveScore++;
        feedback.textContent = "Correct! " + current.explanation;
    } else {
        feedback.textContent = "Not quite. " + current.explanation;
    }

    buttons.forEach((button, index) => {
        button.disabled = true;

        if (index === current.answer) {
            button.classList.add("correct-answer");
        } else if (index === selectedIndex) {
            button.classList.add("wrong-answer");
        }
    });

    nextButton.hidden = false;
    nextButton.textContent =
        currentCase === detectiveCases.length - 1
            ? "See my results →"
            : "Next case →";
}

// FINAL RESULTS
function showResults() {
    caseNumber.textContent = "INVESTIGATION COMPLETE";
    caseTitle.textContent = "Your detective report";

    postHeading.textContent =
        `${detectiveScore} / ${detectiveCases.length} correct`;

    if (detectiveScore === 4) {
        postDescription.textContent =
            "Excellent work! You carefully examined the evidence in every case.";
    } else if (detectiveScore >= 2) {
        postDescription.textContent =
            "Good effort! Review the explanations to strengthen your skills.";
    } else {
        postDescription.textContent =
            "Keep practising! Recognising suspicious online claims takes careful checking.";
    }

    postSource.textContent = "FAKE NEWS DETECTIVE RESULTS";

    questionText.textContent =
        "Remember: pause, investigate and verify before trusting or sharing information.";

    optionsContainer.innerHTML = "";
    feedback.textContent = "";

    nextButton.hidden = false;
    nextButton.textContent = "Try again ↻";
}

// NEXT CASE
function nextCase() {
    if (currentCase < detectiveCases.length - 1) {
        currentCase++;
        displayCase();
    } else {
        showResults();
    }
}

// RESTART QUIZ
function restartQuiz() {
    currentCase = 0;
    detectiveScore = 0;
    displayCase();
}

// NEXT / RESTART BUTTON
nextButton.addEventListener("click", () => {
    if (caseNumber.textContent === "INVESTIGATION COMPLETE") {
        restartQuiz();
    } else {
        nextCase();
    }
});

// START QUIZ
displayCase();
// PASSWORD SECURITY LAB

const passwordInput = document.getElementById("sample-password");
const strengthFill = document.getElementById("strength-fill");
const strengthLabel = document.getElementById("strength-label");
const passwordFeedback = document.getElementById("password-feedback");

if (passwordInput) {
    passwordInput.addEventListener("input", () => {
        const password = passwordInput.value;

        if (password.length === 0) {
            strengthFill.style.width = "0%";
            strengthLabel.textContent = "Waiting for input...";
            passwordFeedback.textContent = "Your feedback will appear here.";
            return;
        }

        let score = 0;
        const feedback = [];

        if (password.length >= 12) {
            score++;
        } else {
            feedback.push("Use at least 12 characters.");
        }

        if (/[a-z]/.test(password) && /[A-Z]/.test(password)) {
            score++;
        } else {
            feedback.push("Mix uppercase and lowercase letters.");
        }

        if (/[0-9]/.test(password)) {
            score++;
        } else {
            feedback.push("Consider including numbers.");
        }

        if (/[^A-Za-z0-9]/.test(password)) {
            score++;
        } else {
            feedback.push("Consider including symbols.");
        }

        const strengthLevels = [
            { label: "Weak", width: "25%" },
            { label: "Weak", width: "25%" },
            { label: "Moderate", width: "50%" },
            { label: "Strong", width: "75%" },
            { label: "Very strong", width: "100%" }
        ];

        const result = strengthLevels[score];

        strengthFill.style.width = result.width;
        strengthLabel.textContent = result.label;

        if (score === 4) {
            passwordFeedback.textContent =
                "Good work! Your sample meets all four checks. Remember, length and uniqueness matter too.";
        } else {
            passwordFeedback.textContent = feedback.join(" ");
        }
    });
}
/* DIGITAL WELLNESS ASSESSMENT */

const wellnessQuestions = [
    {
        question: "How often do you check your phone while doing something that requires your attention?",
        options: ["Rarely", "Sometimes", "Often", "Almost constantly"]
    },
    {
        question: "How often does using your phone or another device keep you awake later than you intended?",
        options: ["Never", "Occasionally", "Frequently", "Almost every night"]
    },
    {
        question: "How difficult is it for you to concentrate on studying or other tasks without checking notifications?",
        options: ["Not difficult", "A little difficult", "Quite difficult", "Very difficult"]
    },
    {
        question: "When you have free time, how often do you find yourself scrolling without really intending to?",
        options: ["Rarely", "Sometimes", "Often", "Almost every time"]
    },
    {
        question: "How often do you take a break from screens during long periods of use?",
        options: ["Regularly", "Sometimes", "Rarely", "Almost never"]
    }
];

let wellnessCurrentQuestion = 0;
let wellnessScore = 0;
let wellnessAnswered = false;

const wellnessQuestion = document.getElementById("wellness-question");
const wellnessOptions = document.getElementById("wellness-options");
const wellnessProgressText = document.getElementById("wellness-progress-text");
const wellnessProgressFill = document.getElementById("wellness-progress-fill");
const wellnessNext = document.getElementById("wellness-next");
const wellnessResult = document.getElementById("wellness-result");
const wellnessFeedback = document.getElementById("wellness-feedback");

function displayWellnessQuestion() {
    const current = wellnessQuestions[wellnessCurrentQuestion];

    wellnessQuestion.textContent = current.question;
    wellnessProgressText.textContent =
        `QUESTION ${wellnessCurrentQuestion + 1} OF ${wellnessQuestions.length}`;

    wellnessProgressFill.style.width =
        `${(wellnessCurrentQuestion / wellnessQuestions.length) * 100}%`;

    wellnessOptions.innerHTML = "";
    wellnessFeedback.textContent = "";
    wellnessNext.disabled = true;
    wellnessAnswered = false;

    current.options.forEach((option, index) => {
        const button = document.createElement("button");

        button.type = "button";
        button.className = "wellness-option";
        button.textContent = option;

        button.addEventListener("click", () => {
            if (wellnessAnswered) return;

            wellnessAnswered = true;
            wellnessScore += wellnessCurrentQuestion === 4
            ? 3 - index
            : index;

            document.querySelectorAll(".wellness-option").forEach((item) => {
                item.classList.remove("selected");
                item.disabled = true;
            });

            button.classList.add("selected");
            wellnessNext.disabled = false;
            wellnessFeedback.textContent = "Answer recorded. Continue when you're ready.";
        });

        wellnessOptions.appendChild(button);
    });
}

function showWellnessResult() {
    wellnessQuestion.hidden = true;
    wellnessOptions.hidden = true;
    wellnessFeedback.hidden = true;
    wellnessNext.hidden = true;

    wellnessProgressText.textContent = "ASSESSMENT COMPLETE";
    wellnessProgressFill.style.width = "100%";

    let heading;
    let message;
    let suggestions;

    if (wellnessScore <= 4) {
        heading = "Your habits look balanced";
        message = "Your answers suggest that you have some healthy digital habits. Keep making conscious choices about when and how you use your devices.";
        suggestions = [
            "Continue protecting your sleep time.",
            "Keep taking regular breaks from screens.",
            "Stay mindful of how notifications affect your attention."
        ];
    } else if (wellnessScore <= 9) {
        heading = "There is room for improvement";
        message = "Some of your digital habits may be affecting your routine. A few small changes could help you create a healthier balance.";
        suggestions = [
            "Set specific times to check notifications.",
            "Try keeping your phone away while studying.",
            "Create a screen-free period before bedtime."
        ];
    } else {
        heading = "Time to rethink your digital routine";
        message = "Your answers suggest that screen habits may be interfering with parts of your daily routine. Start with small, realistic changes rather than trying to change everything at once.";
        suggestions = [
            "Turn off non-essential notifications.",
            "Keep devices away during sleep and focused work.",
            "Schedule short screen breaks throughout the day."
        ];
    }

    wellnessResult.hidden = false;
    wellnessResult.innerHTML = `
        <h3>${heading}</h3>
        <p>${message}</p>
        <h4>Things you can try:</h4>
        <ul>
            ${suggestions.map(item => `<li>${item}</li>`).join("")}
        </ul>
        <button type="button" id="wellness-restart">Try again</button>
        <p class="wellness-disclaimer">
            This is a simple reflection activity, not a medical assessment.
            Your result is based only on your answers in this session.
        </p>
    `;

    document.getElementById("wellness-restart").addEventListener("click", restartWellness);
}

function restartWellness() {
    wellnessCurrentQuestion = 0;
    wellnessScore = 0;

    wellnessQuestion.hidden = false;
    wellnessOptions.hidden = false;
    wellnessFeedback.hidden = false;
    wellnessNext.hidden = false;
    wellnessResult.hidden = true;

    displayWellnessQuestion();
}

if (wellnessQuestion && wellnessOptions && wellnessNext) {
    wellnessNext.addEventListener("click", () => {
        if (!wellnessAnswered) return;

        wellnessCurrentQuestion++;

        if (wellnessCurrentQuestion < wellnessQuestions.length) {
            displayWellnessQuestion();
        } else {
            showWellnessResult();
        }
    });

    displayWellnessQuestion();
}
/* SCREEN-TIME BREAKER */

const timerDisplay = document.getElementById("timer-display");
const timerHeading = document.getElementById("timer-heading");
const timerMessage = document.getElementById("timer-message");
const timerStart = document.getElementById("timer-start");
const timerReset = document.getElementById("timer-reset");
const timerPresets = document.querySelectorAll(".timer-preset");

let selectedMinutes = 25;
let remainingSeconds = selectedMinutes * 60;
let timerInterval = null;
let timerRunning = false;
let timerPhase = "focus";

function updateTimerDisplay() {
    const minutes = Math.floor(remainingSeconds / 60);
    const seconds = remainingSeconds % 60;

    timerDisplay.textContent =
        `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

function stopTimer() {
    clearInterval(timerInterval);
    timerInterval = null;
    timerRunning = false;
}

function finishFocusSession() {
    stopTimer();

    timerPhase = "break";
    remainingSeconds = 5 * 60;

    timerHeading.textContent = "Time for a break!";
    timerMessage.textContent =
        "Your focus session is complete. Step away from your screen and enjoy a 5-minute break.";

    timerStart.textContent = "Start break";
    updateTimerDisplay();
}

function finishBreak() {
    stopTimer();

    timerPhase = "focus";
    remainingSeconds = selectedMinutes * 60;

    timerHeading.textContent = "Break complete!";
    timerMessage.textContent =
        "Well done! You're ready to return to your activities whenever you feel ready.";

    timerStart.textContent = "Start another session";
    timerPresets.forEach(button => button.disabled = false);

    updateTimerDisplay();
}

function startTimer() {
    if (timerRunning) {
        stopTimer();
        timerStart.textContent = "Resume";
        timerMessage.textContent = "Timer paused. Resume whenever you're ready.";
        return;
    }

    if (remainingSeconds === 0) {
        return;
    }

    timerRunning = true;
    timerStart.textContent = "Pause";

    if (timerPhase === "focus") {
        timerHeading.textContent = "Focus session";
        timerMessage.textContent = "Stay focused. Your break will begin when the timer ends.";
    } else {
        timerHeading.textContent = "Break time";
        timerMessage.textContent = "Relax, stretch and give yourself a screen break.";
    }

    const endTime = Date.now() + remainingSeconds * 1000;

    timerInterval = setInterval(() => {
        remainingSeconds = Math.max(
            0,
            Math.ceil((endTime - Date.now()) / 1000)
        );

        updateTimerDisplay();

        if (remainingSeconds <= 0) {
            stopTimer();

            if (timerPhase === "focus") {
                finishFocusSession();
            } else {
                finishBreak();
            }
        }
    }, 250);
}

function resetTimer() {
    stopTimer();

    timerPhase = "focus";
    remainingSeconds = selectedMinutes * 60;

    timerHeading.textContent = "Focus session";
    timerMessage.textContent = "Choose a session length to get started.";
    timerStart.textContent = "Start";

    timerPresets.forEach(button => button.disabled = false);

    updateTimerDisplay();
}

if (timerDisplay && timerStart && timerReset) {

    timerPresets.forEach(button => {
        button.addEventListener("click", () => {
            if (timerRunning || timerPhase !== "focus") return;

            selectedMinutes = Number(button.dataset.minutes);
            remainingSeconds = selectedMinutes * 60;

            timerPresets.forEach(item => item.classList.remove("active"));
            button.classList.add("active");

            resetTimer();
        });
    });

    timerStart.addEventListener("click", startTimer);
    timerReset.addEventListener("click", resetTimer);

    updateTimerDisplay();

    // Stop the timer if the visitor leaves the page.
    window.addEventListener("pagehide", stopTimer);
}
