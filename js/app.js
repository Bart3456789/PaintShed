const generateButton = document.getElementById("generate");
const modeMenu = document.getElementById("mode");
const swatches = document.querySelectorAll(".swatch");

function randomNumber(max){
    return Math.floor(Math.random() * max);
}

// deze functie is niet door mij geschreven
function hslToHex(h, s, l) {
    s = s / 100;
    l = l / 100;
    const a = s * Math.min(l, 1 - l);
    function channel(n) {
        const k = (n + h / 30) % 12;
        const color = l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1));
        return Math.round(255 * color).toString(16).padStart(2, "0");
    }
    return ("#" + channel(0) + channel(8) + channel(4)).toUpperCase();
}


generateButton.addEventListener("click", function () {
    swatches.forEach(function (swatch){
        const hue = randomNumber(360);
        const hex = hslToHex( hue, 70, 50 );
        swatch.style.backgroundColor = hex;
        swatch.textContent = hex;
    });
});