// 9.ort · SELBER KERN · NUR SILBER + ZOOM ANDERS
// FORM ZU -> ENTER -> ENTER.IN -> BOOT -> QYC ACTIVATE
"use strict";

// atom.js
// SILBER = 1 · ZOOM = 1 · ATOM = 1 Punkt, da oder nicht da
const ATOM = {
  silber: 1, zoom: 1, name: "atom",
  formZu: true, enter: false, enterIn: false, boot: false, qyc: false,
  doo(){ this.enter = true; return "ENTER = DOO = DA"; },
  door(){ if(!this.enter) return "HALT · erst ENTER"; this.enterIn = true; return "ENTER.IN = DOOR = DA"; },
  bootQ(){ if(!this.enterIn) return "HALT · erst ENTER.IN"; this.boot = true; return "BOOT = Q.BOOT.IN = DA"; },
  qycActivate(){ if(!this.boot) return "HALT · erst BOOT"; this.qyc = true; return "QYC = ACTIVATE = DA"; }
};
