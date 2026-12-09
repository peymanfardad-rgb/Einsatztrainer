/* Krankheitsbilder (Fahrplan Schritt 27) – eine Datei je Krankheitsbild: data/krankheitsbilder/<id>.js → window.ET_KB.push({ … }).
 * Quelle: Sources/Themenbloecke (seit 09.12.2026, Fahrplan Schritt 35; je Thema EINE PDF = Hauptteil + Teil A/B/C), eingepflegt mit /krankheitsbild.
 *   (Früher Sources/Krankheitsbilder mit Haupt-PDF + „…_Fragen_und_Antworten“-PDF – inhaltlich gleich, nur zusammengelegt.)
 * Neue Datei: in index.html (vor js/krankheitsbilder.js) und in sw.js (FILES) eintragen.
 *
 * Felder:
 *   id, name, kurz (Untertitel), gebiet ('kardio' | 'gefaesse' | 'neuro' | 'schock' | 'trauma' | 'gyn' | 'paed' | 'tox' | 'umwelt' = Ordner),
 *   src: [Quellen], pdf: [Dateiname in Sources/Themenbloecke]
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
