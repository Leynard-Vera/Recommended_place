
// ==========================================
// 1. GUIDE INFORMATION (PREVIOUS ACTIVITY)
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
// 2. COUNT REVIEWED PLACES (PREVIOUS ACTIVITY)
// ==========================================

const placeCards = document.querySelectorAll(".place-card");

runningCount = placeCards.length;

const placeCountElement = document.getElementById("place-count");

if (placeCountElement) {
    placeCountElement.textContent = runningCount;
}


// ==========================================
// 3. RATING LABEL (NEW ACTIVITY)
// ==========================================

const placeRating = 4.5;

let ratingLabel;

if (placeRating >= 4) {
    ratingLabel = "Highly recommended";
} else if (placeRating >= 2.5) {
    ratingLabel = "Worth a visit";
} else {
    ratingLabel = "Only if you're nearby";
}

const ratingElement = document.getElementById("rating-label");

if (ratingElement) {
    ratingElement.textContent = ratingLabel;
}


// ==========================================
// 4. BUDGET CHECK (NEW ACTIVITY)
// ==========================================

const priceLevel = 2;
const isPlaceOpen = true;

// Both conditions must be met
const isGoodOption = priceLevel <= 2 && isPlaceOpen === true;

// Ternary operator
const budgetMessage = isGoodOption
    ? "Good option right now"
    : "Maybe another time";

const budgetElement = document.getElementById("budget-status");

if (budgetElement) {
    budgetElement.textContent = budgetMessage;
}


// ==========================================
// 5. DISTANCE NOTE (NEW ACTIVITY)
// ==========================================

const isWithinWalkingDistance = true;

// Ternary operator
const distanceMessage = isWithinWalkingDistance
    ? "Walking distance"
    : "Better to commute";

const distanceElement = document.getElementById("distance-status");

if (distanceElement) {
    distanceElement.textContent = distanceMessage;
}


// ==========================================
// 6. CONSOLE MESSAGES
// ==========================================

// Previous activity messages
console.log("Guide Name:", guideName);
console.log("Current Year:", currentYear);
console.log("Places Reviewed:", runningCount);

// New activity messages
console.log("Place Rating:", placeRating);
console.log("Rating Label:", ratingLabel);
console.log("Price Level:", priceLevel);
console.log("Budget Status:", budgetMessage);
console.log("Distance Status:", distanceMessage);
