// =============================================================
// ISCRITTI UIL FP - FUNZIONI LOCALI
// =============================================================
// Incolla qui i dati dalla tabella Excel
// (due colonne: nome sede | iscritti).
// =============================================================

const TABELLA_ISCRITTI_UILFP_FUNZIONI_LOCALI = `
INPS - Sede Provinciale di Messina|35
INPS - Agenzia di Milazzo|8
Agenzia delle Entrate - Ufficio Territoriale di Messina|20
Agenzia delle Entrate - Ufficio Territoriale di Barcellona P.G.|10
Agenzia delle Entrate - Ufficio Territoriale di Milazzo|9
Agenzia delle Entrate - Ufficio Territoriale di Patti|6
Agenzia delle Entrate - Ufficio Territoriale di Sant'Agata di Militello|7
Agenzia delle Entrate - Ufficio Territoriale di Taormina|5
Agenzia delle Entrate - Ufficio Territoriale di Mistretta|3
Prefettura - Ufficio Territoriale del Governo di Messina|15
Questura di Messina|50
Commissariato di P.S. Messina Nord|20
Commissariato di P.S. Messina Sud|18
Commissariato di P.S. Barcellona P.G.|12
Commissariato di P.S. Capo d'Orlando|8
Commissariato di P.S. Taormina|10
Commissariato di P.S. Milazzo|14
Commissariato di P.S. Sant'Agata di Militello|9
Commissariato di P.S. Patti|7
Comando Provinciale Carabinieri di Messina|40
Compagnia Carabinieri di Messina Sud|15
Comando Provinciale Guardia di Finanza di Messina|25
Compagnia Guardia di Finanza di Barcellona P.G.|10
Compagnia Guardia di Finanza di Milazzo|8
Comando Provinciale Vigili del Fuoco di Messina|30
Distaccamento Vigili del Fuoco di Lipari|5
Distaccamento Vigili del Fuoco di Milazzo|6
Distaccamento Vigili del Fuoco di Patti|4
Distaccamento Vigili del Fuoco di Sant'Agata di Militello|3
Distaccamento Vigili del Fuoco di Taormina|5
Città Metropolitana di Messina - Palazzo dei Leoni|22
`;

const ISCRITTI_UILFP_FUNZIONI_LOCALI = (function(raw) {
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
})(TABELLA_ISCRITTI_UILFP_FUNZIONI_LOCALI);