// =============================================================
// FILE DI CONFIGURAZIONE ISCRITTI UIL PA
// =============================================================
// Istruzioni: 
// - Inserisci i numeri tra le virgolette (es. "150").
// - Se lasci "0" o una stringa vuota "", la mappa mostrerà 
//   automaticamente la scritta "Non ci sono iscritti!".
// =============================================================

const DATI_UIL = {

    // --- COMUNI (108) ---
    comuni: {
        "Acquedolci": "0", "Alcara li Fusi": "0", "Alì": "0", "Alì Terme": "0",
        "Antillo": "0", "Barcellona Pozzo di Gotto": "24", "Basicò": "0", "Brolo": "0",
        "Capizzi": "0", "Capo d'Orlando": "0", "Capri Leone": "0", "Caronia": "0",
        "Casalvecchio Siculo": "0", "Castel di Lucio": "0", "Castell'Umberto": "0",
        "Castelmola": "0", "Castroreale": "0", "Cesarò": "0", "Condrò": "0",
        "Falcone": "0", "Ficarra": "0", "Fiumedinisi": "0", "Floresta": "0",
        "Fondachelli-Fantina": "0", "Forza d'Agrò": "0", "Francavilla di Sicilia": "0",
        "Frazzanò": "0", "Furci Siculo": "0", "Furnari": "0", "Gaggi": "0",
        "Galati Mamertino": "0", "Gallodoro": "0", "Giardini Naxos": "0",
        "Gioiosa Marea": "0", "Graniti": "0", "Gualtieri Sicaminò": "0",
        "Itala": "0", "Leni": "0", "Letojanni": "0", "Librizzi": "0",
        "Limina": "0", "Lipari": "0", "Longi": "0", "Malfa": "0",
        "Malvagna": "0", "Mandanici": "0", "Mazzarrà Sant'Andrea": "0", "Merì": "0",
        "Messina": "63", "Milazzo": "45", "Militello Rosmarino": "8", "Mirto": "0",
        "Mistretta": "12", "Moio Alcantara": "0", "Monforte San Giorgio": "0",
        "Mongiuffi Melia": "0", "Montagnareale": "0", "Montalbano Elicona": "0",
        "Motta Camastra": "0", "Motta d'Affermo": "0", "Naso": "0",
        "Nizza di Sicilia": "0", "Novara di Sicilia": "0", "Oliveri": "0",
        "Pace del Mela": "0", "Pagliara": "0", "Patti": "20", "Pettineo": "0",
        "Piraino": "2", "Raccuja": "0", "Reitano": "0", "Roccafiorita": "0",
        "Roccalumera": "0", "Roccavaldina": "0", "Roccella Valdemone": "6",
        "Rodì Milici": "0", "Rometta": "0", "San Filippo del Mela": "0",
        "San Fratello": "0", "San Marco d'Alunzio": "0", "San Pier Niceto": "0",
        "San Piero Patti": "0", "San Salvatore di Fitalia": "0", "San Teodoro": "0",
        "Sant'Agata di Militello": "0", "Sant'Alessio Siculo": "0",
        "Sant'Angelo di Brolo": "0", "Santa Domenica Vittoria": "0",
        "Santa Lucia del Mela": "0", "Santa Marina Salina": "0",
        "Santa Teresa di Riva": "0", "Santo Stefano di Camastra": "0",
        "Saponara": "0", "Savoca": "0", "Scaletta Zanclea": "0", "Sinagra": "0",
        "Spadafora": "0", "Taormina": "15", "Terme Vigliatore": "17",
        "Torregrotta": "0", "Torrenova": "0", "Tortorici": "0", "Tripi - Abakainon": "0",
        "Tusa": "0", "Ucria": "0", "Valdina": "0", "Venetico": "0",
        "Villafranca Tirrena": "0"
    },

    // --- DISTRETTI ASP (8) ---
    distrettiAsp: {
        "Messina": "91",
        "Barcellona Pozzo di Gotto": "21",
        "Milazzo": "46",
        "Lipari": "14",
        "Patti": "131",
        "Mistretta": "16",
        "Sant'Agata di Militello": "216",
        "Taormina": "133"
    },

    // --- STRUTTURE ASP (12) ---
    struttureAsp: {
        "Poliambulatorio Messina Nord": "0",
        "Poliambulatorio Messina Sud": "0",
        "Consultorio Messina": "0",
        "Poliambulatorio Barcellona": "0",
        "Consultorio Barcellona": "0",
        "Poliambulatorio Milazzo": "0",
        "Poliambulatorio Patti": "0",
        "Consultorio Patti": "0",
        "Poliambulatorio Sant'Agata di Militello": "0",
        "Poliambulatorio Mistretta": "0",
        "Poliambulatorio Taormina": "0",
        "Poliambulatorio Lipari": "0"
    },

    // --- OSPEDALI (10 - Aggiunti Milazzo e Patti) ---
    ospedali: {
        "AOU Policlinico G. Martino": "0",
        "A.O. Papardo": "0",
        "IRCCS Centro Neurolesi Bonino Pulejo": "0",
        "Ospedale San Vincenzo": "0",
        "Ospedale San Salvatore": "0",
        "Ospedale Cutroni Zodda": "0",
        "P.O. Sant'Agata di Militello": "0",
        "Ospedale Civile di Lipari": "0",
        "Ospedale Giuseppe Fogliani (P.O. Milazzo)": "0",
        "Ospedale Barone Ignazio Romeo (P.O. Patti)": "0"
    },

    // --- FUNZIONI LOCALI (INPS, Agenzia Entrate, Prefettura, FF.OO., ecc.) ---
    funzioniLocali: {
        "INPS - Sede Provinciale di Messina": "35",
        "INPS - Agenzia di Milazzo": "8",
        "Agenzia delle Entrate - Ufficio Territoriale di Messina": "20",
        "Agenzia delle Entrate - Ufficio Territoriale di Barcellona P.G.": "10",
        "Agenzia delle Entrate - Ufficio Territoriale di Milazzo": "9",
        "Agenzia delle Entrate - Ufficio Territoriale di Patti": "6",
        "Agenzia delle Entrate - Ufficio Territoriale di Sant'Agata di Militello": "7",
        "Agenzia delle Entrate - Ufficio Territoriale di Taormina": "5",
        "Agenzia delle Entrate - Ufficio Territoriale di Mistretta": "3",
        "Prefettura - Ufficio Territoriale del Governo di Messina": "15",
        "Questura di Messina": "50",
        "Commissariato di P.S. Messina Nord": "20",
        "Commissariato di P.S. Messina Sud": "18",
        "Commissariato di P.S. Barcellona P.G.": "12",
        "Commissariato di P.S. Capo d'Orlando": "8",
        "Commissariato di P.S. Taormina": "10",
        "Commissariato di P.S. Milazzo": "14",
        "Commissariato di P.S. Sant'Agata di Militello": "9",
        "Commissariato di P.S. Patti": "7",
        "Comando Provinciale Carabinieri di Messina": "40",
        "Compagnia Carabinieri di Messina Sud": "15",
        "Comando Provinciale Guardia di Finanza di Messina": "25",
        "Compagnia Guardia di Finanza di Barcellona P.G.": "10",
        "Compagnia Guardia di Finanza di Milazzo": "8",
        "Comando Provinciale Vigili del Fuoco di Messina": "30",
        "Distaccamento Vigili del Fuoco di Lipari": "5",
        "Distaccamento Vigili del Fuoco di Milazzo": "6",
        "Distaccamento Vigili del Fuoco di Patti": "4",
        "Distaccamento Vigili del Fuoco di Sant'Agata di Militello": "3",
        "Distaccamento Vigili del Fuoco di Taormina": "5",
        "Città Metropolitana di Messina - Palazzo dei Leoni": "22"
    },

    // --- DISTRETTI LEGALI (Tribunali e Procure) ---
    distrettiLegali: {
        "Tribunale di Messina": "40",
        "Procura della Repubblica di Messina": "25",
        "Tribunale di Barcellona Pozzo di Gotto": "15",
        "Procura della Repubblica di Barcellona P.G.": "8",
        "Tribunale di Patti": "10",
        "Procura della Repubblica di Patti": "5",
        "Corte d'Appello di Messina": "12",
        "Procura Generale presso la Corte d'Appello di Messina": "6",
        "Tribunale per i Minorenni di Messina": "4",
        "Procura della Repubblica presso il Tribunale per i Minorenni di Messina": "2"
    }
};
