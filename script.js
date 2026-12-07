
// =====================================
// ADHD LIVED EXPERIENCE CARDS
// =====================================

const experiences = [

    {
        icon: "🚿",
        category: "daily",
        title: "Putting off taking a shower",
        description: "A shower is not always just one task. Getting up, finding clothes, washing my hair, drying myself, and getting dressed can feel like an overwhelming list of separate tasks."
    },

    {
        icon: "🐬",
        category: "attention",
        title: "Suddenly changing the conversation",
        description: "Sometimes what someone says completely flies over my head, and my brain jumps to another thought. I call this dolphining. I might suddenly ask if you want to go for a walk without realizing I missed your question."
    },

    {
        icon: "💔",
        category: "emotions",
        title: "Taking longer to recover after conflict",
        description: "The argument might be over for everyone else, but I may still be processing what happened. It can take time for my emotions to settle."
    },

    {
        icon: "💧",
        category: "emotions",
        title: "Crying more easily",
        description: "Sometimes emotions feel incredibly intense. Something that seems small to another person might feel much bigger to me."
    },

    {
        icon: "☁️",
        category: "emotions",
        title: "Feeling anxious",
        description: "Managing deadlines, responsibilities, forgotten tasks, and social expectations can feel exhausting. Anxiety can coexist with ADHD and make everyday situations more difficult."
    },

    {
        icon: "🌊",
        category: "emotions",
        title: "Experiencing emotional overload",
        description: "When too many feelings, thoughts, or demands happen at once, I can struggle to process everything. Sometimes I need time and space before I can respond."
    },

    {
        icon: "🫂",
        category: "emotions",
        title: "Shutting down during a hangout",
        description: "I might genuinely enjoy spending time with people, but conversations, noise, and social demands can become overwhelming. Going quiet does not necessarily mean I am upset with anyone."
    },

    {
        icon: "💬",
        category: "emotions",
        title: "Overexplaining everything",
        description: "I sometimes explain more than necessary because I am worried about being misunderstood. I want to make sure the other person understands what I actually meant."
    },

    {
        icon: "📅",
        category: "comfort",
        title: "Needing to know the plan",
        description: "Knowing what is going to happen helps me mentally prepare. Unexpected changes can leave me feeling overwhelmed because I have to reorganize everything in my head."
    },

    {
        icon: "👂",
        category: "emotions",
        title: "Noticing small changes in tone",
        description: "Even a slight change in someone's voice or behavior can catch my attention. Sometimes I worry that I have done something wrong, even when I do not know what the change actually means."
    },

    {
        icon: "🔁",
        category: "emotions",
        title: "Replaying conversations for days",
        description: "A conversation might have ended days ago, but I can still remember someone's exact tone. When I feel criticized, rejected, or misunderstood, I sometimes replay the interaction repeatedly."
    },

    {
        icon: "🧩",
        category: "daily",
        title: "Struggling with addictive behaviors",
        description: "Some people with ADHD also struggle with substance use or addictive behaviors. Difficulties with impulse control and reward processing may contribute to this risk. Professional support can help."
    },

    {
        icon: "🚪",
        category: "attention",
        title: "Forgetting why I entered a room",
        description: "I walk into a room with a clear intention, and suddenly the reason disappears from my mind. I might have to retrace my steps to remember what I was doing."
    },

    {
        icon: "🎧",
        category: "attention",
        title: "Needing music but getting distracted by it",
        description: "Background music can give me enough stimulation to start focusing. But sometimes I end up paying more attention to the music than the task itself."
    },

    {
        icon: "🧹",
        category: "daily",
        title: "Living in a constantly messy room",
        description: "I want my room to be clean, but deciding where to start, sorting everything, and completing each step can feel overwhelming. Wanting to do something and being able to start it are different things."
    },

    {
        icon: "📺",
        category: "comfort",
        title: "Rewatching the same shows",
        description: "Knowing exactly what happens next can feel comforting. Familiar shows give my brain somewhere predictable to land without having to process anything new."
    },

    {
        icon: "👕",
        category: "comfort",
        title: "Wearing the same comfortable clothes",
        description: "Having familiar clothes means fewer decisions and less uncertainty about how something will feel. It can leave more mental energy for other responsibilities."
    },

    {
        icon: "🥣",
        category: "comfort",
        title: "Eating the same breakfast every day",
        description: "Choosing what to eat can become another decision in an already demanding day. Having a familiar breakfast can make my morning feel more manageable."
    },

    {
        icon: "✏️",
        category: "attention",
        title: "Doodling during meetings",
        description: "Keeping my hands occupied can sometimes help my mind stay present. Doodling does not automatically mean I am bored or ignoring what someone is saying."
    },

    {
        icon: "🌙",
        category: "comfort",
        title: "Staying awake late at night",
        description: "Nighttime can feel like the only part of the day when nobody needs anything from me. Even when I am tired, I sometimes stay awake because I finally have time without constant demands."
    },

    {
        icon: "🧠",
        category: "attention",
        title: "Struggling to find motivation",
        description: "I can know that something is important and still struggle to begin. ADHD involves differences in attention and reward processing, and motivation is more complicated than simply wanting something enough."
    }

];


