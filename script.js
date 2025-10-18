import quiz from "./quiz.json" with {type: 'json'};
const quizContainer = document.querySelector(".quiz");
let state = {
  currentQuestionIndex: 0,
  results: { correct: 0, wrong: 0 },
  totalQuestion: quiz.quiz_questions.length,
};
function createQuestionHTML(question) {
  return `
        <h2>Question ${question.id}</h2>
        <p>${question.question}</p>
        <form class="quiz__form">
            ${question.options
              .map(
                (option, index) => `
                <label>
                    <input type="radio" 
                           name="q${question.id}" 
                           value="${option}"
                           id="q${question.id}-op${index}" 
                           required />
                    ${option}
                </label>
            `
              )
              .join("")}
            <button type="submit">Submit Answer</button>
        </form>
    `;
}
function handleQuizSubmission(e) {
  e.preventDefault(); //  Essential: Prevents the form from reloading the page

  // 1. Get the user's selected answer from the form
  const form = e.target;
  // Safely get the selected radio input's value by its name
  const formData = new FormData(form);  
  const selectedAnswer = formData.get(
    `q${quiz.quiz_questions[state.currentQuestionIndex].id}`
  );
  
  // 2. Grade the answer
  const currentQuestion = quiz.quiz_questions[state.currentQuestionIndex];
  console.log({formData,selectedAnswer,currentQuestion});
  if (selectedAnswer && selectedAnswer === currentQuestion.answer) {
    state.results.correct++;
  } else if (selectedAnswer) {
    state.results.wrong++;
  }

  // 3. Move to the next question
  state.currentQuestionIndex++;
  
  // 4. Render the next stage (next question or final results)
  renderQuiz();
}
function renderQuiz() {
  // 1. Check if the quiz is over
  if (state.currentQuestionIndex >= state.totalQuestion) {
    quizContainer.innerHTML = `
            <h2>Quiz Complete!</h2>
            <p>You got ${state.results.correct} correct out of ${
      state.totalQuestion
    } questions.</p>
            <p>Score: ${Math.round(
              (state.results.correct / state.totalQuestion) * 100
            )}%</p>
        `;
    return;
  }

  // 2. Get the current question data
  const currentQuestion = quiz.quiz_questions[state.currentQuestionIndex];

  // 3. Update the DOM
  quizContainer.innerHTML = createQuestionHTML(currentQuestion);

  // 4. Attach Event Listener 
  // We must re-query the new form element and re-attach the listener every time.
  const form = quizContainer.querySelector(".quiz__form");
  // We attach the listener to the form element, which is cleaner than the button
  form.addEventListener("submit", handleQuizSubmission);

  // Debugging/Tracking
  console.log("Current State:", state);
}

window.addEventListener('keydown' , (e) => {
  if (e.key === 'f') {
      renderQuiz()
  }
})

// renderQuiz();
