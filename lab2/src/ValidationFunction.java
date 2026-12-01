package src;

public class ValidationFunction {
    public static String check(String rawX, String rawY, String rawR){

        Double x = parse(rawX);
        Double y = parse(rawY);
        Double r = parse(rawR);

        if (x == null) return "x не число";
        if (x != -3 && x != -2 && x != -1 && x != 0 && x != 1 && x != 2 && x != 3 && x != 4 && x != 5) return "x не из списка";

        if (y == null) return "y не число";
        if (y < -5 || y > 5) return "y вне диапазона";

        if (r == null) return "r не выбран";
        if (r != 1 && r != 2 && r != 3 && r != 4 && r != 5) return "r не из списка";

        return null;
    }


    public static Double parse(String raw){
        if (raw == null || raw.isEmpty()){
            return null;
        }
        try{
            return Double.parseDouble(raw.trim().replace(",","."));
        } catch(NumberFormatException e){
            return null;
        }
    }


    public static boolean isInArea(double x, double y, double r) {
        boolean inTriangle = x <= 0 && y >= 0 && y <= x + r / 2;
        boolean inCircle = x >= 0 && y <= 0 && (x * x + y * y) <= r * r;
        boolean inSquare = x >= -r && x <= 0 && y >= -r && y <= 0;
        return inTriangle || inCircle || inSquare;
    }
}
