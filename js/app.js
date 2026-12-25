const generateButton = document.getElementById("generate");
const modeMenu = document.getElementById("mode");
const harmonyMenu = document.getElementById("harmony");
const swatches = document.querySelectorAll(".swatch");
const message = document.getElementById("message");

function randomNumber(max) {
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
    const baseHue = randomNumber(360);
    let step = 15;
    if (harmonyMenu.value === "triadic") {
        step = 120;
    }
    if (harmonyMenu.value === "complementary") {
        step = 180;
    }
    if (harmonyMenu.value === "monochromatic") {
        step = 0;
    }
    swatches.forEach(function (swatch, index) {
        if (swatch.classList.contains("locked")) {
            return;
        }
        let hue = randomNumber(360);
        let sat = randomNumber(101);
        let light = randomNumber(101);
        if (modeMenu.value === "harmonious") {
            hue = baseHue + index * step;
            light = 30 + index * 12;
            sat = 70;
        }
        const hex = hslToHex(hue, sat, light);
        swatch.style.backgroundColor = hex;
        swatch.querySelector(".hex").textContent = hex;
        if (light > 50) {
            swatch.style.color = "black";
        } else {
            swatch.style.color = "white";
        }
    });
});

swatches.forEach(function (swatch) {
    const lockButton = swatch.querySelector(".lock");
    lockButton.addEventListener("click", function () {
        swatch.classList.toggle("locked");
        if (swatch.classList.contains("locked")) {
            swatch.querySelector(".lock").textContent = "🔒";
        } else {
            swatch.querySelector(".lock").textContent = "🔓";
        }
    });
    // kleur zelf kiezen
    const picker = swatch.querySelector(".picker");
    picker.addEventListener("input", function () {
        const hex = picker.value.toUpperCase();
        swatch.style.backgroundColor = hex;
        swatch.querySelector(".hex").textContent = hex;
        swatch.classList.add("locked");
        if (swatch.classList.contains("locked")) {
            swatch.querySelector(".lock").textContent = "🔒";
        } else {
            swatch.querySelector(".lock").textContent = "🔓";
        }
    });
    // kleur copieren
    const hexText = swatch.querySelector(".hex");
    hexText.addEventListener("click", function () {
        const code = hexText.textContent;
        navigator.clipboard.writeText(code)
            .then(function () {
                message.textContent = code + " Copied!";
            })
            .catch(function () {
                message.textContent = " Copy Faild!"
            });
    });
});

generateButton.click();