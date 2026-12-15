<%@ page contentType="text/html;charset=UTF-8" language="java" %>
<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core" %>
<!DOCTYPE html>
<html lang="ru">
<head>
    <meta charset="UTF-8">
    <link rel="stylesheet" href="styles.css">
    <title>Lab3 web</title>
</head>
<body>
    <div class="label">
        <h1>Дубовец Дмитрий Александрович</h1>
        <h2>Группа:P3215 Вариант:12097</h2>
        <img class="kot" width="140" height="120" src="kot_1.jpg">
        <img class="kot2" width="140" height="120" src="kot_2.jpg">
    </div>

    <div class="main">
        <div class="zalupa">
            <canvas id="canvas" width="600" height="600"></canvas>
        </div>

        <div class="side-panel">     
            <form id="checkForm" action="controller" method="POST">
                <div class="form">
                    <h4>Значение X:</h4>
                    <div class="input-group">
                        <select id="select">
                            <option value="">Выберите вариант</option>
                            <option value="-5">-5</option>
                            <option value="-4">-4</option>
                            <option value="-3">-3</option>
                            <option value="-2">-2</option>
                            <option value="-1">-1</option>
                            <option value="0">0</option>
                            <option value="1">1</option>
                            <option value="2">2</option>
                            <option value="3">3</option>
                        </select>
                        <input type="hidden" name="x" id="secondX" value=""> 
                    </div>
                </div>

                <div class="form">
                    <h4>Значение Y:</h4>
                    <div class="input-group">
                        <input placeholder="Введите Y(-5..3)" id="yInput" name="y">
                    </div>
                </div>

                <div class="form">
                    <h4>Значение R:</h4>
                    <div class="input-group">
                        <input placeholder="Введите R(2..5)" id="rInput" name="r">
                    </div>
                </div>

                <button type="submit" id="checkBtn">Проверить</button>
            </form>    
            <div id="error"></div>
        </div>
    </div>

    <h3 style="color: #F8F4EC;">История проверок</h3>
    <div class="table">
        <table id="resultTable">
            <thead>
                <tr>
                    <th>X</th><th>Y</th><th>R</th><th>Результат</th><th>Время</th>
                </tr>
            </thead>
            <tbody>
                <c:forEach var="row" items="${history}">
                    <tr>
                        <td>${row.x}</td>
                        <td>${row.y}</td>
                        <td>${row.r}</td>
                        <td>${row.hit ? 'Попал' : 'Мимо'}</td>
                        <td>${row.time}</td>
                    </tr>
                </c:forEach>
            </tbody>
        </table>
    </div>

    <script src="script_canvas.js"></script>
    <script src="main_script.js"></script>
</body>
</html>