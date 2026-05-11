// Part 1: Time-based Greeting
let userName = prompt("What is your name?");
let currentHour = new Date().getHours();
let greeting;

if (currentHour < 12) {
   greeting = "Good morning";
} else if (currentHour < 18) {
   greeting = "Good afternoon";
} else {
   greeting = "Good evening";
}
console.log(`${greeting}, ${userName}!`);

// Part 2: Age and Days Lived Verification
let birthYear = prompt("What year were you born?");
let currentYear = 2026; // Per your project instructions
let age = currentYear - birthYear;
let daysLived = age * 365;

console.log(`You have lived for approximately ${daysLived} days!`);

if (age >= 18) {
   console.log("You are an adult.");
} else {
   console.log("You are a minor.");
}console.log('Hello!');
// Select the toggle button using its ID
const themeBtn = document.querySelector("#theme-toggle");

// Add the "Security Guard" (Event Listener)
themeBtn.addEventListener("click", () => {
    // Toggle the 'light-mode' class on the entire body
    document.body.classList.toggle("light-mode");

    // Logic to change the button text so the user knows what happens next
    if (document.body.classList.contains("light-mode")) {
        themeBtn.textContent = "🌙 Dark Mode";
    } else {
        themeBtn.textContent = "☀️ Light Mode";
    }
});