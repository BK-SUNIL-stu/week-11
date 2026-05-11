<img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/2018ab0a-1e55-4315-b065-9196b8028c63" />
🚀 Week 11 Assignment: DOM & Dynamic Event Handling
BK SUNIL | Department of Computer Engineering
Welcome to my Week 11 lab assignment! This week, I transformed my static business card into an interactive web application by implementing a Dark Mode Toggle using JavaScript and the Document Object Model (DOM).

🧠 Key Concepts Applied
To bring this page to life, I utilized the following core JavaScript concepts:

DOM (Document Object Model): I treated the browser's memory as a "holographic control panel" to manipulate elements in real-time.

document.querySelector(): Used this to pinpoint my toggle button and the body element within the DOM.

addEventListener(): Deployed a "security guard" on my button to listen for the "click" event.

classList.toggle(): Implemented a logic switch to add/remove the .dark-mode class seamlessly.

🛠️ Implementation Details
1. The HTML Structure
Added a semantic button within the navigation bar to act as the trigger.

HTML
<nav class="nav-menu">
    <button id="theme-toggle" class="btn-toggle">☀️ Light Mode</button>
</nav>
2. The Interactive Logic (script.js)
Implemented the toggle functionality while ensuring a smooth user experience.

JavaScript
const themeBtn = document.querySelector("#theme-toggle");

themeBtn.addEventListener("click", () => {
    // Toggling the class on the body element
    document.body.classList.toggle("dark-mode");

    // Updating UI text based on current state
    if (document.body.classList.contains("dark-mode")) {
        themeBtn.textContent = "🌙 Dark Mode";
    } else {
        themeBtn.textContent = "☀️ Light Mode";
    }
});
3. Styling the Dark Mode (style.css)
Used CSS specificity to override colors when the .dark-mode class is active.

CSS
body.dark-mode {
    background-color: #0f172a;
    color: #f8fafc;
}
📸 Debugging & Verification
As part of the lab requirements, I verified the implementation using the Chrome Developer Console to ensure no "red errors" occurred during event execution.

Status: ✅ Successfully implemented and pushed to GitHub.
