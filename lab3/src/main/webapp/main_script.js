const xSelect = document.getElementById("select");
const xSecond = document.getElementById("secondX");
const yInput = document.getElementById("yInput");
const rInput = document.getElementById("rInput");
const errorDiv = document.getElementById("error");
const form = document.getElementById("checkForm");
let clickMode = false;

function validateX(raw){
    const x = parseFloat(raw);
    if (isNaN(x)) return {ok: false, msg: "X не число"};
    if (clickMode) return {ok: true, value: x};
    if (x == -5 || x == -4 || x == -3 || x == -2 || x == -1 || x == 0 || x == 1 || x == 2 || x == 3) return {ok: true, value: x};
    return { ok: false, msg: "X не из списка" };
}

function validateY(raw){
    const y = parseFloat(String(raw).replace(",", "."));
    if (isNaN(y)) return {ok: false, msg: "Y не число"};
    if (y < -5 || y > 3) return {ok: false, msg: "Y вне диапазона"};
    return {ok: true, value: y}
}

function validateR(raw){
    const r = parseFloat(String(raw).replace(",", "."));
    if (isNaN(r)) return {ok: false, msg: "R не число"};
    if (r < 2 || r > 5) return {ok: false, msg: "R вне диапазона"};
    return {ok: true, value: r}
}

xSelect.addEventListener("change", () => {
    xSecond.value = xSelect.value
    clickMode = false;
})

form.addEventListener("submit", (e) => {
    yInput.value = yInput.value.replace(",", ".");
    rInput.value = rInput.value.replace(",", ".");

    const x = validateX(xSecond.value);
    const y = validateY(yInput.value);
    const r = validateR(rInput.value);

    if (!x.ok || !y.ok || !r.ok) {
        e.preventDefault();
        
        let msgs = [];
        if (!x.ok) msgs.push(x.msg);
        if (!y.ok) msgs.push(y.msg);
        if (!r.ok) msgs.push(r.msg);
        
        errorDiv.innerHTML = msgs.join("<br>");
    } else {
        errorDiv.innerHTML = "";
    }
});

rInput.addEventListener("change", () => {
    const r = parseFloat(String(rInput.value).replace(",","."));
    drawAll(ctx, 600, 600, r)
})

document.addEventListener("DOMContentLoaded", () => {
    canv = document.getElementById("canvas");
    ctx = canv.getContext("2d")
    drawAll(ctx, 600,600, 5);
    canv.addEventListener("click", canvasClick);
});