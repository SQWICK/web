<%@ page contentType="text/html;charset=UTF-8" language="java" %>
<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core" %>
<!DOCTYPE html>
<html lang="ru">
<head>
    <meta charset="UTF-8">
    <title>Результат</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <div class="main">
        <div class="zalupa">
            <canvas id="canvas" width="600" height="600"
                    data-x="${lastResult.x}"
                    data-y="${lastResult.y}"
                    data-r="${lastResult.r}"
                    data-hit="${lastResult.hit}"></canvas>
        </div>

        <div class="side-panel">
            <h3 style="color: #F8F4EC;">Последний результат</h3>
            <table>
                <tr><th>X</th><th>Y</th><th>R</th><th>Результат</th></tr>
                <tr>
                    <td>${lastResult.x}</td>
                    <td>${lastResult.y}</td>
                    <td>${lastResult.r}</td>
                    <td>${lastResult.hit ? 'Попал' : 'Мимо'}</td>
                </tr>
            </table>

            <h3 style="color: #F8F4EC;">История проверок</h3>
            <table>
                <tr><th>X</th><th>Y</th><th>R</th><th>Результат</th><th>Время</th></tr>
                <c:forEach var="row" items="${history}">
                    <tr>
                        <td>${row.x}</td>
                        <td>${row.y}</td>
                        <td>${row.r}</td>
                        <td>${row.hit ? 'Попал' : 'Мимо'}</td>
                        <td>${row.time}</td>
                    </tr>
                </c:forEach>
            </table>

            <a class="back-link" href="controller">Вернуться к форме</a>
        </div>
    </div>

    <script src="script_canvas.js"></script>
    <script>
        document.addEventListener("DOMContentLoaded", () => {
            const canvas = document.getElementById("canvas");
            canv = canvas;
            ctx = canvas.getContext("2d");

            const x = parseFloat(canvas.dataset.x);
            const y = parseFloat(canvas.dataset.y);
            const r = parseFloat(canvas.dataset.r);
            const hit = canvas.dataset.hit === "true";

            drawDot(x, y, r, hit);
        });
    </script>
</body>
</html>