# Seetal-Print – Webseite

Neue Webseite von [Seetal-Print](https://www.seetal-print.ch), Druckerei & Werbetechnik im Luzerner Seetal.
Statische Webseite (HTML, CSS, JavaScript) – läuft auf jedem Webhosting, ohne Datenbank und ohne Baukasten.

## Ordner

| Ordner | Inhalt |
|---|---|
| `website/` | **Die fertige Webseite.** Diesen Ordner komplett auf den Webserver hochladen. |
| `website/assets/` | Design (CSS), Skripte, Schrift, Bilder, Videos, Icons |
| `quelle/` | Texte (`inhalte.mjs`, `unterseiten.mjs`), Seitenvorlagen (`build.mjs`), eigene Grafiken (`grafiken.mjs`), Rechtstexte (`recht/`) |

## Ansehen auf dem eigenen Computer

```powershell
python -m http.server 8417 --directory website
```

Danach im Browser `http://localhost:8417` öffnen.

## Texte ändern

1. Text in `quelle/inhalte.mjs` oder `quelle/unterseiten.mjs` anpassen (z. B. FAQ, Staffelpreise, Bilder pro Produkt).
2. Seiten neu erzeugen:

```powershell
node quelle/build.mjs
```

3. Optional prüfen, ob alle Bilder und Links vorhanden sind:

```powershell
node quelle/pruefen.mjs
```

## Vor dem Livegang erledigen

- **Kontaktformular aktivieren:** Anfragen werden über den Dienst [Web3Forms](https://web3forms.com) direkt per E-Mail zugestellt (kostenlos bis 250 Anfragen pro Monat). Dafür auf web3forms.com mit der Adresse `info@seetal-print.ch` einen «Access Key» erstellen – er kommt per E-Mail. Den Schlüssel in `quelle/inhalte.mjs` bei `formular.key` eintragen und die Seiten neu erzeugen. Der Schlüssel ist öffentlich und kein Passwort. Solange er fehlt, öffnet «Anfrage senden» das E-Mail-Programm mit der fertigen Anfrage.
- **Hosting (Vercel):** Die Seite läuft auf Vercel. `vercel.json` sagt Vercel, dass die fertige Seite im Ordner `website/` liegt; jeder Push auf `main` veröffentlicht automatisch. Die eigene Domain `seetal-print.ch` wird in Vercel unter «Domains» verbunden (DNS-Einträge beim Domain-Anbieter anpassen). Wird das Hosting gewechselt, den Anbieter in `quelle/inhalte.mjs` bei `hosting` anpassen – er steht in der Datenschutzerklärung. Vercel Web Analytics bitte nur aktivieren, wenn die Datenschutzerklärung entsprechend ergänzt wird.
- **Datenschutzerklärung prüfen lassen:** Der Text in `quelle/recht/datenschutz.html` ist auf die neue Seite zugeschnitten (keine Cookies, kein Tracking, lokale Schriften, Formular über Web3Forms), ersetzt aber keine Rechtsberatung. Die Aufbewahrungsfrist für Anfragen (zwei Jahre) bitte bestätigen oder anpassen.
- **Alte Adressen:** Alle 15 Produkt-Unterseiten (z. B. `/textildruck/t-shirt-druck`) existieren unter derselben Adresse wie auf der alten Seite. Google-Links bleiben gültig.
- **Referenzen:** Es werden bewusst keine Sterne angezeigt. Sobald echte Google-Bewertungen vorhanden sind, können diese verlinkt werden.

## Gestaltung

- **Farben:** Tiefsee `#0f2a30`, Seetal-Grün `#3aa624` (aus dem Logo), Seeblau `#1c8db0`, Magenta `#d6336c`, Signalgelb `#f5c518`, Papier `#f3f5f1`. Jede Produktgruppe hat ihre Druckfarbe: Textildruck Magenta, Beschriftungen Seeblau, Banner Gelb, Aufkleber Grün.
- **Schrift:** Archivo (variabel, lokal eingebunden).
- **Bilder:** Ausschliesslich echte Kundenarbeiten und Werkstattfotos der alten Seite, einheitlich entwickelt (sanfter Weissabgleich, gleiche Helligkeit, kühle Schatten im Blaugrün der Seite). Kundenlogos einfarbig in Papierweiss. Neu erstellt wurden die Vektor-Skizzen der Druckverfahren, die Icons, das Rasterdruck-Bild vom Seetal, das Social-Media-Vorschaubild und die Favicon-Grössen.
- **Bewegung:** Weiches Scrollen, Parallaxe, «Druckkopf»-Einblendung der Bilder. Wer im Betriebssystem «Bewegung reduzieren» eingestellt hat, sieht eine ruhige Version.
