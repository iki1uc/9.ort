// ele.me.nt.js // 9.ort · SELBER KERN · NUR SILBER + ZOOM ANDERS
// FORM ZU -> ENTER -> ENTER.IN -> BOOT -> QYC ACTIVATE
"use strict";

// ele.me.nt.js
// SILBER = 2 · ZOOM = 2 · ELEMENT = 1 Feld, da oder nicht da
const ELEMENT = {
  silber: 2, zoom: 2, name: "element",
  formZu: true, enter: false, enterIn: false, boot: false, qyc: false,
  doo(){ this.enter = true; return "ENTER = DOO = DA"; },
  door(){ if(!this.enter) return "HALT · erst ENTER"; this.enterIn = true; return "ENTER.IN = DOOR = DA"; },
  bootQ(){ if(!this.enterIn) return "HALT · erst ENTER.IN"; this.boot = true; return "BOOT = Q.BOOT.IN = DA"; },
  qycActivate(){ if(!this.boot) return "HALT · erst BOOT"; this.qyc = true; return "QYC = ACTIVATE = DA"; }
};
