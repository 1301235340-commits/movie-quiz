console.log("scripty started");
// Get the elements we need
let currentImage = document.getElementById("currentImage");
let factBox = document.getElementById("factBox");

// Function to show or hide facts
function toggleFacts() {
    if (factBox.style.display === "none") {
        factBox.style.display = "block";
    } else {
        factBox.style.display = "none";
    }
}

// Add click listener to the image
currentImage.addEventListener("click", toggleFacts);

let slideData = [
    {
        image: "jenifer's body.jpeg",
        fact: "This is an amazing fact about picture 1: Filming Jennifers Bodys sacrifice scene left Megan Fox and Karyn Kusama badly shaken.",
        question: "What do you think about this?"
    }
];


function goHome() {
    // What happens when home button is clicked
    alert("Going to home page!");
}