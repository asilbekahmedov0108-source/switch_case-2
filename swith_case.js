const btn = document.getElementById("btn");
const sumInput = document.getElementById("sum");
const valyuta = document.getElementById("valyuta");
const natija = document.getElementById("natija");

btn.addEventListener("click", () => {
    const sum = Number(sumInput.value);
    const type = valyuta.value;

    if (sum <= 0 || type === "") {
        natija.textContent = "Natija: xato ma'lumot";
        return;
    }

    let result = 0;

    switch (type) {
        case "USD":
            result = sum / 12500; // 1 USD ≈ 12500 so'm
            natija.textContent = `Natija: ${result.toFixed(2)} $`;
            break;

        case "EUR":
            result = sum / 13500; // 1 EUR ≈ 13500 so'm
            natija.textContent = `Natija: ${result.toFixed(2)} €`;
            break;

        case "RUB":
            result = sum / 140; // 1 RUB ≈ 140 so'm
            natija.textContent = `Natija: ${result.toFixed(2)} ₽`;
            break;

        case "UZS":
            natija.textContent = `Natija: ${sum.toLocaleString()} so'm`;
            break;

        default:
            natija.textContent = "Natija: noma'lum valyuta";
    }
});
