package src;
import java.nio.charset.StandardCharsets;
import com.fastcgi.FCGIInterface;

public class Main{

    public static void main(String[] args){
        var fcgiInterface = new FCGIInterface();
        while (fcgiInterface.FCGIaccept() >= 0) {
            try {
                long start = System.nanoTime();
                String getString = System.getProperty("QUERY_STRING");
                String[] value = getString.split("&");
                String rawX = null, rawY = null, rawR = null;

                rawX = value[0].split("=", 2)[1];
                rawY = value[1].split("=", 2)[1];
                rawR = value[2].split("=", 2)[1];

                String error = ValidationFunction.check(rawX, rawY, rawR);

                if (error != null) {
                    sendResponse("application/json", "{\"error\":\"" + error + "\"}");
                    continue;
                }

                double x = ValidationFunction.parse(rawX);
                double y = ValidationFunction.parse(rawY);
                double r = ValidationFunction.parse(rawR);

                boolean hit = ValidationFunction.isInArea(x, y, r);

                String time = java.time.LocalDateTime.now().format(java.time.format.DateTimeFormatter.ofPattern("dd.MM.yyyy HH:mm:ss"));

                long end = System.nanoTime();
                double servTime = (end - start)/1000000.0;

                sendResponse("application/json", "{\"x\":" + x + ",\"y\":" + y + ",\"r\":" + r + ",\"hit\":" + hit + ",\"servTime\":\"" + servTime + "\"" + ",\"time\":\"" + time + "\"}");


            } catch (Exception e) {
                sendResponse("application/json", "{\"error\":\"пусто\"}");
            }
        }     
    }

    private static void sendResponse(String contentType, String body) {
        System.out.print("Content-Type: " + contentType + "\r\n"
            + "Content-Length: " + body.getBytes(StandardCharsets.UTF_8).length + "\r\n"
            + "\r\n"
            + body);
    }
}