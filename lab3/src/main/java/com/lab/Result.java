package com.lab;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;

public class Result{

    private double x,y,r;
    private boolean hit;
    private String time;

    public Result(double x, double y, double r, boolean hit){
        this.x = x; this.y = y; this.r = r; this.hit = hit;
        this.time = LocalDateTime.now().format(DateTimeFormatter.ofPattern("HH:mm:ss"));
    }

    public double getX(){return x;}
    public double getY(){return y;}
    public double getR(){return r;}
    public boolean isHit(){return hit;}
    public String getTime() { return time; }
}