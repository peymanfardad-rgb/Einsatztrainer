/* Tab „Prüfung“: Aufbau des Staatsexamens nach NotSan-APrV (§§ 15–17, Anlage 1) mit Modulen
 * teile:  die Prüfungsteile, je Teil eine Liste von Modul-ids. par = Paragraf, tb = Themenbereiche der Anlage 1
 * module: id → { t, kurz, aprv: ['6b'], lern: [Unterthemen mit Lernseite], links: [[Art, id]] wie in data/themen, mehr: [[hash, icon, Titel, Text]],
 *           px: 'innere' = Fallart der praktischen Prüfung (js/praxis.js),
 *           dat: 'k3-behandlung' = Datei mit offenen Prüfungsaufgaben (data/pruefung/<dat>.js, wird erst beim Üben geladen), pre = Anfang der Aufgaben-ids, n / p = Aufgaben / Punkte darin }
 * Inhalte bleiben, wo sie sind (Lernseiten, Quiz, Karten, Fälle); ein Modul verlinkt sie nur. Neu sind allein die offenen Aufgaben.
 * Ohne dat zeigt die App „Offene Prüfungsaufgaben folgen“. Aufbau der Aufgaben: .claude/skills/klausur/SKILL.md. */
window.ET_PRUEF = {
  ziel: 70,   // Trainingsziel der App in % – die APrV nennt nur Noten (§ 8), keine Prozentgrenzen
  teile: [
    { id: 'k1', art: 'Schriftlich', n: 'Klausur 1', t: 'Maßnahmen, Gefahrenabwehr, Algorithmen', icon: '📝', tb: '2 und 4', par: '§ 15 Abs. 1 Nr. 1', dauer: '120 Minuten',
      wie: 'Eine von drei Aufsichtsarbeiten, jede an einem eigenen Tag. Du bearbeitest schriftlich gestellte Aufgaben.', module: ['k1-basis', 'k1-atemweg', 'k1-rea', 'k1-technik', 'k1-hygiene', 'k1-konzept'] },
    { id: 'k2', art: 'Schriftlich', n: 'Klausur 2', t: 'Diagnostik, Therapie, lebenserhaltende Maßnahmen', icon: '📝', tb: '7', par: '§ 15 Abs. 1 Nr. 2', dauer: '120 Minuten',
      wie: 'Der größte Themenbereich der Ausbildung (500 Stunden): Krankheitsbilder erkennen, behandeln und begründen.', module: ['k2-herz', 'k2-atmung', 'k2-neuro', 'k2-trauma', 'k2-gruppen', 'k2-pharma', 'k2-grundlagen'] },
    { id: 'k3', art: 'Schriftlich', n: 'Klausur 3', t: 'Recht, Qualität, Wirtschaft, Beruf', icon: '⚖️', tb: '6 und 9', par: '§ 15 Abs. 1 Nr. 3', dauer: '120 Minuten',
      wie: 'Recht, Qualitätsmanagement, wirtschaftliche und ökologische Rahmenbedingungen und die Entwicklung des Berufs.', module: ['k3-rd', 'k3-behandlung', 'k3-straf', 'k3-arbeit', 'k3-qm', 'k3-wirt', 'k3-gesund', 'k3-beruf'] },
    { id: 'm', art: 'Mündlich', n: 'Mündliche Prüfung', t: '3 Themenbereiche, einzeln oder zu zweit', icon: '🗣️', tb: '1, 3 + 10, 7', par: '§ 16', dauer: '30–45 Minuten',
      wie: 'Drei Abschnitte mit je zwei Fachprüfern. Im Abschnitt Diagnostik und Therapie prüft eine Ärztin oder ein Arzt mit.', module: ['m-lage', 'm-komm', 'm-medizin'],
      tipps: ['**Fall in Ruhe lesen**, Stichworte machen, dann erst sprechen.', '**Zuerst der Kern, dann die Begründung:** „Ich vermute …, weil …“', 'Laut denken: Sag, **welche Gefahr** du zuerst ausschließt und warum.', 'Frage nicht verstanden? **Nachfragen** ist erlaubt. Lücke? Sag, was du sicher weißt und wo du nachsehen würdest.', 'Ruhig sprechen, Prüfer ansehen, keine Abkürzung ohne Erklärung.', 'Eine **Nachfrage ist kein schlechtes Zeichen**: Oft führt sie dich zur nächsten Punktzahl.'] },
    { id: 'p', art: 'Praktisch', n: 'Praktische Prüfung', t: '4 Fallbeispiele mit Fachgespräch', icon: '🚑', tb: 'Notfallversorgung', par: '§ 17', dauer: 'je 20–40 Minuten',
      wie: 'Vier Fälle: internistisch, traumatologisch, Kreislaufstillstand mit Reanimation und ein weiterer. Mindestens einmal gehören Zielklinik, Leitstelle, Anmeldung und Übergabe dazu. Nach jedem Fall folgt ein Fachgespräch.', module: ['p-innere', 'p-trauma', 'p-rea', 'p-vier'],
      tipps: ['**Laut mitsprechen**, was du siehst, tust und warum. Prüfer können nur werten, was sie hören oder sehen.', '**Erst Sicherheit, dann <c>ABCDE** – und nach jeder Maßnahme neu beurteilen.', 'Teampartner **mit Namen und klarem Auftrag** ansprechen, Medikamente wiederholen lassen.', 'Fehler bemerkt? **Laut korrigieren und weitermachen.** Das zählt mehr als ein perfekter Ablauf.', 'Im Fachgespräch **nicht verteidigen, sondern begründen**: Was, warum, was wäre die Alternative?'] }
  ],
  module: {
    // ---------- Klausur 1 (Themenbereiche 2 und 4)
    'k1-basis': { t: 'Basismaßnahmen & Gefahrenabwehr', kurz: 'Eigenschutz, <c>ABCDE, Lagerung und Transport', lern: ['tf2-abcde', 'tf2-anam', 'tf10-org'], dat: 'k1-basis', pre: 'k1b', n: 32, p: 131, mehr: [['#/herangehensweise', '🧭', 'Herangehensweise', 'Von der Einsatzstelle bis zur Übergabe']] },
    'k1-atemweg': { t: 'Atemweg & Beatmung', kurz: 'Hilfsmittel, Techniken, CPAP / NIV', lern: ['tf3-a', 'tf3-tech', 'tf3-beat'], dat: 'k1-atemweg', pre: 'k1a', n: 32, p: 136, mehr: [['#/invasiv', '💉', 'Invasive Maßnahmen', 'Schritt für Schritt nach SAA']] },
    'k1-rea': { t: 'Reanimation', kurz: 'ALS, PLS, NLS und die Phase danach', lern: ['tf5-als', 'tf5-pls', 'tf5-rosc', 'tf5-bes'], dat: 'k1-rea', pre: 'k1r', n: 40, p: 169, mehr: [['#/reanimation/megacode', '⚡', 'Megacode', 'Szenarien nach ALS und PLS']] },
    'k1-technik': { t: 'Zugänge & invasive Maßnahmen', kurz: 'i.v., i.o., i.m., nasal, Entlastungspunktion, Kardioversion', lern: ['tf9-inv', 'tf4-rhythm'], dat: 'k1-technik', pre: 'k1t', n: 32, p: 133, mehr: [['#/skills', '🖐️', 'Skill-Trainer', 'Maßnahmen in der richtigen Reihenfolge']] },
    'k1-hygiene': { t: 'Hygiene & Infektionsschutz', kurz: 'Desinfektion, Schutzausrüstung, Infektionstransport', lern: ['tf10-hyg'], dat: 'k1-hygiene', pre: 'k1y', n: 32, p: 133 },
    'k1-konzept': { t: 'Algorithmen & Einsatzkonzepte', kurz: 'SAA / BPR anwenden, Funk, MANV, Amoklage', lern: ['tf2-ls', 'tf10-funk', 'tf10-org', 'tf10-psych'], dat: 'k1-konzept', pre: 'k1m', n: 32, p: 135, mehr: [['#/sichtung', '🚨', 'Sichtung üben', '40 Patienten nach PRIOR einstufen'], ['#/leitsymptome', '🩺', 'Leitsymptome', 'Behandlungspfade nach BPR']] },
    // ---------- Klausur 2 (Themenbereich 7)
    'k2-herz': { t: 'Herz, Kreislauf & EKG', kurz: 'ACS, Rhythmusstörungen, Schock, Sepsis', lern: ['tf4-ekg', 'tf4-rhythm', 'tf4-acs', 'tf4-schock'], dat: 'k2-herz', pre: 'k2h', n: 24, p: 99, mehr: [['#/ekg', '📈', 'EKG-Trainer', 'Rhythmus und STEMI erkennen']] },
    'k2-atmung': { t: 'Atmung', kurz: 'Asthma, COPD, Lungenödem, Lungenembolie', lern: ['tf3-krank', 'tf3-beat'], dat: 'k2-atmung', pre: 'k2l', n: 23, p: 100 },
    'k2-neuro': { t: 'Neuro, Stoffwechsel, Abdomen, Vergiftung', kurz: 'Schlaganfall, Krampf, Blutzucker, Bauch, Anaphylaxie', lern: ['tf6-neuro', 'tf6-endo', 'tf6-abd', 'tf6-tox', 'tf6-spez'], dat: 'k2-neuro', pre: 'k2n', n: 32, p: 136 },
    'k2-trauma': { t: 'Trauma & Umwelt', kurz: 'Polytrauma, SHT, Verbrennung, Unterkühlung', lern: ['tf7-poly', 'tf7-spez', 'tf7-umwelt'], dat: 'k2-trauma', pre: 'k2t', n: 32, p: 134 },
    'k2-gruppen': { t: 'Kinder, Geburt, Psychiatrie', kurz: 'Besondere Patientengruppen', lern: ['tf8-kind', 'tf8-gyn', 'tf8-psych'], dat: 'k2-gruppen', pre: 'k2g', n: 32, p: 137 },
    'k2-pharma': { t: 'Medikamente & Analgesie', kurz: 'Wirkung, Dosis, Kontraindikation nach SAA', lern: ['tf9-allg', 'tf9-analg', 'tf9-saa', 'tf9-gerin'], dat: 'k2-pharma', pre: 'k2p', n: 32, p: 133, mehr: [['#/einsatz', '💊', 'Medikamente & Dosisrechner', 'Jede Anwendung nach SAA/BPR 2025']] },
    'k2-grundlagen': { t: 'Anatomie & Physiologie', kurz: 'Die Grundlagen für jede Begründung', lern: ['tf1-term', 'tf1-zell', 'tf1-vns', 'tf1-anat', 'tf1-herz', 'tf1-atm'], dat: 'k2-grundlagen', pre: 'k2b', n: 32, p: 135 },
    // ---------- Klausur 3 (Themenbereiche 6 und 9)
    'k3-rd': { t: 'Rettungsdienst- & Katastrophenschutzrecht', kurz: 'Wer organisiert, wer plant, wer führt', aprv: ['6a'], lern: ['tf10-rdrecht', 'tf10-org'], dat: 'k3-rd', pre: 'k3r', n: 24, p: 100 },
    'k3-behandlung': { t: 'Recht bei der Behandlung', kurz: 'Einwilligung, Vertretung, BtM, Medizinprodukte, PsychKG', aprv: ['6b'], lern: ['tf10-recht'], dat: 'k3-behandlung', pre: 'k3b', n: 32, p: 133,
      links: [['sz', 'verweigerung'], ['sz', 'psych'], ['sz', 'beschwerde'], ['sz', 'medizinprodukte']] },
    'k3-straf': { t: 'Straf-, Zivil- & Straßenverkehrsrecht', kurz: 'Schweigepflicht, Haftung, Sonder- und Wegerecht', aprv: ['6c'], lern: ['tf10-haft', 'tf10-recht'], dat: 'k3-straf', pre: 'k3s', n: 24, p: 99, links: [['sz', 'sonderrechte'], ['sz', 'beschwerde']] },
    'k3-arbeit': { t: 'Arbeits- & Arbeitsschutzrecht', kurz: 'Arbeitszeit, Kündigung, Mutterschutz, Arbeitsunfall', aprv: ['6c'], lern: ['tf10-arbeit'], dat: 'k3-arbeit', pre: 'k3a', n: 24, p: 100, links: [['sz', 'arbeitsunfall']] },
    'k3-qm': { t: 'Qualitätsmanagement & Dokumentation', kurz: 'PDCA, CIRS, Beschwerden, Datenschutz', aprv: ['6d'], lern: ['tf10-qm'], dat: 'k3-qm', pre: 'k3q', n: 24, p: 100, links: [['sz', 'doku'], ['sz', 'beschwerde']] },
    'k3-wirt': { t: 'Wirtschaft & Ökologie', kurz: 'Finanzierung, Vergabe, Nachhaltigkeit', aprv: ['6'], lern: ['tf10-wirt'], dat: 'k3-wirt', pre: 'k3w', n: 24, p: 99 },
    'k3-gesund': { t: 'Gesundheitssystem & Rettungsdienst im Vergleich', kurz: 'Deutschland, Bundesländer, Europa', aprv: ['9a', '9e'], lern: ['tf10-gesund'], dat: 'k3-gesund', pre: 'k3g', n: 24, p: 100 },
    'k3-beruf': { t: 'Beruf, Berufspolitik & Fachenglisch', kurz: 'Eigenständigkeit, Zusammenarbeit, lebenslanges Lernen', aprv: ['9b', '9c', '9d'], lern: ['tf10-beruf', 'tf10-engl'], dat: 'k3-beruf', pre: 'k3p', n: 24, p: 99, links: [['sz', 'englisch']] },
    // ---------- Mündlich (§ 16)
    'm-lage': { t: 'Notfälle erkennen & bewerten', kurz: 'Themenbereich 1: Lage, Leitsymptom, Priorität', lern: ['tf2-abcde', 'tf2-unters', 'tf2-anam', 'tf2-scores', 'tf2-ls', 'tf3-krank', 'tf7-spez', 'tf8-kind', 'tf8-psych', 'tf10-org'], dat: 'm-lage', pre: 'mla', n: 18, p: 70, mehr: [['#/klinische-bilder', '🔎', 'Verdachtsdiagnose üben', 'Kurze Vignette, dann begründen'], ['#/sichtung', '🚨', 'Sichtung üben', 'Wer braucht beim MANV zuerst Hilfe?']] },
    'm-komm': { t: 'Kommunikation & Team', kurz: 'Themenbereiche 3 und 10: Gespräch, CRM, Übergabe', lern: ['tf10-komm', 'tf2-anam', 'tf10-recht', 'tf10-haft', 'tf10-psych', 'tf10-engl'], dat: 'm-komm', pre: 'mko', n: 24, p: 97, links: [['sz', 'psych'], ['sz', 'beschwerde'], ['sz', 'englisch']] },
    'm-medizin': { t: 'Diagnostik & Therapie begründen', kurz: 'Themenbereich 7: „Warum machen Sie das?“', lern: ['tf4-acs', 'tf3-krank', 'tf7-poly', 'tf7-spez', 'tf6-neuro', 'tf9-saa'], dat: 'm-medizin', pre: 'mme', n: 18, p: 74, mehr: [['#/krankheitsbilder', '📚', 'Krankheitsbilder', 'Prüfungsfragen mit Musterlösung'], ['#/faelle', '🚑', 'Fachwissen-Quiz nach dem Fall', 'Mit Warum-Fragen wie im Prüfungsgespräch']] },
    // ---------- Praktisch (§ 17)
    'p-innere': { px: 'innere', t: 'Internistischer Notfall', kurz: 'Fallbeispiel mit Übergabe nach SINNHAFT', lern: [], links: [['fall', 'stemi'], ['fall', 'lungenoedem'], ['fall', 'asthma'], ['fall', 'sepsis'], ['fall', 'lae']] },
    'p-trauma': { px: 'trauma', t: 'Traumatologischer Notfall', kurz: '<c>ABCDE, Blutung, Immobilisation', lern: [], links: [['fall', 'trauma'], ['fall', 'becken'], ['fall', 'spannungspneu'], ['fall', 'leiter'], ['fall', 'beifahrerin']] },
    'p-rea': { px: 'rea', t: 'Kreislaufstillstand mit Reanimation', kurz: 'Megacode Erwachsene und Kinder', lern: [], mehr: [['#/reanimation/megacode', '⚡', 'Megacode', 'Szenarien nach ALS und PLS']] },
    'p-vier': { px: 'vier', t: 'Das vierte Fallbeispiel', kurz: 'Der Prüfungsausschuss wählt frei – übe quer durch', lern: [], mehr: [['#/fall/zufall', '🚨', 'Zufallsfall', 'Ohne Titel und Diagnose, wie eine echte Alarmierung'], ['#/skills', '🖐️', 'Skill-Trainer', 'Einzelne Maßnahmen im Prüfungsmodus']] }
  },
  data: {}   // wird von data/pruefung/<dat>.js gefüllt
};
