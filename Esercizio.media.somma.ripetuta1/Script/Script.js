function calcolaSommaEMedia() {
    const input = document.getElementById("numeri").value.trim();
    // Divido la stringa in numeri separati da spazio o virgola
    const numeri = input.split(/[\s,]+/).map(Number);

    if (numeri.length !== 7 || numeri.some(isNaN)) {
        document.getElementById("risultato").textContent = "Errore: inserisci esattamente 7 numeri validi.";
        return;
    }

    let somma = 0;

for (let i = 0; i < numeri.length; i++) {
    somma += numeri[i];
}
let media = Math.floor(somma / numeri.length);
document.getElementById("risultato").textContent = somma + " " + media;
}