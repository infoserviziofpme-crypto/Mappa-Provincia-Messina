// =============================================================
// ISCRITTI UIL FP - DISTRETTI SANITARI ASP 5
// =============================================================
// Stesse istruzioni del file comuni: incolla qui i dati
// dalla tabella Excel (due colonne: nome distretto | iscritti).
// =============================================================

const TABELLA_ISCRITTI_UILFP_DISTRETTI_SANITARI = `
Messina|91
Barcellona Pozzo di Gotto|21
Milazzo|46
Lipari|14
Patti|131
Mistretta|16
Sant'Agata di Militello|216
Taormina|133
`;

const ISCRITTI_UILFP_DISTRETTI_SANITARI = (function(raw) {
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
})(TABELLA_ISCRITTI_UILFP_DISTRETTI_SANITARI);