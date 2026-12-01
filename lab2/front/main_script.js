const xSelect = document.getElementById("select");
const yInput = document.getElementById("yInput");
const checkBtn = document.getElementById("checkBtn");
const clearBtn = document.getElementById("clearBtn");
const KEY_STOR = "checkRes"

function errorShow(msg){
    document.getElementById("error").innerHTML = msg.join("<br>")
}


function loadResult(){
    const raw = localStorage.getItem(KEY_STOR);
    return raw ? JSON.parse(raw) : [];
}


function saveResult(ress){
    localStorage.setItem(KEY_STOR, JSON.stringify(ress));
}

function addResult(x, y, r, hit, servTime, time){
    const ress = loadResult();
    ress.unshift({
        x, y, r, hit, servTime, time
    });
    saveResult(ress);
    loadTable(ress);
}

function loadTable(ress) {
    const tbody = document.getElementById("tbody");
    if (!tbody) return;

    tbody.innerHTML = "";
    for (const row of ress) {
        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td>${row.x}</td>
            <td>${row.y}</td>
            <td>${row.r}</td>
            <td>${row.hit ? 'Попал' : 'Мимо'}</td>
            <td>${row.servTime} | ${row.time}</td>
        `;
        tbody.appendChild(tr);
    }
}




checkBtn.addEventListener('click', () => {

    const rInput = document.querySelector('#rGroup input[name="knopka"]:checked');

    if (!rInput) {

        document.getElementById("error").textContent = "Выберите R"
        return;
    }

    const x = xSelect.value;
    const y = yInput.value;
    const r = rInput.value;

    fetch(`/fcgi-bin/back.jar?x=${x}&y=${y}&r=${r}`)
        .then(r => {
            if(!r.ok) console.log("чини сервер")
            return r.json()
        })
        .then(res => {
            document.getElementById("error").innerHTML = "";
            if (res.error != null){
                errorShow([res.error])
            }
            else{
                console.log(res.servTime, res.time)
                addResult(res.x, res.y, res.r, res.hit, res.servTime, res.time)
                drawDot(res.x, res.y, res.r, res.hit)
            }
        })
        .finally(() => {
            console.log("кончил")
        })
})

clearBtn.addEventListener("click", () => {
    localStorage.clear();
    loadTable([]);
})

const rBtn = document.querySelectorAll('#rGroup input[name="knopka"]')

rBtn.forEach(btn => {
    btn.addEventListener("change", () => {
        const checked = document.querySelector('#rGroup input[name="knopka"]:checked')
        if (checked) {
            const nR = parseFloat(checked.value)
            drawAll(ctx, 600, 600, nR)
        }
    })
})

document.addEventListener("DOMContentLoaded", () => {
    canv = document.getElementById("canvas");
    ctx = canv.getContext("2d")
    drawAll(ctx, 600,600);
    loadTable(loadResult());
});