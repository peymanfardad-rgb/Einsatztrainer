/* Krankheitsbilder (Fahrplan Schritt 27) – eine Datei je Krankheitsbild: data/krankheitsbilder/<id>.js → window.ET_KB.push({ … }).
 * Quelle: Sources/Krankheitsbilder (Haupt-PDF + „…_Fragen_und_Antworten“-PDF), eingepflegt mit dem Skill /krankheitsbild.
 * Neue Datei: in index.html (vor js/krankheitsbilder.js) und in sw.js (FILES) eintragen.
 *
 * Felder:
 *   id, name, kurz (Untertitel), block (Nr.), blockName, src: [Quellen], pdf: [Dateinamen im Ordner]
 *   faelle: [Fall-ids aus data/cases*.js] (Fahrplan 27 Teil 3)
 *   zahlen: [[Bezeichnung, Wert]]           Kennzahl-Kacheln (oben im PDF)
 *   saa:    ['…']                            Abweichungen Kompendium ↔ SAA/BPR 2025 (App zeigt den SAA-Wert, ⚠-Hinweis)
 *   info:   { def, anamnese, symptome, dd, therapie, redflags, transport }: je [Kernsätze] (verdichtet, **fett** erlaubt)
 *   voll:   [{ h: Abschnitt, t: [Absätze; „• …“ = Aufzählungspunkt] }]   vollständiger Kompendiumstext
 *   faelle_kurz: { c1: 'Kurzfassung Fallbeispiel' }                       für Fallfragen (Teil C)
 *   karten: [{ n: stabile Kurz-id ('a1', 'b1'…, 'c1'…, 'k1'…), typ, q, fall?, a: [Kernpunkte], lang?: [Musterlösung] }]
 *           Karten-id in der App: kb-<id>-<n> (FSRS-Fortschritt hängt daran – n nie ändern, nur neue anhängen).
 * Nur zu Ausbildungszwecken. Maßgeblich sind SAA/BPR 2025 und die SOPs deines ÄLRD.
 */
window.ET_KB = window.ET_KB || [];
