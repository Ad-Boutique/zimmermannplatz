# STATUS Zimmermannplatz 6

Stand 02.10.2026

## Aktuelle Etappe: Meta-Ad-Konzept

- [x] Methode Creative Strategy, Setup-Fall: Foundation, Personas, Messaging-Matrix
- [x] Sinus-Milieus Österreich (Modell 2022) bewertet, drei Zielgruppen: Eigennutzer, Penthouse, Vorsorge
- [x] Master-Angle M1 bis M6, Storyline in sechs Kapiteln bis April 2028, Saisonkalender
- [x] Angle-Backlog mit 22 Einträgen und Wert, Batch-Kalender bis Gate 2 (Ende April 2027)
- [x] Zwei Lead-Formulare (Unterlagen, Penthouse) mit Texten
- [x] Statics-Entwürfe Batch 1 (sechs Exekutionen) plus Story-Formate und Saison-Beispiele, veröffentlicht als Seite https://claude.ai/artifact/B8L4fVH8YcTzbZtcWumZja
- [x] Doku: `docs/META-AD-KONZEPT.md`, Kundendokument `docs/creative-strategy-zimmermannplatz6.md`
- [x] `.vercelignore`: docs, tools und interne Markdown-Dateien werden nicht mehr ausgeliefert (wirkt nach dem Push)
- [x] Freigabe Daniel, gepusht am 02.10.2026

## Vorherige Etappe: Lagekarte als Kartenfahrt

- [x] Illustrator-Karte in SVG übersetzt (`tools/ai2svg.py`, `assets/img/lage-karte.svg`, 84 KB)
- [x] Alte Radius-Grafik und Kategorienliste ersetzt
- [x] Desktop: angeheftete Kartenfahrt mit Zoom, Radius, Pins 1 bis 6, Legende im Takt, Hinweise A2 und 1. Bezirk
- [x] Hover und Tippen verknüpfen Legende und Pins
- [x] Mobil: Abfolge beim Durchscrollen, Legende unter der Karte, kein seitlicher Überlauf
- [x] Ohne JavaScript und bei reduzierter Bewegung: fertige Karte
- [x] Lokal geprüft: Desktop 1440 x 900, Mobil 375 x 812, keine Konsolenfehler
- [x] Freigabe durch Daniel, gepusht und live geprüft am 02.10.2026 (Commit f8d7bca)

## Erledigt
- **09.12.2026 Wünsche Elisabeth Rohr (live 09.12.):** Ecklokal nicht mehr reserviert (Migration "2026-12-09 Elisabeth Rohr Ecklokal frei", Zähler dann 12 von 15 verfügbar, 1 reserviert, 2 verkauft). Hero-Text mit Umbrüchen nach Elisabeths Vorgabe plus Zeile "1 barrierefrei zugängliches Gewerbeobjekt (Ecklokal)."; auf dem Handy volle Breite für den Hero-Text (style.css).
- **09.12.2026 Verkaufsplan Top 1 (live 09.12.):** Mail Pia 09.12.: Verkaufsplan Index A 03.12.2026 eingebaut (PDF und JPG top-1-geschaeftslokal-2026, alte Plandateien gelöscht). Nutzfläche 170,67 m² exkl. Lichthof (statt ca. 172), Kellerabteil komplett entfernt (wird separat dazugekauft), Raumhöhen laut Plan, Kennzahl und Projekt-Satz auf rund 170 m² und bis zu 4 m. Preis unverändert 884.000 € zzgl. USt.
- **09.12.2026 Ecklokal und neue Visualisierung (live 09.12.):** Quelle Mail Elisabeth Rohr 09.12. (Visualisierung von Katharina Chavanne, Nutzung freigegeben) und Verkaufssujets Elisabeth Rohr. Straßen- und Luftrendering mit "Drogerie" statt "Bakery" (render-strasse-2026b.jpg, render-skyline-2026b.jpg, 1672 px aus den Sujets, Original per WeTransfer noch nicht geholt). Top 1: ca. 172 m², 2 Büros, Keller ca. 8 m², 884.000 € zzgl. USt., Status bleibt reserviert; Grundriss vorläufig als Bild aus dem Sujet ohne PDF (planPdf: false). Preis per Migration "2026-12-09 Elisabeth Rohr Geschaeftslokal" (AENDERUNGEN kann jetzt auch preis). Kennzahl Startseite 125 auf 172 m², ein Satz zum Ecklokal im Projekt-Text (Hero unverändert, Entscheidung Daniel).

