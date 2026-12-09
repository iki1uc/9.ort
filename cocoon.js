// cocoon.js // 9.ort · SELBER KERN
"use strict";
const COCOON = {
  silber: "SO LASSEN", zoom: "GUELTIG", name: "cocoon",
  coocoon: { stufe: 1, wert: 9 },
  cocon: { stufe: 2, wert: 27 },
  cooocooon: { stufe: 3, wert: 81 },
  inInIn(){
    return "IN IN IN = 9 → 27 → 81 · EIN KERN";
  },
  reinLassen(was){
    if(was === undefined || was === null || was === "")
      return "HALT · nichts da · kein Einlass";
    return "REIN GELASSEN: " + was;
  },
  rausLassen(was){
    if(was === undefined || was === null || was === "")
      return "HALT · nichts da · kein Auslass";
    return "RAUS GELASSEN: " + was + " · RAW bleibt RAW";
  },
  selberKern(){
    return "SELBER KERN = SO LASSEN · GUELTIG";
  },
  zeuge(){
    return "COCOON = coocoon · cocon · cooocooon · in in in · rein lassen · rauslassen";
  }
};
