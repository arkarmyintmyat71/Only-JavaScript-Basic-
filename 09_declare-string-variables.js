// Simple Declare String Variables
// Example
var firstName = "Arkar";
var lastName = "Myint Myat";

// Only change code below this line
var myFirstName = "Linn";
var myLastName = "Khant Soe";
console.log(myFirstName + " " + myLastName);

// Escaping Literal Quotes in Strings
var myStr = "I am a\"double quote\" string inside \"double quotes\"";
console.log(myStr);

// Quoting Strings with Single Quotes
var myStr = `<a href="http.www.example.com"> </a>`;
console.log(myStr);

// Escape Sequences in Strings

/*
Code Output
\'  single quote
\"  double quote
\\  backslash
\n  newline
\r  carriage return
\t  tab
\b  backspace
\f form feed
*/

var myStr = "FirstLine\n\t\\SecondLine\nThirdLine";
console.log(myStr);