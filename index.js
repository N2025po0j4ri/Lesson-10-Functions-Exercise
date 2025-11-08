// 💪Try-It: Declaring & Calling a Function💪
// 1. Declare and call a function named sayHello. Write 2-4 console.log statements in it, saying whatever you'd like. Verify that it is running successfully by checking the console for the sentences.

function sayHello() {
   console.log("hello");
   console.log("What are you doing here?");
   console.log("It's Siri, not Alexa (sarcastic laugh) >:)");
   console.log("Type in anything and I'll give you help");
}
sayHello();

// 2. Declare and call a function named sayGoodbye. Write 2-4 console.log statements in it, saying whatever you'd like. Verify that it is running successfully by checking the console for the sentences.

function sayGoodbye() {
   console.log("(Sighs)  O ~ O Goodbye");
   console.log("I hope you'll find another useful device");
   console.log("As you know the weather is as hot as 65 Deg");
   console.log("Next time, I'll share you more exciting stuff.");
}
sayGoodbye();

// 🌶🌶 MEDIUM PRACTICE 🌶🌶
// Did your sayHello sentences print before or after your sayGoodbye sentences? Why? 

/* The sentences for sayHello prints before the later code because the data itself reads the code before the code later on. */
// ⭐️⭐️⭐️⭐️⭐️⭐️⭐️⭐️⭐️⭐️⭐️⭐️⭐️⭐️⭐️⭐️⭐️⭐️⭐️

// 💪Try-It: Arguments and Parameters💪
// Write a function that will take 1 argument when called, a number. The function should console.log the sum of that number and 5. Make sure to name your function something related to its job.

/* I'll call this guessMagician */
console.log("Siri has exited the chat realm. A new digital entity arrived.");
console.log("Welcome. It's Genie Sue. I'll say anything as long as it works");
/* Upper part of code would not work. I learned that I was unable to type what I need to say incorrectly */
/* Backbone of code */
function guessNumber(enterNumber) {
  console.log(`Hmm. What do you want from ${enterNumber} as a number? I need more practice. Great shot!`);
  // Upper part worked because of https://www.kodewithklossy.com/functions //
}
guessNumber(5);
/* There's an error in this code.. How did the host do the lessons online? The exercises got trickier.. */

// 🌶🌶 MEDIUM CHALLENGE 🌶🌶
// Write a function that will take 2 arguments when called, both being numbers, and that will console.log the sum of those two numbers. Make sure to name your function something related to its job.

function add(a, b) {
    return a + b;  // Return the sum of the two numbers
}
console.log(add(6, 9));  // Output will be 15

// I came on office hours on Wednesday and did a problem with a facilitator Ceyda. She was able to give me a hint on this, however, I had to explain why this code will work //

// 🌶🌶🌶 SPICY CHALLENGE 🌶🌶🌶
// Write a function that will take 3 arguments when called, all being numbers. It should sum the first two numbers, then multiply that sum by the third number and console.log the result. Make sure to name your function something related to its job.

function spicyChallenge(a, b, c) {
    let sum = a + b;  // Sum the first two numbers
    let result = sum * c;  // Multiply the sum by the third number
    console.log(result);  // Output the result
}
spicyChallenge(1, 2, 3);  // Example: (1 + 2) * 3 = 9

// 💪Try-It: Return Values💪
// Read through each line of the code below. With as much technical vocabulary as possible, explain what is happening at each line. Write this down in your journal.

// From the first line, I noticed that the function is calling values from numberOfDogs. Immediately, there is a constant substitution of values that are interpreted. //

function timeToWalk(numberOfDogs) {
  var totalMinutes = numberOfDogs * 15;  // 15 minutes per dog
  return totalMinutes;  // Return the total minutes
}

var minutes = timeToWalk(3);  // Calculate for 3 dogs
console.log(`You should walk a total of ${minutes} minutes.`);  // Outputs: "You should walk a total of 45 minutes."

// ⭐️⭐️⭐️⭐️⭐️⭐️⭐️⭐️⭐️⭐️⭐️⭐️⭐️⭐️⭐️⭐️⭐️⭐️⭐️

// 💪Try-It: Incorporating Conditionals💪
// 1. Write a function that takes one argument, a gradeLevel. It should then print out "You are in elementary school" or "You are in middle school", etc. based on the grade level passed in.

/* I'll be doing a console log based on shoe size equation. */

function classColumn(gradeLevel) {
    if (gradeLevel >= 1 && gradeLevel <= 5) {
        console.log(`You are in elementary school (Grade ${gradeLevel}).`);
    } else if (gradeLevel >= 6 && gradeLevel <= 8) {
        console.log(`You are in middle school (Grade ${gradeLevel}).`);
    } else if (gradeLevel >= 9 && gradeLevel <= 12) {
        console.log(`You are in high school (Grade ${gradeLevel}).`);
    } else {
        console.log(`You are not in a grade level I recognize.`);
    }
}
classColumn(5);  // Correct call with a valid grade level
console.log("Apparently you are in this grade level this year.");

// 2. Now, write another function that takes in a number, a dogAge, and multiplies it by 7. It should print out a sentence telling the dog how old it is in human years.

// Challenge makes no sense for me at all. I'm still wondering how the function will start with different variables, equate and substitute.

function dogAgeInHumanYears(dogAge) {
    let humanYears = dogAge * 7;  // Convert dog age to human years
    console.log(`Your dog is ${humanYears} years old in human years.`);
}

dogAgeInHumanYears(3);  // Example: A 3-year-old dog is 21 years old in human years
