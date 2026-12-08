// sen.se.zen.js // 9.ort · SELBER KERN · NUR SILBER + ZOOM ANDERS
// FORM ZU -> ENTER -> ENTER.IN -> BOOT -> QYC ACTIVATE
"use strict";

// sen.se.zen.js
// SILBER = 4 · ZOOM = 4 · SENSEN = Ruf messen, nicht schätzen
const SENSEN = {
  silber: 4, zoom: 4, name: "sensen",
  formZu: true, enter: false, enterIn: false, boot: false, qyc: false,
  VOLL: [3, 9, 27, 81, 243, 729, 3],
  KURZ: [3, 9, 81, 729, 3],
  mode: "FLOW",
  // KURZ ist kein anderer Ruf. KURZ ist VOLL, nur schneller gesagt.
  ruf(voll = true){ return voll ? this.VOLL.slice() : this.KURZ.slice(); },
  // Mode-Übergänge, nur diese sind erlaubt:
  erlaubt: {
    FLOW: ["OK","NOK","BREAK","ECHO","VOID","ROOT"],
    NOK: ["FLOW"],   // nur über ZURÜCK ZU 3
    BREAK: ["FLOW"], // nur über LAUF neu
    ECHO: ["FLOW"],  // nur über ZURÜCK ZU 3
    VOID: ["FLOW"],  // nur über neue Eingabe
    ROOT: ["FLOW"],  // nur über AUF
    OK: ["FLOW"]     // nur über ZURÜCK ZU 3
  },
  setMode(neu, weg){
    const ok = (this.erlaubt[this.mode] || []).includes(neu);
    if(!ok) return "HALT · " + this.mode + " -> " + neu + " nicht erlaubt";
    this.mode = neu;
    return "MODE = " + neu + (weg ? " · " + weg : "");
  },
  doo(){ this.enter = true; return "ENTER = DOO = DA"; },
  door(){ if(!this.enter) return "HALT · erst ENTER"; this.enterIn = true; return "ENTER.IN = DOOR = DA"; },
  bootQ(){ if(!this.enterIn) return "HALT · erst ENTER.IN"; this.boot = true; return "BOOT = Q.BOOT.IN = DA"; },
  qycActivate(){ if(!this.boot) return "HALT · erst BOOT"; this.qyc = true; return "QYC = ACTIVATE = DA"; }
};
