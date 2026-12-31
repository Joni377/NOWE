// ─── Gruppierte Suchbegriffe ─────────────────────────────────────────────────
// Suchbegriffe, die selbst keine Station sind (z. B. ein Dorf mit mehreren Haltestellen).
// Mitglieder können Stations-IDs (ch:1:sloid:…), DiDok-Kürzel oder Stationsnamen sein.
// Die Stationen ergeben sich aus den Definitionen der Mitglieder in combinedStations
// bzw. includedStations.
window.groupedStations = {
    'Vignogn': ['Vignogn, vitg', 'Vignogn, Baselgia'],
    'Surcasti': ['Uors, Surcasti'],
    'Meschino': ['Miralago', 'Miralago, Stazione'],
    //Pinus Dinger
    'Ins [Gleis 11]': ['Ins', 'Ins, Bahnhof'],
    'Bern, Postautostation ': ['Bern, Hauptbahnhof'],
    'Zürich, Pass. Sihlquai': ['Zürich HB', 'Zürich, Sihlquai/HB'],
    'Langenthal, Schoren': ['Langenthal, Schoren-Ochsen', 'Langenthal, Schoren-Eisbahn'],
};

// Kürzel bzw. Alternativnamen, die direkt auf eine Gruppe zeigen (Eingabe in Großbuchstaben)
window.groupedStationAliases = {
    'VIG': 'Vignogn',
};
