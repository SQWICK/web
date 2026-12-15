package com.lab;

import jakarta.servlet.ServletException;
import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.io.IOException;
import java.util.ArrayList;
import java.util.List;

@WebServlet("/areaCheck")
public class AreaCheckServlet extends HttpServlet {
    @Override
    protected void doPost(HttpServletRequest req, HttpServletResponse res)
            throws ServletException, IOException {
        
        try {
            double x = Double.parseDouble(req.getParameter("x"));
            double y = Double.parseDouble(req.getParameter("y"));
            double r = Double.parseDouble(req.getParameter("r"));

            boolean hit = inArea(x, y, r);

            List<Result> history = (List<Result>) getServletContext().getAttribute("history");
            if (history == null) {
                history = new ArrayList<>();
                getServletContext().setAttribute("history", history);
            }
            
            Result last = history.isEmpty() ? null : history.get(history.size() - 1);
            if (last == null || last.getX() != x || last.getY() != y || last.getR() != r) {
                history.add(new Result(x, y, r, hit));
            }

            req.setAttribute("lastResult", new Result(x, y, r, hit));
            req.getRequestDispatcher("/result.jsp").forward(req, res);

        } catch (NumberFormatException e) {
            res.sendError(HttpServletResponse.SC_BAD_REQUEST, "Плоха");
        }
    }

    public static boolean inArea(double x, double y, double r) {
    boolean inTriangle = (x <=0) && (y >= 0) && (y <= x+r);
    boolean inCircle = (x >= 0) && (y >= 0) && ((x*x+y*y) <= (r*r) / 4);
    boolean inRect = (x >= -r/2) && (x <= 0) && (y >= -r) && (y <= 0);

    return inTriangle || inCircle || inRect;
}
}    