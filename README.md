# Coding basics quiz

Names: Lenn and Jesse

open index.html in your browser. put in your name and answer questions about coding terms with True or False. A correct answer gives points. 3+ streak in a row is 15 points per correct answer. A wrong answer = back to 10 points. extra feature shows the streak counter 

At the end you can check your answers and play again

## used

- Variables and types: playerName is a string, score is a number and answered is a boolea
- let and const: score uses let. questions uses const because we keep using the same array.
- Operators: + joins the result text, / and * calculate the percentage, === checks an answer and >= checks the streak.
- Conditions: if and else decide if the answer is right. else if pick the final message.
- Arrays and loops: questions and answers use the same order. A for loop goes through them to make the review list.
- Functions: isCorrect takes two answers and returns true if they match.
- DOM and events: clicking True calls checkAnswer(true). It changes the feedback and score on the page.
- Coding style: currentIndex and showQuestion use camel cases. The code has indentation, semicolons and short comments.


## Lesson one

 the player can start, answer questions and get a streak. Still to add at that point: the result screen, answer review, best score, play again.
## pitch

We made a coding quiz for people who just started programming. You type your name and pick True or False. A right answer gives you ten points. Get three right in a row and you get fifteen instead. We used an array to keep the questions in order.

At the end you can see which answers you missed and try to beat your score. One hard  part was making sure you only get points once. Our checkAnswer function uses a variable called answered. After the first click it becomes true, so clicking again gives no extra points.
