let roasts = [
    "Wow. You really clicked that? 😐",
    "You had ONE job... and failed.",
    "Curiosity killed your dignity.",
    "This is why we can't have nice things.",
    "You're the reason this site exists.",
    "Do you also press elevator buttons repeatedly?",
    "Impressive. Zero self-control detected.",
    "Breaking news: User clicks useless buttons again.",
    "You must be very proud of yourself 👏",
    "Certified button addict detected 🚨"
];

let buttonTexts = [
    "Seriously, stop",
    "Why are you like this?",
    "Click again, I dare you",
    "This does nothing",
    "Still useless",
    "No rewards here",
    "Regret button",
    "Chaos button",
    "Do NOT click (again)",
    "You won't learn"
];

function uselessClick() {
    let container = document.getElementById("button-container");
    let roastText = document.getElementById("roast");
    let sound = document.getElementById("clickSound");

    // Play sound
    sound.currentTime = 0;
    sound.play();

    // Random roast
    roastText.innerText = roasts[Math.floor(Math.random() * roasts.length)];

    // Create new button
    let btn = document.createElement("button");
    btn.innerText = buttonTexts[Math.floor(Math.random() * buttonTexts.length)];

    btn.onclick = uselessClick;

    // Random position chaos
    btn.style.position = "relative";
    btn.style.left = Math.random() * 200 - 100 + "px";
    btn.style.top = Math.random() * 100 - 50 + "px";

    container.appendChild(btn);

    // Update click count (PHP)
    fetch("click.php")
        .then(res => res.text())
        .then(data => {
            document.getElementById("total").innerText = data;
        });

    // Random evil event 😈
    if (Math.random() < 0.1) {
        alert("Congratulations 🎉 You unlocked NOTHING!");
    }

    // Rare chaos: wipe screen
    if (Math.random() < 0.03) {
        container.innerHTML = "<h2>You clicked too much. Everything is gone. Reflect on your life.</h2>";
    }
}