- 04.12.2026 LIVE (Freigabe Daniel, Mail Pia 03.12.): Top 7 verkauft, Top 14+15 verfügbar, Top 6 reserviert; Top 4 und Top 5 zusammengelegt zu Top 4+5 (115,33 m², 4 Zimmer, Balkon 10,98, Keller 7,13, 890.000 €, Plan Index A 24.11.); Zahlen auf der Seite 14 Wohneinheiten, 8 Altbau; Gesamt-PDF der Verkaufspläne zeigt noch Top 4 und 5 getrennt
- 25.11.2026 LIVE (Freigabe Daniel): Innenvisualisierungen (Mail Pia 25.11., Stand 23.11.) in assets/img/innen (2000 px und 720 px); Wohnen-Karten mit Top 17 und Top 23, Ausstattung Böden (Top 14) und Bad (Top 23), Bilder im Finder auf Wunsch Daniel wieder entfernt, nur 4 Bilder im Repo
- 25.11.2026 Zähler im Finder zählt nur freie Einheiten als verfügbar, reserviert und verkauft getrennt ("12 von 16 Einheiten verfügbar, 3 reserviert, 1 verkauft"), Wunsch Pia 18.11.
- 18.11.2026 Status laut Mail Pia: Top 1 (Geschäftslokal) reserviert, Top 2 verkauft, Top 7 und Top 14+15 reserviert; eingespielt als einmalige Änderung (AENDERUNGEN in api/_lib/einheiten.js, Tabelle migrationen), weil der Admin-Zugang in Vercel noch fehlt
- 10.11.2026 Anfragen an den Agency Hub mit allen Wohnungsdaten (api/_lib/hub.js), Test-Lead am Hub angenommen; HUB_LEADS_URL seit 10.11. in Vercel aktiv, 13 bisherige Anfragen (Nr. 2 bis 12, 15, 16) nachgesendet, alle ok; Testanfragen Nr. 1, 13, 14 (@example.com) nicht übertragen
- 10.11.2026 Umstellung ohne Justimmo gebaut und getestet; Pflege der Einheiten durch ad.boutique (Pia meldet, wir ändern im Admin): Einheiten-Pflege im Admin, api/units aus eigener Tabelle, Weiterleitung an Justimmo entfernt. Anfrage Nr. 15 (Top 2, 08.11., Meta) wurde von Justimmo abgelehnt (Ein-Wort-Name), liegt in der Datenbank
- 04.11.2026 Herkunft jeder Anfrage (UTM, Klick-Kennung, Verweis) in DB, Admin, CSV; Conversions API nur mit Marketing-Einwilligung, gleiche eventID wie Pixel (wie Am Waldrain). Wartet auf META_CAPI_TOKEN in Vercel. Kontaktanfragen Nr. 6 und 8 vom 15.10. liegen ungelesen in der Datenbank (keine Mail, kein Admin)
- 04.11.2026 Meta-Pixel 2161920534711801 auf allen Seiten, lädt nur nach Einwilligung "Marketing" (type="text/plain" data-consent, kein noscript-Pixel); Lead-Ereignis bei erfolgreicher Finder-Anfrage (nur Top, keine Personendaten); Widerruf ruft fbq consent revoke
- 02.11.2026 Einwilligungs-Banner (assets/js/consent.js, CSS in style.css) auf Projekt, Impressum, Coming soon: Notwendig fix, Statistik und Marketing nur Opt-in, "Nur notwendige" gleichwertig, Widerruf über "Cookie-Einstellungen" im Footer, Auswahl in localStorage z6_consent; Dienste per script type="text/plain" data-consent. Live seit 02.11.2026 (a511598), live geprüft. Derzeit setzt die Website keine Cookies (nur Admin-Login)
- 29.10.2026 Vier Wohnungen (Top 2, 5, 7, 14+15) fielen aus dem Finder: Vertrieb hat in Justimmo Flächen um 0,01 bis 0,02 m² geändert, die exakte Flächenprüfung lehnte ab. Toleranz jetzt 0,1 m², alle 16 wieder live. Top 1 Kaufpreis in Justimmo jetzt 810.000 € (vorher 675.000)
- 15.10.2026 Kontaktformular vorübergehend ausgeblendet (hidden, Markup bleibt), stattdessen Hinweis mit Button zum Wohnungsfinder; Anfragen nur noch über den Finder (direkt zum Objekt in Justimmo)
- 15.10.2026 Testanfragen des Vertriebs (14.10.) kamen nicht in Justimmo: Weiterleitung war noch ausgeschaltet, Mail-Variablen fehlen. Weiterleitung eingeschaltet, 3 gespeicherte Finder-Anfragen nachgesendet (darunter eine echte vom 12.10. zu Top 2); Kontaktformular geht weiterhin nur per Mail (fehlt), nicht nach Justimmo
- 12.10.2026 GO-LIVE auf Anweisung Daniel: zimmermannplatz6.at zeigt die volle Seite (Rewrite auf coming-soon und Redirect der JS-Dateien entfernt), Canonical und og:url auf www.zimmermannplatz6.at, robots.txt, sitemap.xml; Coming soon bleibt unter /coming-soon (noindex). Offen beim Go-live: Datenschutzerklärung (Link "#"), Mail- und Admin-Variablen in Vercel
- 12.10.2026 Lageplan: Pins 1 bis 6 und Legende dauerhaft sichtbar (vorher an Scrollfortschritt gekoppelt, erschienen erst nach 900 bis 1.900 px Scrollen im angehefteten Abschnitt und verzögert); Start-Zoom 1,15 (mobil 1,1), damit alle Pins von Anfang an im Ausschnitt sind; Anheften 1,0 statt 2,4 Bildschirmhöhen
- 12.10.2026 Footer: Adresse unter ZIMM 6 entfernt; "Projektsteuerung" statt "Projektentwicklung" auf Vollsite, Coming soon und Impressum (Kundenwunsch)
- 12.10.2026 Zwei neue Visualisierungen: Luftbild Ecke (Hero, og:image, render-skyline-2026.jpg) und Luftbild von oben (Collage, Ausstattung, render-dach-2026.jpg), Detailausschnitte daraus ersetzen detail-dach und detail-terrasse; Headlines: Wort-Maske mit mehr Luft, nach dem Einblenden ohne Clipping (.is-done), "Was Sie berühren, bleibt." lief aus der zu schmalen Box
- 07.10.2026 Neues Straßen-Rendering (Ecke mit Geschäftslokal, assets/img/render-strasse-2026.jpg) in Collage, Damals/Heute und Coming soon
- 07.10.2026 Go-live-Check (Mail Yana): Texte, Pläne, Justimmo ok; Blocker Datenschutzerklärung, Mail/Admin-Variablen, Zahl "16 Altbau" ungeklärt
- 06.10.2026 Kundenfeedback Finder: keine Freifläche = Feld leer (Tabelle und Detail), "Geschäftslokal" statt "Lokal" (mobil kleiner mit Trennstelle)
- 06.10.2026 Finder zeigt alle Justimmo-Einheiten ausser Mietwohnungen: Bestand und Geschäftslokal zugeordnet, alle 16 live "Verfügbar" mit Preisen aus Justimmo; neue Justimmo-Einheiten erscheinen automatisch (ohne Plan); Datenbank angebunden, Speichertest ok
- 06.10.2026 Anfragen an Justimmo: Code live, Weiterleitung aus (Schalter), Rechte geprüft, Testanfrage Top 19 in Justimmo angelegt (ID 52579477); Befund: Datenbank und Mail in Vercel nicht angebunden, Formulare speichern derzeit nichts
- 05.10.2026 Status "Demnächst" wie bei Am Waldrain: nicht aus Justimmo gelieferte Einheiten (derzeit 9 Bestand und Geschäftslokal) ausgegraut, ohne Preis und Anfrage, stehen am Ende der Liste; Zähler "6 von 16 Einheiten verfügbar, 10 demnächst"; getestet live, simuliert, Ausfall, Mobil; gepusht und live geprüft am 05.10.2026 (Commit 23f4cd9)
- 05.10.2026 Justimmo aktiv: neuer Zugang liefert Top 19 bis 24, `/api/units` live (unsichtbar), Finder lädt Status und Preis daraus, Rückfall auf Listendaten; getestet mit echten, simulierten (reserviert, verkauft) und fehlenden Daten (live seit 05.10.2026)