// Find the card container

const experienceContainer =
    document.getElementById("experience-cards");


// Only create cards on the Learn page

if (experienceContainer) {

    experiences.forEach(function (experience) {

        const card = document.createElement("button");

        card.type = "button";
        card.className = "flip-card";
        card.dataset.category = experience.category;

        card.setAttribute("aria-pressed", "false");

        let revealed = false;


        // Display the front of the card

        function showFront() {

            card.innerHTML = `
                <span class="flip-icon" aria-hidden="true">
                    ${experience.icon}
                </span>

                <span class="flip-label">
                    WHAT YOU SEE
                </span>

                <span class="flip-title">
                    ${experience.title}
                </span>

                <span class="flip-hint">
                    ↻ Click to understand
                </span>
            `;

            card.classList.remove("revealed");

            card.setAttribute("aria-pressed", "false");
        }


        // Display the other side of the card

        function showBack() {

            card.innerHTML = `
                <span class="flip-icon" aria-hidden="true">
                    ${experience.icon}
                </span>

                <span class="flip-label">
                    WHAT I MIGHT FEEL
                </span>

                <span class="flip-description">
                    ${experience.description}
                </span>

                <span class="flip-hint">
                    ↻ Click to go back
                </span>
            `;

            card.classList.add("revealed");

            card.setAttribute("aria-pressed", "true");
        }


        // Flip the card when clicked

        card.addEventListener("click", function () {

            revealed = !revealed;

            if (revealed) {
                showBack();
            } else {
                showFront();
            }

        });


        // Add the card to the website

        showFront();

        experienceContainer.appendChild(card);

    });


    // =====================================
    // CATEGORY FILTERS
    // =====================================

    const filters = document.querySelectorAll(".filter");

    filters.forEach(function (filter) {

        filter.setAttribute(
            "aria-pressed",
            filter.classList.contains("active")
        );

        filter.addEventListener("click", function () {

            filters.forEach(function (button) {

                button.classList.remove("active");

                button.setAttribute("aria-pressed", "false");

            });

            filter.classList.add("active");

            filter.setAttribute("aria-pressed", "true");

            const selectedCategory = filter.dataset.filter;

            const cards = document.querySelectorAll(".flip-card");

            cards.forEach(function (card) {

                if (
                    selectedCategory === "all" ||
                    card.dataset.category === selectedCategory
                ) {

                    card.hidden = false;

                } else {

                    card.hidden = true;

                }

            });

        });

    });

}


// =====================================
// A DAY WITH ADHD
// =====================================

