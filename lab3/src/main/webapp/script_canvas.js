var canv;
var ctx;

function drawAll(ctx,width, height, r){
    const cx = width/2;
    const cy = height/2;
    ctx.clearRect(0,0,width,height);

    ctx.strokeStyle = "#fff";
    ctx.lineWidth = 3;

    drawKrug(ctx, cx-15, cy, cx);
    drawTre(ctx,cx,cy,cx-25);
    drawPrym(ctx, cx+40, cy, cx);
    drawLines(ctx, width, height, r);

    
}


function bukvi(ctx, x, y, buk){
    ctx.font = "bold 16px Arial";
    ctx.fillStyle = "#fff";
    ctx.fillText(buk, x, y);
}

function drawKrug(ctx, cx, cy, radius) {
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + radius,cy);
    ctx.arc(cx+15, cy, radius/2,0, -Math.PI/2, true);
    ctx.lineTo(cx, cy);
    ctx.closePath();

    ctx.fillStyle = "#0ABAB5";
    ctx.fill();
    ctx.stroke();
}

function drawTre(ctx, cx, cy, R) {
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx/15, cy);
    ctx.lineTo(cx, cy - R);
    ctx.closePath();
    ctx.fillStyle = "#0ABAB5";
    ctx.fill();
    ctx.stroke();
}

function drawPrym(ctx, cx, cy, R) {
    const x = 150;
    const y = cy;
    const w = cx/2 - 20;
    const h = R - 15;

    ctx.beginPath();
    ctx.rect(x, y, w, h);
    ctx.fillStyle = "#0ABAB5";
    ctx.fill();
    ctx.stroke();
}

function drawLines(ctx, width, height, r){
    const cx = width/2;
    const cy = height/2;
    // os' x
    ctx.beginPath();
    ctx.moveTo(5, cy);
    ctx.lineTo(width, cy);
    //strelki
    ctx.moveTo(width-10,cy-5);
    ctx.lineTo(width,cy);
    ctx.moveTo(width-10,cy+5);
    ctx.lineTo(width,cy);
    //text
    bukvi(ctx,width-10, cy-10,"X");
    ctx.stroke();
    ctx.closePath();
    

    //os' y
    ctx.beginPath();
    ctx.moveTo(cx, height);
    ctx.lineTo(cx, 0);
    //strelki
    ctx.moveTo(cx, 0);
    ctx.lineTo(cx-5, 10);
    ctx.moveTo(cx, 0);
    ctx.lineTo(cx+5, 10);
    //text
    bukvi(ctx,cx+10, 15, "Y");
    ctx.stroke();
    ctx.closePath();


    //nasechki x i podp
    const nasX = [
        { x: 20,          label: (-r).toString() },
        { x: cx / 2,      label: (-r / 2).toString() },
        { x: cx * 1.5,    label: (r / 2).toString() },
        { x: cx * 2 - 25, label: r.toString() },
    ];

    ctx.beginPath();
    for (const i of nasX){
        ctx.moveTo(i.x, cy-7);
        ctx.lineTo(i.x, cy+7);
    }
    ctx.stroke();

    for(const i of nasX){
        bukvi(ctx, i.x-10,cy-10, i.label);
    }



    //nasechki y i podp
        const nasY = [
        { y: cy * 1.5,    label: (-r / 2).toString() },
        { y: cy * 2 - 15, label: (-r).toString() },
        { y: 25,          label: r.toString() },
        { y: cy / 2,      label: (r / 2).toString() },
    ];
    ctx.beginPath();
    for (const i of nasY){
        ctx.moveTo(cx-7, i.y);
        ctx.lineTo(cx+7, i.y);
    }
    ctx.stroke();

    for(const i of nasY){
        bukvi(ctx, cx+10, i.y+4, i.label);
    }

}

function drawDot(x, y, r, hit){
    const width = canv.width;
    const height = canv.height;
    const cx = width/2;
    const cy = height/2;

    const scaleX = (cx-25)/r;
    const scaleY = (cy-15)/r;
    const px = cx + x * scaleX;
    const py = cy - y * scaleY;

    const rad = 6;
    const duration = 300;
    const start = performance.now();

    function frame(now){
        const t = Math.max(0, Math.min((now - start) / duration, 1));
        const radius = rad * t;

        drawAll(ctx, width, height, r);

        ctx.beginPath();
        ctx.arc(px, py, radius, 0, Math.PI * 2);
        ctx.fillStyle = hit ? "#2e7d32" : "#c62828";
        ctx.fill();
        ctx.strokeStyle = "#3b3b3b";
        ctx.lineWidth = 2;
        ctx.stroke();

        if (t < 1) requestAnimationFrame(frame);
    }

    requestAnimationFrame(frame);
}

function canvasClick(e) {
    const rRaw = document.getElementById("rInput").value;
    const r = parseFloat(String(rRaw).replace(",","."));
    if (isNaN(r) || r < 2 || r> 5){
        document.getElementById("error").innerHTML = "Задайте R (2..5)";
        return
    }

    const rect = canv.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;

    const cx = canv.width / 2;
    const cy = canv.height / 2;
    const scaleX = (cx - 25) / r;
    const scaleY = (cy - 15) / r;

    const x = ((px - cx) / scaleX).toFixed(2);
    const y = ((cy - py) / scaleY).toFixed(2);

    document.getElementById("secondX").value = x;
    document.getElementById("yInput").value = y;
    document.getElementById("rInput").value = r;
    clickMode = true;
    document.getElementById("checkForm").submit();
}

// //R_i_razmetki_X
    // ctx.beginPath();
    // nasechki_x(ctx,20,cy);
    // bukvi(ctx,13,cy-10,"-R");
    // nasechki_x(ctx,cx/2,cy);
    // bukvi(ctx, cx/2-17, cy-10, "-R/2");
    // nasechki_x(ctx,cx*1.5,cy);
    // bukvi(ctx,cx*1.5-12, cy-10, "R/2");
    // nasechki_x(ctx,cx*2-20,cy);
    // bukvi(ctx,cx*2-25, cy-10, "R");
    // ctx.stroke();
    // ctx.closePath();

    // //R_i_razmetki_Y
    // ctx.beginPath();
    // nasechki_y(ctx,cx,cy*1.5);
    // bukvi(ctx,cx+10,cy*1.5+4, "-R/2");
    // nasechki_y(ctx,cx,cy*2-15);
    // bukvi(ctx,cx+10, cy*2-11, "-R");
    // nasechki_y(ctx, cx, 25);
    // bukvi(ctx,cx+10,30,"R");
    // nasechki_y(ctx, cx, cy/2);
    // bukvi(ctx, cx+10, cy/2+6, "R/2");
    // ctx.stroke();
    // ctx.closePath();


    // function nasechki_x(ctx,x,y){
//     ctx.moveTo(x,y-7);
//     ctx.lineTo(x,y+7);
// }

// function nasechki_y(ctx,x,y){
//     ctx.moveTo(x-7,y);
//     ctx.lineTo(x+7,y);
// }
