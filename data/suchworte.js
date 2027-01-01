/* Suchwörter für die Suche im Tab Einsatz und bei den Medikamenten (Kritik 21, F2 / F4 / F15).
 * Problem: Im SAA-Text steht „Bronchialobstruktion“ oder „ACS“, gesucht wird „Asthma“ oder „STEMI“.
 *
 * THEMEN: je BPR (s = Seite in SAA/BPR 2025) die Alltagswörter und die Treffer in der Reihenfolge des BPR.
 *   w  Hauptwörter (eines davon muss gesucht sein; der Anfang ab 3 Buchstaben genügt)
 *   z  Zusatzwörter, die allein nichts auslösen („Kind“, „Säugling“)
 *   l  Medikament 'id' oder 'id:anwendung' (Anwendung aus data/dosis.js, wird am Treffer gleich geöffnet: „Asthma“ → Prednisolon 80 mg,
 *      nicht die 250 mg der Anaphylaxie) oder ein Link '#/…' (Algorithmus, Score, Maßnahme, Krankheitsbild; steht vor den Medikamenten).
 *      Jedes Medikament, das im BPR dieser Seite genannt ist (data/drugs.js, Liste BPR), steht hier – der Selbsttest prüft das.
 * MEHR: weitere Suchwörter für einzelne Einträge (Link → Wörter): Leitsymptome, Reanimation, invasive Maßnahmen.
 * KRANK: Alltagswörter je Krankheitsbild und Verdachtsdiagnose (id aus data/krankheitsbilder bzw. data/klinbilder; gleiche id = gilt für beide).
 *   Nur Wörter, die jemand sucht und die nicht schon im Titel stehen. Sie zählen vor Treffern, die nur irgendwo im Text stehen.
 * FAELLE: Suchwörter je Fall (id → Kürzel, Zweitnamen, Alltagswörter), nur für die Suche im Tab Training → Fälle. Titel, Alarmierung,
 *   Szene, Diagnose und BPR-Name sind schon im Index – hier steht nur, was dort fehlt.
 * FREMD: Wirkstoffe ohne SAA, die ähnlich klingen – statt „Meintest du …“ kommt ein klarer Hinweis.
 */
