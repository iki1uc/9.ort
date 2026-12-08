VOLL = [3, 9, 27, 81, 243, 729, 3]
KURZ = VOLL ohne 27, 243 = [3, 9, 81, 729, 3]
KURZ ist kein anderer Ruf. KURZ ist VOLL, nur schneller gesagt.

Mode-Übergänge, nur diese sind erlaubt:
FLOW -> OK / NOK / BREAK / ECHO / VOID / ROOT
NOK -> FLOW (nur über ZURÜCK ZU 3)
BREAK -> FLOW (nur über LAUF neu)
ECHO -> FLOW (nur über ZURÜCK ZU 3)
VOID -> FLOW (nur über neue Eingabe)
ROOT -> FLOW (nur über AUF)
Nichts anderes überschreibt. Kein setMode() aus Versehen.
