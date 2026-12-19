/* Trauma-Fälle (Fahrplan Schritt 11) nach „Prüfungstrainer Notfallsanitäter“ Fallbeispiele 2.2, 2.9, 2.10 und 3.7.
 * 3.6 (schweres SHT nach Mountainbike-Sturz) nicht übernommen – deckt der Fall „sht“ (Einklemmungszeichen) ab.
 * Der Prüfungstrainer (2018) folgt ERC 2015 / S3 Polytrauma 2016 – Maßnahmen und Dosierungen hier nach SAA/BPR 2025:
 * BPR Polytrauma S. 153–154, BPR kritische Blutung S. 98–99, SAA Tourniquet S. 29, Beckenschlinge S. 30,
 * Achsengerechte Immobilisation S. 31, Thoraxentlastung S. 32, i.o.-Zugang S. 22, SAA Esketamin, Midazolam, Fentanyl, TXA, VEL.
 * Patienten und Abläufe angelehnt an die Fallbeispiele, für die App umgeschrieben.
 * Nur zu Ausbildungszwecken. Maßgeblich sind die SOPs deines ÄLRD.
 */
(function () {
  const PT = (n) => `Prüfungstrainer (Fallbeispiel ${n}) / SAA/BPR 2025`;
  const NEW = [
    // ===================================================================== 2.2
    {
      id: 'beifahrerin', title: 'Frontal gegen den Baum', cat: 'Trauma', level: 3, kg: 65,
      alarm: 'RTW 1/83-1 + NEF, zweiter RTW, Feuerwehr, Polizei: Bundesstraße, Pkw gegen Baum, eine Person eingeklemmt.',
      scene: 'Ein Pkw ist von der Bundesstraße abgekommen und frontal gegen einen Baum geprallt, keine Bremsspur, die Motorhaube ist gestaucht, die Frontscheibe gesplittert. Der Fahrer hängt reglos im Gurt, die Beine im Fußraum eingeklemmt. Die Beifahrerin stöhnt, im rechten Fußraum steht eine Blutlache. Dein Auszubildender (1. Jahr) steht wie erstarrt neben dem RTW.',
      start: { hf: 128, rrs: 88, rrd: 56, spo2: 93, af: 28, bz: 110, temp: 36.2, gcs: 12, nrs: 8 },
      evm: [3, 4, 5],
      rhythm: 'tachy', ekg12: 'normal',
      drift: [
        { k: 'rrs', d: -2, lim: -35, until: ['tourniquet'] },
        { k: 'hf', d: 1.5, lim: 25, until: ['tourniquet'] },
        { k: 'gcs', d: -0.2, lim: -3, until: ['tourniquet'] },
        { k: 'temp', d: -0.04, lim: -1, until: ['waerme'] }
      ],
      res: {
        lage: 'Abgeschlossene Lage: ein Fahrzeug abseits der Fahrbahn, zwei Insassen, kein Rauch, kein auslaufender Kraftstoff. Der RTW sichert die Einsatzstelle zur Straße hin. NEF (4 min), zweiter RTW, Feuerwehr und Polizei kommen.',
        gefahr: 'Zündung aus, Airbags ausgelöst. Die Feuerwehr übernimmt Brandschutz und technische Rettung des Fahrers.',
        ersteindruck: 'Zwei Patienten. Fahrer: keine Atmung, kein Carotispuls, eingeklemmt, nur Kopf und Hals zugänglich. Beifahrerin: kritisch – spritzende Blutung aus einer offenen Unterschenkelfraktur rechts, blass, stöhnt.',
        tourniquet: { t: 'Tourniquet direkt auf der Haut am distalen Oberschenkel rechts (nicht in Höhe des Fibulaköpfchens) angelegt und zugedreht, bis die Blutung steht. Anlagezeit notiert.', fx: { rrs: 6, hf: -6 } },
        druckverband: { t: 'Druckverband auf die offene Fraktur – er ist sofort durchgeblutet.', warn: 'Spritzende Extremitätenblutung mit Schock: Das Tourniquet ist hier die schnellste sichere Blutstillung (SAA Tourniquet: schwere Extremitätenblutung bei gleichzeitigem kritischem C-Problem).' },
        atemweg: 'Atemweg frei, sie stöhnt und antwortet verwaschen.',
        hws: 'Dein Kollege stabilisiert die HWS der Beifahrerin manuell von hinten.',
        af: 'Atemfrequenz {af}/min, flach.',
        auskult: 'Seitengleich belüftet. Gurtmarke über der rechten Schulter, Thorax stabil.',
        haut: 'Blass, kaltschweißig, Rekapillarisierung 4 s.',
        puls: 'Radialispuls fadenförmig, {hf}/min.',
        rautek: { t: 'Schnelle Rettung (Rapid Extrication): Unter manueller HWS-Stabilisierung zieht ihr die Beifahrerin zu dritt achsengerecht auf das Spineboard und auf die Trage – in zwei Minuten.' },
        ked: { t: 'Schonende Rettung mit KED – das dauert über zehn Minuten.', warn: 'Kritische, nicht eingeklemmte Patientin: schnelle Rettung unter manueller HWS-Stabilisierung, keine zeitaufwendige schonende Rettung.' },
        vakuum: 'Auf der Trage in der Vakuummatratze.',
        bodycheck: 'Kopf ohne Verletzung, Thorax stabil, Abdomen weich, Becken stabil. Offene Unterschenkelfraktur rechts. Sonst keine Verletzungen.',
        iv: 'Großlumiger Zugang (14 G) in der linken Ellenbeuge.',
        iv2: 'Zweiter großlumiger Zugang rechts.',
        io: 'i.o.-Zugang am proximalen Humerus.',
        vel: { t: 'VEL 500 ml zügig – Ziel: tastbarer Radialispuls, RRsys um 80–90 mmHg (permissive Hypotonie, kein SHT).', fx: { rrs: 10, hf: -6 } },
        txa: 'Tranexamsäure 1 g als Kurzinfusion über 15 min.',
        sampler: 'S: Schmerzen im Bein, Schwindel. A: keine. M: Pille. P: gesund, ca. 65 kg. L: Frühstück um 8 Uhr. E: frontal gegen den Baum, Tempo laut Polizei etwa 70 km/h. R: –',
        esketamin: { t: 'Esketamin 8 mg i.v. (0,125 mg/kg) unter Monitoring. Sie stöhnt weniger.', fx: { nrs: -4 } },
        midazolam_analgo: 'Midazolam 2 mg langsam i.v. (Kombination mit Esketamin nach SAA).',
        fentanyl: { t: 'Fentanyl 50 µg langsam i.v.', fx: { nrs: -3 } },
        waerme: { t: 'Rettungsdecke und Decken, RTW vorgeheizt.', fx: { temp: 0.3 } },
        abschirmen: 'Du sprichst deinen Azubi direkt mit Namen an und gibst ihm eine klare, kleine Aufgabe: „Bring mir die Tourniquet-Tasche, dann bleibst du bei mir und zählst die Atemfrequenz.“ Er reagiert und arbeitet mit. Nach dem Einsatz besprecht ihr alles in Ruhe.',
        beruhigen: 'Du erklärst der Beifahrerin, was passiert. Nach ihrem Mann fragt sie immer wieder – du bleibst ehrlich: „Um ihn kümmern sich gerade Kollegen.“',
        na: 'Das NEF ist mitalarmiert und in 4 min da.',
        nachalarm: 'RTH angefordert: Das überregionale Traumazentrum ist mit dem RTW 15 min entfernt, der RTH ist schneller und bringt einen zweiten Notarzt.',
        voranmeldung: 'Schockraum des überregionalen Traumazentrums voranmeldet: Frontalaufprall, hämorrhagischer Schock, Tourniquet seit … Uhr.'
      },
      events: [
        { t: 1, text: 'Fahrer: weiterhin keine Atmung, kein Puls. Er ist eingeklemmt, nur Kopf und Hals sind zugänglich – eine Reanimation im Fahrzeug ist nicht möglich. Die Feuerwehr beginnt mit der technischen Rettung.' },
        { t: 3, text: 'Die Beifahrerin wird zunehmend schläfrig, aus dem Fußraum tropft weiter Blut.', unless: ['tourniquet'] },
        { t: 6, text: 'Dein Azubi steht immer noch neben dem RTW und starrt auf den Fahrer.', unless: ['abschirmen'] },
        { after: 'na', d: 4, text: 'Der Notarzt übernimmt den Fahrer: traumatischer Kreislaufstillstand, eingeklemmt. Er entscheidet über weitere Maßnahmen, sobald der Fahrer zugänglich ist.' }
      ],
      score: [
        { l: 'Lebensbedrohliche Blutung zuerst gestillt (<c>)', any: ['tourniquet'], pts: 3, by: 2, why: '<c>ABCDE: Die spritzende Blutung tötet zuerst. SAA Tourniquet: auf der Haut, 5–10 cm proximal, nicht über dem Fibulaköpfchen, Zeit dokumentieren.' },
        { l: 'Lage erfasst und Kräfte geklärt', any: ['lage'], pts: 1, by: 2, why: 'Abgeschlossene Lage, zwei Patienten, Nachforderung gelaufen.' },
        { l: 'HWS manuell stabilisiert', any: ['hws'], pts: 1, by: 4, why: '' },
        { l: 'Schnelle Rettung der kritischen Beifahrerin', any: ['rautek'], pts: 2, by: 8, why: 'Rettungsarten: sofort (akute Gefahr), schnell (kritisch, nicht eingeklemmt), schonend (stabil).' },
        { l: 'Keine zeitaufwendige KED-Rettung', none: ['ked'], pts: 1, why: '' },
        { l: 'Zugang i.v. / i.o.', any: ['iv', 'io'], pts: 1, by: 12, why: '' },
        { l: 'VEL kontrolliert (permissive Hypotonie)', any: ['vel'], pts: 1, by: 14, why: 'Ohne SHT: RRsys um 80–90 mmHg, Radialispuls tastbar – nicht „vollfüllen“.' },
        { l: 'Tranexamsäure', any: ['txa'], pts: 2, by: 16, why: 'SAA: 15 mg/kg, max. 1 g, als Kurzinfusion bei Blutung nach schwerem Trauma im hämorrhagischen Schock.' },
        { l: 'Analgesie nach SAMPLER und mit Monitoring', any: ['esketamin', 'fentanyl'], pts: 1, why: 'Vor Analgesie: Symptome, Allergien, Medikamente, Vorgeschichte, Kontraindikationen; Monitoring EKG, SpO₂, RR.' },
        { l: 'Azubi wieder handlungsfähig gemacht', any: ['abschirmen'], pts: 1, why: 'Direkt ansprechen, klare kleine Aufgabe, nicht allein lassen – später Nachbesprechung, ggf. PSNV.' },
        { l: 'Wärmeerhalt', any: ['waerme'], pts: 1, why: 'Hypothermie verschlechtert die Gerinnung (tödliche Trias).' }
      ],
      dx: { opts: ['Hämorrhagischer Schock bei offener Unterschenkelfraktur mit arterieller Blutung', 'Spannungspneumothorax nach Gurttrauma', 'Schweres Schädel-Hirn-Trauma', 'Instabile Beckenfraktur', 'Neurogener Schock'], ok: 0, pts: 3 },
      target: 'trauma', targetPts: 3,
      teach: [
        '<c>ABCDE: Eine lebensbedrohliche Extremitätenblutung wird vor A gestoppt – Tourniquet auf der Haut, 5–10 cm proximal, nicht über dem Fibulaköpfchen, Anlagezeit dokumentieren (SAA Tourniquet).',
        'Rettung: Sofortrettung (akute Gefahr), schnelle Rettung (kritisch, nicht eingeklemmt – hier), schonende Rettung (stabil, z. B. KED).',
        'Fahrer: traumatischer Kreislaufstillstand, eingeklemmt, nur Kopf und Hals zugänglich – Reanimation im Fahrzeug nicht möglich. Kräfte zuerst für die Patientin mit Überlebenschance; der Notarzt entscheidet über den Fahrer.',
        'Nicht stillbare Blutung ohne SHT: permissive Hypotonie (BPR kritische Blutung). Tranexamsäure 15 mg/kg, max. 1 g.',
        'Vor Analgesie: SAMPLER und Kontraindikationen; bei Esketamin + Midazolam Monitoring mit EKG, SpO₂ und RR.',
        'Überforderter Azubi: mit Namen ansprechen, eine klare Aufgabe geben, nicht isolieren, Nachbesprechung und ggf. PSNV anbieten.',
        'Lange Fahrzeit zum Maximalversorger: RTH erwägen (schneller, zweiter Notarzt).'
      ],
      bpr: {
        t: 'Verkehrsunfall: kritische Beifahrerin, Fahrer im traumatischen Kreislaufstillstand', src: PT('2.2'), s: '29, 153–154',
        zeichen: ['spritzende Blutung aus offener Unterschenkelfraktur', 'Schockzeichen: Rekap 4 s, fadenförmiger Puls, RR 88 mmHg', 'zweiter Patient leblos und eingeklemmt'],
        vorgehen: ['<c>: Tourniquet', 'HWS manuell, schnelle Rettung', 'Zugang, VEL (permissive Hypotonie), Tranexamsäure', 'Analgesie mit Monitoring, Wärmeerhalt', 'Schockraum, ggf. RTH'],
        cave: ['Kein Druckverband als Erstmaßnahme bei spritzender Blutung im Schock.', 'Keine KED-Rettung bei kritischer Patientin.', 'Azubi nicht allein lassen.']
      }
    },
    // ===================================================================== 2.9
    {
      id: 'reiter', title: 'Abgeworfen beim Springtraining', cat: 'Trauma', level: 2, kg: 75,
      alarm: 'RTW 1/83-1 + NEF (ca. 10 min später): Reitanlage, Sturz vom Pferd, männlich, ca. 25 Jahre.',
      scene: 'Ein aufgeregter Pferdepfleger winkt euch zur Koppel: Der Reiter sei beim Springen abgeworfen worden, könne sich kaum bewegen und habe Schmerzen. Auf der Wiese liegt ein junger Mann auf dem Rücken, die Augen offen, und stöhnt leise. Ein Pferd ist nirgends zu sehen.',
      start: { hf: 118, rrs: 130, rrd: 80, spo2: 96, af: 18, bz: 108, temp: 37.4, gcs: 15, nrs: 8 },
      evm: [4, 5, 6],
      rhythm: 'tachy', ekg12: 'normal',
      res: {
        lage: 'Bevor ihr die Koppel betretet, fragst du den Pfleger: Das Pferd ist eingefangen und steht angebunden im Stall. Die Koppel ist sicher.',
        gefahr: 'Pferd gesichert im Stall, Tor geschlossen.',
        ersteindruck: 'Nicht kritisch: wach, spricht, rosige Haut, keine Blutung – aber Verdacht auf eine Wirbelsäulenverletzung.',
        hws: 'Manuelle In-Line-Stabilisierung des Kopfes durch deinen Kollegen.',
        stiffneck: 'HWS-Orthese angelegt (ersetzt die Ganzkörperimmobilisation nicht).',
        atemweg: 'Atemweg frei.',
        auskult: 'Vesikuläres Atemgeräusch beidseits, Thorax stabil, keine Prellmarken.',
        haut: 'Rosig, warm, leicht schweißig, Rekapillarisierung 2 s.',
        puls: 'Radialispuls kräftig, regelmäßig, {hf}/min.',
        neuro: 'Arme: Kraft und Gefühl normal. Beine: Bewegung erhalten, aber schwächer; Kribbeln in beiden Beinen, ab Nabelhöhe abwärts „wie eingeschlafen“.',
        bodycheck: 'Druck- und Klopfschmerz über der unteren Brustwirbelsäule, keine tastbare Stufe. Kopf, Thorax, Abdomen, Becken und Extremitäten unauffällig.',
        sampler: 'S: Rückenschmerz, Kribbeln in den Beinen. A: keine. M: keine. P: gesund, ca. 75 kg. L: Mittag um 12 Uhr. E: beim Sprung abgeworfen, auf den Rücken gefallen. R: –',
        opqrst: 'O: sofort beim Aufprall. P: jede Bewegung verstärkt. Q: dumpf, stechend. R: in beide Beine. S: NRS {nrs}. T: unverändert.',
        fentanyl_nasal: { t: 'Fentanyl 150 µg nasal (2 µg/kg) über MAD.', fx: { nrs: -3, hf: -6 } },
        fentanyl: { t: 'Fentanyl 50 µg langsam i.v., fraktioniert.', fx: { nrs: -3, hf: -6 } },
        esketamin: { t: 'Esketamin i.v. (0,125 mg/kg).', fx: { nrs: -4 } },
        esketamin_nasal: { t: 'Esketamin nasal 75 mg (1 mg/kg) über MAD.', fx: { nrs: -4 } },
        nalbuphin: { t: 'Nalbuphin i.v.', fx: { nrs: -3 } },
        morphin: { t: 'Morphin fraktioniert i.v.', fx: { nrs: -3 } },
        iv: 'Venöser Zugang am Handrücken.',
        vakuum: 'Mit der Schaufeltrage (drei Helfer, ohne ihn zu drehen) in die Vakuummatratze umgelagert und abgesaugt – achsengerecht fixiert.',
        ked: { t: 'KED angelegt.', warn: 'Nicht nötig: Der Patient liegt frei zugänglich – Schaufeltrage und Vakuummatratze.' },
        rautek: { t: 'Rautek-Griff.', err: 'Keine akute Gefahr: Der Rautek-Griff bewegt die Wirbelsäule unkontrolliert.' },
        schocklage: { t: 'Beine hochgelagert.', warn: 'Kein Schock – achsengerecht flach in der Vakuummatratze lassen.' },
        beruhigen: { t: 'Du antwortest ehrlich: „Ob etwas bleibt, kann heute noch niemand sagen – auch kein Arzt ohne Bildgebung. Dass du alles spürst und die Beine bewegen kannst, ist ein gutes Zeichen. Wir bewegen dich nur ganz vorsichtig und bringen dich in eine Spezialklinik.“ Er wird ruhiger.', fx: { hf: -8 } },
        nachalarm: 'RTH angefordert: schonender und schneller Transport in ein Traumazentrum mit Wirbelsäulenchirurgie (mit dem RTW 20 min).',
        voranmeldung: 'Traumazentrum mit Wirbelsäulenchirurgie voranmeldet: V.a. BWS-Verletzung mit inkomplettem neurologischem Defizit, aufsteigende Parästhesien.',
        waerme: 'Zugedeckt, Sonnenschutz.'
      },
      events: [
        { t: 4, text: 'Er fleht: „Bitte bewegt mich nicht! Bin ich jetzt querschnittsgelähmt? Sagt mir die Wahrheit!“' },
        { t: 10, text: 'Er sagt, das Kribbeln werde stärker und gehe jetzt auch in beide Hände.' }
      ],
      score: [
        { l: 'Eigenschutz: Pferd vor dem Betreten geklärt', any: ['lage', 'gefahr'], pts: 2, by: 1, why: 'Ein freilaufendes, aufgeregtes Pferd ist eine echte Gefahr für Team und Patient.' },
        { l: 'HWS manuell stabilisiert', any: ['hws'], pts: 1, by: 2, why: '' },
        { l: 'Neurologie (Motorik, Sensibilität) geprüft', any: ['neuro'], pts: 2, by: 6, why: 'Ausgangsbefund dokumentieren – nur so erkennst du eine Verschlechterung (aufsteigende Ausfälle).' },
        { l: 'Wirbelsäule inspiziert und abgetastet', any: ['bodycheck'], pts: 1, by: 8, why: 'Druck-/Klopfschmerz, Stufe, Lücke zwischen den Dornfortsätzen.' },
        { l: 'Monitoring', all: ['monitor', 'spo2', 'rr'], pts: 1, by: 10, why: 'Bradykardie + Hypotonie wären Zeichen eines neurogenen Schocks.' },
        { l: 'Analgesie', any: ['fentanyl_nasal', 'fentanyl', 'esketamin', 'esketamin_nasal', 'nalbuphin', 'morphin'], pts: 2, by: 14, why: 'NRS 8: SAA-Analgetika – nasal geht es ohne Zugang.' },
        { l: 'Zugang', any: ['iv'], pts: 1, why: '' },
        { l: 'Schaufeltrage + Vakuummatratze', any: ['vakuum'], pts: 2, why: 'Die Vakuummatratze ist die wirksamste Ganzkörperimmobilisation; die Orthese allein reicht nicht.' },
        { l: 'Ehrliche, beruhigende Kommunikation', any: ['beruhigen'], pts: 1, why: 'Keine Prognose versprechen, aber Mut machen und erklären.' },
        { l: 'Zielklinik mit Wirbelsäulenchirurgie / RTH', any: ['nachalarm', 'voranmeldung'], pts: 1, why: '' },
        { l: 'Kein Rautek-Griff', none: ['rautek'], pts: 1, why: '' }
      ],
      dx: { opts: ['Wirbelsäulenverletzung (BWS) mit inkomplettem neurologischem Defizit', 'Neurogener Schock', 'Hämorrhagischer Schock bei Beckenfraktur', 'Hyperventilation mit Parästhesien', 'Schädel-Hirn-Trauma'], ok: 0, pts: 3 },
      target: 'trauma', targetPts: 2,
      teach: [
        'Eigenschutz zuerst: Vor dem Betreten klären, wo das Pferd ist.',
        'Wirbelsäule gezielt untersuchen: Inspektion und Palpation (Druck-/Klopfschmerz, Stufe) sowie Motorik und Sensibilität aller Extremitäten – und im Verlauf wiederholen.',
        'Aufsteigende Ausfälle = zunehmendes Ödem / Raumforderung im Spinalkanal → zügig, schonend (RTH) in ein Traumazentrum mit Wirbelsäulenchirurgie.',
        'Neurogener Schock: Bradykardie, Hypotonie, warme trockene Haut (Sympathikusausfall) – hier (noch) nicht.',
        'Immobilisation: Schaufeltrage + Vakuummatratze; eine HWS-Orthese allein lässt Restbewegung zu. Orthese abwägen bei SHT (Hirndruck) oder M. Bechterew.',
        'Analgesie nach SAA: Fentanyl (nasal 2 µg/kg), Esketamin, Nalbuphin oder Morphin bei NRS ≥ 6. Prüfungstrainer 2018 nennt nur Morphin und (Es-)Ketamin.',
        'Keine Prognose versprechen – ehrlich bleiben, positive Befunde nennen, erklären, was ihr tut.'
      ],
      bpr: {
        t: 'Wirbelsäulentrauma ohne kritische Vitalfunktionen', src: PT('2.9'), s: '31, 153–154',
        zeichen: ['Rückenschmerz mit Druck-/Klopfschmerz BWS', 'Parästhesien beider Beine, später aufsteigend', 'stabile Vitalwerte, Tachykardie durch Schmerz'],
        vorgehen: ['Eigenschutz (Pferd)', 'HWS manuell, Neurologie dokumentieren', 'Analgesie nach SAA', 'Schaufeltrage + Vakuummatratze', 'RTH / Traumazentrum mit Wirbelsäulenchirurgie'],
        cave: ['Kein Rautek, kein unnötiges Drehen.', 'Orthese allein ist keine Immobilisation.', 'Keine Prognose versprechen.']
      }
    },
    // ===================================================================== 2.10
    {
      id: 'leiter', title: 'Sechs Meter von der Leiter', cat: 'Trauma', level: 3, kg: 85,
      alarm: 'RTW 1/83-1: Einfamilienhaus, Garten, Sturz von der Leiter, männlich, ca. 50 Jahre. NEF im Einsatz gebunden.',
      scene: 'Im Garten liegt ein Mann auf dem Rücken, neben ihm eine umgestürzte, weit ausgezogene Leiter. Seine Frau hat den Sturz aus etwa 6 m Höhe gesehen, kniet bei ihm und streichelt seinen Kopf. Am rechten Unterschenkel ragt Knochen aus der Wunde. Der Mann atmet schnarchend, aus dem Mund läuft Blut.',
      start: { hf: 164, rrs: 75, rrd: 50, spo2: 64, af: 34, bz: 140, temp: 35.8, gcs: 7, nrs: 0, etco2: 30 },
      evm: [1, 2, 4],
      rhythm: 'tachy', ekg12: 'normal',
      drift: [
        { k: 'spo2', d: -2, lim: -16, until: ['entlastung'] },
        { k: 'rrs', d: -2.5, lim: -25, until: ['entlastung'] },
        { k: 'hf', d: 1, lim: 12, until: ['entlastung'] },
        { k: 'temp', d: -0.04, lim: -1, until: ['waerme'] }
      ],
      res: {
        lage: 'Sicher: Garten, Leiter liegt am Boden, keine Stromleitung in der Nähe. Der Patient ist von allen Seiten zugänglich. Ihr seid allein – NEF gebunden.',
        ersteindruck: 'Kritisch: nicht erweckbar, schnarchende Atmung mit Blut im Mund, grau-blass.',
        atemweg: 'Blut im Mund-Rachen-Raum, schnarchendes Atemgeräusch – A-Problem.',
        absaugen: { t: 'Unter manueller HWS-Stabilisierung kurz auf die Seite gedreht (Log-Roll), Blut läuft ab, mit dem starren Katheter abgesaugt: Atemweg frei.', fx: { spo2: 4 } },
        esmarch: { t: 'Esmarch-Handgriff (ohne Überstrecken): etwas freier.', fx: { spo2: 1 } },
        guedel: 'Guedeltubus wird toleriert – die Schutzreflexe sind abgeschwächt.',
        wendl: { t: 'Wendltubus eingelegt.', warn: 'Blut aus dem Mund nach Kopfanprall: auf Zeichen einer Schädelbasis- / Mittelgesichtsverletzung achten (Wendl mit Vorsicht).' },
        hws: 'Dein Kollege stabilisiert die HWS manuell.',
        af: 'Atemfrequenz {af}/min, flach.',
        auskult: 'Rechts kein Atemgeräusch, links abgeschwächt. Die rechte Thoraxseite bewegt sich kaum mit, große Prellmarke rechts. Halsvenen gestaut.',
        o2: { t: 'O₂ 15 l/min über Maske mit Reservoir.', fx: { spo2: 4 } },
        beutel: { t: 'Assistierte Beutel-Masken-Beatmung mit O₂.', fx: { spo2: 5 } },
        entlastung: { t: 'Thoraxentlastungspunktion rechts im 2. ICR Medioklavikularlinie (Monaldi) mit Kanüle > 8 cm am Oberrand der Rippe: Luft zischt heraus. Die Halsvenen fallen zusammen, der Radialispuls wird wieder schwach tastbar.', fx: { spo2: 18, rrs: 20, hf: -20 } },
        haut: 'Grau-blass, kaltschweißig, Rekapillarisierung 5 s.',
        puls: 'Radialispuls nicht tastbar, Carotispuls schwach, {hf}/min.',
        bodycheck: 'Prellmarke rechter Oberbauch mit Abwehrspannung, Prellmarke am Becken rechts, offene Unterschenkelfraktur rechts (Grad III) mit mäßiger Blutung. Keine weiteren Blutungen nach außen.',
        beckenschlinge: { t: 'Beckenschlinge auf Höhe der Trochanteren angelegt, Knie fixiert, Anlagezeit notiert.', fx: { rrs: 6, hf: -4 } },
        druckverband: 'Druckverband auf die Unterschenkelwunde – die mäßige Blutung steht.',
        tourniquet: { t: 'Tourniquet angelegt.', warn: 'Mäßige Blutung, mit Druckverband stillbar: SAA Tourniquet – nicht indiziert, wenn die Blutung mit anderen Mitteln zu stillen ist.' },
        pupillen: 'Anisokorie: rechte Pupille weit und lichtstarr, linke eng und reagiert.',
        iv: 'Nach einem Fehlversuch ein dünner Zugang (20 G) am Handrücken – für Volumen kaum geeignet.',
        io: 'i.o.-Zugang am proximalen Humerus rechts – gute Flussrate.',
        vel: { t: 'VEL 1.000 ml zügig, Ziel Normotonie wegen SHT.', fx: { rrs: 12, hf: -8 } },
        txa: 'Tranexamsäure 1 g als Kurzinfusion über 15 min.',
        esketamin: { t: 'Esketamin gegeben.', err: 'SAA Esketamin: Kontraindikation bei schwerer Bewusstseinsstörung (GCS 7) und gesteigertem Hirndruck (Anisokorie).' },
        fentanyl: { t: 'Fentanyl gegeben.', err: 'SAA Fentanyl: Kontraindikation bei schwerer Bewusstseinsstörung (Sopor / Koma).' },
        vakuum: 'Zügig mit der Schaufeltrage in die Vakuummatratze – keine Zeit verlieren.',
        ked: { t: 'KED angelegt.', warn: 'Frei zugänglich und transportdringlich: keine zeitaufwendige Rettung.' },
        waerme: { t: 'Rettungsdecke, Decken, RTW vorgeheizt.', fx: { temp: 0.3 } },
        kapno: 'Kapnografie (Maske): etCO₂ {etco2} mmHg.',
        abschirmen: 'Du bittest die Ehefrau, am Kopf ihres Mannes zu bleiben und mit ihm zu sprechen, aber nicht an ihm zu rütteln. Ein Nachbar kümmert sich um sie. Kein Scheinauftrag – sie soll sich nicht weggeschickt fühlen.',
        beruhigen: 'Du sagst ihr ruhig und klar: „Wir tun genau jetzt das Wichtigste. Bleiben Sie bei ihm.“',
        nachalarm: 'Notarzt nachgefordert: Die Leitstelle schickt den RTH, Treffpunkt am Sportplatz zwei Straßen weiter.',
        na: 'Kein NEF frei – die Leitstelle alarmiert den RTH.',
        voranmeldung: 'Schockraum der Uniklinik (10 min) voranmeldet: Sturz aus 6 m, Spannungspneu rechts entlastet, Schock, Becken- und Bauchtrauma, SHT mit Anisokorie, GCS 7.'
      },
      events: [
        { t: 2, text: 'Die Sättigung fällt weiter, die Lippen werden grau.', unless: ['entlastung'] },
        { t: 3, text: 'Die Ehefrau schreit: „Tun Sie doch endlich was! Er stirbt!“' },
        { after: 'entlastung', d: 1, text: 'Nach der Entlastung: SpO₂ steigt, die Halsvenen sind nicht mehr gestaut. Jetzt weiter mit C – Becken, Abdomen, Zugang.' }
      ],
      score: [
        { l: 'A: Blut abgesaugt (Log-Roll)', any: ['absaugen'], pts: 2, by: 2, why: 'Erst den Atemweg frei – sonst hilft keine weitere Maßnahme.' },
        { l: 'HWS manuell stabilisiert', any: ['hws'], pts: 1, by: 2, why: '' },
        { l: 'B: Spannungspneumothorax erkannt', any: ['auskult'], pts: 1, by: 4, why: 'Gestaute Halsvenen, fehlendes Atemgeräusch rechts, Schock, Hypoxie.' },
        { l: 'Thoraxentlastungspunktion', any: ['entlastung'], pts: 3, by: 6, why: 'SAA Thoraxentlastung: 2. ICR MCL oder 4. ICR vordere Axillarlinie, Kanüle > 8 cm, Oberrand der Rippe.' },
        { l: 'Sauerstoff / Beatmung', any: ['o2', 'beutel'], pts: 1, by: 6, why: '' },
        { l: 'Notarzt / RTH nachgefordert', any: ['nachalarm', 'na'], pts: 1, by: 5, why: 'Allein mit einem kritischen Polytrauma: früh Notarzt anfordern.' },
        { l: 'C: Abdomen als Blutungsquelle erkannt', any: ['ab_pa', 'bodycheck'], pts: 1, by: 12, why: 'Prellmarke und Abwehrspannung im rechten Oberbauch (Leber) + Schock: Load and go, Schockraum mit Chirurgie.' },
        { l: 'Beckenschlinge', any: ['beckenschlinge'], pts: 2, by: 12, why: 'Prellmarke am Becken + Schock: früh Beckenschlinge (BPR kritische Blutung).' },
        { l: 'Zugang (i.o. bei zentralisierten Venen)', any: ['io', 'iv'], pts: 1, by: 12, why: 'Humerus proximal: hohe Flussrate.' },
        { l: 'VEL + Tranexamsäure', all: ['vel', 'txa'], pts: 2, by: 18, why: 'Mit SHT keine permissive Hypotonie – Ziel Normotonie.' },
        { l: 'Pupillen geprüft (SHT)', any: ['pupillen'], pts: 1, why: '' },
        { l: 'Keine Analgetika bei GCS 7 / Hirndruck', none: ['esketamin', 'fentanyl'], pts: 1, why: 'Sopor/Koma und Hirndruck sind Kontraindikationen.' }
      ],
      dx: { opts: ['Polytrauma: Spannungspneumothorax rechts, hämorrhagischer Schock (Abdomen / Becken), SHT mit Einklemmungszeichen', 'Isolierter Spannungspneumothorax', 'Isoliertes schweres SHT', 'Perikardtamponade', 'Neurogener Schock bei HWS-Verletzung'], ok: 0, pts: 3 },
      target: 'trauma', targetPts: 3,
      teach: [
        'Treat first what kills first: A (Blut absaugen, Log-Roll) → B (Spannungspneu entlasten) → C (Becken, Zugang, Volumen, TXA) – nach jeder Schlüsselmaßnahme neu ABCDE.',
        'Spannungspneumothorax: gestaute Halsvenen, einseitig fehlendes Atemgeräusch, Hypoxie, obstruktiver Schock. SAA Thoraxentlastung: 2. ICR MCL (Monaldi) oder 4. ICR vordere Axillarlinie (Bülau), Kanüle > 8 cm, Oberrand der Rippe. Prüfungstrainer 2018: 14/12 G, 8 cm.',
        'Erfolg der Entlastung: Luft entweicht, Halsvenen fallen zusammen, SpO₂ und Puls bessern sich.',
        'i.o.-Zugang bei zentralisierten Venen bzw. nach erfolglosen Versuchen; proximaler Humerus mit hohem Fluss.',
        'SHT + Blutung: keine permissive Hypotonie (SAA: nur ohne Kontraindikation) – Ziel Normotonie.',
        'Esketamin und Opioide: Kontraindikation bei Sopor / Koma, Esketamin zusätzlich bei Hirndruck.',
        'Kritischer Patient mit innerer Blutung = Transportpriorität: zügig Schaufeltrage / Vakuummatratze, kurze Zeit vor Ort, Notarzt / RTH früh.'
      ],
      bpr: {
        t: 'Kritisches Polytrauma ohne Notarzt', src: PT('2.10'), s: '22, 30, 32, 153–154',
        zeichen: ['Blut im Mund, schnarchende Atmung', 'gestaute Halsvenen, Atemgeräusch rechts fehlt, SpO₂ 64 %', 'RR 75/50, HF 164, Rekap 5 s', 'GCS 7, Anisokorie'],
        vorgehen: ['Log-Roll, absaugen, HWS manuell', 'Thoraxentlastung rechts', 'Beckenschlinge, i.o., VEL, TXA', 'Notarzt / RTH, Schockraum'],
        cave: ['Bei SHT keine permissive Hypotonie.', 'Keine Analgetika bei GCS 7.', 'Kein Tourniquet bei stillbarer Blutung.']
      }
    },
    // ===================================================================== 3.7
    {
      id: 'unterschenkel', title: 'Von der Stoßstange erfasst', cat: 'Trauma', level: 2, kg: 78,
      alarm: 'RTW 1/83-1: Stadtrand, Fußgänger von Pkw erfasst, männlich, ca. 30 Jahre, ansprechbar.',
      scene: 'Die Polizei sichert die Straße, ein Beamter kniet neben einem jungen Mann, der vor einem Pkw auf dem Asphalt liegt. Die Fahrzeugfront ist unbeschädigt. Er verzieht das Gesicht: „Geben Sie mir was gegen die Schmerzen – mein Bein!“ Die Hose am rechten Unterschenkel ist leicht blutig. Eine Halskrause will er auf keinen Fall.',
      start: { hf: 102, rrs: 145, rrd: 88, spo2: 97, af: 22, bz: 104, temp: 36.8, gcs: 15, nrs: 9 },
      evm: [4, 5, 6],
      rhythm: 'sinus', ekg12: 'normal',
      res: {
        lage: 'Einsatzstelle durch die Polizei gesichert. Mechanismus: von der Stoßstange erfasst, niedrige Geschwindigkeit, keine Fahrzeugdeformierung.',
        ersteindruck: 'Nicht kritisch: wach, spricht, keine relevante Blutung, ABC stabil.',
        atemweg: 'Atemweg frei.',
        auskult: 'Seitengleich belüftet, Thorax unauffällig.',
        haut: 'Warm, rosig, Rekapillarisierung 2 s.',
        puls: 'Radialispuls kräftig, {hf}/min.',
        kleidung: 'Hose aufgeschnitten: offene, dislozierte Unterschenkelfraktur rechts, Tibia und Fibula sichtbar, Wunde etwa 10 cm, mit Straßenschmutz. Kaum Blutung. Der Fuß steht nach außen, der Unterschenkel ist stark geschwollen und gespannt.',
        neuro: 'DMS rechts: Fußpulse nicht tastbar, Fuß blass und kühl, Gefühl am Fußrücken vermindert, Zehen kaum beweglich. Links unauffällig.',
        bodycheck: 'Sonst keine Verletzungen. Kein Druckschmerz über der Wirbelsäule, keine Neurologie außer am rechten Fuß, nicht intoxikiert – aber eine schmerzhafte, ablenkende Verletzung.',
        stiffneck: { t: 'Er lehnt die Orthese erneut ab.', warn: 'NEXUS positiv (ablenkende Verletzung), aber der Patient ist einwilligungsfähig: aufklären, Ablehnung dokumentieren, Bewegung des Kopfes vermeiden lassen.' },
        hws: 'Er hält den Kopf von sich aus ruhig; du erklärst, warum.',
        sampler: 'S: Schmerzen rechter Unterschenkel, Fuß „taub“. A: keine. M: keine. P: gesund, ca. 78 kg. L: Mittagessen vor 30 min. E: beim Überqueren der Straße, Fahrer abgelenkt (Handy). R: –',
        opqrst: 'O: beim Aufprall. P: jede Bewegung. Q: stechend, „Druck“. R: Unterschenkel. S: NRS {nrs}. T: zunehmend.',
        iv: 'Venöser Zugang 18 G am linken Unterarm, VEL läuft langsam.',
        o2: 'O₂ über Nasenbrille während der Analgosedierung, Beatmungsbeutel und Absaugung liegen bereit.',
        esketamin: { t: 'Esketamin 10 mg i.v. (0,125 mg/kg), nach 1–2 min deutliche Schmerzlinderung.', fx: { nrs: -5, rrs: 8, hf: 6 } },
        midazolam_analgo: 'Midazolam 2 mg langsam i.v. (Kombination mit Esketamin, Pat. > 50 kg).',
        esketamin_nasal: { t: 'Esketamin nasal 78 mg (1 mg/kg) über MAD.', fx: { nrs: -4 } },
        fentanyl: { t: 'Fentanyl 50 µg langsam i.v.', fx: { nrs: -3 } },
        fentanyl_nasal: { t: 'Fentanyl nasal (2 µg/kg) über MAD.', fx: { nrs: -3 } },
        reposition: 'Nach der Analgesie: Dein Kollege hält am Knie gegen, du ziehst am Fuß in der Längsachse und bringst den Unterschenkel in einer zügigen Bewegung in die Achse. Danach ist der Fußpuls wieder tastbar, der Fuß wird rosig.',
        schiene: 'Vakuumschiene über Knie- und Sprunggelenk unter leichtem Zug angelegt, Wunde frei zugänglich abgedeckt.',
        steril: 'Grober Schmutz mit steriler VEL abgespült, Wunde steril abgedeckt – keine Manipulation in der Wunde.',
        vakuum: 'Zusätzlich in der Vakuummatratze gelagert.',
        kuehlen: 'Kühlung von außen über der Schiene.',
        waerme: 'Zugedeckt.',
        voranmeldung: 'Lokales Traumazentrum (5 min) voranmeldet: offene Unterschenkelfraktur Grad III, nach Reposition DMS wieder intakt, Verdacht auf beginnendes Kompartmentsyndrom.',
        nachalarm: 'Kein Notarzt nötig: nicht kritisch, Analgesie und Reposition nach SAA möglich.'
      },
      events: [
        { t: 12, text: 'Trotz Analgesie klagt er über einen „brennenden, unerträglichen Druck“ im Unterschenkel. Die Wade fühlt sich prall-hart an.' }
      ],
      score: [
        { l: 'Lage und Mechanismus erfasst', any: ['lage'], pts: 1, by: 2, why: '' },
        { l: 'Als nicht kritisch eingestuft', any: ['ersteindruck'], pts: 1, by: 2, why: 'Kein ABC-Problem – Zeit für gründliche Untersuchung und Analgesie.' },
        { l: 'Fraktur freigelegt und inspiziert', any: ['kleidung'], pts: 1, by: 5, why: 'Sichere Frakturzeichen: offene Fraktur, Fehlstellung, abnorme Beweglichkeit, Krepitation.' },
        { l: 'DMS vor jeder Maßnahme', any: ['neuro'], pts: 2, by: 6, why: 'Fehlender Fußpuls + Gefühlsstörung = Durchblutungsstörung → Reposition nötig.' },
        { l: 'Monitoring vor Analgosedierung', all: ['monitor', 'spo2', 'rr'], pts: 1, by: 8, why: 'EKG, SpO₂, RR sind Pflicht bei Esketamin + Midazolam.' },
        { l: 'Analgosedierung Esketamin + Midazolam i.v.', all: ['iv', 'esketamin', 'midazolam_analgo'], pts: 2, by: 14, why: 'SAA: 0,125 mg/kg Esketamin, Kombination mit Midazolam 2 mg (> 50 kg) empfohlen.' },
        { l: 'Reposition (achsengerechte Immobilisation)', any: ['reposition'], pts: 2, by: 18, why: 'SAA Achsengerechte Immobilisation: dislozierte Fraktur mit Durchblutungsstörung → Zug distal, Gegenhalt proximal.' },
        { l: 'DMS nach der Reposition kontrolliert', after: ['neuro', 'reposition'], pts: 1, why: 'Vor und nach jeder Reposition / Schienung.' },
        { l: 'Schienung über zwei Gelenke', any: ['schiene'], pts: 1, why: '' },
        { l: 'Wunde gespült und steril abgedeckt', any: ['steril'], pts: 1, why: 'Grob spülen, keine Manipulation in der Wunde.' }
      ],
      dx: { opts: ['Offene, dislozierte Unterschenkelfraktur Grad III mit Durchblutungsstörung', 'Geschlossene Unterschenkelfraktur', 'Kniegelenksluxation', 'Achillessehnenruptur', 'Polytrauma mit hämorrhagischem Schock'], ok: 0, pts: 3 },
      target: 'na', targetPts: 2,
      teach: [
        'Nicht kritisch heißt: Zeit für die erweiterte Untersuchung von Kopf bis Fuß, DMS an allen Extremitäten und vollständige Vitalwerte.',
        'Offene Fraktur Grad III: große Wunde (hier 10 cm), freiliegender Knochen, ausgedehnter Weichteilschaden, ggf. Gefäß-/Nervenschaden. Blutverlust Unterschenkel bis etwa 1 l (Lehrbuch).',
        'Sichere Frakturzeichen: offene Fraktur, Fehlstellung, abnorme Beweglichkeit, Krepitation. Unsicher: Schmerz, Schwellung, Funktionsverlust.',
        'SAA Achsengerechte Immobilisation: bei Durchblutungsstörung nach Analgesie Zug distal, Gegenhalt proximal, in einer zügigen Bewegung; DMS vor und nach, Schiene über zwei Gelenke.',
        'Analgosedierung: Esketamin 0,125 mg/kg i.v. + Midazolam 2 mg (> 50 kg); KI prüfen (u. a. ACS, RR > 180/100, Hirndruck), Monitoring, Beatmungsbereitschaft.',
        'Wunde grob spülen, steril abdecken, keine Manipulation. Kompartmentsyndrom: unverhältnismäßiger, brennender Schmerz, pralle Loge, Gefühlsstörung – keine einschnürenden Verbände, zügig in die Klinik.',
        'NEXUS positiv (ablenkende Verletzung), Patient lehnt die Orthese ab: aufklären und dokumentieren – er ist einwilligungsfähig.'
      ],
      bpr: {
        t: 'Isolierte offene Unterschenkelfraktur', src: PT('3.7'), s: '31, 50, 61',
        zeichen: ['offene, dislozierte Unterschenkelfraktur', 'Fußpuls fehlt, Gefühl vermindert', 'NRS 9, Schwellung, gespannte Loge'],
        vorgehen: ['DMS, Monitoring, Zugang', 'Esketamin + Midazolam i.v.', 'Reposition, Schiene über zwei Gelenke, DMS erneut', 'Wunde spülen und steril abdecken', 'Traumazentrum, auf Kompartmentsyndrom achten'],
        cave: ['Keine Reposition ohne Analgesie.', 'Keine Manipulation in der Wunde.', 'Keine einschnürenden Verbände.']
      }
    }
  ];
  NEW.forEach(c => window.ET_CASES.push(c));
})();
