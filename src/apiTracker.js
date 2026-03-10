import React from "react";

export default function apiTracker(){
    let attempts = 0;
    let lastTimeStamp = 0;

    return function track(){
        attempts++;

        lastTimeStamp = new Date().toLocaleTimeString();
        return({attempts , lastTimeStamp});
    };
}