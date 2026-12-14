LAGERPRO – ERSTE PROTOTYP-VERSION

Enthalten:
- Dunkles iPhone-freundliches Layout
- Auswahl des Ausbildungsjahres
- Übersicht der 12 Lernfelder
- Profil mit Jahrgangswechsel
- Lokale Speicherung im Browser (localStorage)
- Grundgerüst für Offline-Caching (Service Worker)
- Start-Dashboard und Klausurübersicht

WICHTIG:
Dies ist ein erster funktionsfähiger App-Rahmen, noch keine vollständige Lern-App.
Die fachlichen Lerninhalte, Quizfragen, Zeitklausuren, Auswertungen, XP-/Levelregeln,
Maskottchen-Grafiken und Podcast-Dateien müssen in weiteren Schritten ergänzt und geprüft werden.

INSTALLATION / OFFLINE:
Eine PWA benötigt eine HTTPS-Adresse (oder localhost), damit der Service Worker funktioniert.
Die Dateien auf einen HTTPS-Webhost legen. Danach auf dem iPhone in Safari öffnen:
Teilen > Zum Home-Bildschirm.
Einmal online laden; danach kann die App-Oberfläche offline starten.
Lernfortschritt wird lokal auf diesem Gerät gespeichert. Browserdaten nicht löschen,
wenn der lokale Fortschritt erhalten bleiben soll.