- 05.10.2026 Textfreigabe des Kunden (Word, rote Änderungen) auf der Homepage umgesetzt: 15 Wohneinheiten und 9 Altbauwohnungen, neue Texte in Projekt, Geschichte, Lage, Wohnen, Laufband, Grafik; Tippfehler behutsam korrigiert, live

- 05.10.2026 Wohnungsfinder mit Verkaufsplänen (Bild, Vollbild, PDF, Gesamt-PDF) und Kaufpreisen wie bei Am Waldrain; alle Flächen und Preise neu aus Preisliste 30.09.2026 und Verkaufsplänen 01.10.2026, Top 12 entfällt, Geschäftslokal Top 1 neu; Sicherheitscheck `tools/check-units.py` (287 Prüfungen, 0 Fehler) und Browser-Check (240 Prüfungen, 0 Fehler); Ad-Texte, Figma und Konzeptseite angepasst, live geprüft (128 Live-Prüfungen ohne Fehler)

- 04.10.2026 "Made by Ad Boutique" im Footer, Abschnitt "Website und Marketing" im Impressum mit Links und JSON-LD, Impressum indexierbar, live geprüft

- 02.10.2026 Qualitätscheck Karte: Ursache für die doppelte Karte war die Reihenfolge der angehefteten Sektionen (Karte startete um die Länge des Damals-Heute-Pins zu früh), behoben; zusätzlich feine Linien als Haarlinie, live geprüft in 1612 x 1151

