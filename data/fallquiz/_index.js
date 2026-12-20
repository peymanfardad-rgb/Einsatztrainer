/* Fachwissen-Quiz nach den Fällen – Verzeichnis.
 * Inhalt je Fall in data/fallquiz/<fallId>.js; die Datei wird erst beim Öffnen des Quiz geladen (js/fallquiz.js),
 * sw.js speichert alle für offline. Neue Quizdatei: id hier eintragen UND './data/fallquiz/<id>.js' in FILES (sw.js).
 * Aufbau und Quellenregel (SAA/BPR 2025 vor allem anderen): .claude/skills/fallquiz/SKILL.md */
window.ET_FALLQUIZ = {
  ids: ['endokarditis', 'myokarditis', 'tamponade', 'stemi', 'stroke2', 'asthma', 'rechtsherz', 'kardiogen', 'lae2', 'aorta', 'arterie', 'hypertensiv', 'brady', 'tachy', 'lungenoedem', 'lae', 'fremdkoerper', 'aproblem', 'tracheo', 'copd', 'hypervent', 'sab', 'krampf', 'stroke', 'hypo', 'hyperglyk', 'dka2', 'dehydratation', 'sepsis', 'sepsis2', 'co', 'alkylphosphat', 'opioid', 'anaphylaxie', 'kolik', 'eklampsie', 'venacava', 'atonie', 'praevia', 'eug', 'nabelschnur', 'geburt', 'geburt2', 'epiglottitis', 'fieberkrampf', 'krupp', 'verbrennung_kind', 'spannungspneu', 'sht', 'becken', 'wirbelsaeule', 'trauma', 'hypothermie', 'strom', 'verbrennung', 'pflegeheim', 'icb', 'lenker', 'kindopioid', 'beifahrerin', 'reiter', 'leiter', 'unterschenkel'],
  data: {},
  add(id, quiz) { this.data[id] = quiz; }
};