const daySituations = [

    {
        time: "8:00 AM",
        icon: "🚿",
        title: "Getting Ready for the Day",

        description:
            "Your alarm goes off. You have class soon, but getting out of bed, showering, choosing clothes, and eating breakfast already feel like too many tasks.",

        choices: [
            "Stay in bed for a little longer.",
            "Break getting ready into smaller steps.",
            "Skip the shower and rush to class."
        ],

        feedback: [
            "Starting a task can require more mental effort than others realize. This can happen even when someone knows the task is important.",

            "Breaking a task into smaller steps can make it feel more manageable. Instead of thinking about the entire morning, focus on one action at a time.",

            "When several demands compete for attention, someone might prioritize the most urgent responsibility. Skipping self-care does not necessarily mean they do not care."
        ]
    },

    {
        time: "10:30 AM",
        icon: "✏️",
        title: "Trying to Focus in Class",

        description:
            "Your professor is explaining an important topic. You want to listen, but your mind keeps wandering. You notice yourself doodling in your notebook.",

        choices: [
            "Keep doodling while listening.",
            "Force yourself to sit completely still.",
            "Write down short notes and questions."
        ],

        feedback: [
            "For some people, keeping their hands occupied can help them remain mentally engaged. Doodling does not always mean someone is ignoring the speaker.",

            "Sitting still does not automatically improve concentration. Some people may find that suppressing movement requires additional effort.",

            "Active note-taking may help maintain attention by giving the brain something specific to engage with."
        ]
    },

    {
        time: "1:00 PM",
        icon: "🎧",
        title: "The Assignment You Need to Finish",

        description:
            "You have an assignment due tonight. You put on background music to concentrate, but suddenly you are singing along, checking your phone, and thinking about everything except the assignment.",

        choices: [
            "Switch to instrumental music.",
            "Keep switching between different tasks.",
            "Set a short timer and work on one small section."
        ],

        feedback: [
            "Background stimulation can sometimes support concentration, but lyrics or familiar songs may become distracting. Different environments work for different people.",

            "Switching between tasks can make it harder to maintain attention and remember where you left off. This can become frustrating when you genuinely want to finish.",

            "A short, manageable work period may reduce the pressure of completing the entire assignment at once."
        ]
    },

    {
        time: "4:00 PM",
        icon: "📅",
        title: "An Unexpected Change of Plans",

        description:
            "You have mentally prepared to meet your friends at a particular place. At the last minute, they change the location and time without giving you much information.",

        choices: [
            "Ask for the exact new plan.",
            "Cancel because everything feels overwhelming.",
            "Take a few minutes to adjust before deciding."
        ],

        feedback: [
            "Knowing what to expect can reduce uncertainty and the number of decisions someone needs to make. Asking for details can be a way of managing mental overload.",

            "An unexpected change can feel more demanding when someone has already used mental energy preparing for the original plan.",

            "Giving yourself time to process a change may make it easier to adjust without feeling pressured."
        ]
    },

    {
        time: "7:00 PM",
        icon: "💬",
        title: "Feeling Overwhelmed During a Hangout",

        description:
            "You are spending time with friends. There are multiple conversations happening, the room is noisy, and someone responds to you in a slightly different tone. You suddenly feel overwhelmed and misunderstood.",

        choices: [
            "Go quiet and stop participating.",
            "Keep explaining what you meant.",
            "Step outside for a few minutes."
        ],

        feedback: [
            "Going quiet can be a response to emotional or sensory overload. It does not necessarily mean someone is angry or uninterested.",

            "Some people overexplain when they worry about being misunderstood or rejected. Anxiety and emotional sensitivity can contribute to this experience.",

            "Taking a short break from stimulation may help someone process their emotions and return when they feel more comfortable."
        ]
    },

    {
        time: "12:30 AM",
        icon: "🌙",
        title: "Finally Having Time for Yourself",

        description:
            "You are exhausted, but everyone else is asleep. Nobody is asking you to do anything. For the first time today, you feel like your time completely belongs to you.",

        choices: [
            "Stay awake and rewatch a familiar show.",
            "Scroll on your phone for another hour.",
            "Create a relaxing bedtime routine."
        ],

        feedback: [
            "Familiar shows can provide comfort and predictability after a demanding day. Staying awake may feel like reclaiming personal time, although losing sleep can make the next day harder.",

            "Immediate stimulation and a sense of freedom can make it difficult to stop scrolling. Sleep difficulties can have several causes, including factors unrelated to ADHD.",

            "A consistent routine that includes enjoyable downtime may help create a transition between personal time and sleep."
        ]
    }

];


