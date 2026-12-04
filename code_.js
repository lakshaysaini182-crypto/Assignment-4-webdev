// Creating an array named quizQuestions

let quizQuestions = [

    // First question object
    {
        question: "What is the full form of HTML?",
        answer: "hypertext markup language"
    },

    // Second question object
    {
        question: "Which language is used for styling web pages?",
        answer: "css"
    },

    // Third question object
    {
        question: "Which language is used to make websites interactive?",
        answer: "javascript"
    },

    // Fourth question object
    {
        question: "Which keyword is used to declare a variable in JavaScript?",
        answer: "let"
    },

    // Fifth question object
    {
        question: "Which symbol is used for comments in JavaScript?",
        answer: "//"
    }
];


// Creating a function named runQuiz()

function runQuiz() {

    // Creating a score variable
   
    let score = 0;


    // Using a for loop to display all questions one by one.

    for (let i = 0; i < quizQuestions.length; i++) {


        // prompt() displays a question and takes input from the user.
        // quizQuestions[i].question accesses the current question.

        let userAnswer = prompt(quizQuestions[i].question);


        // toLowerCase() converts the answer into lowercase.
        // trim() removes extra spaces from the beginning and end.

        userAnswer = userAnswer.toLowerCase().trim();


        // if condition checks whether the user's answer
        // is equal to the correct answer.

        if (userAnswer === quizQuestions[i].answer) {


            // If the answer is correct, increase the score by 1.
            // score++ means score = score + 1.

            score++;


            // alert() displays a message when the answer is correct.

            alert("Correct Answer! Well Done.");


        } else {


            // If the answer is wrong, display the correct answer.

            alert("Wrong Answer!\nCorrect Answer: " + quizQuestions[i].answer);

        }

    }
    
    // After completing all questions, display the final result.
    // score shows the number of correct answers.
    // quizQuestions.length shows the total number of questions.

    alert("Quiz Completed!\nYour Score: " + score + " out of " + quizQuestions.length);

}
// Calling the function
// This starts the quiz program.

runQuiz();
