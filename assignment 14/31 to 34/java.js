// 1st

var d = new Date();

var days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"]
var months = ["JAN", "FEB", "MARCH" , "APR" , "MAY" , "JUNE","JULY","AGUST", "SEP", "OCT", "NOV", "DEC" ]

var day = days[d.getDay()];
var month = months[d.getMonth() ];
var date = d.getDate();
var year = d.getFullYear();
var hours = d.getHours();
var mins = d.getMinutes();
var secs = d.getSeconds();

var fullTimestamp = day + " / " + date + " / "+  month + " / " + year + " " + hours + ":" + mins + ":" + secs;

document.write(fullTimestamp);

// 2nd

var m = new Date();
var monthh = ["JAN", "FEB", "MARCH" , "APR" , "MAY" , "JUNE","JULY","AGUST", "SEP", "OCT", "NOV", "DEC"]

var monthhs =monthh[m.getMonth()]

document.write("current month: " + monthhs )

// 3rd

var newDay = new Date()

var newDays = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"]
var nameToday = newDays[newDay.getDay()]

alert("today is " + nameToday )

// 4th

var toDay = new Date().getDay()

if(toDay === "0" || toDay === "6" ){

    alert("today is funday");

}
else{
    alert("today is a boring day")
}

// 5th

var now = new Date()
var nowdate = now.getDate();
if(nowdate < 16){
    alert("First fifteen days of the month")
}
else{
    alert("last days of the month")
}

// 6 th

var d = new Date();

var mills = d.getTime();

var minutesSinceEpoch = mills / (1000 * 60);

document.write("Current Date: " + d + "<br>");
document.write("Elapsed milliseconds since January 1, 1970: " + mills + "<br>");
document.write("Elapsed minutes since January 1, 1970: " + minutesSinceEpoch);

// 7th
var t = new Date().getHours();

if (t >= 12) {
    alert("It's PM");
} else {
    alert("It's AM");
}

// 8th

var laterDate = new Date(2020, 11, 31);

document.write("Later date: " + laterDate);

// 9 th
var today =  new Date()
var ramadanStart = new Date(2015,5,18)
var diff = today.getTime() - ramadanStart.getTime()
var daysPassed = Math.floor(diff / (1000 * 60 * 60 * 24));
alert(daysPassed + " days have passed since 1st Ramadan, 2015");

// 10th

var refDate = new Date(2015, 11, 5, 22, 50, 16);

var start2015 = new Date(2015, 0, 1);

var deffe = refDate.getTime() - start2015.getTime();
var secPassed = Math.floor(deffe/1000)
alert("On reference date Sat Dec 05 2015 22:50:16 GMT+0500 (PKT), "+ secPassed +" seconds had passed since beginning of 2015")

// 11th

var d = new Date();
document.write("Current date: " + d + "<br>");

var currentHours = d.getHours();
d.setHours(currentHours - 1);

document.write("One hour ago date: " + d);

// 12th

var date = new Date();

document.write("current time is: " + date + "<br>");
var currentYears = date.getFullYear()
date.setFullYear(currentYears- 100)

document.write("100 years ago: " + date)

// 13th

var currentYear = new Date().getFullYear()
var userInput= +prompt("which year u were born")
var age = currentYear - userInput

document.write("Your birth year is " + userInput + "<br>");
document.write("Your age is " + age);

// 14th

var customerName = prompt("Enter Customer Name:");
var units = parseFloat(prompt("Enter Number of Units:"));
var chargesPerUnit = 16;
var lateSurcharge = 350;

var date = new Date();
var monthNames = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];
var currentMonth = monthNames[date.getMonth()];

var netAmount = (units * chargesPerUnit).toFixed(2);
var grossAmount = (parseFloat(netAmount) + lateSurcharge).toFixed(2);

document.write("<h1>K-Electric Bill</h1>");
document.write("Customer Name: <b>" + customerName + "</b><br>");
document.write("Month: <b>" + currentMonth + "</b><br>");
document.write("Number of units: <b>" + units + "</b><br>");
document.write("Charges per unit: <b>" + chargesPerUnit + "</b><br><br>");

document.write(
  "Net Amount Payable (within Due Date): <b>" + netAmount + "</b><br>",
);
document.write("Late Payment Surcharge: <b>" + lateSurcharge + "</b><br>");
document.write(
  "Gross Amount Payable (after Due Date): <b>" + grossAmount + "</b>",
);
