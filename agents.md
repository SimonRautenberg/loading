### Technologien
In diesem Projekt werden HTML, CSS und JavaScript verwendet.

### Grundsätzliches
Schreibe nur Code der von Menschen gelesen werden kann. Halte den Quelltext einfach und simpel. Arbeite nach Clean Code Prinzipien. Kommentiere den Quelltext, wenn nicht alles offensichtlich ist.

## Aufgaben:

# Erweitere die index.html
füge der index.html einen großen, runden, schwarzen Button mit weißer außenlinie hinzu. Dieser Button soll nach 20 Sekunden sichtbar werden und die ladeanimation aus dem CSS verdecken. der Button soll auf die seite guessingGame.html verlinken und die aufschrift "Initiate Hacking" haben. (keine angst, es geht um ein spiel.)

# Einrichten von guessingGame
Du sollst ein kleines Passwort-Ratespiel kreieren. Die dateien welche mit guessingGame anfangen gehören zusammen. In der guessingGame.js soll es eine variable namen "secret" geben, dort soll im Quelltext das zu erratende Wort eingegeben werden. Belege die variable zum test mit dem string "Passwort". Splitte die variable secret in ihre einzelnen chars auf und erzeuge in der html datei dynamisch eine anzahl von feldern in der anzahl der chars. fülle diese felder mit einem sternchen (*). unter den geheimen feldern soll eine eingabezeile in der der Benutzer ein Wort zum raten eingeben kann. darunter kommt ein submit button. sobald auf submit geklickt wird, wird das eingegebene wort in seine chars aufgespalten und mit den chars der variable secret verglichen. bei übereinstimmung wird das * in dem entsprechenden feld durch den richtigen buchstaben ersetzt.
sobald alle buchstaben richtig sind soll ein button mit der Aufschrift "Hacking Succesful" erscheinen, der den Bildschirm bedeckt. wenn dieser button geklickt wird, soll auf die secret.html verlinkt werden. Style alles in dunklen farben.

# secret.html
fülle die seite mit dem text "Hacking tutorial erfolgreich abgeschlossen"