// en.er.g.i.e.js
// SILBER = 3 · ZOOM = 3 · ENERGIE = Bewegung durch DOO DOOR
const ENERGIE = {
  silber: 3, zoom: 3, name: "en.er.g.i.e",
  formZu: true, enter: false, enterIn: false, boot: false, qyc: false,
  doo(){ this.enter = true; return "ENTER = DOO = DA"; },
  door(){ if(!this.enter) return "HALT · erst ENTER"; this.enterIn = true; return "ENTER.IN = DOOR = DA"; },
  bootQ(){ if(!this.enterIn) return "HALT · erst ENTER.IN"; this.boot = true; return "BOOT = Q.BOOT.IN = DA"; },
  qycActivate(){ if(!this.boot) return "HALT · erst BOOT"; this.qyc = true; return "QYC = ACTIVATE = DA"; }
  // ENERGIE = nur wenn FORM ZU + ENTER + ENTER.IN + BOOT
};
