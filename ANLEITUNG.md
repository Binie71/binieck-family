# Binieck Family – Einrichtung mit Firebase

Gemeinsame Einkaufs- und To-do-Listen für Handy, iPhone und PC.
Die anderen brauchen **kein Konto**: Wer den Gruppen-Code kennt, kann mitmachen.

Einmalig dauert die Einrichtung etwa 20 Minuten. Du brauchst dafür einen **Windows-PC**.

---

## 1. Firebase-Projekt vorbereiten (im Browser)

1. Öffne <https://console.firebase.google.com> und wähle ein Projekt aus oder lege ein neues an (z. B. „meine-listen“). Google Analytics brauchst du nicht.
2. Links **Build → Firestore Database → Datenbank erstellen**
   - Standort: **europe-west3 (Frankfurt)**
   - **Produktionsmodus** wählen (die passenden Regeln kommen in Schritt 5 automatisch mit).
3. Links **Build → Authentication → Jetzt starten**
   - Reiter **Anmeldemethode** → **Anonym** → aktivieren → Speichern.
   - (Das ist die unsichtbare Anmeldung der App – niemand muss etwas eingeben.)

## 2. Web-App anlegen

1. Zahnrad oben links → **Projekteinstellungen** → Reiter **Allgemein**.
2. Unten bei „Meine Apps“ auf das Symbol **</>** (Web) klicken.
3. Name: `Meine Listen` → **App registrieren**. (Den Haken bei „Firebase Hosting“ kannst du setzen, ist aber egal.)
4. Es erscheint ein Code-Block mit `const firebaseConfig = { ... }`. **Diesen Block brauchst du gleich.**

## 3. Dateien anpassen

1. Die Dateien liegen schon in deinem Ordner **Dokumente\Meine-Listen** (sonst: ZIP dorthin entpacken).
2. Öffne `public\firebase-config.js` mit dem Editor (Rechtsklick → Öffnen mit → Editor).
3. Ersetze die Werte zwischen `{` und `}` durch deine Werte aus Schritt 2 und speichere.
4. Öffne `.firebaserc` und ersetze `DEIN-PROJEKT` durch deine **Projekt-ID** (steht in den Projekteinstellungen, z. B. `meine-listen-4f2a1`).

## 4. Werkzeug installieren (einmalig)

1. Installiere **Node.js (LTS)** von <https://nodejs.org> – einfach immer „Weiter“.
2. Öffne den Ordner **Dokumente\Meine-Listen** im Explorer, klicke oben in die Adresszeile, tippe `cmd` und drücke Enter. Es öffnet sich ein schwarzes Fenster in diesem Ordner.
3. Tippe nacheinander (jeweils Enter):

```
npm install -g firebase-tools
firebase login
```

Beim Login öffnet sich der Browser – mit demselben Google-Konto anmelden wie bei Firebase.

## 5. Veröffentlichen

Im selben schwarzen Fenster:

```
firebase deploy
```

Am Ende steht eine Adresse wie **https://meine-listen-4f2a1.web.app** – das ist deine App.

Später nach Änderungen an den Dateien einfach wieder `firebase deploy` eingeben.

## 6. Loslegen

1. Öffne die Adresse auf deinem Handy.
2. Tippe auf **Neue Gruppe erstellen**. Du bekommst einen Code wie `3Y2N-LJP5-ZW49`.
3. Tippe auf **Teilen …** oder **Link kopieren** und schick den Link per WhatsApp an die anderen drei. Wer den Link öffnet, ist sofort in eurer Gruppe.
4. Den Code findest du jederzeit wieder über das Personen-Symbol oben rechts.

## 7. Als App installieren

- **Android (Chrome):** Knopf „App installieren“ in der App – oder Menü ⋮ → „App installieren“ / „Zum Startbildschirm hinzufügen“.
- **iPhone (Safari):** unten auf **Teilen** → **Zum Home-Bildschirm**.
- **PC (Chrome oder Edge):** Installieren-Symbol rechts in der Adresszeile.

---

## Gut zu wissen

- **Kosten:** Der kostenlose Firebase-Tarif (Spark) reicht für eine Familie locker: 50.000 Lesevorgänge und 20.000 Schreibvorgänge pro Tag, 1 GB Speicher. Eine Kreditkarte ist nicht nötig.
- **Fotos** werden verkleinert direkt in der Datenbank gespeichert (Firebase Storage bräuchte den kostenpflichtigen Tarif). Pro Punkt passen etwa 8–10 Fotos.
- **Offline:** Im Laden ohne Netz funktioniert die App weiter. Änderungen werden abgeglichen, sobald wieder Verbindung besteht.
- **Sicherheit:** Der Code ist der Schlüssel. Gib ihn nur an die richtigen Personen. Wer ihn hat, kann die Listen sehen und ändern.
- **Gruppe verlassen** löscht nichts – die Listen bleiben für die anderen erhalten.

---

## Updates

- Jede neue Version hat eine **Versionsnummer** (unten in der Übersicht und im Personen-Menü). Was sich geändert hat, steht in `CHANGELOG.md`.
- Neue Versionen legt Claude direkt in deinen Ordner **Dokumente\Meine-Listen**. Danach im Ordner `cmd` öffnen und `firebase deploy` eingeben – fertig.
- Alle, die die App offen haben, sehen dann „Neue Version verfügbar“ und tippen auf **Jetzt laden**.
- Wenn du selbst etwas änderst: vorher `node bump-version.js` eingeben, dann zählt die Version um eins hoch.
