const questions = [
    {
        question: "Which is the largest animal in world?",
        answers: [
            { text: "Shark", correct: false},
            { text: "Blue whale", correct: true},
            { text: "Elephant", correct: false},
            { text: "Giraffe", correct: false},

        ]
    },
    {
        question: "Which is the smallest continent in world?",
        answers: [
            { text: "Asia", correct: false},
            { text: "Australia", correct: true},
            { text: "Arctic", correct: false},
            { text: "Africa", correct: false},

        ]
    },
    {
        question: "Which is the smallest animal given below?",
        answers: [
            { text: "Mouse", correct: true},
            { text: "Rabbit", correct: false},
            { text: "Tiger", correct: false},
            { text: "Giraffe", correct: false},

        ]
    },
    {
        question: "Which is the smallest planet out of below?",
        answers: [
            { text: "Earth", correct: false},
            { text: "Pluto", correct: true},
            { text: "Jupiter", correct: false},
            { text: "Mars", correct: false},

        ]
    }
];

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const next_button = document.getElementById("next-btn");

let current_questn_indx = 0;
let score = 0;
function start_quiz()
{
    current_questn_indx = 0;
    score = 0;
    next_button.innerHTML = "Next";
    showQuestion();
}
function showQuestion()
{
    resetState();
    let current_qn = questions[current_questn_indx];
    let question_no = current_questn_indx + 1;
    questionElement.innerHTML = question_no + "." + current_qn.question;


    current_qn.answers.forEach(answer=>{
        const button  = document.createElement("button");
        button.innerHTML = answer.text;
        button.classList.add("btn");
        answerButtons.appendChild(button);
        if(answer.correct)
        {
            button.dataset.correct = answer.correct;
        }
        button.addEventListener("click",selectAnswer);
    });
}

function resetState()
{
    next_button.style.display = "none";
    while(answerButtons.firstChild)
    {
        answerButtons.removeChild(answerButtons.firstChild);
    }
}

function selectAnswer(e)
{
    const selectedbtn = e.target;
    const iscorrect = selectedbtn.dataset.correct === "true";
    if(iscorrect)
    {
        selectedbtn.classList.add("correct");
        score++;
    }
    else
    {
        selectedbtn.classList.add("incorrect");
    }
    Array.from(answerButtons.children).forEach(button => {
        if(button.dataset.correct === "true")
        {
            button.classList.add("correct");
        }
        button.disabled = true;
    });
    next_button.style.display = "block";
}

function showScore()
{
    resetState();
    questionElement.innerHTML = `You scored ${score} out of ${questions.length}`;
    next_button.innerHTML = "play Again";
    next_button.style.display = "block";
}

function handlenextbutton()
{
    current_questn_indx++;
    if(current_questn_indx < questions.length)
    {
        showQuestion();
    }
    else
    {
        showScore();
    }

}


next_button.addEventListener("click",()=>{
    if(current_questn_indx < questions.length)
    {
        handlenextbutton();
    }
    else
    {
        start_quiz();
    }
});

start_quiz();
