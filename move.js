// move.js // 9.ort · SELBER KERN · NUR SILBER + ZOOM ANDERS
// FORM ZU -> ENTER -> ENTER.IN -> BOOT -> QYC ACTIVATE
"use strict";

// move.js
// SILBER = 5 · ZOOM = 5 · MOVE = 1 Schritt, da oder nicht da
const MOVE = {
  silber: 5, zoom: 5, name: "move",
  formZu: true, enter: false, enterIn: false, boot: false, qyc: false,
  lauf: false, air: false,
  doo(){ this.enter = true; this.lauf = true; return "ENTER = DOO = LAUF = DA"; },
  door(){ if(!this.enter) return "HALT · erst ENTER"; this.enterIn = true; this.air = true; return "ENTER.IN = DOOR = AIR = DA"; },
  bootQ(){ if(!this.enterIn) return "HALT · erst ENTER.IN"; this.boot = true; return "BOOT = Q.BOOT.IN = DA"; },
  qycActivate(){ if(!this.boot) return "HALT · erst BOOT"; this.qyc = true; return "QYC = ACTIVATE = LANDEN = DA"; }
};