// Find the experience page

const dayContainer =
    document.getElementById("day-container");


// Only run this activity on the experience page

if (dayContainer) {

    let currentSituation = 0;
    let choiceSelected = false;

    const dayTitle =
        document.getElementById("day-title");

    const dayDescription =
        document.getElementById("day-description");

    const dayIcon =
        document.getElementById("day-icon");

    const dayTime =
        document.getElementById("day-time");

    const dayProgress =
        document.getElementById("day-progress");

    const dayBar =
        document.getElementById("day-progress-bar");

    const dayChoices =
        document.getElementById("day-choices");

    const dayFeedback =
        document.getElementById("day-feedback");

    const dayNext =
        document.getElementById("day-next");

    const dayRestart =
        document.getElementById("day-restart");

    const dayComplete =
        document.getElementById("day-complete");

    const dayReplay =
        document.getElementById("day-replay");


    // Display the current situation

    function showSituation() {

        const situation =
            daySituations[currentSituation];

        choiceSelected = false;

        dayTitle.textContent = situation.title;

        dayDescription.textContent =
            situation.description;

        dayIcon.textContent = situation.icon;

        dayTime.textContent = situation.time;

        dayProgress.textContent =
            "Situation " +
            (currentSituation + 1) +
            " of " +
            daySituations.length;

        dayBar.style.width =
            ((currentSituation + 1) /
            daySituations.length * 100) + "%";

        dayChoices.innerHTML = "";

        dayFeedback.hidden = true;

        dayNext.disabled = true;


        // Change the final button

        if (
            currentSituation ===
            daySituations.length - 1
        ) {

            dayNext.textContent = "Finish the Day →";

        } else {

            dayNext.textContent = "Next Situation →";

        }


        // Create the three response buttons

        situation.choices.forEach(
            function (choice, index) {

                const button =
                    document.createElement("button");

                button.type = "button";

                button.className = "answer-button";

                button.textContent =
                    String.fromCharCode(65 + index) +
                    ". " + choice;


                // Respond when a choice is selected

                button.addEventListener(
                    "click",
                    function () {

                        if (choiceSelected) {
                            return;
                        }

                        choiceSelected = true;

                        const allButtons =
                            dayChoices.querySelectorAll(
                                "button"
                            );

                        allButtons.forEach(
                            function (item) {

                                item.disabled = true;

                            }
                        );

                        button.classList.add("selected");

                        dayFeedback.innerHTML =
                            "<strong>Another Perspective</strong>" +
                            "<p>" +
                            situation.feedback[index] +
                            "</p>";

                        dayFeedback.hidden = false;

                        dayNext.disabled = false;

                    }
                );

                dayChoices.appendChild(button);

            }
        );

    }


    // Move to the next situation

    dayNext.addEventListener("click", function () {

        if (!choiceSelected) {
            return;
        }

        currentSituation++;

        if (currentSituation < daySituations.length) {

            showSituation();

        } else {

            dayContainer.hidden = true;

            dayComplete.hidden = false;

            dayComplete.scrollIntoView({
                block: "start"
            });

        }

    });


    // Restart the activity

    function restartDay() {

        currentSituation = 0;

        dayComplete.hidden = true;

        dayContainer.hidden = false;

        showSituation();

        dayContainer.scrollIntoView({
            block: "start"
        });

    }


    dayRestart.addEventListener(
        "click",
        restartDay
    );

    dayReplay.addEventListener(
        "click",
        restartDay
    );


    // Start the activity

    showSituation();

}


