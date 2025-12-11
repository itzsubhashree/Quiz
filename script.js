const startBtn = document.getElementById('start-btn');
const startScreen = document.getElementById('start-screen');
const quizEl = document.getElementById('quiz');


startBtn.addEventListener('click', () => {
  startScreen.style.display = 'none';
  quizEl.style.display = 'block';
  loadQuiz();
});

const quizData=[
    {
        question:"Which of the following is a programming language?",
        Options:["HTML", "CSS" ,"Python", "SQL"],
        answer:"Python"
    },
    {
        question:"What does a term 'variable' refer to in a programming language?",
        Options:["Atype of software","Acontainer to store data values", "A programming error", "An operating system"],
        answer: "Acontainer to store data values" 
    },
    {
        question:"What symbol is used to comment a single line in python?",
        Options:["//","<!-- -->","#","/* */"],
        answer: "#"
    },
    {
        question:"Which of the following is used to repeat a block of code?",
        Options:["Variable","Loop","Class","Function"],
        answer:"Loop"
    },
    {
        question:"What does 'if' statement do in programming?",
        Options:["Repeats a block of code","Stores a number","Makes decisions based on conditions","Defines a variable"],
        answer:"Makes decisions based on conditions"
    },
    {
        question:"Which data type is used to store text in most programming languages?",
        Options:["Integer","Boolean","String","Float"],
        answer:"String"
    },
    {
        question:"What is the output of the print (3+4*2) in python?",
        Options:["14","11","10","7"],
        answer:"11"
    },
    {
        question:"What does 'IDE' stand for?",
        Options:["Internet Development Engine","Integrated Development Environment","Interal Data Execution","Integrated Data Evaluator"],
        answer:"Integrated Development Environment"
    },
    {
        question:"Which keyboard is used to define a function in python?",
        Options:["func","define","function","def"],
        answer:"def"
    },
    {
        question:"What will len(\"Hello\") return in python?",
        Options:["4","5","Hello","Error"],
        answer:"5"
    }
];
let questions = [...quizData];
questions.sort(() => Math.random() - 0.5);

let currentQuestion = 0;
let score = 0;
let timeLeft = 15;
let timerInterval;
const POSITIVE_MARK = 4;
const NEGATIVE_MARK = -1;

const questionEl = document.getElementById('question');
const optionsEl = document.getElementById('options');
const submitBtn = document.getElementById('submit');
const resultEl = document.getElementById('result');
const timeEl = document.getElementById('time');

function loadQuiz() {
  clearInterval(timerInterval);
  timeLeft = 15;
  timeEl.textContent = timeLeft;
  timerInterval = setInterval(() => {
    timeLeft--;
    timeEl.textContent = timeLeft;
    if (timeLeft <= 0) {
      clearInterval(timerInterval);
      autoSubmit();
    }
  }, 1000);

  const current = questions[currentQuestion];
  questionEl.textContent = current.question;
  optionsEl.innerHTML = '';

  current.options.forEach(option => {
    const li = document.createElement('li');
    li.innerHTML = `
      <label>
        <input type="radio" name="option" value="${option}" />
        ${option}
      </label>
    `;
    optionsEl.appendChild(li);
  });

  resultEl.textContent = '';
}

function autoSubmit() {
  const selected = document.querySelector('input[name="option"]:checked');
  const answer = selected ? selected.value : null;
  checkAnswer(answer);
}

submitBtn.addEventListener('click', () => {
  const selected = document.querySelector('input[name="option"]:checked');
  if (!selected) {
    alert('Please select an answer!');
    return;
  }
  checkAnswer(selected.value);
});

function checkAnswer(answer) {
  clearInterval(timerInterval);
  const correct = questions[currentQuestion].answer;
  if (answer === correct) {
    score += POSITIVE_MARK;
  } else if (answer !== null) {
    score += NEGATIVE_MARK;
  }

  saveProgress(currentQuestion, answer);

  currentQuestion++;
  if (currentQuestion < questions.length) {
    loadQuiz();
  } else {
    quizEnd();
  }
}

function saveProgress(index, answer) {
  let progress = JSON.parse(localStorage.getItem('quizProgress')) || [];
  progress.push({ question: questions[index].question, selected: answer });
  localStorage.setItem('quizProgress', JSON.stringify(progress));
}

function quizEnd() {
  const total = questions.length * POSITIVE_MARK;
  const roundedScore = Math.round(score * 100) / 100;
  quiz.innerHTML = `
    <h2>Quiz Completed</h2>
    <p>Total Questions: ${questions.length}</p>
    <p>Your Score: ${roundedScore} / ${total}</p>
    <button onclick="location.reload()">Restart Quiz</button>
  `;
}

loadQuiz();