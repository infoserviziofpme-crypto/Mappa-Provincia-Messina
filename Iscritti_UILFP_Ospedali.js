// =============================================================
// ISCRITTI UIL FP - OSPEDALI
// =============================================================
// Incolla qui i dati dalla tabella Excel
// (due colonne: nome ospedale | iscritti).
// =============================================================

const TABELLA_ISCRITTI_UILFP_OSPEDALI = `
AOU Policlinico G. Martino|366
A.O. Papardo|478
IRCCS Centro Neurolesi Bonino Pulejo|426
Ospedale San Vincenzo|0
Ospedale San Salvatore|0
Ospedale Cutroni Zodda|0
P.O. Sant'Agata di Militello|0
Ospedale Civile di Lipari|0
Ospedale Giuseppe Fogliani (P.O. Milazzo)|0
Ospedale Barone Ignazio Romeo (P.O. Patti)|0
`;

const ISCRITTI_UILFP_OSPEDALI = (function(raw) {
    const r = {};
    if (!raw) return r;
    for (const line of raw.replace(/\r\n?/g, '\n').split('\n')) {
        if (!line.trim()) continue;
        let parts = line.split(/[\t|;,]/);
        if (parts.length < 2) {
            const i = line.lastIndexOf(' ');
            if (i > 0) parts = [line.substring(0, i), line.substring(i + 1)];
        }
        if (parts.length >= 2 && parts[0].trim()) {
            r[parts[0].trim()] = parts[1].trim();
        }
    }
    return r;
})(TABELLA_ISCRITTI_UILFP_OSPEDALI);