// =====================================
// ADHD AWARENESS QUIZ
// =====================================

const awarenessQuestions = [

    {
        question: "What does ADHD stand for?",
        answers: [
            "Attention-Deficit/Hyperactivity Disorder",
            "Advanced Daily Hyperactivity Disorder",
            "Attention and Developmental Health Disorder"
        ],
        correct: 0,
        explanation:
            "ADHD stands for Attention-Deficit/Hyperactivity Disorder. It is a neurodevelopmental condition."
    },

    {
        question: "Does everyone with ADHD experience visible hyperactivity?",
        answers: [
            "Yes, everyone does.",
            "No, ADHD can present differently in different people.",
            "Only adults experience hyperactivity."
        ],
        correct: 1,
        explanation:
            "ADHD can involve predominantly inattentive, predominantly hyperactive-impulsive, or combined presentations."
    },

    {
        question: "Why might someone with ADHD struggle to take a shower?",
        answers: [
            "They do not care about hygiene.",
            "They are intentionally avoiding responsibility.",
            "Starting and managing multiple steps can feel overwhelming."
        ],
        correct: 2,
        explanation:
            "Executive functioning difficulties can make everyday activities harder to initiate and complete."
    },

    {
        question: "Someone doodles throughout a lecture. What might this mean?",
        answers: [
            "Keeping their hands occupied might help them stay engaged.",
            "They are definitely ignoring the professor.",
            "They cannot understand the lecture."
        ],
        correct: 0,
        explanation:
            "Some people find that movement or stimulation helps them concentrate. Doodling does not automatically mean someone is distracted."
    },

    {
        question: "Can someone with ADHD experience periods of intense focus?",
        answers: [
            "No, they can never concentrate.",
            "Yes, attention can vary depending on the activity.",
            "Only when they are sleeping."
        ],
        correct: 1,
        explanation:
            "ADHD involves difficulties regulating attention. Some people experience intense focus on particularly engaging activities."
    },

    {
        question: "Why might someone prefer eating the same breakfast every day?",
        answers: [
            "They are incapable of trying new food.",
            "Everyone with ADHD dislikes variety.",
            "Familiar routines may reduce decision-making demands."
        ],
        correct: 2,
        explanation:
            "Predictable routines can reduce mental effort for some people. This preference is not exclusive to ADHD."
    },

    {
        question: "Someone suddenly becomes quiet during a social gathering. What is a considerate response?",
        answers: [
            "Give them space and gently check if they are okay.",
            "Tell them they are ruining the mood.",
            "Assume they are angry with everyone."
        ],
        correct: 0,
        explanation:
            "Going quiet can have many causes, including emotional or sensory overload. Responding with empathy is better than making assumptions."
    },

    {
        question: "Can ADHD and anxiety occur together?",
        answers: [
            "No, they are the same condition.",
            "Yes, they are different conditions that can coexist.",
            "Only during childhood."
        ],
        correct: 1,
        explanation:
            "ADHD and anxiety are distinct conditions, but someone can experience both."
    },

    {
        question: "Why might someone stay awake even when they are exhausted?",
        answers: [
            "People with ADHD never need sleep.",
            "Staying awake is always a symptom of ADHD.",
            "Nighttime may feel like their only time without demands."
        ],
        correct: 2,
        explanation:
            "Some people delay bedtime to enjoy personal time or because of difficulties transitioning to sleep. This experience is not unique to ADHD."
    },

    {
        question: "What is the best way to support someone with ADHD?",
        answers: [
            "Listen, avoid assumptions, and ask what support they need.",
            "Tell them to try harder.",
            "Assume everyone with ADHD needs the same support."
        ],
        correct: 0,
        explanation:
            "Everyone experiences ADHD differently. Listening, understanding, and respecting individual needs can make a meaningful difference."
    }

];


