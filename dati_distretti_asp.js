// =============================================================
// DISTRETTI SANITARI ASP 5 - PROVINCIA DI MESSINA
// =============================================================
// Contiene:
// - COMUNI_PER_DISTRETTO: mapping comune → distretto ASP
// - COLORI_DISTRETTI: colore associato a ciascun distretto
// - CENTRI_DISTRETTI: coordinate del centro di ciascun distretto
// =============================================================

const COMUNI_PER_DISTRETTO = {
    "Messina": "Messina", "Villafranca Tirrena": "Messina", "Rometta": "Messina",
    "Saponara": "Messina", "Alì": "Messina", "Alì Terme": "Messina",
    "Fiumedinisi": "Messina", "Furci Siculo": "Messina", "Itala": "Messina",
    "Mandanici": "Messina", "Nizza di Sicilia": "Messina", "Pagliara": "Messina",
    "Roccalumera": "Messina", "Scaletta Zanclea": "Messina",

    "Barcellona Pozzo di Gotto": "Barcellona Pozzo di Gotto", "Basicò": "Barcellona Pozzo di Gotto",
    "Castroreale": "Barcellona Pozzo di Gotto", "Falcone": "Barcellona Pozzo di Gotto",
    "Fondachelli-Fantina": "Barcellona Pozzo di Gotto", "Furnari": "Barcellona Pozzo di Gotto",
    "Mazzarrà Sant'Andrea": "Barcellona Pozzo di Gotto", "Merì": "Barcellona Pozzo di Gotto",
    "Montalbano Elicona": "Barcellona Pozzo di Gotto", "Novara di Sicilia": "Barcellona Pozzo di Gotto",
    "Rodì Milici": "Barcellona Pozzo di Gotto", "Terme Vigliatore": "Barcellona Pozzo di Gotto",
    "Tripi": "Barcellona Pozzo di Gotto", "Tripi - Abakainon": "Barcellona Pozzo di Gotto",

    "Milazzo": "Milazzo", "Condrò": "Milazzo", "Gualtieri Sicaminò": "Milazzo",
    "Monforte San Giorgio": "Milazzo", "Pace del Mela": "Milazzo", "Roccavaldina": "Milazzo",
    "San Filippo del Mela": "Milazzo", "San Pier Niceto": "Milazzo",
    "Santa Lucia del Mela": "Milazzo", "Spadafora": "Milazzo", "Torregrotta": "Milazzo",
    "Valdina": "Milazzo", "Venetico": "Milazzo",

    "Lipari": "Lipari", "Leni": "Lipari", "Malfa": "Lipari", "Santa Marina Salina": "Lipari",

    "Patti": "Patti", "Brolo": "Patti", "Ficarra": "Patti", "Floresta": "Patti",
    "Gioiosa Marea": "Patti", "Librizzi": "Patti", "Montagnareale": "Patti",
    "Oliveri": "Patti", "Piraino": "Patti", "Raccuja": "Patti", "San Piero Patti": "Patti",
    "Sant'Angelo di Brolo": "Patti", "Sinagra": "Patti", "Ucria": "Patti",

    "Mistretta": "Mistretta", "Castel di Lucio": "Mistretta", "Motta d'Affermo": "Mistretta",
    "Pettineo": "Mistretta", "Reitano": "Mistretta", "Santo Stefano di Camastra": "Mistretta",
    "Tusa": "Mistretta",

    "Sant'Agata di Militello": "Sant'Agata di Militello", "Capo d'Orlando": "Sant'Agata di Militello",
    "Capri Leone": "Sant'Agata di Militello", "Frazzanò": "Sant'Agata di Militello",
    "Galati Mamertino": "Sant'Agata di Militello", "Longi": "Sant'Agata di Militello",
    "Militello Rosmarino": "Sant'Agata di Militello", "Mirto": "Sant'Agata di Militello",
    "San Marco d'Alunzio": "Sant'Agata di Militello", "Alcara li Fusi": "Sant'Agata di Militello",
    "Tortorici": "Sant'Agata di Militello", "San Salvatore di Fitalia": "Sant'Agata di Militello",
    "Acquedolci": "Sant'Agata di Militello", "San Fratello": "Sant'Agata di Militello",
    "Caronia": "Sant'Agata di Militello", "Naso": "Sant'Agata di Militello",
    "Castell'Umberto": "Sant'Agata di Militello", "Torrenova": "Sant'Agata di Militello",
    "Capizzi": "Sant'Agata di Militello",

    "Taormina": "Taormina", "Antillo": "Taormina", "Casalvecchio Siculo": "Taormina",
    "Castelmola": "Taormina", "Cesarò": "Taormina", "Forza d'Agrò": "Taormina",
    "Francavilla di Sicilia": "Taormina", "Gaggi": "Taormina", "Gallodoro": "Taormina",
    "Giardini Naxos": "Taormina", "Graniti": "Taormina", "Letojanni": "Taormina",
    "Limina": "Taormina", "Malvagna": "Taormina",
    "Mojo Alcantara": "Taormina", "Moio Alcantara": "Taormina",
    "Mongiuffi Melia": "Taormina", "Motta Camastra": "Taormina", "Roccafiorita": "Taormina",
    "Roccella Valdemone": "Taormina", "San Teodoro": "Taormina",
    "Santa Domenica Vittoria": "Taormina", "Savoca": "Taormina",
    "Sant'Alessio Siculo": "Taormina", "Santa Teresa di Riva": "Taormina"
};

const COLORI_DISTRETTI = {
    "Messina": "#e41a1c", "Barcellona Pozzo di Gotto": "#377eb8",
    "Milazzo": "#4daf4a", "Lipari": "#984ea3", "Patti": "#ff7f00",
    "Mistretta": "#a65628", "Sant'Agata di Militello": "#f781bf", "Taormina": "#17becf"
};

const CENTRI_DISTRETTI = {
    "Messina": [38.1938, 15.5540], "Barcellona Pozzo di Gotto": [38.1500, 15.2167],
    "Milazzo": [38.2200, 15.2400], "Lipari": [38.4667, 14.9500],
    "Patti": [38.1500, 14.9667], "Mistretta": [37.9333, 14.3667],
    "Sant'Agata di Militello": [38.0667, 14.6333], "Taormina": [37.8500, 15.2833]
};