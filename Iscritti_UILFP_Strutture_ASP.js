// =============================================================
// ISCRITTI UIL FP - STRUTTURE ASP 5
// =============================================================
// Incolla qui i dati dalla tabella Excel
// (due colonne: nome struttura | iscritti).
// =============================================================

const TABELLA_ISCRITTI_UILFP_STRUTTURE_ASP = `
Poliambulatorio Messina Nord|0
Poliambulatorio Messina Sud|0
Consultorio Messina|0
Poliambulatorio Barcellona|0
Consultorio Barcellona|0
Poliambulatorio Milazzo|0
Poliambulatorio Patti|0
Consultorio Patti|0
Poliambulatorio Sant'Agata di Militello|0
Poliambulatorio Mistretta|0
Poliambulatorio Taormina|0
Poliambulatorio Lipari|0
`;

const ISCRITTI_UILFP_STRUTTURE_ASP = (function(raw) {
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
})(TABELLA_ISCRITTI_UILFP_STRUTTURE_ASP);