- 02.10.2026 Kundenfeedback: Hero "Historische Substanz. Moderne Architektur.", KPI "2-4", Damals/Heute länger historisch (Desktop angeheftet), Geschichts-Headline mit Wort-Reveal, live

- 02.10.2026 Lagekarte aus der neuen Illustrator-Datei (größere Zeichenfläche, Hinweise außerhalb des Radius, rundum ohne Verlauf), live geprüft

- 02.10.2026 Karten-Feedback: Verlauf links entfernt, Hinweise aus dem Radius in die Ecken, Pfeil parallel zur Alser Straße, Pin 6 Viktor Frankl Museum, nach Freigabe live geprüft
- 02.10.2026 Figma-Datei mit allen Anzeigen und Texten: https://www.figma.com/design/ya9oWiNi55qLiPHUJc1Min/Zimmermannplatz, Texte zusätzlich in `docs/ANZEIGENTEXTE.txt`

- 02.10.2026 Meta-Ad-Konzept, gepusht (docs per .vercelignore nicht öffentlich, live geprüft: 404)

- 02.10.2026 Lagekarte als Kartenfahrt, live auf zimmermannplatz.ad.boutique

- 30.09.2026 Zahlen vereinheitlicht nach Kundenvorgabe (21 Wohneinheiten, 15 Bestand, 6 Dachgeschoss davon 2 Penthäuser, 1 Geschäftslokal, 2 bis 4 Zimmer, 50 bis 160 m²)
- 29.09.2026 ZIMM6 als Projektentwicklung mit Logo, eigenes Impressum, Kontaktformular, Faktenabgleich
- 24.09.2026 Domain-Routing: zimmermannplatz6.at zeigt nur Coming Soon, Vollsite auf zimmermannplatz.ad.boutique
- 22.09.2026 Wohnungsfinder mit Topographie-Daten, Anfrage-Backend mit Admin und CSV

