let gameOver = false;
let currentMeaning = ""; // variable pour stocker la signification actuelle

async function getExpression() {
    if (gameOver) return;
    let response = await fetch("/random-expression");
    let data = await response.json();

    // Texte
    document.getElementById("expression").innerText = data.text;

    // Image
    let img = document.getElementById("expr-image");
    img.src = data.image;
    img.style.display = "block";

    // Stocker le sens mais ne pas l’afficher
    currentMeaning = data.meaning;
    document.getElementById("meaning").style.display = "none";

    // Afficher le bouton "Afficher le sens"
    document.getElementById("show-meaning-btn").style.display = "inline-block";
}

function showMeaning() {
    let meaning = document.getElementById("meaning");
    meaning.innerText = "👉 " + currentMeaning;
    meaning.style.display = "block";
    // cacher le bouton une fois utilisé
    document.getElementById("show-meaning-btn").style.display = "none";
}

async function addPoint(group) {
    if (gameOver) return;
    let response = await fetch("/add-point", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({group: group})
    });
    let data = await response.json();
    document.getElementById("scores").innerText =
        `Groupe 1 : ${data.scores.groupe1} | Groupe 2 : ${data.scores.groupe2}`;

    if (data.winner) {
        gameOver = true;
        alert(`🎉 ${data.winner === "groupe1" ? "Groupe 1" : "Groupe 2"} a gagné la partie !`);
    }
}

async function resetGame() {
    let response = await fetch("/reset");
    let data = await response.json();
    document.getElementById("scores").innerText =
        `Groupe 1 : ${data.groupe1} | Groupe 2 : ${data.groupe2}`;
    document.getElementById("expression").innerText = "Clique sur \"Nouvelle expression\"";
    document.getElementById("expr-image").style.display = "none";
    document.getElementById("meaning").style.display = "none";
    document.getElementById("show-meaning-btn").style.display = "none";
    gameOver = false;
}