const awarenessQuiz =
    document.getElementById("awareness-quiz");

if (awarenessQuiz) {

    let questionIndex = 0;
    let quizScore = 0;
    let answerSelected = false;

    const questionText =
        document.getElementById("awareness-question");

    const answerArea =
        document.getElementById("awareness-answers");

    const quizFeedback =
        document.getElementById("awareness-feedback");

    const quizProgress =
        document.getElementById("awareness-progress");

    const scoreDisplay =
        document.getElementById("awareness-score");

    const progressBar =
        document.getElementById("awareness-bar");

    const nextQuestion =
        document.getElementById("awareness-next");

    const quizResults =
        document.getElementById("awareness-results");


    function displayQuestion() {

        const current = awarenessQuestions[questionIndex];

        answerSelected = false;

        questionText.textContent = current.question;

        quizProgress.textContent =
            "Question " + (questionIndex + 1) +
            " of " + awarenessQuestions.length;

        scoreDisplay.textContent = "Score: " + quizScore;

        progressBar.style.width =
            ((questionIndex + 1) /
            awarenessQuestions.length * 100) + "%";

        answerArea.innerHTML = "";

        quizFeedback.hidden = true;

        nextQuestion.disabled = true;

        nextQuestion.textContent =
            questionIndex === awarenessQuestions.length - 1
            ? "See My Results →"
            : "Next Question →";


        current.answers.forEach(function(answer, index) {

            const button = document.createElement("button");

            button.type = "button";

            button.className = "answer-button";

            button.textContent =
                String.fromCharCode(65 + index) +
                ". " + answer;


            button.addEventListener("click", function() {

                if (answerSelected) {
                    return;
                }

                answerSelected = true;

                const buttons =
                    answerArea.querySelectorAll("button");

                buttons.forEach(function(item) {
                    item.disabled = true;
                });

                buttons[current.correct].classList.add("correct");

                if (index === current.correct) {

                    quizScore++;

                    quizFeedback.className = "feedback correct";

                    quizFeedback.innerHTML =
                        "<strong>✓ Correct!</strong><p>" +
                        current.explanation + "</p>";

                } else {

                    button.classList.add("incorrect");

                    quizFeedback.className = "feedback incorrect";

                    quizFeedback.innerHTML =
                        "<strong>Not quite — let's learn!</strong><p>" +
                        current.explanation + "</p>";

                }

                scoreDisplay.textContent =
                    "Score: " + quizScore;

                quizFeedback.hidden = false;

                nextQuestion.disabled = false;

            });

            answerArea.appendChild(button);

        });

    }


    function showQuizResults() {

        awarenessQuiz.hidden = true;

        quizResults.hidden = false;

        document.getElementById("final-quiz-score")
            .textContent =
            quizScore + " / " + awarenessQuestions.length;

        const message =
            document.getElementById("quiz-result-message");

        if (quizScore >= 9) {

            message.textContent =
                "Amazing! You have a strong understanding of ADHD.";

        } else if (quizScore >= 6) {

            message.textContent =
                "Great work! Keep learning and challenging assumptions.";

        } else {

            message.textContent =
                "Every question is an opportunity to learn something new.";

        }

        quizResults.scrollIntoView({ block: "start" });

    }


    nextQuestion.addEventListener("click", function() {

        if (!answerSelected) {
            return;
        }

        questionIndex++;

        if (questionIndex < awarenessQuestions.length) {

            displayQuestion();

        } else {

            showQuizResults();

        }

    });


    function restartAwarenessQuiz() {

        questionIndex = 0;
        quizScore = 0;

        awarenessQuiz.hidden = false;

        quizResults.hidden = true;

        displayQuestion();

        awarenessQuiz.scrollIntoView({ block: "start" });

    }


    document.getElementById("awareness-restart")
        .addEventListener("click", restartAwarenessQuiz);

    document.getElementById("awareness-retry")
        .addEventListener("click", restartAwarenessQuiz);

    displayQuestion();

}