window.ET_SUCH = {
  THEMEN: [
    { s: 85, w: 'Reanimation Wiederbelebung Kreislaufstillstand Herzstillstand Herz-Kreislauf-Stillstand CPR ALS Kammerflimmern VF pVT Asystolie PEA', z: 'Erwachsene', l: ['#/reanimation/zeige/als', 'adre:rea', 'amiodaron:rea', 'lidocain:rea'] },
    { s: 87, w: 'Reanimation Wiederbelebung Kinderreanimation Kreislaufstillstand Herzstillstand Herz-Kreislauf-Stillstand CPR PLS', z: 'Kind Kinder Säugling Saeugling Baby', l: ['#/reanimation/zeige/pls', 'sauerstoff', 'adre:rea', 'amiodaron:rea', 'lidocain:rea'] },
    { s: 91, w: 'Reanimation Neugeborenenreanimation Kreislaufstillstand CPR NLS', z: 'Neugeborenes Neugeborene Säugling Saeugling Baby', l: ['#/reanimation/zeige/nls', 'adre:rea'] },
    { s: 96, w: 'Dyspnoe Atemnot Luftnot', l: ['#/leitsymptome/zeige/dyspnoe', 'sauerstoff'] },
    { s: 98, w: 'Blutung Blutungen Verbluten Hämorrhagie hämorrhagischer', z: 'Kritische Starke Schock Trauma', l: ['#/leitsymptome/zeige/blutung', 'vel', 'txa'] },
    { s: 104, w: 'Schmerz Schmerzen Analgesie Schmerztherapie', z: 'Starke', l: ['#/leitsymptome/zeige/schmerzen', 'paracetamol:iv', 'ibuprofen', 'butylscopolamin', 'morphin', 'nalbuphin', 'fentanyl', 'esketamin', 'midazolam:analgo', 'dimenhydrinat:iv', 'sauerstoff'] },
    { s: 106, w: 'Schock Volumenmangel Hypovolämie', l: ['#/leitsymptome/zeige/schock', 'vel'] },
    { s: 113, w: 'A-Problem Atemwegsverlegung Zungenschwellung', z: 'Erwachsene', l: ['sauerstoff', 'adre:neb'] },
    { s: 114, w: 'Aortensyndrom Aortendissektion Dissektion Aortenaneurysma', z: 'Akutes', l: ['sauerstoff', 'urapidil'] },
    { s: 116, w: 'ACS STEMI NSTEMI OMI Herzinfarkt Myokardinfarkt Infarkt Koronarsyndrom Angina', z: 'Akutes Pectoris', l: ['#/leitsymptome/zeige/brustschmerz', 'ass:iv', 'heparin', 'morphin', 'dimenhydrinat:iv', 'metoprolol', 'midazolam:analgo', 'sauerstoff'] },
    { s: 118, w: 'Anaphylaxie Allergie allergisch allergische anaphylaktischer Insektenstich Wespenstich Bienenstich', z: 'Schock Reaktion', l: ['adre:im', 'sauerstoff', 'vel', 'dimetinden', 'predni:anaph', 'salbu'] },
    { s: 120, w: 'Gefäßverschluss Beinischämie', z: 'Arterieller Verschluss', l: ['heparin'] },
    { s: 121, w: 'Tracheostoma Trachealkanüle', l: ['sauerstoff'] },
    { s: 123, w: 'Bronchialobstruktion Asthma Asthmaanfall COPD Bronchospasmus Bronchospastik Spastik Giemen', z: 'Exazerbation exazerbierte Anfall Kind', l: ['salbu', 'ipra', 'predni:obstr', 'adre:neb', 'sauerstoff'] },
    { s: 125, w: 'Dehydratation Dehydrierung Exsikkose Austrocknung', l: ['vel'] },
    { s: 127, w: 'Geburt Geburtsbegleitung Entbindung', l: ['vel'] },
    { s: 129, w: 'Hyperglykämie Überzucker Überzuckerung Ueberzucker Ketoazidose DKA', l: ['vel'] },
    { s: 131, w: 'Hypertensiver Hypertensive Hypertonie Bluthochdruck Hochdruckkrise Blutdruckkrise', z: 'Krise Notfall Entgleisung', l: ['urapidil', 'sauerstoff'] },
    { s: 133, w: 'Hypoglykämie Unterzucker Unterzuckerung Hypo', l: ['glukose', 'glucagon'] },
    { s: 135, w: 'Hypothermie Unterkühlung Unterkuehlung', l: ['vel', 'sauerstoff'] },
    { s: 137, w: 'Bradykardie AV-Block', z: 'Instabile', l: ['#/invasiv/pacer', 'atropin', 'adre:brady', 'sauerstoff'] },
    { s: 139, w: 'Tachykardie SVT Kammertachykardie Breitkomplextachykardie Schmalkomplextachykardie', z: 'Instabile ventrikuläre supraventrikuläre', l: ['#/invasiv/kardioversion', 'sauerstoff'] },
    { s: 141, w: 'Intoxikation Vergiftung Überdosis Überdosierung Ueberdosis Opioidintoxikation Heroin', z: 'Opioid Opiat Drogen', l: ['naloxon', 'sauerstoff'] },
    { s: 141, w: 'Rauchgas Rauchgasvergiftung Rauchvergiftung Kohlenmonoxid CO CO-Vergiftung CO-Intoxikation', z: 'Vergiftung Intoxikation', l: ['sauerstoff'] },
    { s: 143, w: 'Lungenödem Lungenoedem Herzinsuffizienz Linksherzinsuffizienz', z: 'Kardiales Dekompensierte Akute', l: ['#/invasiv/cpap', 'sauerstoff', 'nitro', 'furosemid'] },
    { s: 145, w: 'Krampfanfall Krampf Epilepsie epileptischer Epilepticus', z: 'Status Anfall Erwachsene', l: ['midazolam:nasal', 'vel'] },
    { s: 147, w: 'Fieberkrampf Krampfanfall Krampf Epilepsie epileptischer', z: 'Kind Kinder Anfall', l: ['midazolam:buccal', 'paracetamol:rektal', 'ibuprofen:po', 'vel'] },
    { s: 149, w: 'Lungenarterienembolie Lungenembolie LAE Embolie', l: ['#/einsatz-scores/wells', '#/einsatz-scores/spesi', 'heparin', 'sauerstoff'] },
    { s: 151, w: 'Pseudokrupp Krupp Krupphusten Laryngotracheobronchitis', z: 'Kind Kleinkind Säugling', l: ['predni:krupp', 'adre:neb', 'sauerstoff'] },
    { s: 153, w: 'Polytrauma Schwerverletzter Schwerverletzt', l: ['vel', 'sauerstoff'] },
    { s: 155, w: 'Schlaganfall Apoplex Stroke Hirninfarkt Insult', l: ['#/einsatz-scores/befast', 'sauerstoff', 'urapidil', 'vel', 'glukose'] },
    { s: 157, w: 'Sepsis Blutvergiftung septischer', z: 'Schock', l: ['#/einsatz-scores/qsofa', '#/einsatz-scores/news2', 'sauerstoff', 'vel'] },
    { s: 161, w: 'Verbrennung Verbrennungen Verbrühung Brandverletzung VKOF', z: 'Thermische Verletzung', l: ['vel', '#/krankheitsbilder/zeige/verbrennung'] }
  ],
  MEHR: {
    '#/invasiv/pacer': 'Pacer Pacing Schrittmacher Herzschrittmacher',
    '#/invasiv/kardioversion': 'Kardioversion Cardioversion Stromstoß Elektroschock',
    '#/invasiv/nasal': 'MAD nasal Zerstäuber Nasenspray Nase',
    '#/invasiv/entlastung': 'Spannungspneumothorax Spannungspneu Pneu Nadeldekompression Dekompression Thoraxpunktion',
    '#/invasiv/io': 'intraossär EZ-IO Bohrer Knochenbohrer Knochenzugang Knochennadel',
    '#/invasiv/iv': 'Venenzugang Venenkatheter Venenverweilkanüle Braunüle Viggo Venflon Kanüle Nadel',
    '#/invasiv/im': 'i.m. Spritze Muskel Oberschenkel',
    '#/invasiv/ega': 'SGA supraglottisch Larynxtubus Larynxmaske Atemwegssicherung Intubation',
    '#/invasiv/laryngo': 'Magillzange Fremdkörper Verschlucken Intubation',
    '#/invasiv/cpap': 'Beatmung Atemmaske Überdruckbeatmung PEEP',
    '#/invasiv/absaugen': 'Tracheostoma Trachealkanüle Sekret',
    '#/invasiv/tourniquet': 'Abbinden Abbindung Blutstillung',
    '#/invasiv/becken': 'Beckengurt Beckenbruch Beckenfraktur',
    '#/invasiv/achse': 'Stiffneck Halskrause HWS Wirbelsäule Vakuummatratze Spineboard Schaufeltrage',
    '#/invasiv/defi': 'Defi AED Defibrillator Stromstoß Elektroschock Kammerflimmern',
    '#/reanimation/zeige/als': 'Stromstoß Elektroschock Defi AED Defibrillation Herzdruckmassage',
    '#/reanimation/zeige/pls': 'Stromstoß Elektroschock Defi AED Defibrillation Herzdruckmassage Kindernotfall',
    '#/reanimation/zeige/neugeborene': 'Geburt Abnabeln Baby Säugling APGAR',
    '#/reanimation/zeige/postrosc': 'ROSC Temperaturmanagement',
    '#/leitsymptome/zeige/dyspnoe': 'Kurzatmigkeit Erstickungsgefühl Asthma COPD Lungenödem Lungenembolie',
    '#/leitsymptome/zeige/brustschmerz': 'Brustschmerzen Brustenge Thoraxschmerz Thoraxschmerzen Lungenembolie Aortendissektion Spannungspneu',
    '#/leitsymptome/zeige/tloc': 'Ohnmacht ohnmächtig Kollaps Kreislaufkollaps bewusstlos Bewusstlosigkeit umgekippt',
    '#/leitsymptome/zeige/neuro': 'Lähmung Lähmungen gelähmt Kopfschmerz Kopfschmerzen Sprachstörung Verwirrtheit verwirrt bewusstlos Bewusstlosigkeit Schlaganfall Krampfanfall Hirnblutung Schwindel',
    '#/leitsymptome/zeige/schmerzen': 'Bauchschmerz Bauchschmerzen Bauchweh Kopfschmerz Kopfschmerzen Rückenschmerz Rückenschmerzen Kolik Schmerzmittel',
    '#/leitsymptome/zeige/schock': 'Kreislaufversagen Kreislaufschock',
    '#/leitsymptome/zeige/blutung': 'Blutverlust Blutstillung Amputation'
  },
  KRANK: {
    acs: 'Herzinfarkt Herzanfall Myokardinfarkt Infarkt STEMI NSTEMI OMI Hinterwandinfarkt Vorderwandinfarkt Brustschmerz Brustschmerzen Brustenge',
    lungenoedem: 'Wasserlunge Herzschwäche Linksherzinsuffizienz Atemnot Luftnot', hypertensiv: 'Bluthochdruck Hochdruckkrise Blutdruckkrise Hypertensive Krise',
    aorta: 'Aortendissektion Dissektion Aortenriss Aortenruptur Aortenaneurysma Bauchaortenaneurysma', lae: 'Lungenembolie Embolie Blutgerinnsel Atemnot Luftnot',
    arterie: 'Beinischämie Gefäßverschluss Beinarterie', brady: 'AV-Block Schrittmacher Pacer', tachy: 'Herzrasen SVT VT Kammertachykardie Herzrhythmusstörung Herzrhythmusstörungen',
    schock: 'Kreislaufversagen Volumenmangel Volumenmangelschock Blutvergiftung Sepsis', schlaganfall: 'Apoplex Stroke Hirninfarkt Insult Hirnschlag Lähmung Sprachstörung',
    herzinsuff: 'Herzschwäche Herzversagen Rechtsherzinsuffizienz', kardiogen: 'Herzschwäche Herzversagen', endokarditis: 'Herzklappenentzündung Herzinnenhautentzündung', myokarditis: 'Herzmuskelentzündung',
    perikarditis: 'Herzbeutelentzündung Herzbeuteltamponade Perikarderguss', tamponade: 'Herzbeuteltamponade Perikarderguss', khk: 'Herzenge Brustenge', synkope: 'Ohnmacht ohnmächtig Kollaps Kreislaufkollaps umgekippt',
    tvt: 'Thrombose Beinvenenthrombose Blutgerinnsel', asthma: 'Atemnot Luftnot Bronchialobstruktion Asthmaanfall Giemen', copd: 'Raucherlunge Lungenemphysem Emphysem Atemnot Luftnot Bronchialobstruktion',
    icb: 'Hirnblutung Gehirnblutung Schlaganfall Stroke Kopfschmerz Kopfschmerzen', sab: 'Hirnblutung Gehirnblutung Vernichtungskopfschmerz Kopfschmerz Kopfschmerzen Aneurysma',
    krampfanfall: 'Epilepsie epileptischer', krampf: 'Epilepsie epileptischer', krampfkind: 'Epilepsie epileptischer Kinder', fieberkrampf: 'Kind Kinder Epilepsie',
    anaphylaxie: 'Allergie allergische Reaktion allergischer Insektenstich Wespenstich Bienenstich', angiooedem: 'Quincke-Ödem Zungenschwellung', fremdkoerper: 'Verschlucken Ersticken Bolus',
    hypervent: 'Panikattacke Panik Hyperventilation', tracheo: 'Trachealkanüle', pneumonie: 'Lungenentzündung', hypo: 'Unterzucker Unterzuckerung', dka: 'Überzucker Überzuckerung Hyperglykämie DKA Diabetes',
    exsikkose: 'Austrocknung Dehydrierung Flüssigkeitsmangel', sepsis: 'Blutvergiftung', opioid: 'Überdosis Überdosierung Heroin Drogen Vergiftung', co: 'Rauchgasvergiftung Rauchvergiftung Vergiftung CO',
    alkylphosphat: 'Insektizid Pflanzenschutzmittel E605 Vergiftung', kindvergiftung: 'Vergiftung Überdosis', intox: 'Vergiftung Überdosis Überdosierung Drogen Heroin Rauchgasvergiftung Rauchvergiftung Kohlenmonoxid',
    gallenkolik: 'Gallensteine Bauchschmerz Bauchschmerzen', pbd: 'Kinder Säugling Baby', krupp: 'Krupphusten', epiglottitis: 'Kehldeckelentzündung',
    notgeburt: 'Geburt Entbindung Hausgeburt Wehen Nachblutung', geburt: 'Entbindung Hausgeburt Wehen Presswehen', atonie: 'Nachblutung PPH', eug: 'EUG Eileiterschwangerschaft Bauchschmerz Bauchschmerzen',
    eklampsie: 'Schwangerschaftsvergiftung Schwangerschaft Krampfanfall', hypothermie: 'Unterkühlung', verbrennung: 'Brandverletzung Brandwunde Verbrühung VKOF', verbrkind: 'Brandverletzung',
    strom: 'Stromschlag Elektrounfall Blitzschlag Stromstoß', polytrauma: 'Schwerverletzter Schwerverletzt Mehrfachverletzung Verkehrsunfall', sht: 'SHT Kopfverletzung Gehirnerschütterung Schädelbruch',
    thorax: 'Pneu Pneumothorax Spannungspneu Rippenbruch Brustverletzung', spannungspneu: 'Pneu Pneumothorax', abdomen: 'Bauchverletzung Bauchtrauma Beckenbruch Milzriss', bauchkind: 'Milzriss Milzruptur Bauchverletzung',
    tca: 'Verbluten Blutverlust Volumenmangelschock', haemschock: 'Verbluten Blutung Blutverlust Volumenmangelschock', becken: 'Beckenbruch', fraktur: 'Knochenbruch', wirbelsaeule: 'Querschnitt Querschnittslähmung Halswirbelsäule HWS',
    organtrauma: 'Querschnitt Querschnittslähmung'
  },
  FAELLE: {
    stemi: 'Herzinfarkt Myokardinfarkt ACS OMI Hinterwandinfarkt', rechtsherz: 'Herzinfarkt Myokardinfarkt ACS OMI Hinterwandinfarkt Rechtsherzinfarkt', kardiogen: 'Herzinfarkt Myokardinfarkt ACS Vorderwandinfarkt Lungenödem',
    hypo: 'Unterzucker Unterzuckerung Diabetes', hyperglyk: 'Überzucker Überzuckerung DKA Diabetes', dka2: 'Überzucker Überzuckerung DKA Diabetes Hyperglykämie Kind Kinder Jugendlicher',
    asthma: 'Bronchialobstruktion Bronchospastik Giemen', copd: 'Bronchialobstruktion Asthma Bronchospastik', pflegeheim: 'Lungenentzündung Bronchialobstruktion Vorhofflimmern Dehydratation',
    anaphylaxie: 'Allergie allergische Reaktion Insektenstich anaphylaktischer Schock', aproblem: 'Quincke-Ödem Zungenschwellung Atemwegsverlegung Bradykinin',
    fremdkoerper: 'Verschlucken Bolus Aspiration Ersticken Heimlich', tracheo: 'Atemwegsverlegung Trachealkanüle Kanüle',
    stroke: 'Apoplex Stroke Hirninfarkt Insult Aphasie', stroke2: 'Apoplex Stroke Hirninfarkt Insult', icb: 'Hirnblutung Schlaganfall Apoplex Stroke ICB', sab: 'Hirnblutung SAB Aneurysma',
    trauma: 'Verkehrsunfall Blutung Volumenmangel Oberschenkelbruch', becken: 'Beckenbruch Volumenmangel Blutung', beifahrerin: 'Verkehrsunfall Blutung Volumenmangel Unterschenkelbruch Tourniquet', lenker: 'Verkehrsunfall Milzriss Milzruptur Kindertrauma Kinder Volumenmangel',
    unterschenkel: 'Verkehrsunfall Unterschenkelbruch Knochenbruch', leiter: 'Schwerverletzter Schädel-Hirn-Trauma Spannungspneu', spannungspneu: 'Pneu Spannungspneu Thoraxtrauma Entlastungspunktion Verkehrsunfall',
    sht: 'Schädel-Hirn-Trauma Kopfverletzung Hirndruck', wirbelsaeule: 'Querschnitt Halswirbelsäule spinaler Schock Badeunfall', reiter: 'Querschnitt Brustwirbelsäule Reitunfall',
    aorta: 'Aortendissektion Aortenaneurysma', arterie: 'Beinischämie Gefäßverschluss', lae: 'Lungenembolie LAE Thrombose', lae2: 'Lungenembolie LAE Thrombose Reanimation',
    dehydratation: 'Dehydrierung Austrocknung Hitze Volumenmangel', hypertensiv: 'Bluthochdruck Hypertonie Hochdruckkrise Blutdruckkrise', hypothermie: 'Unterkühlung',
    brady: 'AV-Block Schrittmacher Pacing langsamer Puls', tachy: 'VT Kammertachykardie Kardioversion', lungenoedem: 'Herzschwäche CPAP Linksherzinsuffizienz',
    opioid: 'Überdosis Überdosierung Heroin Vergiftung Drogen Naloxon', kindopioid: 'Überdosis Überdosierung Vergiftung Naloxon Kinder', co: 'CO Rauchgas Intoxikation', alkylphosphat: 'E605 Insektizid Intoxikation',
    krampf: 'Epilepsie epileptischer Anfall', fieberkrampf: 'Epilepsie epileptischer Anfall Kind Kinder', eklampsie: 'Krampfanfall Schwangerschaft HELLP',
    krupp: 'Krupp Krupphusten Kind Kinder Stridor', epiglottitis: 'Kinder Kehldeckelentzündung Stridor', verbrennung: 'Brandverletzung Verbrühung', verbrennung_kind: 'Brandverletzung Verbrühung Kinder',
    sepsis: 'Harnwegsinfekt', sepsis2: 'Sepsis Lungenentzündung', strom: 'Elektrounfall Rhythmusstörung', kolik: 'Gallensteine Gallenblase Bauchschmerzen',
    geburt: 'Entbindung Hausgeburt Schwangerschaft', geburt2: 'Entbindung Hausgeburt Schwangerschaft', venacava: 'Schwangerschaft Synkope', atonie: 'Nachblutung Entbindung PPH', praevia: 'Schwangerschaft Plazenta', eug: 'EUG Eileiterschwangerschaft Bauchhöhlenschwangerschaft', nabelschnur: 'Schwangerschaft Geburt',
    hypervent: 'Hyperventilation Panikattacke Angst', tamponade: 'Perikarderguss Herzbeuteltamponade Perikarditis', myokarditis: 'Myokarditis Herzmuskelentzündung Kammertachykardie', endokarditis: 'Herzinnenhautentzündung'
  },
  FREMD: [
    { w: ['noradrenalin', 'norepinephrin', 'arterenol'], t: 'Noradrenalin (Norepinephrin) hat keine SAA für Notfallsanitäter. Nicht mit Adrenalin (Epinephrin) verwechseln.' }
  ]
};
