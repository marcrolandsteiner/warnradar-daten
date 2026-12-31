/* =====================================================================
   VORFALL-LISTE – die einzige Datei, die du für neue Fälle anpassen musst
   ---------------------------------------------------------------------
   Neuen Fall erfassen: einen Block { ... }, kopieren, oben einfügen, anpassen.
   Danach "stand" aktualisieren und nur diese Datei neu hochladen.

   kurz    optional: kurzer Name für die Namenswand
   kat     Lebensbereich für den Firmen-Check: einkauf, reise, geld, gesund, alltag, digital
   land    "CH" oder "INT"
   datum   JJJJ-MM-TT (wann bekannt geworden)
   status  "bestaetigt"  Firma hat Datenabfluss bestätigt
           "moeglich"    Firma hält Abfluss für möglich / prüft noch
           "gemeldet"    in Medien/Verzeichnis gemeldet, Details offen
           "keine"       Angriff ja, aber kein Abfluss von Kundendaten bekannt
   daten   steuert Farbe und Empfehlungen automatisch. Erlaubt:
           email, kontakt, geburt, bestellung, reise,
           iban, karte, ausweis, gesundheit, passwort, dokumente
   vorher  true = Angriff vor November, aber weiterhin wichtig
   ===================================================================== */
window.CYBER = {
  stand: "2026-12-30",
  faelle: [

  /* ---------------- Schweiz ---------------- */
  { name:"Mieterinnen- und Mieterverband Deutschschweiz", kat:"alltag", kurz:"Mieterverband", alias:["Mieterverband","MV"], land:"CH", datum:"2026-12-30", status:"bestaetigt",
    was:"Name, Adresse, E-Mail, Telefon, Mitgliedernummer und IBAN (seit 2023) von Mitgliedern und Spendenden", nicht:"Passwörter, Karten",
    anzahl:"nicht bekannt", daten:["kontakt","iban"], quelle:"pokipsie.ch", url:"https://www.pokipsie.ch/news/hackerangriffe-schweiz-betroffene-firmen/" },
  { name:"Magic Pass", kat:"reise", alias:["Skipass","Bergbahnen"], land:"CH", datum:"2026-12-30", status:"moeglich",
    was:"Je nach Konto Name, E-Mail, Telefon, Liefer- und Rechnungsadresse", nicht:"Passwörter, Zahlungsdaten, Geburtsdaten, Abo-Nummern und QR-Codes",
    anzahl:"nicht bekannt", daten:["kontakt"], quelle:"cash.ch", url:"https://www.cash.ch/news/magic-pass-von-cyberangriff-betroffen-995606" },
  { name:"Mobiliar", kat:"geld", alias:["Die Mobiliar","Versicherung","Meine Mobiliar"], land:"CH", datum:"2026-12-11", status:"bestaetigt",
    was:"Name, Kundennummer, E-Mail, in einigen Fällen auch Vertrags- und Schadendokumente", nicht:"Passwörter",
    anzahl:"knapp 700'000", hinweis:"Am 30.12. stark nach oben korrigiert. Zuerst war von gut 10'000 die Rede.",
    daten:["email","dokumente"], quelle:"Luzerner Zeitung", url:"https://www.luzernerzeitung.ch/wirtschaft/mobiliar-cyberangriff-betrifft-700000-kundinnen-und-kunden-ld.4291378" },
  { name:"Landi", kat:"einkauf", alias:["landi.ch","Landi Schweiz"], land:"CH", datum:"2026-12-29", status:"bestaetigt",
    was:"E-Mail-Adressen von Kundinnen und Kunden des Webshops", nicht:"Passwörter, Zahlungsdaten",
    anzahl:"nicht bekannt", daten:["email"], quelle:"nau.ch", url:"https://www.nau.ch/news/wirtschaft/nach-cyberattacke-auf-landi-unbefugte-greifen-auf-daten-zu-67219922" },
  { name:"Stiftung für Konsumentenschutz", kat:"alltag", kurz:"Konsumentenschutz", alias:["Konsumentenschutz","SKS"], land:"CH", datum:"2026-12-29", datumText:"Ende Dezember", status:"gemeldet",
    was:"Daten von Newsletter-Abonnenten", anzahl:"nicht bekannt", daten:["email"],
    quelle:"20 Minuten (Ticker)", url:"https://www.20min.ch/story/cyberangriffe-weltweit-schweiz-unternehmen-datenklau-liveticker-103663215" },
  { name:"Datasport", kat:"reise", alias:["Engadin Skimarathon","Laufsport","Volkslauf","Sportanmeldung"], land:"CH", datum:"2026-12-28", status:"bestaetigt",
    was:"Name, Adresse, Geburtsdatum, Telefon, E-Mail, teilweise IBAN", nicht:"Karten- und Login-Daten",
    anzahl:"rund 100'000 Anmeldungen, dazu über 1 Million Sportler-Profile", hinweis:"Betrifft auch Anmeldungen für Anlässe, die über Datasport laufen, z. B. den Engadin Skimarathon.",
    daten:["kontakt","geburt","iban"], quelle:"Blick", url:"https://www.blick.ch/schweiz/hacker-angriffe-grosse-uebersicht-fuer-die-schweiz/nw1g1c7" },
  { name:"Le Temps", kat:"digital", alias:["Zeitung"], land:"CH", datum:"2026-12-27", status:"bestaetigt",
    was:"Name, Vorname, E-Mail", anzahl:"nicht bekannt", daten:["email"], quelle:"watson", url:"https://www.watson.ch/wirtschaft/schweiz/984206371-cyberangriffe-auf-die-schweiz-digitec-galaxus-bestaetigt-datendiebstahl" },
  { name:"RailAway (SBB)", kat:"reise", kurz:"SBB RailAway", alias:["SBB","Railaway","Kombi-Angebote"], land:"CH", datum:"2026-12-24", status:"bestaetigt",
    was:"Name, Postadresse, E-Mail, Geburtsdatum aus dem RailAway-Onlineshop", nicht:"Passwörter, Zahlungsdaten, Telefonnummern; SBB Mobile ist nicht betroffen",
    anzahl:"rund 31'000", daten:["kontakt","geburt"], quelle:"imticker.ch", url:"https://imticker.ch/railaway-daten-von-31000-kunden-betroffen/" },
  { name:"McDrogerie.ch und Benu.ch", kat:"gesund", kurz:"McDrogerie, Benu", alias:["McDrogerie","Benu","Apotheke","Drogerie"], land:"CH", datum:"2026-12-24", status:"bestaetigt",
    was:"Kontakt- und Bestelldaten", nicht:"Kreditkarten", anzahl:"nicht bekannt", daten:["kontakt","bestellung"], quelle:"pokipsie.ch", url:"https://www.pokipsie.ch/news/hackerangriffe-schweiz-betroffene-firmen/" },
  { name:"Interdiscount", kat:"einkauf", alias:["Coop"], land:"CH", datum:"2026-12-23", status:"bestaetigt",
    was:"Name, Lieferadresse, Telefon, E-Mail, bestellte Artikel, gewählte Zahlungsart", nicht:"Passwörter, Karten- und Kontonummern",
    anzahl:"nicht bekannt", hinweis:"Interdiscount gehört zur Coop-Gruppe. Gemeldet ist nur Interdiscount.",
    daten:["kontakt","bestellung"], quelle:"watson", url:"https://www.watson.ch/wirtschaft/schweiz/984206371-cyberangriffe-auf-die-schweiz-digitec-galaxus-bestaetigt-datendiebstahl" },
  { name:"Visilab, McOptic, Linsenmax", kat:"gesund", kurz:"Visilab, McOptic", alias:["Visilab","McOptic","Linsenmax","Optiker","Kontaktlinsen"], land:"CH", datum:"2026-12-23", status:"moeglich",
    was:"Wahrscheinlich Termine und Kontaktlinsen-Abos, eventuell Gesundheitsdaten wie Sehstärken", nicht:"Vollständige Zahlungsdaten; Passwörter wurden vorsorglich zurückgesetzt",
    anzahl:"nicht bekannt", daten:["kontakt","gesundheit"], quelle:"watson", url:"https://www.watson.ch/wirtschaft/schweiz/984206371-cyberangriffe-auf-die-schweiz-digitec-galaxus-bestaetigt-datendiebstahl" },
  { name:"Ikea Schweiz", kat:"einkauf", kurz:"Ikea", alias:["Ikea","Yotpo"], land:"CH", datum:"2026-12-22", status:"bestaetigt",
    was:"Vorname oder Spitzname, E-Mail und Bestellangaben aus Produktbewertungen", nicht:"Passwörter, Zahlungsdaten",
    anzahl:"rund 723'000", hinweis:"Das Leck war beim Bewertungsdienst Yotpo.", daten:["email","bestellung"], quelle:"derimeter.de", url:"https://www.derimeter.de/cyberangriffe/cyberangriffe-schweiz-dezember-2026" },
  { name:"Vaudoise Versicherungen", kat:"geld", kurz:"Vaudoise", alias:["Vaudoise","Versicherung"], land:"CH", datum:"2026-12-22", status:"bestaetigt",
    was:"Vor allem Kontaktdaten, dazu Geburtsdatum, Policennummer und teils Angaben aus Schadenmeldungen", nicht:"Passwörter",
    anzahl:"nicht bekannt, wird untersucht", daten:["kontakt","geburt","dokumente"], quelle:"derimeter.de", url:"https://www.derimeter.de/cyberangriffe/cyberangriffe-schweiz-dezember-2026" },
  { name:"Universität Basel", kat:"alltag", alias:["Uni Basel"], land:"CH", datum:"2026-12-19", status:"bestaetigt",
    was:"Einträge aus einem Portal, darunter private Telefonnummern und E-Mail-Adressen", anzahl:"54'000 Datensätze", daten:["kontakt"], quelle:"watson", url:"https://www.watson.ch/wirtschaft/schweiz/984206371-cyberangriffe-auf-die-schweiz-digitec-galaxus-bestaetigt-datendiebstahl" },
  { name:"Rolex", kat:"einkauf", alias:[], land:"CH", datum:"2026-12-19", status:"bestaetigt",
    was:"Name und E-Mail", nicht:"Passwörter, Zahlungsdaten", anzahl:"nicht bekannt", daten:["email"], quelle:"watson", url:"https://www.watson.ch/wirtschaft/schweiz/984206371-cyberangriffe-auf-die-schweiz-digitec-galaxus-bestaetigt-datendiebstahl" },
  { name:"Digitec Galaxus (Geräteversicherung)", kat:"einkauf", alias:["Digitec","Galaxus","Bolttech"], land:"CH", datum:"2026-12-18", status:"bestaetigt",
    was:"Name, Adresse, E-Mail, Telefon, Geburtstag, teilweise IBAN, Schadenfälle aus Geräteversicherungen", anzahl:"rund 36'000 Datensätze (Angabe der Hacker)",
    hinweis:"Das Leck war bei einem früheren Partner, nicht bei Galaxus selbst. Laut Galaxus wohl ältere Daten.", daten:["kontakt","geburt","iban"], quelle:"watson", url:"https://www.watson.ch/wirtschaft/schweiz/984206371-cyberangriffe-auf-die-schweiz-digitec-galaxus-bestaetigt-datendiebstahl" },
  { name:"Transa", kat:"einkauf", alias:["Outdoor"], land:"CH", datum:"2026-12-18", status:"moeglich",
    was:"Name, Adresse, E-Mail, Telefon, Geburtsdatum, Bestellungen und Codes einzelner Geschenkkarten", nicht:"Passwörter, Kreditkarten",
    anzahl:"nicht bekannt", hinweis:"Geschenkkarte vorhanden? Restguthaben prüfen.", daten:["kontakt","geburt","bestellung"], quelle:"Luzerner Zeitung", url:"https://www.luzernerzeitung.ch/schweiz/cyberattacke-bei-transa-verdacht-auf-datenabfluss-bei-kunden-ld.4287864" },
  { name:"Lausanner Verkehrsbetriebe (tl)", kat:"reise", kurz:"tl Lausanne", alias:["tl","Transports publics lausannois","Lausanne"], land:"CH", datum:"2026-12-18", status:"bestaetigt",
    was:"Personalien, Abo-Angaben, Adresse, E-Mail, Telefon", nicht:"Bankdaten, Passwörter", anzahl:"nicht bekannt", daten:["kontakt"], quelle:"derimeter.de", url:"https://www.derimeter.de/cyberangriffe/cyberangriffe-schweiz-dezember-2026" },
  { name:"Aleno (Tischreservationen)", kat:"reise", alias:["Aleno","Restaurant","Reservation"], land:"CH", datum:"2026-12-17", status:"bestaetigt",
    was:"Kontaktdaten und Restaurant-Reservationen", nicht:"Kreditkarten", anzahl:"rund 18'700 Gäste", hinweis:"Viele Schweizer Restaurants nutzen Aleno. Du kannst also betroffen sein, ohne den Namen zu kennen.",
    daten:["kontakt","reise"], quelle:"pokipsie.ch", url:"https://www.pokipsie.ch/news/hackerangriffe-schweiz-betroffene-firmen/" },
  { name:"SIG – Services Industriels de Genève", kat:"alltag", kurz:"SIG Genf", alias:["SIG","Genf","Strom"], land:"CH", datum:"2026-12-16", status:"gemeldet",
    was:"Kundendaten, Details nicht genannt", anzahl:"nicht bekannt", daten:["kontakt"], quelle:"cyberattacktracker.com", url:"https://cyberattacktracker.com/cyberattacks/2026-12/" },
  { name:"Axpo", kat:"alltag", alias:["Strom"], land:"CH", datum:"2026-12-16", status:"bestaetigt",
    was:"Kundendaten in Polen und Daten von Mitarbeitenden, z. B. Name und E-Mail", anzahl:"nicht bekannt", hinweis:"Von Kundschaft in der Schweiz ist nichts gemeldet.",
    daten:["email"], quelle:"watson", url:"https://www.watson.ch/wirtschaft/schweiz/984206371-cyberangriffe-auf-die-schweiz-digitec-galaxus-bestaetigt-datendiebstahl" },
  { name:"Feldschlösschen", kat:"einkauf", alias:["Bier","FS.Cockpit"], land:"CH", datum:"2026-12-14", status:"bestaetigt",
    was:"E-Mail, Kundennummern und Reklamationen aus dem Bestellportal für Betriebe", anzahl:"4'850 Geschäftskunden", hinweis:"Privatpersonen sind nicht betroffen.",
    daten:["email"], quelle:"watson", url:"https://www.watson.ch/digital/datenschutz/793682601-feldschloesschen-swica-und-deloitte-wurden-gehackt" },
  { name:"Nestlé", kat:"einkauf", alias:["Nestle"], land:"CH", datum:"2026-12-12", status:"bestaetigt",
    was:"Vor allem Firmen- und Mitarbeiterdaten, teils Daten von Konsumenten und Geschäftspartnern", anzahl:"nicht bekannt", daten:["kontakt"], quelle:"pokipsie.ch", url:"https://www.pokipsie.ch/news/hackerangriffe-schweiz-betroffene-firmen/" },
  { name:"Rhätische Bahn", kat:"reise", alias:["RhB","Bernina Express","Glacier Express","Bahn"], land:"CH", datum:"2026-12-10", status:"moeglich",
    was:"Wahrscheinlich Kontaktdaten, Geburtsdaten und Bestellungen aus der Buchungsplattform", anzahl:"rund 22'000 informiert", daten:["kontakt","geburt","bestellung"], quelle:"pokipsie.ch", url:"https://www.pokipsie.ch/news/hackerangriffe-schweiz-betroffene-firmen/" },
  { name:"Läderach", kat:"einkauf", alias:["Laederach","Schokolade","House of Läderach"], land:"CH", datum:"2026-12-10", status:"bestaetigt",
    was:"Kontakt- und Bestelldaten", nicht:"Kreditkartendetails", anzahl:"rund 32'000 Private und 4'500 Geschäftskunden", daten:["kontakt","bestellung"], quelle:"swisscybersecurity.net", url:"https://www.swisscybersecurity.net/news/2026-12-11/chocolatier-laederach-meldet-abfluss-von-kundendaten" },
  { name:"Planzer (Paketdienst)", kat:"alltag", alias:["Planzer","Digitec","Galaxus","Paket","Quickpac"], land:"CH", datum:"2026-11-25", status:"bestaetigt",
    was:"Name, Adresse und Kontaktdaten aus Paketsendungen mehrerer Jahre, auch von Digitec-Galaxus-Lieferungen", anzahl:"nicht bekannt",
    hinweis:"Rechne mit gefälschten Paket-Nachrichten.", daten:["kontakt","bestellung"], quelle:"persoenlich.com", url:"https://www.persoenlich.com/digital/datenleck-bei-planzer-trifft-galaxus" },
  { name:"Reka", kat:"reise", alias:["Reka-Ferien","Reisekasse","Feriendorf"], land:"CH", datum:"2026-11-16", status:"bestaetigt",
    was:"Persönliche Angaben und Reisedaten von Ferienbuchungen", nicht:"Reka-Geld", anzahl:"rund 8'200", hinweis:"Betrüger schreiben bereits per WhatsApp, SMS und E-Mail und nennen echte Buchungsdaten.",
    daten:["kontakt","reise"], quelle:"inside-it.ch", url:"https://www.inside-it.ch/reka-erleidet-hackerangriff-20261117" },

  /* Vor November, aber weiterhin wichtig */
  { name:"PK Softech (Pensionskassen, u. a. Publica)", kat:"geld", kurz:"Publica, Pensionskassen", alias:["Publica","Pensionskasse","BVG","PK Softech","Stiftung FAR","Pensionskasse Stadt Zürich"], land:"CH", datum:"2026-09-30", datumText:"Ende September", vorher:true, status:"bestaetigt",
    was:"Daten von Versicherten und Pensionierten mehrerer Pensionskassen", anzahl:"Publica rund 110'000, weitere Kassen offen", hinweis:"Frag bei deiner Pensionskasse nach, ob du betroffen bist. Keine Anlageberatung am Telefon annehmen.",
    daten:["kontakt","dokumente"], quelle:"pokipsie.ch", url:"https://www.pokipsie.ch/news/hackerangriffe-schweiz-betroffene-firmen/" },
  { name:"Ricardo", kat:"einkauf", alias:["ricardo.ch"], land:"CH", datum:"2026-10-09", vorher:true, status:"bestaetigt",
    was:"Name, Postadresse, Telefonnummer", anzahl:"rund 890'000 Konten", daten:["kontakt"], quelle:"pokipsie.ch", url:"https://www.pokipsie.ch/news/hackerangriffe-schweiz-betroffene-firmen/" },

  /* Angegriffen, aber kein Abfluss von Kundendaten bekannt */
  { name:"Stadt Lausanne", kat:"alltag", alias:["Lausanne"], land:"CH", datum:"2026-12-28", status:"keine", was:"Angriff bestätigt. Ob Daten abgeflossen sind, wird noch geprüft.", daten:[], quelle:"derimeter.de", url:"https://www.derimeter.de/cyberangriffe/cyberangriffe-schweiz-dezember-2026" },
  { name:"Swica", kat:"gesund", alias:["Krankenkasse"], land:"CH", datum:"2026-12-14", status:"keine", was:"Zugriff auf interne Informationen über einen externen Dienstleister. Daten von Versicherten sind laut Swica nicht betroffen.", daten:[], quelle:"watson", url:"https://www.watson.ch/digital/datenschutz/793682601-feldschloesschen-swica-und-deloitte-wurden-gehackt" },
  { name:"Titlisbahnen", kat:"reise", alias:["Titlis","Engelberg"], land:"CH", datum:"2026-12-16", status:"keine", was:"Angriff bestätigt, der Online-Verkauf war nicht erreichbar. Ob Daten betroffen sind, ist unklar.", daten:[], quelle:"derimeter.de", url:"https://www.derimeter.de/cyberangriffe/cyberangriffe-schweiz-dezember-2026" },
  { name:"Bedag Informatik (Kanton Bern)", kat:"alltag", alias:["Bedag","Kanton Bern"], land:"CH", datum:"2026-12-11", status:"keine", was:"Angriff auf den IT-Dienstleister des Kantons Bern. Kein gesicherter Zugriff auf Personendaten.", daten:[], quelle:"derimeter.de", url:"https://www.derimeter.de/cyberangriffe/cyberangriffe-schweiz-dezember-2026" },
  { name:"Abacus", kat:"digital", alias:["Buchhaltung","Lohn"], land:"CH", datum:"2026-12-09", status:"keine", was:"Angriff bestätigt, Server vom Netz genommen. Die ERP-Software ist laut Firma nicht betroffen. Ein Abfluss von Kundendaten ist nicht bekannt.", daten:[], quelle:"watson", url:"https://www.watson.ch/wirtschaft/schweiz/984206371-cyberangriffe-auf-die-schweiz-digitec-galaxus-bestaetigt-datendiebstahl" },
  { name:"Galliker Transport", kat:"alltag", alias:["Galliker"], land:"CH", datum:"2026-12-01", status:"keine", was:"Angriff bestätigt. Laut Firma kein Hinweis auf Datenabfluss.", daten:[], quelle:"derimeter.de", url:"https://www.derimeter.de/cyberangriffe/cyberangriffe-schweiz-dezember-2026" },
  { name:"Viseca", kat:"geld", alias:["Kreditkarte","One App"], land:"CH", datum:"2026-12-30", datumText:"Ende Dezember", status:"keine", was:"Online-Dienst «One» nur vorsorglich abgeschaltet. Laut Viseca gab es keinen Sicherheitsvorfall.", daten:[], quelle:"Blick", url:"https://www.blick.ch/schweiz/hacker-angriffe-grosse-uebersicht-fuer-die-schweiz/nw1g1c7" },

  /* ---------------- International ---------------- */
  { name:"Zoho", kat:"digital", alias:[], land:"INT", datum:"2026-12-30", status:"bestaetigt", was:"Kundenangaben aus einem internen System", nicht:"Login-Daten und Inhalte der Zoho-Programme", anzahl:"nicht bekannt", hinweis:"Zoho warnt vor falschen Zahlungsaufforderungen in seinem Namen.", daten:["kontakt"], quelle:"CyberInsider", url:"https://cyberinsider.com/zoho-data-breach-exposes-customer-records/" },
  { name:"Bitcoin.Tax", kat:"geld", alias:["Krypto"], land:"INT", datum:"2026-12-29", status:"bestaetigt", was:"Die Firma behandelt die ganze Kundendatenbank als gestohlen", anzahl:"nicht bekannt", hinweis:"API-Schlüssel der Krypto-Börsen widerrufen und die Zwei-Faktor-Anmeldung neu einrichten.", daten:["kontakt","passwort"], quelle:"crypto.news", url:"https://crypto.news/bitcoin-tax-data-breach-customer-records/" },
  { name:"Monoprix", kat:"einkauf", alias:[], land:"INT", datum:"2026-12-29", status:"gemeldet", was:"Daten von Treuekarten-Kunden (Frankreich)", anzahl:"nicht bekannt", daten:["kontakt"], quelle:"cyberattacktracker.com", url:"https://cyberattacktracker.com/cyberattacks/2026-12/" },
  { name:"Søstrene Grene", kat:"einkauf", alias:["Sostrene Grene"], land:"INT", datum:"2026-12-25", status:"gemeldet", was:"E-Mail-Adressen", anzahl:"nicht bekannt", daten:["email"], quelle:"cyberattacktracker.com", url:"https://cyberattacktracker.com/cyberattacks/2026-12/" },
  { name:"Vodafone UK", kat:"digital", alias:["Vodafone"], land:"INT", datum:"2026-12-22", status:"gemeldet", was:"Kundendaten (Grossbritannien)", anzahl:"unter 25'000", daten:["kontakt"], quelle:"cyberattacktracker.com", url:"https://cyberattacktracker.com/cyberattacks/2026-12/" },
  { name:"Fnac Darty", kat:"einkauf", alias:["Fnac","Darty"], land:"INT", datum:"2026-12-21", status:"gemeldet", was:"Kundendaten", anzahl:"nicht bekannt", daten:["kontakt"], quelle:"cyberattacktracker.com", url:"https://cyberattacktracker.com/cyberattacks/2026-12/" },
  { name:"Efteling (Freizeitpark)", kat:"reise", alias:["Efteling"], land:"INT", datum:"2026-12-21", status:"gemeldet", was:"Daten von Besuchern und Mitarbeitenden (Niederlande)", anzahl:"nicht bekannt", daten:["kontakt"], quelle:"cyberattacktracker.com", url:"https://cyberattacktracker.com/cyberattacks/2026-12/" },
  { name:"Trivago Deals", kat:"reise", alias:["Trivago","Hotel"], land:"INT", datum:"2026-12-20", status:"bestaetigt", was:"Name, Telefon, E-Mail, gebuchtes Hotel und Reisedaten", nicht:"Passwörter, Zahlungsdaten", anzahl:"nicht bekannt", hinweis:"Betrüger schreiben bereits mit echten Buchungsdaten.", daten:["kontakt","reise"], quelle:"BreachHistory", url:"https://breachhistory.com/blog/trivago-deals-data-breach-december-2026" },
  { name:"Kelag (Strom, Österreich)", kat:"alltag", alias:["Kelag"], land:"INT", datum:"2026-12-20", status:"gemeldet", was:"Kundendaten", anzahl:"bis zu 240'000", daten:["kontakt"], quelle:"cyberattacktracker.com", url:"https://cyberattacktracker.com/cyberattacks/2026-12/" },
  { name:"E.Leclerc", kat:"einkauf", alias:["Leclerc"], land:"INT", datum:"2026-12-18", status:"gemeldet", was:"Daten von Treuekarten (Frankreich)", anzahl:"nicht bekannt", daten:["kontakt"], quelle:"cyberattacktracker.com", url:"https://cyberattacktracker.com/cyberattacks/2026-12/" },
  { name:"Booking.com", kat:"reise", alias:["Booking","Hotel"], land:"INT", datum:"2026-12-17", status:"bestaetigt", was:"Daten aus der Identitätsprüfung, darunter Passdaten", nicht:"Die eigenen Systeme von Booking.com", anzahl:"nicht bekannt", hinweis:"Nur betroffen, wenn du dort deinen Ausweis zur Prüfung hochgeladen hast. Das Leck war bei einem Dienstleister.", daten:["ausweis"], quelle:"datenschutzexperte24.net", url:"https://datenschutzexperte24.net/datenlecks/" },
  { name:"Trezor (Versandpartner Skladon)", kat:"geld", alias:["Trezor","Skladon","Krypto"], land:"INT", datum:"2026-12-14", status:"gemeldet", was:"Kundendaten von Bestellungen", anzahl:"114'133", hinweis:"Niemand braucht je deine Wiederherstellungs-Wörter (Seed). Nie weitergeben.", daten:["kontakt","bestellung"], quelle:"cyberattacktracker.com", url:"https://cyberattacktracker.com/cyberattacks/2026-12/" },
  { name:"Linxo (Finanz-App, Frankreich)", kat:"geld", alias:["Linxo","Crédit Agricole"], land:"INT", datum:"2026-12-14", status:"gemeldet", was:"IBAN von App-Nutzern", anzahl:"400'000", daten:["iban"], quelle:"cyberattacktracker.com", url:"https://cyberattacktracker.com/cyberattacks/2026-12/" },
  { name:"Travelodge", kat:"reise", alias:["Hotel"], land:"INT", datum:"2026-12-13", status:"gemeldet", was:"Buchungsdaten von Hotelgästen", anzahl:"nicht bekannt", daten:["reise"], quelle:"cyberattacktracker.com", url:"https://cyberattacktracker.com/cyberattacks/2026-12/" },
  { name:"DHL", kat:"alltag", alias:["DHL Group","Paket"], land:"INT", datum:"2026-12-11", status:"bestaetigt", was:"Zugriff auf interne Systeme über zwei Mitarbeiterkonten, laut Berichten mit Kunden- und Mitarbeiterdaten", anzahl:"nicht bekannt", hinweis:"Rechne mit gefälschten Paket-Nachrichten.", daten:["kontakt","bestellung"], quelle:"datenschutzexperte24.net", url:"https://datenschutzexperte24.net/datenlecks/" },
  { name:"Premier Inn", kat:"reise", alias:["Hotel"], land:"INT", datum:"2026-12-11", status:"gemeldet", was:"Buchungsdaten von Hotelgästen", anzahl:"nicht bekannt", daten:["reise"], quelle:"cyberattacktracker.com", url:"https://cyberattacktracker.com/cyberattacks/2026-12/" },
  { name:"Sainsbury's", kat:"einkauf", alias:["Sainsburys"], land:"INT", datum:"2026-12-11", status:"gemeldet", was:"Kundendaten einer Bestellseite (Grossbritannien)", anzahl:"nicht bekannt", daten:["kontakt"], quelle:"cyberattacktracker.com", url:"https://cyberattacktracker.com/cyberattacks/2026-12/" },
  { name:"Boots Online Doctor", kat:"gesund", alias:["Boots"], land:"INT", datum:"2026-12-11", status:"gemeldet", was:"Kundenangaben (Grossbritannien)", anzahl:"nicht bekannt", daten:["kontakt"], quelle:"cyberattacktracker.com", url:"https://cyberattacktracker.com/cyberattacks/2026-12/" },
  { name:"Wizz Air", kat:"reise", alias:["Wizzair","Flug"], land:"INT", datum:"2026-12-10", status:"bestaetigt", was:"E-Mail-Adressen, laut einigen Berichten auch verschlüsselte Passwörter", anzahl:"nicht bekannt", hinweis:"Wizz Air rät, das Passwort zu ändern.", daten:["email","passwort"], quelle:"sparhamster.at", url:"https://www.sparhamster.at/datenleck-onlineshop/" },
  { name:"Nexi (Zahlungsanbieter)", kat:"geld", alias:["Nexi"], land:"INT", datum:"2026-12-10", status:"gemeldet", was:"Kartendaten inklusive Prüfziffer (CVV)", anzahl:"nicht bekannt", daten:["karte"], quelle:"cyberattacktracker.com", url:"https://cyberattacktracker.com/cyberattacks/2026-12/" },
  { name:"Vagaro (Coiffeur- und Wellness-Buchungen)", kat:"gesund", alias:["Vagaro"], land:"INT", datum:"2026-12-07", datumText:"Dezember", status:"bestaetigt", was:"Name, Geburtsdatum, E-Mail, Login-Daten und der Schlüssel zu verschlüsselten Passwörtern", nicht:"Karten", anzahl:"rund 16,9 Millionen", daten:["kontakt","geburt","passwort"], quelle:"strobes.co", url:"https://strobes.co/blog/top-data-breaches-of-december-2026" },
  { name:"DoorDash", kat:"einkauf", alias:["Essenslieferung"], land:"INT", datum:"2026-12-03", status:"bestaetigt", was:"Name, E-Mail, Telefon, Lieferadresse", nicht:"Passwörter, Kartendaten", anzahl:"273,9 Millionen E-Mail-Adressen (laut Have I Been Pwned)", daten:["kontakt"], quelle:"strobes.co", url:"https://strobes.co/blog/top-data-breaches-of-december-2026" },
  { name:"Guitar Center", kat:"einkauf", alias:[], land:"INT", datum:"2026-12-01", datumText:"Dezember", status:"bestaetigt", was:"Online-Bestellungen seit 2015 inklusive Kartendaten", nicht:"Prüfziffer (CVV)", anzahl:"rund 4,4 Millionen", daten:["bestellung","karte"], quelle:"strobes.co", url:"https://strobes.co/blog/top-data-breaches-of-december-2026" },
  { name:"Jagex (RuneScape)", kat:"digital", alias:["RuneScape","Jagex","Game"], land:"INT", datum:"2026-11-30", status:"bestaetigt", was:"Nutzerdaten, Details nicht genannt", anzahl:"nicht bekannt", daten:["kontakt"], quelle:"GRC Solutions", url:"https://grcsolutions.io/global-data-breaches-and-cyber-attacks-in-november-2026/" },
  { name:"Flight Centre", kat:"reise", alias:["Reisebüro"], land:"INT", datum:"2026-11-26", status:"bestaetigt", was:"Passdaten von Reisenden (Australien)", anzahl:"erhebliche Zahl, nicht beziffert", daten:["ausweis","reise"], quelle:"GRC Solutions", url:"https://grcsolutions.io/global-data-breaches-and-cyber-attacks-in-november-2026/" },
  { name:"1Password", kat:"digital", alias:["Passwort-Manager"], land:"INT", datum:"2026-11-25", status:"bestaetigt", was:"Name, E-Mail, Konto-Kennungen, Zeitpunkte von Anmeldungen", nicht:"Gespeicherte Passwörter, Tresore und Schlüssel", anzahl:"nicht bekannt", hinweis:"Deine gespeicherten Passwörter sind laut Firma sicher. Vorsicht bei E-Mails im Namen von 1Password.", daten:["email"], quelle:"strobes.co", url:"https://strobes.co/blog/top-data-breaches-november-2026/" },
  { name:"FIFA", kat:"reise", alias:["Fussball"], land:"INT", datum:"2026-11-25", status:"bestaetigt", was:"Eine begrenzte Menge an Angaben, Details nicht genannt", anzahl:"nicht bekannt", daten:["kontakt"], quelle:"GRC Solutions", url:"https://grcsolutions.io/global-data-breaches-and-cyber-attacks-in-november-2026/" },
  { name:"Todoist", kat:"digital", alias:["Doist"], land:"INT", datum:"2026-11-24", status:"bestaetigt", was:"Kundenangaben", anzahl:"rund 6 % der Nutzer", daten:["email"], quelle:"GRC Solutions", url:"https://grcsolutions.io/global-data-breaches-and-cyber-attacks-in-november-2026/" },
  { name:"LaLiga", kat:"reise", alias:["Fussball Spanien"], land:"INT", datum:"2026-11-23", status:"bestaetigt", was:"Persönliche Daten von Fans", anzahl:"nicht bekannt", daten:["kontakt"], quelle:"GRC Solutions", url:"https://grcsolutions.io/global-data-breaches-and-cyber-attacks-in-november-2026/" },
  { name:"Cleverbridge (Zahlung für Software-Käufe)", kat:"geld", alias:["Cleverbridge"], land:"INT", datum:"2026-11-22", status:"bestaetigt", was:"Kartennummer und Prüfziffer (CVV)", anzahl:"nicht bekannt", hinweis:"Viele Software-Shops rechnen über Cleverbridge ab. Schau auf der Kartenabrechnung nach dem Namen.", daten:["karte"], quelle:"GRC Solutions", url:"https://grcsolutions.io/global-data-breaches-and-cyber-attacks-in-november-2026/" },
  { name:"Bell Canada", kat:"digital", alias:["Bell"], land:"INT", datum:"2026-11-20", status:"bestaetigt", was:"Kundendaten von Firmen und Privaten (Kanada)", anzahl:"nicht bekannt", daten:["kontakt"], quelle:"GRC Solutions", url:"https://grcsolutions.io/global-data-breaches-and-cyber-attacks-in-november-2026/" },
  { name:"Visa, Mastercard, JPMorgan (Dienstleister)", kat:"geld", kurz:"Visa, Mastercard", alias:["Visa","Mastercard","JPMorgan","Kreditkarte"], land:"INT", datum:"2026-11-19", status:"bestaetigt", was:"Marketing-Daten bei Dienstleistern, z. B. Name und E-Mail", nicht:"Laut Visa keine Kartennummern", anzahl:"über 16'000 E-Mail-Adressen", daten:["email"], quelle:"strobes.co", url:"https://strobes.co/blog/top-data-breaches-november-2026/" },
  { name:"Transport for London (TfL)", kat:"reise", kurz:"Transport for London", alias:["TfL","London","Oyster"], land:"INT", datum:"2026-11-18", status:"moeglich", was:"Konto-Angaben", anzahl:"bis zu 265'000", daten:["kontakt"], quelle:"GRC Solutions", url:"https://grcsolutions.io/global-data-breaches-and-cyber-attacks-in-november-2026/" },
  { name:"Maileva (La Poste, Frankreich)", kat:"alltag", alias:["La Poste","Maileva"], land:"INT", datum:"2026-11-14", status:"bestaetigt", was:"Name und Postadresse von Briefempfängern, teils Briefinhalte", anzahl:"22 Millionen", daten:["kontakt","dokumente"], quelle:"GRC Solutions", url:"https://grcsolutions.io/global-data-breaches-and-cyber-attacks-in-november-2026/" },
  { name:"Norwegian und Widerøe (über Amadeus)", kat:"reise", kurz:"Norwegian, Widerøe", alias:["Norwegian","Wideroe","Amadeus","Flug"], land:"INT", datum:"2026-11-13", status:"bestaetigt", was:"Daten von Reisenden, Details nicht genannt", anzahl:"144'249", daten:["reise"], quelle:"GRC Solutions", url:"https://grcsolutions.io/global-data-breaches-and-cyber-attacks-in-november-2026/" },
  { name:"Uber (Fahrer)", kat:"reise", alias:["Uber"], land:"INT", datum:"2026-11-13", status:"bestaetigt", was:"Führerausweis-Angaben von Fahrerinnen und Fahrern", anzahl:"149'346", hinweis:"Gemeldet sind Fahrer, nicht Fahrgäste.", daten:["ausweis"], quelle:"GRC Solutions", url:"https://grcsolutions.io/global-data-breaches-and-cyber-attacks-in-november-2026/" },
  { name:"Expedia Group", kat:"reise", alias:["Expedia","Hotels.com","Hotel"], land:"INT", datum:"2026-11-12", status:"bestaetigt", was:"Kundendaten über einen Dienstleister, Details nicht genannt", anzahl:"nicht bekannt", daten:["kontakt"], quelle:"GRC Solutions", url:"https://grcsolutions.io/global-data-breaches-and-cyber-attacks-in-november-2026/" },
  { name:"SEGA (über Arara)", kat:"digital", alias:["SEGA","Arara","Game"], land:"INT", datum:"2026-11-09", status:"bestaetigt", was:"E-Mail-Adressen", anzahl:"rund 2,2 Millionen", daten:["email"], quelle:"GRC Solutions", url:"https://grcsolutions.io/global-data-breaches-and-cyber-attacks-in-november-2026/" },
  { name:"DigiCert", kat:"digital", alias:[], land:"INT", datum:"2026-11-05", status:"bestaetigt", was:"Geschäftliche Kontaktdaten, teils Pässe und Führerausweise", nicht:"Login-Daten", anzahl:"nicht bekannt", daten:["kontakt","ausweis"], quelle:"Bright Defense", url:"https://www.brightdefense.com/resources/recent-data-breaches/" }
  ]
};
