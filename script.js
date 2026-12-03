
// ==========================================
// 1. GUIDE INFORMATION
// ==========================================

const guideName = "Recommended Places";
const currentYear = new Date().getFullYear();

let runningCount = 0;

// Display guide name
const guideNameElement = document.getElementById("guide-name");

if (guideNameElement) {
    guideNameElement.textContent = guideName;
}

// Dynamic copyright
const copyrightElement = document.getElementById("copyright");

if (copyrightElement) {
    copyrightElement.textContent =
        `© ${currentYear} ${guideName} | Recommended by Leynard Vera`;
}


// ==========================================
// 2. COUNT REVIEWED PLACES
// ==========================================

const placeCards = document.querySelectorAll(".place-card");

runningCount = placeCards.length;

// Display calculated count
const placeCountElement = document.getElementById("place-count");

if (placeCountElement) {
    placeCountElement.textContent = runningCount;
}


// ==========================================
// 3. CONSOLE MESSAGES
// ==========================================

console.log("Guide Name:", guideName);
console.log("Current Year:", currentYear);
console.log("Places Reviewed:", runningCount);
