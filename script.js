const formulaire = document.getElementById("formPresence");

formulaire.addEventListener("submit", function(event) {
    event.preventDefault();

    const nom = document.getElementById("nom").value;
    const telephone = document.getElementById("telephone").value;
    const activite = document.getElementById("activite").value;
    const date = document.getElementById("date").value;

    const url = "https://script.google.com/macros/s/AKfycby2I7KItzuGyZ-vc3KIuiFCPUMr_iA324ZtJjvZz4LL8Va6sud9CysMYIWIFEqp9icYig/exec";

    fetch(url, {
        method: "POST",
        mode: "no-cors",
        headers: {
            "Content-Type": "text/plain;charset=utf-8"
        },
        body: JSON.stringify({
            nom: nom,
            telephone: telephone,
            culte: activite,
            date: date
        })
    });

    document.getElementById("message").textContent =
        "✅ Présence enregistrée pour " +
        nom + " — " +
        activite + " — " +
        date;

    formulaire.reset();
});


function allerPresence() {
    document.getElementById("presence").scrollIntoView({
        behavior: "smooth"
    });
}