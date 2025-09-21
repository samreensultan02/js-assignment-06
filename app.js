
// Assignment # chap 31 - 35


// 1. 
var currentDate = new Date();
console.log("Current Date and Time: " + currentDate);


// 2. 
var months = ["January","February","March","April","May","June","July","August","September","October","November","December"];
var now = new Date();
console.log("Current Month: " + months[now.getMonth()]);


// 3. 
var days = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
console.log("Today is: " + days[now.getDay()]);


// 4. 
if (now.getDay() === 0 || now.getDay() === 6) {
    console.log("It’s Fun day");
}


// 5. 
var date = now.getDate();
if (date < 16) {
    console.log("First fifteen days of the month");
} else {
    console.log("Last days of the month");
}


// 6. 
var minutesSince = Math.floor(now.getTime() / (1000 * 60));
console.log("Minutes since midnight, Jan 1, 1970: " + minutesSince);


// 7. 
if (now.getHours() < 12) {
    console.log("It's AM");
} else {
    console.log("It's PM");
}


// 8. 
var laterDate = new Date(2020, 11, 31);
console.log("Later Date: " + laterDate);


// 9. 
var ramadanDate = new Date("June 18, 2015");
var diffTime = now - ramadanDate;
var daysPassed = Math.floor(diffTime / (1000 * 60 * 60 * 24));
console.log(daysPassed + " days have passed since 1st Ramadan, 2015");


// 10. 
var beginning2015 = new Date("Jan 1, 2015");
var secondsElapsed = Math.floor((now - beginning2015) / 1000);
console.log("Seconds elapsed since beginning of 2015: " + secondsElapsed);


// 11.
var current = new Date();
console.log("Current date/time: " + current);
current.setHours(current.getHours() + 1);
console.log("1 hour ahead: " + current);


// 12. 
var backDate = new Date();
backDate.setFullYear(backDate.getFullYear() - 100);
console.log("Date 100 years back: " + backDate);


// 13. 
var age = 22; 
var birthYear = now.getFullYear() - age;
console.log("Your birth year is: " + birthYear);


// 14. 
var customerName = "ABC Customer";
var month = months[now.getMonth()];
var units = 410;
var chargesPerUnit = 16;
var netAmount = (units * chargesPerUnit).toFixed(2);
var latePaymentSurcharge = 350;
var grossAmount = (parseFloat(netAmount) + latePaymentSurcharge).toFixed(2);

console.log(" K-Electric Bill ");
console.log("Customer Name: " + customerName);
console.log("Month: " + month);
console.log("Number of units: " + units);
console.log("Charges per unit: " + chargesPerUnit);
console.log("Net Amount Payable (within Due Date): " + netAmount);
console.log("Late Payment Surcharge: " + latePaymentSurcharge);
console.log("Gross Amount Payable (after Due Date): " + grossAmount);