# Interactive Quiz Application

A dynamic web-based quiz application that tests users' knowledge across various topics. Built with vanilla JavaScript, HTML, and CSS.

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
4. View your final score when you complete all questions

## Technical Implementation

- Uses ES6+ JavaScript features
- Implements JSON modules for question data
- Dynamic DOM manipulation
- State management for quiz progress

## Customization

To modify the quiz questions, edit the `quiz.json` file following the existing structure:

```json
{
  "id": number,
  "question": "string",
  "options": ["string array"],
  "answer": "string"
}
```
