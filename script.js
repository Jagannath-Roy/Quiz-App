document.addEventListener("DOMContentLoaded",()=>{
  
    const questionContainer = document.getElementById("question-container");

     const questionText = document.getElementById("question-text");

     const choicesList = document.getElementById("choices-list");

     const nextButton = document.getElementById("next-btn");

     const resultContainer = document.getElementById("result-container");

     const scoreDisplay = document.getElementById("score");

     const restartButton = document.getElementById("restart-btn");

     const startButton = document.getElementById("start-btn");

     const questions = [
    {
      question: "What is the capital of France?",
      choices: ["Paris", "London", "Berlin", "Madrid"],
      answer: "Paris",
    },
    {
      question: "Which planet is known as the Red Planet?",
      choices: ["Mars", "Venus", "Jupiter", "Saturn"],
      answer: "Mars",
    },
    {
      question: "Who wrote 'Hamlet'?",
      choices: [
        "Charles Dickens",
        "Jane Austen",
        "William Shakespeare",
        "Mark Twain",
      ],
      answer: "William Shakespeare",
    },
  ];
  let currentQuestionIndex = 0;
  let totalScore = 0;

  startButton.addEventListener("click",startQuiz);

  function startQuiz(){
    startButton.classList.add("hidden");
    resultContainer.classList.add("hidden");
    questionContainer.classList.remove("hidden");
    showQuestion();

  }

  function showQuestion(){
    nextButton.classList.add("hidden");
    questionText.textContent = questions[currentQuestionIndex].question;
    choicesList.innerHTML = "";
    questions[currentQuestionIndex].choices.forEach((choice)=>{
        const li = document.createElement("li");
        li.textContent = choice;
         li.addEventListener("click",()=>selectAnswer(choice,li))
        choicesList.appendChild(li);
    });

  }

  function selectAnswer(choice,li){

    const items = choicesList.querySelectorAll("li");
    items.forEach(li => li.style.pointerEvents = "none");
    li.classList.add("selected");


    if (choice === questions[currentQuestionIndex].answer){
      totalScore++;
      console.log(totalScore);
      
    }
    nextButton.classList.remove("hidden");
  }

  nextButton.addEventListener("click",showNextQuestion);

  function showNextQuestion(){
    currentQuestionIndex++;
    if(currentQuestionIndex < questions.length){
    showQuestion();
    }
    else{
      nextButton.classList.add("hidden");
      showResult();
    }
  }

  function showResult(){
    questionContainer.classList.add("hidden");
    resultContainer.classList.remove("hidden");

    scoreDisplay.textContent = `${totalScore} out of ${questions.length}`
     
    restartButton.classList.remove("hidden");


  }

  restartButton.addEventListener("click",()=>{
       currentQuestionIndex = 0;
       totalScore = 0;
       resultContainer.classList.add("hidden");
        startButton.classList.remove("hidden");
    

  })



});