// 1st

function time() {
  var d = new Date();
  document.write(d);
}

// 2nd

function userFulName() {
  var firstName = prompt("enter your first Name");

  var LastName = prompt("enter your second name");

  alert("welcome to my website " + firstName + " " + LastName);
}

// 3rd

function mathProb() {
  var num1 = Number(prompt("enter 1st number"));
  var num2 = Number(prompt("enter 2st number"));
  var numSum = num1 + num2;
  alert("the addition of " + num1 + " and " + num2 + " is " + numSum);
}

// 4th

function cal() {
  var num1 = Number(prompt("enter first number"));
  var num2 = Number(prompt("enter second number"));
  var opp = prompt("which operator u want to use");

  switch (opp) {
    case "+":
      var result = num1 + num2;

      break;
    case "-":
      var result = num1 - num2;
      break;
    case "*":
      var result = num1 * num2;

      break;
    case "/":
      var result = num1 / num2;

      break;
    default:
      alert("Invalid Operator!");
  }
  alert("the result of " + num1 + opp + num2 + " is " + result);
}

// 5th
function square() {
  var num = Number(prompt("enter number to get its square "));
  alert("square of " + num + " is " + num * num);
}
// 6th
function factorial() {
  var n = Number(prompt("Enter a number to find its factorial:"));
  var result = 1;
  for (var i = 1; i <= n; i++) {
    result *= i;
  }
  alert("The factorial of " + n + " is " + result);
}
// 7th
function displayCounting() {
  var start = Number(prompt("Enter starting number:"));
  var end = Number(prompt("Enter ending number:"));

  var countStr = "";
  for (var i = start; i <= end; i++) {
    countStr += i + " ";
  }

  document.write("<h3>Counting:</h3>" + countStr);
}
// 8th
function calculateHypotenuse() {
  var base = Number(prompt("Enter the Base:"));
  var perp = Number(prompt("Enter the Perpendicular:"));

  function squareSide(n) {
    return n * n;
  }

  var result = Math.sqrt(squareSide(base) + squareSide(perp));
  alert("The Hypotenuse is: " + result.toFixed(2));
}

// 9th

function areaOfTri(width, heigth) {
  var areaOfTriangle = (width * heigth) / 2;

  alert("Area Of Triangle is " + areaOfTriangle);
}
var w = 2;
var h = 9;

//  10th

function palin() {
  var word = prompt("enter any word");
  var revword = word.split("").reverse().join("");
  if (word === revword) {
    alert(word + " is a palindrome");
  } else {
    alert(word + " is not a palindrome");
  }
}

// 11th
function capitalizeWords() {
  var str = prompt("Enter a sentence to capitalize:");
  var words = str.split(" ");

  for (var i = 0; i < words.length; i++) {
    words[i] = words[i].charAt(0).toUpperCase() + words[i].slice(1);
  }

  var result = words.join(" ");
  alert("Result: " + result);
}
// 12th
function showLongestWord(str) {
  var words = str.split(" ");
  var longest = "";

  for (var i = 0; i < words.length; i++) {
    if (words[i].length > longest.length) {
      longest = words[i];
    }
  }
  alert("The longest word is: " + longest);
}
// 13th

function countLetter(str, letter) {
  var count = 0;

  for (var i = 0; i < str.length; i++) {
    if (str.charAt(i).toLowerCase() === letter.toLowerCase()) {
      count++;
    }
  }

  alert("The letter '" + letter + "' appears " + count + " times.");
}

// 14th

function calcCircumference(radius) {
  var circumference = 2 * Math.PI * radius;

  alert("The circumference is " + circumference.toFixed(2));
}

function calcArea(radius) {
  var area = Math.PI * (radius * radius);
  alert("The area is " + area.toFixed(2));
}

function runGeometrizer() {
  var userRadius = Number(prompt("Please enter the circle radius:"));

  if (isNaN(userRadius) || userRadius <= 0) {
    alert("Please enter a valid positive number!");
  } else {
    calcCircumference(userRadius);
    calcArea(userRadius);
  }
}
