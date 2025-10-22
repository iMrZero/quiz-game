# Interactive Quiz Application

A dynamic web-based quiz application that tests users' knowledge across various topics. Built with vanilla JavaScript, HTML, and CSS.

## Features

- Multiple choice questions with radio button selection
- Real-time score tracking
- Question review navigation
- Answer review functionality
- Interactive question preview
- Final score calculation and display
- Responsive design
- Easy to start with keyboard shortcut ('F' key)

## Installation

1. Clone this repository

```bash
git clone [your-repository-url]
```

2. Navigate to the project directory

```bash
cd quiz
```

3. Start a local development server to run the application

## Usage

1. Press the 'F' key to start the quiz
2. Select your answer from the multiple choice options
3. Click "Submit Answer" to proceed to the next question
4. Review previous questions by clicking on the question number in the review panel
5. View your final score when you complete all questions

## Project Structure

- `index.html` - Main HTML structure with quiz container and review panel
- `style.css` - Styling and layout
- `script.js` - Quiz logic and functionality
- `quiz.json` - Question bank and answers

## Technical Implementation

- ES6+ JavaScript features
- JSON modules for question data
- Dynamic DOM manipulation
- Event-driven architecture
- State management for quiz progress
- Answer review system
- Question navigation functionality

## Quiz Data Structure

Modify the `quiz.json` file following this structure:

```json
{
  "quiz_questions": [
    {
      "id": number,
      "question": "string",
      "options": ["string array"],
      "answer": "string"
    }
  ]
}
```
