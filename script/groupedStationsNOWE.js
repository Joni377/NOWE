// ─── Gruppierte Suchbegriffe ─────────────────────────────────────────────────
// Suchbegriffe, die selbst keine Station sind (z. B. ein Dorf mit mehreren Haltestellen).
// Mitglieder können Stations-IDs (ch:1:sloid:…), DiDok-Kürzel oder Stationsnamen sein.
// Die Stationen ergeben sich aus den Definitionen der Mitglieder in combinedStations
// bzw. includedStations.
window.groupedStations = {
    'Vignogn': ['Vignogn, vitg', 'Vignogn, Baselgia'],
    'Langenthal, Schoren': ['Langenthal, Schoren-Ochsen', 'Langenthal, Schoren-Eisbahn'],
};

// Kürzel bzw. Alternativnamen, die direkt auf eine Gruppe zeigen (Eingabe in Großbuchstaben)
window.groupedStationAliases = {
    'VIG': 'Vignogn',
};
