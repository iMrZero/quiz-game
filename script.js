import quiz from "./quiz.json" with {type: 'json'};
const quizContainer = document.querySelector(".quiz");
let state = {
  currentQuestionIndex: 0,
  results: { correct: 0, wrong: 0 },
  selectedAnswer: [],
  totalQuestion: quiz.quiz_questions.length,
};
function createQuestionHTML(question, selectedOption, isReviewMode = false) {
  const correctAnswer = question.answer;
  const buttonDisabled = isReviewMode ? "disabled" : "";
  return `
  <h2>Question ${question.id}</h2>
  <p>${question.question}</p>
  <form class="quiz__form">
  ${question.options
    .map((option, index) => {
      // Determine if this is the correct answer (for review mode styling)
      const isCorrect = isReviewMode && option === correctAnswer;
      const isSelected = option === selectedOption;
      const labelClass = isCorrect ? 'correct' : 'wrong';
           return `
                <label class="${labelClass}">
                    <input type="radio"
                           name="q${question.id}" 
                           value="${option}"
                           id="q${question.id}-op${index}" 
                           ${isReviewMode ? "disabled" : ""}
                           ${isSelected ? "checked" : ""} 
                           required />
                    ${option}
                </label>
            `;
    })
    .join("")}
            <button type="submit" ${buttonDisabled}>Submit Answer</button>
           ${
             isReviewMode
               ? `<div class="the-answer">The Correct Answer is: ${correctAnswer}</div>`
               : ""
           }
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
  state.selectedAnswer.push(selectedAnswer);
  // 2. Grade the answer
  const currentQuestion = quiz.quiz_questions[state.currentQuestionIndex];
  
  if (selectedAnswer && selectedAnswer === currentQuestion.answer) {
    state.results.correct++;
  } else if (selectedAnswer) {
    state.results.wrong++;
  }

  // 3. Move to the next question
  state.currentQuestionIndex++;

  // 4. Render the next stage (next question or final results)
  renderQuiz();
  // 5.pass currentIndex to review the answer
  previewAnswers(state.currentQuestionIndex)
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
  quizContainer.innerHTML = createQuestionHTML(
    currentQuestion,
    undefined,
    false
  );
  // 4. Attach Event Listener
  // We must re-query the new form element and re-attach the listener every time.
  const form = quizContainer.querySelector(".quiz__form");
  // We attach the listener to the form element, which is cleaner than the button
  // # get radio input
  form.addEventListener("submit",handleQuizSubmission);
  
  // Debugging/Tracking
}
function renderReview(questionIndex) {
  const quetiosnToReview = quiz.quiz_questions[questionIndex];
  const userAnswer = state.selectedAnswer[questionIndex];
  // const cq = quiz.quiz_questions[questionIndex]; // cq = currentQuestion
  quizContainer.innerHTML = createQuestionHTML(
    quetiosnToReview,
    userAnswer,
    true
  );
}
function previewAnswers(questionIndex) {
  // Assuming a .quiz__review container is added to your HTML
  const reviewAnswersContainer = document.querySelector(".quiz__review");
    const div = document.createElement("div");
    div.className = "preview-nav-item";
    // Q1 (index 0), Q2 (index 1), etc.
    div.appendChild(document.createTextNode(`Q${questionIndex}`));
    // Use a function factory to correctly bind the index 'i'
    div.addEventListener("click", () => renderReview(questionIndex - 1));
    reviewAnswersContainer.appendChild(div);
}
window.addEventListener("keydown", (e) => {
  if (e.key === "f") {
    renderQuiz();
  }
},{once: true});

// renderQuiz();
