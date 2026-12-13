// =============================================================
// ISCRITTI UIL FP - COMUNI (Provincia di Messina)
// =============================================================
// ISTRUZIONI PER IMPORT DA EXCEL:
//
// 1. In Excel crea due colonne:
//      Colonna A = nome del comune   (es. "Messina")
//      Colonna B = numero iscritti   (es. "63")
// 2. Seleziona SOLO le celle dei dati (SENZA intestazioni)
// 3. Copia (Ctrl+C / Cmd+C)
// 4. Incolla tra i backtick ` ` della costante TABELLA qui sotto
// 5. Salva e ricarica con Ctrl+F5
//
// - Excel copia con separatore TAB: funziona.
// - Funzionano anche | ; ,  (utile per editare a mano)
// - Il nome del comune deve corrispondere ESATTAMENTE a quello
//   della mappa (attenzione ad apostrofi e accenti).
// - Un valore "0" o vuoto NON mostra l'icona.
// =============================================================

const TABELLA_ISCRITTI_UILFP_COMUNI = `
Alcara li Fusi	15
Ali'	2
Ali' Terme	1
Antillo	1
Barcellona Pozzo di Gotto	24
Brolo	6
Capo d'Orlando	1
Capri Leone	1
Casalvecchio Siculo	2
Castel di Lucio	2
Falcone	1
Ficarra	6
Floresta	1
Forza d'Agro'	2
Frazzano'	5
Furci Siculo	4
Gaggi	2
Galati Mamertino	14
Limina	9
Lipari	3
Longi	1
Malfa	1
Mandanici	2
Messina	46
Milazzo	5
Militello Rosmarino	8
Mirto	3
Mojo Alcantara	5
Montagnareale	3
Nizza di Sicilia	3
Piraino	2
Roccella Valdemone	6
Rometta	1
San Filippo del Mela	7
San Fratello	20
San Marco d'Alunzio	10
San Pier Niceto	1
San Salvatore di Fitalia	3
San Teodoro	2
Santa Domenica Vittoria	2
Santa Marina Salina	4
Santa Teresa di Riva	11
Sant'agata di Militello	7
Sant'angelo di Brolo	1
Savoca	8
Scaletta Zanclea	1
Sinagra	9
Spadafora	10
Terme Vigliatore	17
Torrenova	3
Tortorici	8
Ucria	3
Villafranca Tirrena	1
`;

const ISCRITTI_UILFP_COMUNI = (function(raw) {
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
})(TABELLA_ISCRITTI_UILFP_COMUNI);