## Offen beim Owner

- Coming-soon-Seite: noch 21 Wohneinheiten und 15 Altbauwohnungen; an die neuen Zahlen anpassen? Kennzahl Wohnen "9 Bestand": war "Generalrenovierung" als Beschriftung gemeint?

- Vercel: Mail-Variablen (GMAIL_USER, GMAIL_APP_PASSWORD, NOTIFY_TO) und Admin-Zugang (ADMIN_USER, ADMIN_PASSWORD, SESSION_SECRET) setzen; danach Testeintrag 1 im Admin löschen
- Justimmo: Testanfrage 52579477 (Top 19, "Test Schnittstelle") löschen lassen; Türnummern pflegen lassen; alten Zugang api-128974 deaktivieren lassen
- Freigabe: Weiterleitung der Anfragen an Justimmo einschalten (WEITERLEITEN_AKTIV); Zimmerzahl Top 14+15 klären (Justimmo 3, Preisliste 4)

- Meta: Werbebudget bestätigen (Empfehlung 1.000 € pro Monat zusätzlich zum Honorar, Angebot nennt ab 500 €), Werbekonto mit Seite und Instagram durch ZIMM 6, HWB und fGEE, Kaufrahmen-Spannen für das Formular, Vertriebsinterview mit drei Fragen

- Impressum: Geschäftsführung, Unternehmensgegenstand, E-Mail ZIMM6, Gewerbe und Behörde, Medieninhaber
- Datenschutzerklärung
- Offizielle Negativ- und Vektorversion des ZIMM6-Logos
- Lizenz ITC Avant Garde Gothic Pro für das Web
- Umgebungsvariablen für das Backend in Vercel prüfen (Datenbank, Mail)

## Später

- Meta-Leads per Webhook in den Anfragen-Admin (Quelle "meta"), Status-Rückspielung an Meta

- Animierte Wege vom Z6 zu jedem Pin mit Gehminuten
- Umschalter zu Fuß, Rad, Öffis
- Wien-Karte mit Innenstadt, A2 und Flughafen
- Foto je Ort beim Hover
- Englische Version (KV beim Kunden)

## Lehren

- Vor jedem Push am Finder `python3 tools/check-units.py` laufen lassen; Quellen liegen in `docs/quellen` und `assets/plaene`

- Mehrere angeheftete Sektionen: die weiter oben liegende braucht die höhere `refreshPriority` (Damals/Heute 2, Karte 1), sonst rechnet die untere ihren Start ohne den Pin-Abstand der oberen und hängt mitten in der Zeitleiste; die Karte erschien dadurch doppelt (02.10.2026)
- Feine 1-pt-Linien in verkleinerten SVG-Karten als Haarlinie zeichnen (`vector-effect: non-scaling-stroke`)

- Vercel wendet Rewrites erst an, wenn kein statisches File passt; deshalb keine `index.html`
- Äußere Raster mit `minmax(0, 1fr)`, sonst Überlauf mobil
- Im Vorschau-Panel im Hintergrund pausiert der Animationstakt; Scroll-Animationen dort per `ScrollTrigger.update()` und gesetztem Fortschritt prüfen
- Legende an das `onUpdate` der Zeitleiste hängen, nicht an den Scroll, sonst hinkt sie beim Scrub hinterher
