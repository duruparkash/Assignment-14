// 1st: Power Function
function aRb(num1, num2) {
    var result = Math.pow(num1, num2);
    alert(num1 + " raised to " + num2 + " is: " + result);
}

// 2nd: Leap Year Logic
function checkLeapYear(year) {
    year = Number(year);
    if ((year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0)) {
        return "Yes, " + year + " is a Leap Year!";
    }
    return "No, " + year + " is NOT a Leap Year.";
}

// 3rd: Triangle Area
function calculateS(a, b, c) {
    return (a + b + c) / 2;
}

function calculateArea(a, b, c) {
    var s = calculateS(a, b, c);
    var area = Math.sqrt(s * (s - a) * (s - b) * (s - c));
    return area.toFixed(2);
}

// 5th: Marks Management
function getAverage(m1, m2, m3) {
    return (m1 + m2 + m3) / 3;
}

function getPercentage(m1, m2, m3) {
    var total = m1 + m2 + m3;
    return (total / 300) * 100;
}

function mainFunction(sub1, sub2, sub3) {
    var avg = getAverage(sub1, sub2, sub3);
    var per = getPercentage(sub1, sub2, sub3);

    var report = "Student Result Sheet\n" +
                 "Average Score: " + avg.toFixed(2) + "\n" +
                 "Final Percentage: " + per.toFixed(2) + "%";
    
    alert(report);
    console.log(report);
}

// 6th: Custom IndexOf
function myIndexOf(str, char) {
    for (var i = 0; i < str.length; i++) {
        if (str[i] === char) {
            return i;
        }
    }
    return -1;
}

// 7th: Remove Vowels
function removeVowels(sentence) {
    var result = "";
    var vowels = "aeiouAEIOU";
    for (var i = 0; i < sentence.length; i++) {
        if (vowels.indexOf(sentence[i]) === -1) {
            result += sentence[i];
        }
    }
    return result;
}

// 8th: Distance Converter Helper
function runDistanceConverter() {
    var km = Number(prompt("Enter distance in km:"));
    var m = km * 1000;
    var ft = km * 3280.84;
    var inch = km * 39370.1;
    alert("Meters: " + m + "\nFeet: " + ft.toFixed(2) + "\nInches: " + inch.toFixed(2));
}

// 9th: Overtime Pay
function calculateOvertime(hoursWorked) {
    var regularLimit = 40;
    if (hoursWorked > regularLimit) {
        return (hoursWorked - regularLimit) * 12;
    }
    return 0;
}

// 10th: Currency Notes
function currencyCounter(amount) {
    amount = Number(amount);
    var h = Math.floor(amount / 100);
    var rem = amount % 100;
    var f = Math.floor(rem / 50);
    var t = Math.floor((rem % 50) / 10);

    alert("For Rs. " + amount + "\n100s: " + h + "\n50s: " + f + "\n10s: " + t);
}