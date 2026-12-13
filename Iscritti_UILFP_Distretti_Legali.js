// =============================================================
// ISCRITTI UIL FP - DISTRETTI LEGALI
// =============================================================
// Incolla qui i dati dalla tabella Excel
// (due colonne: nome sede | iscritti).
// =============================================================

const TABELLA_ISCRITTI_UILFP_DISTRETTI_LEGALI = `
Tribunale di Messina|40
Procura della Repubblica di Messina|25
Tribunale di Barcellona Pozzo di Gotto|15
Procura della Repubblica di Barcellona P.G.|8
Tribunale di Patti|10
Procura della Repubblica di Patti|5
Corte d'Appello di Messina|12
Procura Generale presso la Corte d'Appello di Messina|6
Tribunale per i Minorenni di Messina|4
Procura della Repubblica presso il Tribunale per i Minorenni di Messina|2
`;

const ISCRITTI_UILFP_DISTRETTI_LEGALI = (function(raw) {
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
})(TABELLA_ISCRITTI_UILFP_DISTRETTI_LEGALI);