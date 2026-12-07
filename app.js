/*
  ============================================================
  APP.JS — la logica dell'app (versione con i blister 💊)
  ============================================================
  Il browser legge questo file dall'alto verso il basso. Le parti sono:
    1. i dati (cosa ricordiamo e come lo salviamo);
    2. piccole funzioni di aiuto;
    3. le azioni (staccare una pillola, spuntare una dose, comprare blister...);
    4. il disegno della pagina;
    5. il modulo per aggiungere una medicina;
    6. l'avvio.

  Ripasso veloce:
    - const / let  → creano un "contenitore" con un nome (let si può riassegnare, const no);
    - function     → un blocco di istruzioni con un nome, da usare quando serve;
    - [ ]          → una lista (array);
    - { }          → un oggetto: un insieme di coppie "nome: valore".
*/


/* ============================================================
   0. LE LINGUE (italiano e inglese)
   ============================================================
   TESTI è un "dizionario": per ogni lingua c'è un elenco di frasi, ognuna con un nome (la "chiave").
   Nel resto del codice non scriviamo mai le frasi direttamente: scriviamo t("chiave"),
   e la funzione t() restituisce la frase nella lingua scelta.
   Le parti tra graffe, come {nome} o {n}, sono "buchi" che t() riempie con i valori giusti:
     t("eliminata", { nome: "Vitamina D" })  →  "Vitamina D eliminata"
*/
const TESTI = {
  it: {
    // --- Generali e pagina Oggi ---
    nomeApp: "Le mie medicine",
    lingua: "Lingua",
    buongiorno: "Buongiorno!",
    buonPomeriggio: "Buon pomeriggio!",
    buonasera: "Buonasera!",
    motto: "I tuoi farmaci, un giorno alla volta.",
    scegliGiorno: "Scegli il giorno",
    oggi: "Oggi",
    ieri: "Ieri",
    domani: "Domani",
    titoloOggi: "Le dosi di oggi",
    titoloIeri: "Le dosi di ieri",
    titoloDomani: "Le dosi di domani",
    titoloData: "Le dosi di {giorno}",
    nessunaMedicina: "Non hai ancora medicine.",
    nessunaDose: "Nessuna medicina in questo giorno.",
    aggiungiMedicina: "Aggiungi medicina",
    inProgramma: "{n} in programma",
    prese: "{prese} di {totale} prese",
    notaFuturo: "Potrai spuntarle quando arriva il giorno.",
    notaTuttoIeri: "Quel giorno hai preso tutto.",
    notaTuttoOggi: "Hai preso tutto per oggi, brava!",
    notaDimenticata: "Ti eri dimenticata di segnarne una? Puoi spuntarla ancora.",
    menuPrincipale: "Menu principale",
    tabOggi: "Oggi",
    tabBlister: "Blister",

    // --- Avvisi in basso ---
    annulla: "Annulla",
    azioneAnnullata: "Azione annullata",
    segnataPresa: "{nome} segnata come presa",
    spuntaTolta: "Spunta tolta: {nome}",
    pillolaStaccata: "Pillola di {nome} staccata",
    pillolaRimessa: "Pillola rimessa nel blister",
    blisterNuovo: "Blister finito! Ecco quello nuovo di {nome}",
    blisterUltimoFinito: "Hai finito l'ultimo blister di {nome}: è ora di comprarne altri",
    blisterAggiunti: "Aggiunti {n} blister di {nome}",
    eliminata: "{nome} eliminata",
    modificheSalvate: "Modifiche a {nome} salvate",
    aggiunta: "{nome} aggiunta",

    // --- Domande ---
    confermaPillolaExtra: "Hai già preso tutte le dosi di oggi di {nome}. Vuoi staccare comunque una pillola?",
    quantiComprati: "Quanti blister nuovi di {nome} hai comprato?",
    numeroNonValido: "Scrivi un numero da 1 a 99, per esempio 2.",

    // --- Pagina Blister ---
    mieiBlister: "I miei blister",
    suggerimentoBlister: "Tocca una pillola per staccarla. Tocca un buco vuoto per rimetterla.",
    vuotoBlister: "Qui compariranno i tuoi blister.",
    orari: "ore {orari}",
    badgeTitolo: "Blister che hai (compreso quello in uso)",
    vecchiaVersione: "Questa medicina è della versione precedente: tocca «Modifica» qui sotto e aggiungi i dati del blister.",
    nessunBlister: "Nessun blister rimasto",
    scortaFinita: "Scorta finita: compra una nuova confezione!",
    ultimoBlister: "È l'ultimo blister: ricordati di comprarne altri!",
    pillolaN: "Pillola {n}",
    conPlacebo: " (placebo)",
    giaPresa: ", già presa: tocca per rimetterla",
    restano: "Ne restano {rimaste} su {totale}",
    ultimePlacebo: " · le ultime {n} sono placebo",
    modifica: "Modifica",
    hoComprato: "Aggiungi blister",
    elimina: "Elimina",

    // --- Modulo ---
    modificaTitolo: "Modifica: {nome}",
    nomeMedicina: "Nome della medicina",
    esempioNome: "Es. Pillola, Vitamina D…",
    dosaggio: "Dosaggio",
    facoltativo: "(facoltativo)",
    esempioDosaggio: "Es. 1 compressa da 500 mg",
    colorePillola: "Colore della pillola",
    rosa: "Rosa", lilla: "Lilla", celeste: "Celeste", menta: "Menta", pesca: "Pesca", giallo: "Giallo",
    formaPillola: "Forma della pillola",
    tonda: "Tonda", ovale: "Ovale", capsula: "Capsula",
    dimensione: "Dimensione",
    normale: "Normale", grande: "Grande",
    quanteVolte: "Quante volte al giorno la prendi?",
    unaVolta: "1 volta",
    piuVolte: "{n} volte",
    ennesimaVolta: "{n}ª volta",
    pilloleBlister: "Pillole in un blister",
    esempioPillole: "Es. 28",
    quantiBlister: "Quanti blister hai?",
    righeBlister: "Righe nel blister",
    automatico: "Automatico",
    notaRighe: "Es. 4 righe: con 28 pillole fanno 7 per riga. Se lasci vuoto, decido io.",
    haPlacebo: "Il blister ha pillole placebo (finte)",
    quantiPlacebo: "Quanti placebo ci sono nel blister?",
    notaPlacebo: "I placebo sono le ultime pillole del blister.",
    salvaMedicina: "Salva medicina",
    salvaModifiche: "Salva modifiche",
    annullaModifica: "Annulla modifica",
    erroreNome: "Scrivi il nome della medicina.",
    erroreOrari: "Scegli tutti gli orari.",
    erroreOrarioDoppio: "Hai scelto due volte lo stesso orario.",
    errorePillole: "Scrivi quante pillole ci sono in un blister (da 1 a 100).",
    erroreBlister: "Scrivi quanti blister hai (da {minimo} a 99).",
    errorePlacebo: "I placebo devono essere almeno 1 e meno delle pillole del blister.",
    erroreRighe: "Le righe devono essere da 1 a {massimo}.",
    erroreRigheImpossibili: "Con {pillole} pillole non si possono fare {righe} righe: prova con {righeVere}.",

    // --- Mascotte ---
    toccaMascotte: "Tocca la mascotte per una frase motivazionale",
    toccami: "Toccami!",
    frasi: [
      "Non sei ipocondriaco, sei semplicemente molto aggiornato sul tuo corpo.",
      "Un piccolo passo per te, un grande passo per il blister.",
      "Keep calm e prendi la tua pillolina.",
      "Il tuo corpo è un tempio. Peccato che abbia bisogno di manutenzione.",
      "La vita è fatta di alti e bassi. Un po' come la pressione.",
      "Non ho una morning routine, ho un piano terapeutico.",
      "Il mio medico dice che devo ascoltare il mio corpo. Ma parla sempre di problemi.",
      "La vita è breve. Le liste di effetti collaterali, invece, no.",
      "Non chiamatemi farmacodipendente. Preferisco wellness enthusiast.",
      "Una compressa, due sorrisi e tre ricerche su Google sui possibili effetti collaterali.",
      "La mia borsa contiene tre cose: chiavi, telefono e una farmacia di turno."
    ]
  },

  en: {
    // --- General and Today page ---
    nomeApp: "My medicines",
    lingua: "Language",
    buongiorno: "Good morning!",
    buonPomeriggio: "Good afternoon!",
    buonasera: "Good evening!",
    motto: "Your medicines, one day at a time.",
    scegliGiorno: "Choose the day",
    oggi: "Today",
    ieri: "Yesterday",
    domani: "Tomorrow",
    titoloOggi: "Today's doses",
    titoloIeri: "Yesterday's doses",
    titoloDomani: "Tomorrow's doses",
    titoloData: "Doses for {giorno}",
    nessunaMedicina: "You don't have any medicines yet.",
    nessunaDose: "No medicines on this day.",
    aggiungiMedicina: "Add medicine",
    inProgramma: "{n} planned",
    prese: "{prese} of {totale} taken",
    notaFuturo: "You can tick them off when the day comes.",
    notaTuttoIeri: "You took everything that day.",
    notaTuttoOggi: "You've taken everything for today, well done!",
    notaDimenticata: "Forgot to tick one off? You can still do it.",
    menuPrincipale: "Main menu",
    tabOggi: "Today",
    tabBlister: "Blisters",

    // --- Notices at the bottom ---
    annulla: "Undo",
    azioneAnnullata: "Action undone",
    segnataPresa: "{nome} marked as taken",
    spuntaTolta: "Unticked: {nome}",
    pillolaStaccata: "{nome} pill popped",
    pillolaRimessa: "Pill put back in the blister",
    blisterNuovo: "Blister finished! Here's the new one for {nome}",
    blisterUltimoFinito: "You finished the last blister of {nome}: time to buy more",
    blisterAggiunti: "Added {n} blisters of {nome}",
    eliminata: "{nome} deleted",
    modificheSalvate: "Changes to {nome} saved",
    aggiunta: "{nome} added",

    // --- Questions ---
    confermaPillolaExtra: "You've already taken all of today's doses of {nome}. Pop a pill anyway?",
    quantiComprati: "How many new blisters of {nome} did you buy?",
    numeroNonValido: "Type a number from 1 to 99, for example 2.",

    // --- Blisters page ---
    mieiBlister: "My blisters",
    suggerimentoBlister: "Tap a pill to pop it. Tap an empty hole to put it back.",
    vuotoBlister: "Your blisters will appear here.",
    orari: "at {orari}",
    badgeTitolo: "Blisters you have (including the one in use)",
    vecchiaVersione: "This medicine is from the previous version: tap “Edit” below and add the blister details.",
    nessunBlister: "No blisters left",
    scortaFinita: "Out of stock: buy a new pack!",
    ultimoBlister: "This is the last blister: remember to buy more!",
    pillolaN: "Pill {n}",
    conPlacebo: " (placebo)",
    giaPresa: ", already taken: tap to put it back",
    restano: "{rimaste} of {totale} left",
    ultimePlacebo: " · the last {n} are placebo",
    modifica: "Edit",
    hoComprato: "Add blisters",
    elimina: "Delete",

    // --- Form ---
    modificaTitolo: "Edit: {nome}",
    nomeMedicina: "Medicine name",
    esempioNome: "E.g. Pill, Vitamin D…",
    dosaggio: "Dosage",
    facoltativo: "(optional)",
    esempioDosaggio: "E.g. 1 tablet of 500 mg",
    colorePillola: "Pill colour",
    rosa: "Pink", lilla: "Lilac", celeste: "Sky blue", menta: "Mint", pesca: "Peach", giallo: "Yellow",
    formaPillola: "Pill shape",
    tonda: "Round", ovale: "Oval", capsula: "Capsule",
    dimensione: "Size",
    normale: "Normal", grande: "Large",
    quanteVolte: "How many times a day do you take it?",
    unaVolta: "Once",
    piuVolte: "{n} times",
    ennesimaVolta: "Dose {n}",
    pilloleBlister: "Pills in a blister",
    esempioPillole: "E.g. 28",
    quantiBlister: "How many blisters do you have?",
    righeBlister: "Rows in the blister",
    automatico: "Automatic",
    notaRighe: "E.g. 4 rows: with 28 pills that's 7 per row. Leave it empty and I'll decide.",
    haPlacebo: "The blister has placebo (dummy) pills",
    quantiPlacebo: "How many placebo pills are in the blister?",
    notaPlacebo: "Placebo pills are the last ones in the blister.",
    salvaMedicina: "Save medicine",
    salvaModifiche: "Save changes",
    annullaModifica: "Cancel editing",
    erroreNome: "Type the name of the medicine.",
    erroreOrari: "Choose all the times.",
    erroreOrarioDoppio: "You chose the same time twice.",
    errorePillole: "Type how many pills are in a blister (from 1 to 100).",
    erroreBlister: "Type how many blisters you have (from {minimo} to 99).",
    errorePlacebo: "Placebo pills must be at least 1 and fewer than the pills in the blister.",
    erroreRighe: "Rows must be from 1 to {massimo}.",
    erroreRigheImpossibili: "With {pillole} pills you can't make {righe} rows: try {righeVere}.",

    // --- Mascot ---
    toccaMascotte: "Tap the mascot for a motivational quote",
    toccami: "Tap me!",
    frasi: [
      "You're not a hypochondriac, you're just very up to date on your body.",
      "One small step for you, one giant leap for the blister.",
      "Keep calm and take your little pill.",
      "Your body is a temple. Shame it needs maintenance.",
      "Life has its ups and downs. A bit like blood pressure.",
      "I don't have a morning routine, I have a treatment plan.",
      "My doctor says I should listen to my body. But it only ever talks about problems.",
      "Life is short. Lists of side effects, on the other hand, are not.",
      "Don't call me pill-dependent. I prefer wellness enthusiast.",
      "One tablet, two smiles and three Google searches about possible side effects.",
      "My bag holds three things: keys, phone and an all-night pharmacy."
    ]
  }
};

/* Per le date: "it-IT" scrive "lunedì 7 dicembre", "en-GB" scrive "Monday 7 December". */
const FORMATO_DATE = { it: "it-IT", en: "en-GB" };

/* La lingua scelta: la ricordiamo nel localStorage. All'inizio è l'italiano. */
const CHIAVE_LINGUA = "medicine-lingua";
let lingua = localStorage.getItem(CHIAVE_LINGUA) === "en" ? "en" : "it";

/*
  Restituisce la frase con quella chiave, nella lingua scelta.
  "valori" (facoltativo) contiene i valori con cui riempire i buchi {…}.
*/
function t(chiave, valori) {
  let testo = TESTI[lingua][chiave];
  if (valori) {
    for (const nome in valori) {
      // replaceAll sostituisce TUTTE le volte che compare, es. "{nome}" → "Vitamina D".
      testo = testo.replaceAll("{" + nome + "}", valori[nome]);
    }
  }
  return testo;
}


/* ============================================================
   1. I DATI
   ============================================================ */

/* Le "etichette" sotto cui salviamo i dati nel localStorage (la memoria del browser). */
const CHIAVE_MEDICINE = "medicine";
const CHIAVE_PRESE = "medicine-prese";

/* Gli orari proposti in automatico, in base a quante volte al giorno prendi la medicina. */
const ORARI_PREDEFINITI = {
  1: ["08:00"],
  2: ["08:00", "20:00"],
  3: ["08:00", "14:00", "20:00"],
  4: ["08:00", "12:00", "16:00", "20:00"],
  5: ["07:00", "10:00", "13:00", "16:00", "19:00"],
  6: ["06:00", "09:00", "12:00", "15:00", "18:00", "21:00"]
};

/* Legge un dato dal localStorage (o restituisce "valoreIniziale" se non c'è). */
function caricaDati(chiave, valoreIniziale) {
  const testo = localStorage.getItem(chiave);
  if (testo === null) {
    return valoreIniziale;
  }
  // Il localStorage conserva solo testo: JSON.parse lo ritrasforma in liste e oggetti.
  try {
    return JSON.parse(testo);
  } catch (errore) {
    return valoreIniziale;
  }
}

/* Salva un dato nel localStorage, trasformandolo in testo con JSON.stringify. */
function salvaDati(chiave, valore) {
  localStorage.setItem(chiave, JSON.stringify(valore));
}

/*
  ---------- Le date ----------
  Le date le scriviamo come testo "anno-mese-giorno", es. "2026-12-07".
  Il vantaggio: due date così si possono confrontare come testi ("2026-12-06" < "2026-12-07").
*/

/* Trasforma un oggetto Date in testo, es. "2026-12-07". */
function testoData(data) {
  const mese = String(data.getMonth() + 1).padStart(2, "0"); // i mesi partono da 0, quindi +1
  const giorno = String(data.getDate()).padStart(2, "0");    // padStart: 7 → "07"
  return data.getFullYear() + "-" + mese + "-" + giorno;
}

/* Il contrario: da testo "2026-12-07" a oggetto Date. */
function dataDaTesto(testo) {
  const parti = testo.split("-");  // split divide il testo: ["2026", "12", "07"]
  return new Date(Number(parti[0]), Number(parti[1]) - 1, Number(parti[2]));
}

/* La data di oggi come testo. */
function dataDiOggi() {
  return testoData(new Date());
}

/*
  Sposta una data di un certo numero di giorni (anche negativo).
  Es. spostaGiorni("2026-12-07", -1) → "2026-12-06".
  Basta aggiungere i giorni al "giorno del mese": se si sfora (es. 32 dicembre),
  JavaScript passa da solo al mese successivo.
*/
function spostaGiorni(testo, quanti) {
  const data = dataDaTesto(testo);
  data.setDate(data.getDate() + quanti);
  return testoData(data);
}

/*
  L'elenco delle medicine. Ogni medicina ora è fatta così:
  {
    id: "1733560000000",       ← codice unico
    nome: "Pillola",
    dosaggio: "1 compressa",   ← facoltativo: può essere "" (testo vuoto)
    colore: "#f9a8d4",         ← colore delle pillole disegnate
    forma: "tonda",            ← "tonda", "ovale" o "capsula"
    dimensione: "normale",     ← "normale" o "grande"
    colonne: 7,                ← pillole per riga, calcolate dalle righe che hai scelto (null = decide l'app)
    orari: ["08:00"],
    pilloleBlister: 28,        ← quante pillole ci sono in un blister
    placebo: 7,                ← quante di queste sono finte (0 se nessuna); sono le ultime
    blisterRimasti: 3,         ← quanti blister hai, CONTANDO quello che stai usando
    numeroBlister: 1,          ← un contatore: aumenta ogni volta che inizi un blister nuovo
    scoppiate: [true, true, false, ...]   ← per ogni pillola del blister attuale: già staccata?
  }
*/
let medicine = caricaDati(CHIAVE_MEDICINE, []);

/*
  Lo STORICO delle dosi prese, giorno per giorno.
  Per ogni giorno e per ogni dose ("codice medicina|orario") ricordiamo QUALE pillola
  è stata staccata, così se togli la spunta possiamo rimetterla nel blister:
  {
    "2026-12-06": { "1733560000000|08:00": { b: 1, p: 3 } },
    "2026-12-07": { "1733560000000|08:00": { b: 1, p: 4 } }   ← blister n° 1, pillola in posizione 4
  }
*/
let storico = caricaDati(CHIAVE_PRESE, {});

/*
  Compatibilità con le versioni precedenti, che ricordavano solo oggi
  in questa forma: { data: "2026-12-07", dosi: {...} }.
  Se troviamo il vecchio formato, lo convertiamo nel nuovo senza perdere niente.
*/
if (typeof storico.data === "string") {
  const vecchio = storico;
  let dosi = vecchio.dosi || {};
  // La primissima versione usava addirittura una lista di codici.
  if (Array.isArray(dosi)) {
    const lista = dosi;
    dosi = {};
    for (const codice of lista) {
      dosi[codice] = { b: null, p: null }; // null = "nessuna pillola collegata"
    }
  }
  storico = {};
  storico[vecchio.data] = dosi;
}

/* Quanti giorni mostrare nella striscia, e per quanti giorni tenere lo storico. */
const GIORNI_PRIMA = 7;
const GIORNI_DOPO = 7;
const GIORNI_DA_TENERE = 60;

/* Il giorno che stai guardando nella lista (all'inizio: oggi). */
let giornoScelto = dataDiOggi();

/* Ci serve per accorgerci se, con l'app aperta, è passata la mezzanotte. */
let ultimoOggi = dataDiOggi();

/* Vero quando bisogna centrare la striscia sul giorno scelto (all'avvio e a mezzanotte). */
let daCentrare = true;

/*
  Le dosi registrate in un certo giorno. Se quel giorno non c'è ancora nello storico,
  lo creiamo vuoto (i giorni vuoti vengono poi tolti al salvataggio).
*/
function dosiDelGiorno(data) {
  if (!storico[data]) {
    storico[data] = {};
  }
  return storico[data];
}

/* Toglie dallo storico i giorni vuoti e quelli troppo vecchi, per non riempire la memoria. */
function pulisciStorico() {
  const limite = spostaGiorni(dataDiOggi(), -GIORNI_DA_TENERE);
  for (const data in storico) {
    // Object.keys dà la lista dei nomi dentro un oggetto: se è lunga 0, il giorno è vuoto.
    if (data < limite || Object.keys(storico[data]).length === 0) {
      delete storico[data];
    }
  }
}

/*
  Ricorda quale pillola è stata appena staccata, per farle fare l'animazione "pop"
  al prossimo disegno della pagina. Dopo il disegno torna a null.
*/
let ultimaStaccata = null;

/* Salva in un colpo solo sia le medicine sia lo storico delle dosi. */
function salvaTutto() {
  pulisciStorico();
  salvaDati(CHIAVE_MEDICINE, medicine);
  salvaDati(CHIAVE_PRESE, storico);
}

/*
  Se con l'app aperta è passata la mezzanotte, "oggi" è cambiato:
  se stavi guardando il vecchio oggi, passiamo al nuovo.
*/
function controllaCambioGiorno() {
  const oggi = dataDiOggi();
  if (oggi !== ultimoOggi) {
    if (giornoScelto === ultimoOggi) {
      giornoScelto = oggi;
    }
    ultimoOggi = oggi;
    daCentrare = true;
  }
}


/* ============================================================
   2. FUNZIONI DI AIUTO
   ============================================================ */

/* Il codice che identifica una dose, es. "1733560000000|08:00". */
function codiceDose(medicina, orario) {
  return medicina.id + "|" + orario;
}

/* Cerca una medicina nell'elenco a partire dal suo codice. */
function trovaMedicina(id) {
  return medicine.find(function (m) {
    return m.id === id;
  });
}

/* Le medicine create con la prima versione non hanno informazioni sul blister. */
function eVecchiaVersione(medicina) {
  return typeof medicina.pilloleBlister !== "number";
}

/* Vero se la medicina ha un blister in uso (cioè ne hai almeno uno). */
function haBlister(medicina) {
  return !eVecchiaVersione(medicina) && medicina.blisterRimasti > 0;
}

/* Crea un blister nuovo: una lista di "false" (nessuna pillola staccata). */
function nuovoBlister(quantePillole) {
  const pillole = [];
  for (let i = 0; i < quantePillole; i++) {
    pillole.push(false);
  }
  return pillole;
}

/* La posizione della prima pillola ancora nel blister (-1 se sono finite). */
function prossimaPillola(medicina) {
  return medicina.scoppiate.indexOf(false);
}

/* Quante pillole restano nel blister attuale. */
function pilloleRimaste(medicina) {
  return medicina.scoppiate.filter(function (s) {
    return s === false;
  }).length;
}

/* Vero se la pillola in posizione "i" è un placebo (i placebo sono le ultime del blister). */
function eUnPlacebo(medicina, i) {
  return i >= medicina.pilloleBlister - medicina.placebo;
}

/*
  Il primo orario di OGGI in cui la medicina non è ancora stata presa
  (undefined se le hai già prese tutte).
*/
function primoOrarioLibero(medicina) {
  const dosiDiOggi = dosiDelGiorno(dataDiOggi());
  return medicina.orari.find(function (orario) {
    return !(codiceDose(medicina, orario) in dosiDiOggi); // "in" controlla se il codice esiste
  });
}

/*
  Vero se la medicina esisteva già in quel giorno.
  Il codice (id) di una medicina è il momento in cui l'hai aggiunta (millisecondi dal 1970),
  quindi da lì ricaviamo la data: nei giorni precedenti la medicina non va mostrata.
*/
function esisteNelGiorno(medicina, data) {
  const momentoCreazione = Number(medicina.id);
  if (isNaN(momentoCreazione)) {
    return true; // codice strano: nel dubbio la mostriamo
  }
  return testoData(new Date(momentoCreazione)) <= data;
}

/* Tutte le dosi di un giorno (medicina + orario), in ordine di orario. */
function dosiPreviste(data) {
  const dosi = [];
  for (const medicina of medicine) {
    if (esisteNelGiorno(medicina, data)) {
      for (const orario of medicina.orari) {
        dosi.push({ medicina: medicina, orario: orario });
      }
    }
  }
  dosi.sort(function (a, b) {
    return a.orario.localeCompare(b.orario);
  });
  return dosi;
}

/* Il nome da mostrare per un giorno: "Oggi", "Ieri", "Domani" o es. "lunedì 1 dicembre". */
function nomeGiorno(data) {
  const oggi = dataDiOggi();
  if (data === oggi) return t("oggi");
  if (data === spostaGiorni(oggi, -1)) return t("ieri");
  if (data === spostaGiorni(oggi, 1)) return t("domani");
  return dataLunga(data);
}

/* Una data scritta per intero nella lingua scelta, es. "lunedì 1 dicembre" / "Monday 1 December". */
function dataLunga(data) {
  const opzioni = { weekday: "long", day: "numeric", month: "long" };
  return dataDaTesto(data).toLocaleDateString(FORMATO_DATE[lingua], opzioni);
}

/* Il titolo della lista: "Le dosi di oggi", "Le dosi di lunedì 1 dicembre", "Today's doses"... */
function titoloDelGiorno(data) {
  const oggi = dataDiOggi();
  if (data === oggi) return t("titoloOggi");
  if (data === spostaGiorni(oggi, -1)) return t("titoloIeri");
  if (data === spostaGiorni(oggi, 1)) return t("titoloDomani");
  return t("titoloData", { giorno: dataLunga(data) });
}

/* Quante colonne dare alla griglia del blister, per farlo sembrare vero. */
function colonneBlister(quantePillole) {
  if (quantePillole % 7 === 0) return 7; // % = resto della divisione: 28 % 7 = 0 → 4 file da 7
  if (quantePillole % 5 === 0) return 5;
  if (quantePillole % 4 === 0) return 4;
  if (quantePillole % 6 === 0) return 6;
  return Math.min(quantePillole, 7);     // Math.min sceglie il più piccolo dei due numeri
}

/* Una piccola vibrazione sul telefono (se il telefono lo permette). */
function vibra() {
  if (navigator.vibrate) {
    navigator.vibrate(30);
  }
}

/*
  ---------- L'avviso in basso e il pulsante "Annulla" ----------
  Come funziona "Annulla":
  1. PRIMA di ogni azione (spuntare, staccare, eliminare...) facciamo una "fotocopia"
     di tutti i dati con ricordaPerAnnulla();
  2. dopo l'azione mostriamo l'avviso con il pulsante "Annulla";
  3. se lo premi, rimettiamo la fotocopia al posto dei dati attuali: è come se l'azione
     non fosse mai successa. Il resto dello storico non viene toccato.
  La fotocopia vale solo finché l'avviso è visibile.
*/
let timerAvviso = null;
let ultimaCopia = null; // la "fotocopia" dei dati prima dell'ultima azione (null = niente da annullare)

/*
  Fa la fotocopia. JSON.stringify trasforma i dati in un testo: è un modo semplice
  per farne una copia completa e indipendente (modificare i dati non cambia la copia).
*/
function ricordaPerAnnulla() {
  ultimaCopia = JSON.stringify({ medicine: medicine, storico: storico });
}

/*
  Mostra l'avviso in basso.
  - testo: il messaggio;
  - conAnnulla: true se vogliamo anche il pulsante "Annulla".
*/
function mostraAvviso(testo, conAnnulla) {
  testoAvviso.textContent = testo;
  pulsanteAnnullaAzione.hidden = !conAnnulla;
  // classList.toggle(nome, condizione) aggiunge la classe se la condizione è vera, altrimenti la toglie.
  elementoAvviso.classList.toggle("con-annulla", conAnnulla === true);
  elementoAvviso.classList.add("visibile");
  clearTimeout(timerAvviso); // se c'era già un avviso, ricomincia a contare
  // setTimeout esegue una funzione dopo un certo tempo (in millesimi di secondo: 6000 = 6 s).
  timerAvviso = setTimeout(nascondiAvviso, conAnnulla ? 6000 : 3500);
}

/* Nasconde l'avviso: da quel momento non si può più annullare. */
function nascondiAvviso() {
  elementoAvviso.classList.remove("visibile");
  ultimaCopia = null;
}

/* Hai premuto "Annulla": rimettiamo i dati com'erano prima dell'ultima azione. */
function annullaUltimaAzione() {
  if (ultimaCopia === null) {
    return;
  }
  const copia = JSON.parse(ultimaCopia); // dal testo torniamo ai dati veri
  medicine = copia.medicine;
  storico = copia.storico;
  ultimaCopia = null;

  // Se stavi modificando una medicina che ora non c'è più, chiudiamo il modulo.
  if (idInModifica !== null && !trovaMedicina(idInModifica)) {
    terminaModifica();
    pannelloAggiungi.open = false;
  }

  salvaTutto();
  aggiornaTutto();
  suonoAnnulla();
  mostraAvviso(t("azioneAnnullata"), false);
}


/* ============================================================
   3. LE AZIONI
   ============================================================ */

/*
  Spunta una dose dalla lista (in un certo giorno, anche passato):
  stacca la prossima pillola del blister.
*/
function prendiDose(medicina, orario, data) {
  ricordaPerAnnulla(); // la "fotocopia" per poter annullare
  let registrazione = { b: null, p: null };

  if (haBlister(medicina)) {
    const i = prossimaPillola(medicina);
    if (i !== -1) {
      medicina.scoppiate[i] = true;
      registrazione = { b: medicina.numeroBlister, p: i };
      ultimaStaccata = { id: medicina.id, p: i };
    }
  }

  dosiDelGiorno(data)[codiceDose(medicina, orario)] = registrazione;
  salvaTutto();
  vibra();
  suonoSpunta();
  aggiornaTutto();
  mostraAvviso(t("segnataPresa", { nome: medicina.nome }), true);
  controllaBlisterFinito(medicina);
}

/* Toglie la spunta a una dose di un certo giorno: se possibile, rimette la sua pillola nel blister. */
function annullaDose(medicina, orario, data) {
  ricordaPerAnnulla();
  const codice = codiceDose(medicina, orario);
  const dosi = dosiDelGiorno(data);
  const registrazione = dosi[codice];

  // La pillola si può rimettere solo se è dello stesso blister che stai usando adesso.
  if (registrazione && registrazione.p !== null && registrazione.b === medicina.numeroBlister && haBlister(medicina)) {
    medicina.scoppiate[registrazione.p] = false;
  }

  delete dosi[codice]; // delete toglie una voce da un oggetto
  salvaTutto();
  suonoTogli();
  aggiornaTutto();
  mostraAvviso(t("spuntaTolta", { nome: medicina.nome }), true);
}

/* Hai toccato una bolla del blister. */
function toccaPillola(medicina, i) {
  // Se la bolla è vuota, vuoi rimettere la pillola.
  if (medicina.scoppiate[i]) {
    rimettiPillola(medicina, i);
    return;
  }

  const orario = primoOrarioLibero(medicina);
  if (orario === undefined) {
    // Hai già preso tutte le dosi di oggi: chiediamo conferma prima di staccarne un'altra.
    const sicura = confirm(t("confermaPillolaExtra", { nome: medicina.nome }));
    if (!sicura) {
      return;
    }
  }

  ricordaPerAnnulla(); // la "fotocopia" prima di staccare
  if (orario !== undefined) {
    // Colleghiamo la pillola alla prima dose di oggi non ancora presa: così si spunta anche in alto.
    dosiDelGiorno(dataDiOggi())[codiceDose(medicina, orario)] = { b: medicina.numeroBlister, p: i };
  }

  medicina.scoppiate[i] = true;
  ultimaStaccata = { id: medicina.id, p: i };
  salvaTutto();
  vibra();
  suonoPop(); // "pop!" (ogni volta un po' diverso)
  aggiornaTutto();
  mostraAvviso(t("pillolaStaccata", { nome: medicina.nome }), true);
  controllaBlisterFinito(medicina);
}

/* Rimette una pillola nel blister (per correggere un tocco sbagliato). */
function rimettiPillola(medicina, i) {
  // Niente più "Sei sicura?": se è stato un tocco sbagliato, c'è il pulsante Annulla.
  ricordaPerAnnulla();
  suonoRimetti();
  medicina.scoppiate[i] = false;

  // Se quella pillola era collegata a una dose (di qualunque giorno), togliamo anche quella spunta.
  for (const data in storico) {           // per ogni giorno dello storico...
    const dosi = storico[data];
    for (const codice in dosi) {          // ...e per ogni dose di quel giorno
      const reg = dosi[codice];
      if (codice.startsWith(medicina.id + "|") && reg.b === medicina.numeroBlister && reg.p === i) {
        delete dosi[codice];
      }
    }
  }

  salvaTutto();
  aggiornaTutto();
  mostraAvviso(t("pillolaRimessa"), true);
}

/*
  Se il blister è finito, aspetta un secondo (per goderti l'ultimo "pop")
  e poi passa a quello successivo.
*/
function controllaBlisterFinito(medicina) {
  if (!haBlister(medicina) || prossimaPillola(medicina) !== -1) {
    return; // ci sono ancora pillole: niente da fare
  }

  setTimeout(function () {
    // Nel frattempo potresti aver rimesso una pillola o eliminato la medicina: ricontrolliamo.
    const m = trovaMedicina(medicina.id);
    if (!m || !haBlister(m) || prossimaPillola(m) !== -1) {
      return;
    }
    passaAlBlisterSuccessivo(m);
    salvaTutto();
    aggiornaTutto();

    // Se l'avviso dell'ultima pillola è ancora visibile, "Annulla" resta disponibile:
    // annullerebbe insieme l'ultima pillola e il cambio di blister.
    const siPuoAnnullare = ultimaCopia !== null;
    if (m.blisterRimasti > 0) {
      suonoFesta();
      mostraAvviso(t("blisterNuovo", { nome: m.nome }), siPuoAnnullare);
    } else {
      suonoScortaFinita();
      mostraAvviso(t("blisterUltimoFinito", { nome: m.nome }), siPuoAnnullare);
    }
  }, 1000);
}

/* Toglie il blister finito e, se ce ne sono altri, ne mette uno nuovo pieno. */
function passaAlBlisterSuccessivo(medicina) {
  medicina.blisterRimasti = medicina.blisterRimasti - 1;
  medicina.numeroBlister = medicina.numeroBlister + 1;
  medicina.scoppiate = nuovoBlister(medicina.pilloleBlister);
}

/* Hai comprato altri blister: li aggiungiamo alla scorta. */
function aggiungiScorta(medicina) {
  // prompt mostra una finestrella in cui scrivere. Restituisce il testo, o null se premi Annulla.
  const risposta = prompt(t("quantiComprati", { nome: medicina.nome }), "1");
  if (risposta === null) {
    return;
  }
  const quanti = parseInt(risposta, 10); // parseInt trasforma un testo in numero intero
  if (isNaN(quanti) || quanti < 1 || quanti > 99) { // isNaN = "non è un numero"
    suonoErrore();
    alert(t("numeroNonValido"));
    return;
  }

  ricordaPerAnnulla();
  // Se la scorta era finita, il primo blister nuovo diventa subito quello in uso.
  if (medicina.blisterRimasti === 0) {
    medicina.numeroBlister = medicina.numeroBlister + 1;
    medicina.scoppiate = nuovoBlister(medicina.pilloleBlister);
  }
  medicina.blisterRimasti = medicina.blisterRimasti + quanti;

  salvaTutto();
  aggiornaTutto();
  suonoSalva();
  mostraAvviso(t("blisterAggiunti", { n: quanti, nome: medicina.nome }), true);
}

/* Elimina una medicina, dopo aver chiesto conferma. */
function eliminaMedicina(medicina) {
  // Niente più "Sei sicura?": se l'hai eliminata per sbaglio, c'è il pulsante Annulla.
  ricordaPerAnnulla();
  // filter tiene solo gli elementi per cui la funzione risponde "vero".
  medicine = medicine.filter(function (m) {
    return m.id !== medicina.id;
  });
  // Togliamo le sue spunte da tutti i giorni dello storico.
  for (const data in storico) {
    for (const codice in storico[data]) {
      if (codice.startsWith(medicina.id + "|")) {
        delete storico[data][codice];
      }
    }
  }
  // Se la stavi modificando proprio in quel momento, chiudiamo il modulo.
  if (idInModifica === medicina.id) {
    terminaModifica();
    pannelloAggiungi.open = false;
  }
  salvaTutto();
  aggiornaTutto();
  suonoElimina();
  mostraAvviso(t("eliminata", { nome: medicina.nome }), true);
}


/* ============================================================
   4. DISEGNARE LA PAGINA
   ============================================================
   Ogni volta che qualcosa cambia, svuotiamo le liste e le ricostruiamo da capo
   leggendo i dati. Per i testi scritti da te usiamo sempre textContent:
   il browser li tratta come semplice testo, ed è più sicuro.
*/

/*
  Le icone a linea, disegnate in SVG (come l'illustrazione dell'intestazione).
  Sono testi scritti da noi, sempre uguali: per questo possiamo inserirli con innerHTML
  senza rischi. Per i testi scritti da te, invece, usiamo sempre textContent.
*/
const ICONE = {
  matita: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20h4L19 9l-4-4L4 16v4z"/><path d="M13.5 6.5l4 4"/></svg>',
  piu: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
  cestino: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16"/><path d="M10 11v6M14 11v6"/><path d="M6 7l1 13h10l1-13"/><path d="M9 7V4h6v3"/></svg>'
};

/*
  Crea un pulsante "leggero" della barra delle azioni: icona + testo.
  - testo:  la scritta del pulsante;
  - icona:  una delle icone qui sopra;
  - classe: classi CSS in più (es. "azione-elimina" per il rosso);
  - azione: la funzione da eseguire quando lo tocchi.
*/
function creaAzione(testo, icona, classe, azione) {
  const pulsante = document.createElement("button");
  pulsante.type = "button";
  pulsante.className = "azione " + classe;

  const spazioIcona = document.createElement("span");
  spazioIcona.className = "icona";
  spazioIcona.innerHTML = icona;

  const scritta = document.createElement("span");
  scritta.textContent = testo;

  pulsante.appendChild(spazioIcona);
  pulsante.appendChild(scritta);
  pulsante.addEventListener("click", azione);
  return pulsante;
}

/* Troviamo una volta sola gli elementi della pagina che ci servono (tramite il loro id). */
const elementoSaluto = document.getElementById("saluto");
const elementoDataOggi = document.getElementById("data-oggi");
const elementoRiepilogo = document.getElementById("riepilogo");
const barra = document.getElementById("barra");
const barraPiena = document.getElementById("barra-piena");
const listaOggi = document.getElementById("lista-oggi");
const vuotoOggi = document.getElementById("vuoto-oggi");
const strisciaGiorni = document.getElementById("striscia-giorni");
const titoloGiorno = document.getElementById("titolo-giorno");
const notaGiorno = document.getElementById("nota-giorno");
const listaBlister = document.getElementById("lista-blister");
const vuotoBlister = document.getElementById("vuoto-blister");
const elementoAvviso = document.getElementById("avviso");
const testoAvviso = document.getElementById("testo-avviso");
const pulsanteAnnullaAzione = document.getElementById("annulla-azione");
const testoVuotoOggi = document.getElementById("testo-vuoto-oggi");
const pulsanteVaiAdAggiungi = document.getElementById("vai-ad-aggiungi");
// Le due "pagine" e le due linguette del menu in basso.
const vistaOggi = document.getElementById("vista-oggi");
const vistaBlister = document.getElementById("vista-blister");
const tabOggi = document.getElementById("tab-oggi");
const tabBlister = document.getElementById("tab-blister");

/* Saluto in base all'ora e data di oggi. */
function mostraIntestazione() {
  const ora = new Date().getHours();
  if (ora < 12) {
    elementoSaluto.textContent = t("buongiorno");
  } else if (ora < 18) {
    elementoSaluto.textContent = t("buonPomeriggio");
  } else {
    elementoSaluto.textContent = t("buonasera");
  }
  elementoDataOggi.textContent = dataLunga(dataDiOggi());
}

/*
  La striscia dei giorni in alto: un pulsante per ogni giorno,
  da GIORNI_PRIMA giorni fa a GIORNI_DOPO giorni dopo oggi.
*/
function mostraStrisciaGiorni() {
  const oggi = dataDiOggi();
  // Ricordiamo dov'era scorsa la striscia, così ridisegnandola non "salta".
  const scorrimento = strisciaGiorni.scrollLeft;
  strisciaGiorni.innerHTML = "";

  for (let spostamento = -GIORNI_PRIMA; spostamento <= GIORNI_DOPO; spostamento++) {
    const data = spostaGiorni(oggi, spostamento);
    const giornoData = dataDaTesto(data);

    const pulsante = document.createElement("button");
    pulsante.type = "button";
    pulsante.className = "giorno";
    if (data === oggi) pulsante.classList.add("oggi");
    if (data > oggi) pulsante.classList.add("futuro");
    if (data === giornoScelto) pulsante.classList.add("scelto");
    pulsante.setAttribute("aria-pressed", data === giornoScelto ? "true" : "false");
    pulsante.setAttribute("aria-label", nomeGiorno(data));

    // In alto: il giorno della settimana abbreviato, con la prima lettera maiuscola ("Gio").
    const nome = document.createElement("span");
    nome.className = "giorno-nome";
    const abbreviato = giornoData.toLocaleDateString(FORMATO_DATE[lingua], { weekday: "short" });
    nome.textContent = abbreviato.charAt(0).toUpperCase() + abbreviato.slice(1);

    // In mezzo: il numero del giorno.
    const numero = document.createElement("span");
    numero.className = "giorno-numero";
    numero.textContent = giornoData.getDate();

    // In basso: il pallino, solo se in quel giorno ci sono dosi.
    //   verde = tutto preso; arancione = giorno passato con qualcosa di dimenticato;
    //   grigio = dosi in programma (oggi non ancora finite, oppure giorni futuri).
    const pallino = document.createElement("span");
    pallino.className = "giorno-pallino";
    const previste = dosiPreviste(data);
    if (previste.length > 0) {
      const registrate = storico[data] || {};
      const prese = previste.filter(function (d) {
        return codiceDose(d.medicina, d.orario) in registrate;
      }).length;
      if (data <= oggi && prese === previste.length) {
        pallino.classList.add("completo");
      } else if (data < oggi) {
        pallino.classList.add("mancante");
      } else {
        pallino.classList.add("previsto");
      }
    }

    pulsante.appendChild(nome);
    pulsante.appendChild(numero);
    pulsante.appendChild(pallino);

    pulsante.addEventListener("click", function () {
      giornoScelto = data;
      aggiornaTutto();
    });
    strisciaGiorni.appendChild(pulsante);
  }

  // clientWidth è la larghezza visibile della striscia: vale 0 se la pagina "Oggi" è nascosta,
  // e in quel caso non possiamo centrare (lo faremo quando la pagina torna visibile).
  if (daCentrare && strisciaGiorni.clientWidth > 0) {
    // Scorriamo la striscia in modo che il giorno scelto (oggi) sia al centro.
    const scelto = strisciaGiorni.querySelector(".scelto");
    strisciaGiorni.scrollLeft = scelto.offsetLeft - (strisciaGiorni.clientWidth - scelto.offsetWidth) / 2;
    daCentrare = false;
  } else {
    strisciaGiorni.scrollLeft = scorrimento;
  }
}

/* La lista delle dosi del giorno scelto (oggi, un giorno passato o un giorno futuro). */
function mostraListaGiorno() {
  listaOggi.innerHTML = "";

  const oggi = dataDiOggi();
  const eFuturo = giornoScelto > oggi;
  const ePassato = giornoScelto < oggi;
  const dosiRegistrate = storico[giornoScelto] || {};
  const dosi = dosiPreviste(giornoScelto);

  // Il titolo: "Le dosi di oggi", "Le dosi di ieri", "Le dosi di lunedì 3 dicembre"...
  titoloGiorno.textContent = titoloDelGiorno(giornoScelto);

  let quantePrese = 0;

  for (const dose of dosi) {
    const medicina = dose.medicina;
    const codice = codiceDose(medicina, dose.orario);
    const giaPresa = codice in dosiRegistrate;
    if (giaPresa) {
      quantePrese = quantePrese + 1;
    }

    // Capiamo se la pillola di questa dose è (o sarà) un placebo, per mostrarlo.
    // (Per i giorni futuri non lo sappiamo con certezza, quindi non lo mostriamo.)
    let placebo = false;
    if (haBlister(medicina) && medicina.placebo > 0 && !eFuturo) {
      if (giaPresa) {
        const reg = dosiRegistrate[codice];
        placebo = reg.p !== null && reg.b === medicina.numeroBlister && eUnPlacebo(medicina, reg.p);
      } else {
        const i = prossimaPillola(medicina);
        placebo = i !== -1 && eUnPlacebo(medicina, i);
      }
    }

    const voce = document.createElement("li");

    // Tutta la riga è un pulsante: toccandola si spunta o si toglie la spunta.
    const pulsante = document.createElement("button");
    pulsante.type = "button";
    pulsante.className = "dose";
    if (giaPresa) {
      pulsante.classList.add("presa");
    }
    // aria-pressed dice ai lettori vocali se il pulsante è "attivo" (dose presa) o no.
    pulsante.setAttribute("aria-pressed", giaPresa ? "true" : "false");
    // Nei giorni futuri non si può spuntare: disabled "spegne" il pulsante.
    pulsante.disabled = eFuturo;
    // Passiamo al CSS il colore della medicina tramite la variabile --colore.
    pulsante.style.setProperty("--colore", medicina.colore || "#f9a8d4");

    const spunta = document.createElement("span");
    spunta.className = "spunta";

    const ora = document.createElement("span");
    ora.className = "ora";
    ora.textContent = dose.orario;

    const dettagli = document.createElement("span");
    dettagli.className = "dettagli";

    const nome = document.createElement("span");
    nome.className = "nome";
    nome.textContent = medicina.nome;
    if (placebo) {
      const etichetta = document.createElement("span");
      etichetta.className = "etichetta-placebo";
      etichetta.textContent = "placebo";
      nome.appendChild(etichetta);
    }

    dettagli.appendChild(nome);
    // Il dosaggio lo mostriamo solo se c'è (è facoltativo).
    if (medicina.dosaggio) {
      const sottotitolo = document.createElement("span");
      sottotitolo.className = "sottotitolo";
      sottotitolo.textContent = medicina.dosaggio;
      dettagli.appendChild(sottotitolo);
    }

    // Ricordiamo per quale giorno è questa riga, da passare alle azioni.
    const data = giornoScelto;
    pulsante.addEventListener("click", function () {
      if (giaPresa) {
        annullaDose(medicina, dose.orario, data);
      } else {
        prendiDose(medicina, dose.orario, data);
      }
    });

    // La lineetta verticale che separa l'ora dal nome.
    const divisore = document.createElement("span");
    divisore.className = "divisore";

    // Montiamo i pezzi in ordine (ora | nome ... cerchietto), poi aggiungiamo la voce alla lista.
    pulsante.appendChild(ora);
    pulsante.appendChild(divisore);
    pulsante.appendChild(dettagli);
    pulsante.appendChild(spunta);
    voce.appendChild(pulsante);
    listaOggi.appendChild(voce);
  }

  // Il messaggio quando la lista è vuota.
  // (il pulsante "Aggiungi medicina" compare solo se non hai ancora nessuna medicina).
  vuotoOggi.hidden = dosi.length > 0;
  pulsanteVaiAdAggiungi.hidden = medicine.length > 0;
  if (medicine.length === 0) {
    testoVuotoOggi.textContent = t("nessunaMedicina");
  } else {
    testoVuotoOggi.textContent = t("nessunaDose");
  }

  // Riepilogo, barra e nota: cambiano se il giorno è passato, oggi o futuro.
  barra.hidden = dosi.length === 0 || eFuturo;
  notaGiorno.hidden = true;
  if (dosi.length === 0) {
    elementoRiepilogo.textContent = "";
  } else if (eFuturo) {
    elementoRiepilogo.textContent = t("inProgramma", { n: dosi.length });
    notaGiorno.textContent = t("notaFuturo");
    notaGiorno.hidden = false;
  } else if (quantePrese === dosi.length) {
    elementoRiepilogo.textContent = t("prese", { prese: quantePrese, totale: dosi.length });
    notaGiorno.textContent = ePassato ? t("notaTuttoIeri") : t("notaTuttoOggi");
    notaGiorno.hidden = false;
  } else {
    elementoRiepilogo.textContent = t("prese", { prese: quantePrese, totale: dosi.length });
    if (ePassato) {
      notaGiorno.textContent = t("notaDimenticata");
      notaGiorno.hidden = false;
    }
  }
  // Math.round arrotonda; la barra si riempie in proporzione (es. 2 su 5 = 40%).
  const percentuale = dosi.length === 0 ? 0 : Math.round((quantePrese / dosi.length) * 100);
  barraPiena.style.width = percentuale + "%";
}

/* Crea la scheda di una medicina con il suo blister. */
function creaSchedaBlister(medicina) {
  const scheda = document.createElement("article");
  scheda.className = "scheda-blister";
  scheda.style.setProperty("--colore", medicina.colore || "#f9a8d4");

  // --- La testa: pallino colorato, nome, orari e bollino "x3" ---
  const testa = document.createElement("div");
  testa.className = "testa-blister";

  const pallino = document.createElement("span");
  pallino.className = "pallino";

  const titoli = document.createElement("div");
  titoli.className = "dettagli";
  const nome = document.createElement("h3");
  nome.textContent = medicina.nome;
  const sottotitolo = document.createElement("span");
  sottotitolo.className = "sottotitolo";
  // join(", ") unisce gli orari in un testo: ["08:00","20:00"] → "08:00, 20:00"
  let testoOrari = t("orari", { orari: medicina.orari.join(", ") });
  if (medicina.dosaggio) {
    testoOrari = medicina.dosaggio + " · " + testoOrari; // il dosaggio solo se c'è
  }
  sottotitolo.textContent = testoOrari;
  titoli.appendChild(nome);
  titoli.appendChild(sottotitolo);

  testa.appendChild(pallino);
  testa.appendChild(titoli);

  if (!eVecchiaVersione(medicina)) {
    const badge = document.createElement("span");
    badge.className = "badge";
    badge.textContent = "x" + medicina.blisterRimasti;
    badge.title = t("badgeTitolo");
    testa.appendChild(badge);
  }

  scheda.appendChild(testa);

  // --- Il corpo: tre casi possibili ---
  if (eVecchiaVersione(medicina)) {
    // Caso 1: medicina della prima versione, senza dati sul blister.
    const messaggio = document.createElement("p");
    messaggio.className = "blister-finito";
    messaggio.textContent = t("vecchiaVersione");
    scheda.appendChild(messaggio);

  } else if (medicina.blisterRimasti === 0) {
    // Caso 2: la scorta è finita.
    const finito = document.createElement("p");
    finito.className = "blister-finito";
    finito.textContent = t("nessunBlister");
    scheda.appendChild(finito);

    const avvisoScorta = document.createElement("p");
    avvisoScorta.className = "avviso-scorta";
    avvisoScorta.textContent = t("scortaFinita");
    scheda.appendChild(avvisoScorta);

  } else {
    // Caso 3: il blister vero e proprio.
    const blister = document.createElement("div");
    blister.className = "blister";
    if (medicina.blisterRimasti > 1) {
      blister.classList.add("con-scorta"); // mostra i blister di scorta "impilati" dietro
    }
    // Forma e dimensione: aggiungiamo le classi che il CSS usa per disegnarle.
    // (Le medicine create prima di questa versione non le hanno: per loro valgono "tonda" e "normale".)
    if (medicina.forma === "ovale" || medicina.forma === "capsula") {
      blister.classList.add("forma-" + medicina.forma);
    }
    if (medicina.dimensione === "grande") {
      blister.classList.add("grande");
    }
    // Pillole per riga: quelle scelte da te, oppure (se non le hai scelte) quelle calcolate dall'app.
    // "||" qui significa: "usa il primo valore se c'è, altrimenti il secondo".
    const colonne = medicina.colonne || colonneBlister(medicina.pilloleBlister);
    blister.style.setProperty("--colonne", colonne);

    for (let i = 0; i < medicina.pilloleBlister; i++) {
      const alveolo = document.createElement("button");
      alveolo.type = "button";
      alveolo.className = "alveolo";

      let descrizione = t("pillolaN", { n: i + 1 });
      if (eUnPlacebo(medicina, i)) {
        alveolo.classList.add("placebo");
        descrizione = descrizione + t("conPlacebo");
      }
      if (medicina.scoppiate[i]) {
        alveolo.classList.add("vuoto");
        descrizione = descrizione + t("giaPresa");
      }
      // Se è la pillola appena staccata, facciamo partire l'animazione "pop".
      if (ultimaStaccata && ultimaStaccata.id === medicina.id && ultimaStaccata.p === i) {
        alveolo.classList.add("scoppia");
      }
      alveolo.setAttribute("aria-label", descrizione);

      const pillola = document.createElement("span");
      pillola.className = "pillola";
      alveolo.appendChild(pillola);

      alveolo.addEventListener("click", function () {
        toccaPillola(medicina, i);
      });
      blister.appendChild(alveolo);
    }
    scheda.appendChild(blister);

    // Informazioni sotto il blister.
    const info = document.createElement("p");
    info.className = "info-blister";
    let testoInfo = t("restano", { rimaste: pilloleRimaste(medicina), totale: medicina.pilloleBlister });
    if (medicina.placebo > 0) {
      testoInfo = testoInfo + t("ultimePlacebo", { n: medicina.placebo });
    }
    info.textContent = testoInfo;
    scheda.appendChild(info);

    // Promemoria quando stai usando l'ultimo blister.
    if (medicina.blisterRimasti === 1) {
      const avvisoScorta = document.createElement("p");
      avvisoScorta.className = "avviso-scorta";
      avvisoScorta.textContent = t("ultimoBlister");
      scheda.appendChild(avvisoScorta);
    }
  }

  // --- La barra delle azioni in fondo: Modifica · Aggiungi blister · Elimina ---
  const azioni = document.createElement("div");
  azioni.className = "azioni-blister";

  azioni.appendChild(creaAzione(t("modifica"), ICONE.matita, "", function () {
    iniziaModifica(medicina);
  }));

  // "Aggiungi blister" non serve per le medicine della prima versione (non hanno ancora un blister).
  if (!eVecchiaVersione(medicina)) {
    azioni.appendChild(creaAzione(t("hoComprato"), ICONE.piu, "", function () {
      aggiungiScorta(medicina);
    }));
  }

  azioni.appendChild(creaAzione(t("elimina"), ICONE.cestino, "azione-elimina", function () {
    eliminaMedicina(medicina);
  }));

  scheda.appendChild(azioni);
  return scheda; // "return" restituisce la scheda pronta a chi ha chiamato la funzione
}

/* Disegna tutte le schede dei blister. */
function mostraBlister() {
  listaBlister.innerHTML = "";
  for (const medicina of medicine) {
    listaBlister.appendChild(creaSchedaBlister(medicina));
  }
  vuotoBlister.hidden = medicine.length > 0;
}

/* Ridisegna tutto. La chiamiamo dopo ogni modifica. */
function aggiornaTutto() {
  controllaCambioGiorno();
  mostraIntestazione();
  mostraStrisciaGiorni();
  mostraListaGiorno();
  mostraBlister();
  ultimaStaccata = null; // l'animazione è stata assegnata: la dimentichiamo
  if (medicine.length === 0) {
    pannelloAggiungi.open = true; // se non ci sono medicine, apriamo subito il modulo
  }
}


/* ============================================================
   5. IL MODULO "AGGIUNGI UNA MEDICINA"
   ============================================================ */

const pannelloAggiungi = document.getElementById("pannello-aggiungi");
const form = document.getElementById("form-medicina");
const campoNome = document.getElementById("nome");
const campoDosaggio = document.getElementById("dosaggio");
const selectVolte = document.getElementById("volte");
const contenitoreOrari = document.getElementById("contenitore-orari");
const campoPillole = document.getElementById("pillole");
const campoQuantiBlister = document.getElementById("quanti-blister");
const casellaPlacebo = document.getElementById("ha-placebo");
const bloccoPlacebo = document.getElementById("campo-placebo");
const campoPlacebo = document.getElementById("placebo");
const campoRighe = document.getElementById("righe");
const titoloPannello = document.getElementById("titolo-pannello");
const iconaPannello = document.getElementById("icona-pannello");
const pulsanteSalva = document.getElementById("pulsante-salva");
const pulsanteAnnulla = document.getElementById("annulla-modifica");

/*
  Il codice della medicina che stai modificando.
  null = non stai modificando niente: il modulo serve ad AGGIUNGERE una medicina nuova.
*/
let idInModifica = null;
const elementoErrore = document.getElementById("errore");

/* Mostra un errore sotto il modulo, con il suo "bonk bonk". */
function mostraErrore(testo) {
  elementoErrore.textContent = testo;
  suonoErrore();
}

/* Crea un campo "ora" per ogni volta al giorno scelta nel menu. */
function disegnaCampiOrario() {
  const quante = Number(selectVolte.value); // Number trasforma il testo "2" nel numero 2
  contenitoreOrari.innerHTML = "";

  for (let i = 0; i < quante; i++) {
    const riga = document.createElement("label");
    riga.className = "riga-orario";

    const testo = document.createElement("span");
    testo.className = "testo-volta"; // ci serve per ritradurlo quando cambi lingua
    testo.textContent = t("ennesimaVolta", { n: i + 1 });

    const campo = document.createElement("input");
    campo.type = "time";
    campo.value = ORARI_PREDEFINITI[quante][i];

    riga.appendChild(testo);
    riga.appendChild(campo);
    contenitoreOrari.appendChild(riga);
  }
}

/* Quando cambi "quante volte al giorno", ridisegna i campi degli orari. */
selectVolte.addEventListener("change", disegnaCampiOrario);

/* Quando spunti (o togli) "ha placebo", mostra (o nasconde) la domanda sui placebo. */
casellaPlacebo.addEventListener("change", function () {
  bloccoPlacebo.hidden = !casellaPlacebo.checked;
});

/* ---------- La modifica di una medicina esistente ---------- */

/* Hai toccato la matita: riempiamo il modulo con i dati della medicina e lo apriamo. */
function iniziaModifica(medicina) {
  terminaModifica(); // se stavi già modificando un'altra medicina, ripartiamo puliti
  idInModifica = medicina.id;

  campoNome.value = medicina.nome;
  campoDosaggio.value = medicina.dosaggio || "";

  // Selezioniamo il colore, la forma e la dimensione giusti (se esistono tra le scelte).
  selezionaScelta("colore", medicina.colore);
  selezionaScelta("forma", medicina.forma || "tonda");
  selezionaScelta("dimensione", medicina.dimensione || "normale");

  // Quante volte al giorno + gli orari: prima creiamo i campi, poi ci scriviamo gli orari salvati.
  selectVolte.value = String(medicina.orari.length);
  disegnaCampiOrario();
  const campiOrario = contenitoreOrari.querySelectorAll("input");
  for (let i = 0; i < campiOrario.length; i++) {
    campiOrario[i].value = medicina.orari[i];
  }

  // I dati del blister (le medicine della prima versione non li hanno: lasciamo i campi vuoti).
  if (!eVecchiaVersione(medicina)) {
    campoPillole.value = medicina.pilloleBlister;
    campoQuantiBlister.value = medicina.blisterRimasti;
    casellaPlacebo.checked = medicina.placebo > 0;
    bloccoPlacebo.hidden = !casellaPlacebo.checked;
    if (medicina.placebo > 0) {
      campoPlacebo.value = medicina.placebo;
    }
    // Se avevi scelto le righe, le ricalcoliamo dalle pillole per riga salvate (es. 28 / 7 = 4).
    if (medicina.colonne) {
      campoRighe.value = Math.ceil(medicina.pilloleBlister / medicina.colonne);
    }
  }

  // Cambiamo i testi, così si capisce che stai modificando e non aggiungendo.
  aggiornaTestiModulo();
  iconaPannello.innerHTML = ICONE.matita;
  pulsanteAnnulla.hidden = false;
  pannelloAggiungi.classList.add("in-modifica");
  pannelloAggiungi.open = true;
  // Scorre la pagina fino al modulo, con un movimento morbido.
  pannelloAggiungi.scrollIntoView({ behavior: "smooth", block: "start" });
}

/* Seleziona il pulsantino con un certo valore in un gruppo di scelte (es. forma = "ovale"). */
function selezionaScelta(nomeGruppo, valore) {
  for (const scelta of form.querySelectorAll('input[name="' + nomeGruppo + '"]')) {
    if (scelta.value === valore) {
      scelta.checked = true;
    }
  }
}

/* Esce dalla modalità modifica: svuota il modulo e rimette i testi di "Aggiungi". */
function terminaModifica() {
  idInModifica = null;
  form.reset();
  bloccoPlacebo.hidden = true;
  disegnaCampiOrario();
  elementoErrore.textContent = "";
  aggiornaTestiModulo();
  iconaPannello.innerHTML = ICONE.piu;
  pulsanteAnnulla.hidden = true;
  pannelloAggiungi.classList.remove("in-modifica");
}

/*
  Scrive il titolo del modulo e il testo del pulsante, nella lingua scelta:
  "Aggiungi medicina" + "Salva medicina" oppure "Modifica: …" + "Salva modifiche".
*/
function aggiornaTestiModulo() {
  const medicina = idInModifica !== null ? trovaMedicina(idInModifica) : null;
  if (medicina) {
    titoloPannello.textContent = t("modificaTitolo", { nome: medicina.nome });
    pulsanteSalva.textContent = t("salvaModifiche");
  } else {
    titoloPannello.textContent = t("aggiungiMedicina");
    pulsanteSalva.textContent = t("salvaMedicina");
  }
}

/* "Annulla modifica": chiude il modulo senza salvare nulla. */
pulsanteAnnulla.addEventListener("click", function () {
  terminaModifica();
  pannelloAggiungi.open = false;
});

/*
  Applica alla medicina i nuovi dati del modulo.
  "dati" è un oggetto con gli stessi nomi usati per le medicine (nome, orari, pilloleBlister...).
*/
function applicaModifiche(medicina, dati) {
  const eraVecchia = eVecchiaVersione(medicina);

  // Le cose semplici: basta sostituirle.
  medicina.nome = dati.nome;
  medicina.dosaggio = dati.dosaggio;
  medicina.colore = dati.colore;
  medicina.forma = dati.forma;
  medicina.dimensione = dati.dimensione;
  medicina.colonne = dati.colonne;
  medicina.orari = dati.orari;
  medicina.placebo = dati.placebo;

  if (eraVecchia) {
    // Medicina della prima versione: le diamo il suo primo blister, pieno.
    medicina.pilloleBlister = dati.pilloleBlister;
    medicina.blisterRimasti = dati.blisterRimasti;
    medicina.numeroBlister = 1;
    medicina.scoppiate = nuovoBlister(dati.pilloleBlister);
  } else {
    // È cambiato il numero di pillole del blister?
    if (dati.pilloleBlister !== medicina.pilloleBlister) {
      // Contiamo quante pillole avevi già staccato e le "ristacchiamo" nel blister nuovo.
      const giaStaccate = medicina.scoppiate.filter(function (s) {
        return s === true;
      }).length;
      medicina.scoppiate = nuovoBlister(dati.pilloleBlister);
      for (let i = 0; i < Math.min(giaStaccate, dati.pilloleBlister); i++) {
        medicina.scoppiate[i] = true;
      }
      medicina.pilloleBlister = dati.pilloleBlister;

      // Le spunte restano, ma non sono più collegate a una pillola precisa.
      for (const data in storico) {
        for (const codice in storico[data]) {
          if (codice.startsWith(medicina.id + "|")) {
            storico[data][codice] = { b: null, p: null };
          }
        }
      }
    }

    // Se la scorta era finita e ora ci sono blister, ne mettiamo in uso uno nuovo pieno.
    if (medicina.blisterRimasti === 0 && dati.blisterRimasti > 0) {
      medicina.numeroBlister = medicina.numeroBlister + 1;
      medicina.scoppiate = nuovoBlister(medicina.pilloleBlister);
    }
    medicina.blisterRimasti = dati.blisterRimasti;
  }

  // Togliamo le spunte degli orari che non esistono più.
  for (const data in storico) {
    for (const codice in storico[data]) {
      if (codice.startsWith(medicina.id + "|")) {
        const orario = codice.slice(medicina.id.length + 1); // la parte dopo "|"
        if (!medicina.orari.includes(orario)) {
          delete storico[data][codice];
        }
      }
    }
  }
}

/* Quando premi "Salva medicina" (o "Salva modifiche"). */
form.addEventListener("submit", function (evento) {
  evento.preventDefault(); // impedisce al modulo di ricaricare la pagina
  elementoErrore.textContent = "";

  // Leggiamo tutti i valori del modulo.
  const nome = campoNome.value.trim();      // trim toglie gli spazi all'inizio e alla fine
  const dosaggio = campoDosaggio.value.trim();
  const colore = form.querySelector('input[name="colore"]:checked').value;
  const forma = form.querySelector('input[name="forma"]:checked').value;
  const dimensione = form.querySelector('input[name="dimensione"]:checked').value;
  // Il campo delle righe può restare vuoto: in quel caso parseInt dà NaN ("non è un numero").
  const righe = parseInt(campoRighe.value, 10);
  const righeScelte = campoRighe.value !== "";
  const orari = [];
  for (const campo of contenitoreOrari.querySelectorAll("input")) {
    orari.push(campo.value);
  }
  const pillole = parseInt(campoPillole.value, 10);
  const quantiBlister = parseInt(campoQuantiBlister.value, 10);
  const placebo = casellaPlacebo.checked ? parseInt(campoPlacebo.value, 10) : 0;
  // (condizione ? A : B) significa: "se la condizione è vera usa A, altrimenti B".

  // Controlliamo che sia tutto a posto; al primo problema mostriamo un messaggio e ci fermiamo.
  // Solo il nome è obbligatorio: il dosaggio può restare vuoto.
  if (nome === "") {
    mostraErrore(t("erroreNome"));
    return;
  }
  if (orari.includes("")) {
    mostraErrore(t("erroreOrari"));
    return;
  }
  // Un "Set" tiene solo valori diversi: se è più corto della lista, c'erano orari doppi.
  if (new Set(orari).size !== orari.length) {
    mostraErrore(t("erroreOrarioDoppio"));
    return;
  }
  if (isNaN(pillole) || pillole < 1 || pillole > 100) {
    mostraErrore(t("errorePillole"));
    return;
  }
  // Quando modifichi puoi scrivere anche 0 (scorta finita); quando aggiungi, almeno 1.
  const minimoBlister = idInModifica !== null ? 0 : 1;
  if (isNaN(quantiBlister) || quantiBlister < minimoBlister || quantiBlister > 99) {
    mostraErrore(t("erroreBlister", { minimo: minimoBlister }));
    return;
  }
  if (casellaPlacebo.checked && (isNaN(placebo) || placebo < 1 || placebo >= pillole)) {
    mostraErrore(t("errorePlacebo"));
    return;
  }

  /*
    Le righe (facoltative).
    - Campo vuoto → colonne = null: la disposizione la decide l'app.
    - Righe scelte → calcoliamo le pillole per riga dividendo e arrotondando in su
      (Math.ceil arrotonda per eccesso: 28 pillole in 3 righe = 9,33 → 10 per riga).
  */
  let colonne = null;
  if (righeScelte) {
    if (isNaN(righe) || righe < 1 || righe > pillole) {
      mostraErrore(t("erroreRighe", { massimo: pillole }));
      return;
    }
    colonne = Math.ceil(pillole / righe);

    // Controllo: a volte le righe vere vengono meno di quelle chieste.
    // Esempio: 10 pillole in 6 righe → 2 per riga → in realtà bastano 5 righe.
    const righeVere = Math.ceil(pillole / colonne);
    if (righeVere !== righe) {
      mostraErrore(t("erroreRigheImpossibili", { pillole: pillole, righe: righe, righeVere: righeVere }));
      return;
    }
  }

  orari.sort();

  // Se stiamo MODIFICANDO una medicina, aggiorniamo quella e ci fermiamo qui (return).
  if (idInModifica !== null) {
    const medicina = trovaMedicina(idInModifica);
    if (medicina) {
      ricordaPerAnnulla(); // la "fotocopia" prima di cambiare la medicina
      applicaModifiche(medicina, {
        nome: nome,
        dosaggio: dosaggio,
        colore: colore,
        forma: forma,
        dimensione: dimensione,
        colonne: colonne,
        orari: orari,
        pilloleBlister: pillole,
        placebo: placebo,
        blisterRimasti: quantiBlister
      });
      salvaTutto();
      suonoSalva();
      mostraAvviso(t("modificheSalvate", { nome: nome }), true);
    }
    terminaModifica();
    pannelloAggiungi.open = false;
    aggiornaTutto();
    if (medicina) {
      controllaBlisterFinito(medicina); // nel caso le pillole staccate riempiano tutto il blister
    }
    return;
  }

  // Altrimenti: creiamo la nuova medicina.
  const nuovaMedicina = {
    id: String(Date.now()), // millisecondi dal 1970: un numero sempre diverso, perfetto come codice
    nome: nome,
    dosaggio: dosaggio,
    colore: colore,
    forma: forma,
    dimensione: dimensione,
    colonne: colonne,
    orari: orari,
    pilloleBlister: pillole,
    placebo: placebo,
    blisterRimasti: quantiBlister,
    numeroBlister: 1,
    scoppiate: nuovoBlister(pillole)
  };
  ricordaPerAnnulla(); // la "fotocopia" prima di aggiungere
  medicine.push(nuovaMedicina);
  salvaTutto();

  // Puliamo il modulo e lo richiudiamo.
  terminaModifica();
  pannelloAggiungi.open = false;

  aggiornaTutto();
  suonoSalva();
  mostraAvviso(t("aggiunta", { nome: nome }), true);
});

/* ============================================================
   IL MENU IN BASSO: "Oggi" e "Blister"
   Le due pagine sono sempre nel file: ne mostriamo una e nascondiamo l'altra.
   ============================================================ */
function mostraVista(quale) {
  const eOggi = quale === "oggi";
  vistaOggi.hidden = !eOggi;
  vistaBlister.hidden = eOggi;
  tabOggi.classList.toggle("attivo", eOggi);
  tabBlister.classList.toggle("attivo", !eOggi);
  // aria-current dice ai lettori vocali qual è la pagina attiva.
  if (eOggi) {
    tabOggi.setAttribute("aria-current", "page");
    tabBlister.removeAttribute("aria-current");
  } else {
    tabBlister.setAttribute("aria-current", "page");
    tabOggi.removeAttribute("aria-current");
  }
  window.scrollTo(0, 0); // torniamo in cima alla pagina

  if (eOggi) {
    // Tornando su "Oggi" rimettiamo il giorno scelto al centro della striscia.
    daCentrare = true;
    mostraStrisciaGiorni();
  }
}

tabOggi.addEventListener("click", function () {
  suonoTic();
  mostraVista("oggi");
});
tabBlister.addEventListener("click", function () {
  suonoTic();
  mostraVista("blister");
});

/* Il pulsante "Aggiungi medicina" della pagina Oggi: porta al modulo nella pagina Blister. */
pulsanteVaiAdAggiungi.addEventListener("click", function () {
  mostraVista("blister");
  pannelloAggiungi.open = true;
  pannelloAggiungi.scrollIntoView({ behavior: "smooth", block: "start" });
});

/* Il pulsante "Annulla" dell'avviso in basso. */
pulsanteAnnullaAzione.addEventListener("click", annullaUltimaAzione);

/*
  Se torni sull'app dopo un po' (per esempio il giorno dopo), ridisegniamo tutto:
  così "oggi" si aggiorna e la striscia dei giorni si sposta.
*/
document.addEventListener("visibilitychange", function () {
  if (!document.hidden) {
    aggiornaTutto();
  }
});


/* ============================================================
   CAMBIARE LINGUA
   ============================================================ */
const pulsanteLinguaIt = document.getElementById("lingua-it");
const pulsanteLinguaEn = document.getElementById("lingua-en");

/*
  Traduce tutti i testi fissi della pagina (quelli scritti nell'HTML),
  usando gli attributi data-testo, data-segnaposto e data-etichetta.
*/
function traduciPagina() {
  document.documentElement.lang = lingua; // dice al browser in che lingua è la pagina
  document.title = t("nomeApp");          // il titolo della scheda del browser

  // querySelectorAll("[data-testo]") trova TUTTI gli elementi che hanno quell'attributo.
  // el.dataset.testo legge il valore di data-testo (es. "motto").
  for (const el of document.querySelectorAll("[data-testo]")) {
    el.textContent = t(el.dataset.testo);
  }
  for (const el of document.querySelectorAll("[data-segnaposto]")) {
    el.placeholder = t(el.dataset.segnaposto);
  }
  for (const el of document.querySelectorAll("[data-etichetta]")) {
    el.setAttribute("aria-label", t(el.dataset.etichetta));
  }

  // Il menu "quante volte al giorno": "1 volta", "2 volte"... / "Once", "2 times"...
  for (const opzione of selectVolte.options) {
    const n = Number(opzione.value);
    opzione.textContent = n === 1 ? t("unaVolta") : t("piuVolte", { n: n });
  }

  // Le scritte accanto ai campi orario ("1ª volta" / "Dose 1"), senza toccare gli orari scelti.
  const scritteVolte = contenitoreOrari.querySelectorAll(".testo-volta");
  for (let i = 0; i < scritteVolte.length; i++) {
    scritteVolte[i].textContent = t("ennesimaVolta", { n: i + 1 });
  }

  aggiornaTestiModulo();
  scriviFumetto();

  // Evidenziamo il pulsantino della lingua attiva.
  pulsanteLinguaIt.setAttribute("aria-pressed", lingua === "it" ? "true" : "false");
  pulsanteLinguaEn.setAttribute("aria-pressed", lingua === "en" ? "true" : "false");
}

/* Hai toccato IT o EN: cambiamo lingua, la ricordiamo e ridisegniamo tutto. */
function cambiaLingua(nuovaLingua) {
  lingua = nuovaLingua;
  localStorage.setItem(CHIAVE_LINGUA, lingua);
  suonoTic();
  traduciPagina();
  aggiornaTutto(); // ridisegna le parti create dal JavaScript (giorni, dosi, blister)
}

pulsanteLinguaIt.addEventListener("click", function () {
  cambiaLingua("it");
});
pulsanteLinguaEn.addEventListener("click", function () {
  cambiaLingua("en");
});


/* ============================================================
   LA MASCOTTE
   ============================================================ */
const mascotte = document.getElementById("mascotte");
const fumetto = document.getElementById("fumetto");

/* Il numero della frase mostrata nel fumetto (-1 = nessuna ancora: c'è scritto "Toccami!"). */
let indiceFrase = -1;

/* Scrive nel fumetto la frase attuale, nella lingua scelta. */
function scriviFumetto() {
  if (indiceFrase === -1) {
    fumetto.textContent = t("toccami");
  } else {
    fumetto.textContent = TESTI[lingua].frasi[indiceFrase];
  }
}

/*
  Fa ripartire un'animazione CSS su un elemento.
  Togliere e rimettere subito la classe non basterebbe: il browser non se ne accorgerebbe.
  Leggere offsetWidth in mezzo lo obbliga a "guardare" la pagina, e l'animazione riparte.
*/
function ripartiAnimazione(elemento, classe) {
  elemento.classList.remove(classe);
  void elemento.offsetWidth; // "void" = leggi il valore e buttalo via: ci serve solo l'effetto
  elemento.classList.add(classe);
}

/* Hai toccato la mascotte: una frase a caso (mai uguale a quella di prima), un saltello e un suono. */
mascotte.addEventListener("click", function () {
  const quanteFrasi = TESTI[lingua].frasi.length;
  let nuovo = indiceFrase;
  // Math.random() dà un numero a caso tra 0 e 1; moltiplicato e arrotondato in giù
  // diventa una posizione a caso nella lista. Ripetiamo finché non è diversa dalla precedente.
  while (nuovo === indiceFrase) {
    nuovo = Math.floor(Math.random() * quanteFrasi);
  }
  indiceFrase = nuovo;
  scriviFumetto();
  ripartiAnimazione(mascotte, "salta");
  ripartiAnimazione(fumetto, "nuova-frase");
  suonoMascotte(fumetto.textContent); // la vocina "legge" la frase
});


/* ============================================================
   I SUONI
   ============================================================
   Non usiamo file audio: i suoni li "costruisce" il browser con la Web Audio API.
   Un "oscillatore" produce una nota; noi ne cambiamo velocemente l'altezza (frequenza)
   e il volume, e così otteniamo un "pop", un "plop", un "boing"...
   Frequenza in Hertz (Hz): numeri alti = suono acuto, numeri bassi = suono grave.
*/
let contestoAudio = null; // il "motore" dei suoni: lo creiamo al primo tocco

/* Restituisce il motore dei suoni (o null se il browser non lo supporta). */
function prendiAudio() {
  if (contestoAudio === null) {
    // webkitAudioContext è il vecchio nome usato da alcuni iPhone.
    const MotoreAudio = window.AudioContext || window.webkitAudioContext;
    if (!MotoreAudio) {
      return null;
    }
    contestoAudio = new MotoreAudio();
  }
  // I browser tengono i suoni "in pausa" finché non tocchi la pagina: li risvegliamo.
  if (contestoAudio.state === "suspended") {
    contestoAudio.resume();
  }
  return contestoAudio;
}

/*
  Suona una nota breve.
  - forma:  il "timbro" dell'onda: "sine" (morbido), "triangle" (un po' più vivace), "square" (secco);
  - da, a:  la frequenza iniziale e finale (la nota "scivola" dall'una all'altra);
  - ritardo: dopo quanti secondi partire;
  - durata: quanto dura, in secondi;
  - volume: da 0 (muto) a 1 (massimo). Teniamo valori bassi, per non spaventare nessuno.
*/
function nota(audio, forma, da, a, ritardo, durata, volume) {
  const oscillatore = audio.createOscillator();
  const regolaVolume = audio.createGain();
  const partenza = audio.currentTime + ritardo;

  oscillatore.type = forma;
  oscillatore.frequency.setValueAtTime(da, partenza);
  oscillatore.frequency.exponentialRampToValueAtTime(a, partenza + durata);

  // Il volume sale in un attimo e poi sfuma fino a quasi zero: è questo che fa "pop".
  regolaVolume.gain.setValueAtTime(0.0001, partenza);
  regolaVolume.gain.exponentialRampToValueAtTime(volume, partenza + 0.008);
  regolaVolume.gain.exponentialRampToValueAtTime(0.0001, partenza + durata);

  // Colleghiamo i pezzi come cavi: oscillatore → volume → casse del telefono.
  oscillatore.connect(regolaVolume);
  regolaVolume.connect(audio.destination);
  oscillatore.start(partenza);
  oscillatore.stop(partenza + durata + 0.02);
}

/*
  I "pop" per quando stacchi una pillola: cinque varianti simili tra loro.
  Ognuna riceve "x", un numero a caso intorno a 1 che rende la nota un po' più acuta o più grave:
  così anche la stessa variante non suona mai due volte identica.
*/
const VARIANTI_POP = [
  function (audio, x) { // pop classico
    nota(audio, "sine", 900 * x, 180 * x, 0, 0.09, 0.35);
  },
  function (audio, x) { // plop più rotondo, con un piccolo "tic" all'inizio
    nota(audio, "sine", 1500 * x, 700 * x, 0, 0.03, 0.12);
    nota(audio, "triangle", 620 * x, 130 * x, 0.005, 0.12, 0.3);
  },
  function (audio, x) { // doppio pop veloce
    nota(audio, "sine", 760 * x, 220 * x, 0, 0.07, 0.3);
    nota(audio, "sine", 1050 * x, 320 * x, 0.05, 0.06, 0.22);
  },
  function (audio, x) { // "crac" della stagnola + pop
    nota(audio, "square", 2200 * x, 1600 * x, 0, 0.015, 0.04);
    nota(audio, "sine", 820 * x, 160 * x, 0.01, 0.1, 0.32);
  },
  function (audio, x) { // bollicina che sale
    nota(audio, "sine", 420 * x, 1100 * x, 0, 0.06, 0.28);
  }
];

/* Suona un "pop" a caso. */
function suonoPop() {
  const audio = prendiAudio();
  if (!audio) return;
  const variante = VARIANTI_POP[Math.floor(Math.random() * VARIANTI_POP.length)];
  const x = 0.85 + Math.random() * 0.35; // un numero a caso tra 0,85 e 1,2
  variante(audio, x);
}

/* Quando rimetti una pillola nel blister: un "fiuu" all'indietro, che sale. */
function suonoRimetti() {
  const audio = prendiAudio();
  if (!audio) return;
  nota(audio, "sine", 260, 820, 0, 0.14, 0.25);
}

/*
  Suona una piccola melodia: una nota dopo l'altra.
  - frequenze: la lista delle note (es. [523, 659, 784] = do, mi, sol);
  - distanza:  quanti secondi tra una nota e la successiva.
*/
function melodia(forma, frequenze, distanza, durata, volume) {
  const audio = prendiAudio();
  if (!audio) return;
  for (let i = 0; i < frequenze.length; i++) {
    // "da" e "a" uguali: la nota resta ferma, non scivola.
    nota(audio, forma, frequenze[i], frequenze[i], i * distanza, durata, volume);
  }
}

/* ---------- I suonini delle altre azioni (brevi e a basso volume) ---------- */

/* Hai spuntato una dose: "din-din" che sale. */
function suonoSpunta() {
  melodia("sine", [880, 1320], 0.07, 0.14, 0.18);
}

/* Hai tolto una spunta: una nota che scende piano. */
function suonoTogli() {
  const audio = prendiAudio();
  if (!audio) return;
  nota(audio, "sine", 660, 440, 0, 0.12, 0.16);
}

/* Hai premuto "Annulla": due note all'indietro (dall'alto in basso). */
function suonoAnnulla() {
  melodia("triangle", [784, 587], 0.07, 0.12, 0.15);
}

/* Medicina aggiunta, modifiche salvate o blister comprati: arpeggio allegro (do-mi-sol-do). */
function suonoSalva() {
  melodia("triangle", [523, 659, 784, 1047], 0.07, 0.16, 0.16);
}

/* Blister finito e ne inizia uno nuovo: un arpeggio più lungo, da festa. */
function suonoFesta() {
  melodia("triangle", [523, 659, 784, 1047, 1319], 0.08, 0.18, 0.16);
}

/* Hai finito l'ultimo blister: un "oh-oh" gentile. */
function suonoScortaFinita() {
  melodia("triangle", [523, 392], 0.13, 0.16, 0.15);
}

/* Medicina eliminata: un "puff" basso che sparisce. */
function suonoElimina() {
  const audio = prendiAudio();
  if (!audio) return;
  nota(audio, "sine", 320, 110, 0, 0.22, 0.25);
}

/* Errore nel modulo: un "bonk bonk" leggero. */
function suonoErrore() {
  melodia("triangle", [233, 220], 0.12, 0.1, 0.15);
}

/* Cambio di scheda o di lingua: un "tic" piccolissimo. */
function suonoTic() {
  const audio = prendiAudio();
  if (!audio) return;
  nota(audio, "sine", 1300, 1100, 0, 0.035, 0.08);
}

/* ---------- La vocina della mascotte ---------- */
/*
  La mascotte "parla" con una vocina piccola e acuta: da 3 a 5 sillabe brevissime,
  ognuna un "miu" che parte un po' più in alto e scivola giù. L'ultima invece sale,
  come una vocina contenta. In tutto dura meno di mezzo secondo.
*/
let vocineAttive = []; // le sillabe in programma, per poterle fermare se la tocchi di nuovo

function suonoMascotte(frase) {
  const audio = prendiAudio();
  if (!audio) return;

  // Se stava ancora parlando, la facciamo smettere.
  for (const sillabaVecchia of vocineAttive) {
    try {
      sillabaVecchia.stop();
    } catch (errore) {
      // era già finita: nessun problema
    }
  }
  vocineAttive = [];

  // Le frasi lunghe hanno qualche sillaba in più, ma mai più di 5.
  const quanteSillabe = Math.min(5, 3 + Math.round(frase.length / 40));
  const voce = 760 + Math.random() * 160;     // voce acuta, ogni volta un pochino diversa
  const salti = [1, 1.12, 1.25, 0.94, 1.06];  // quanto ogni sillaba sale o scende

  let ritardo = 0;
  for (let i = 0; i < quanteSillabe; i++) {
    const altezza = voce * salti[Math.floor(Math.random() * salti.length)];
    const ultima = i === quanteSillabe - 1;
    vocineAttive.push(sillaba(audio, altezza, ritardo, ultima ? 0.11 : 0.07, ultima));
    // La pausa tra una sillaba e l'altra cambia un pochino: così sembra più "viva".
    ritardo = ritardo + 0.08 + Math.random() * 0.02;
  }
}

/* Una singola sillaba della vocina. Restituisce l'oscillatore, così si può fermare. */
function sillaba(audio, altezza, ritardo, durata, ultima) {
  const oscillatore = audio.createOscillator();
  const filtro = audio.createBiquadFilter();
  const regolaVolume = audio.createGain();
  const partenza = audio.currentTime + ritardo;

  oscillatore.type = "triangle";     // onda "triangolare": morbida, niente effetto robot
  filtro.type = "lowpass";           // "passa-basso": toglie le frequenze più stridule
  filtro.frequency.value = 2600;

  if (ultima) {
    // L'ultima sillaba sale: "miu?" contento.
    oscillatore.frequency.setValueAtTime(altezza, partenza);
    oscillatore.frequency.exponentialRampToValueAtTime(altezza * 1.35, partenza + durata);
  } else {
    // Le altre partono un po' più in alto e scivolano giù: "miu".
    oscillatore.frequency.setValueAtTime(altezza * 1.2, partenza);
    oscillatore.frequency.exponentialRampToValueAtTime(altezza, partenza + durata * 0.6);
  }

  // Il volume entra morbido (non di colpo) e sfuma.
  regolaVolume.gain.setValueAtTime(0.0001, partenza);
  regolaVolume.gain.exponentialRampToValueAtTime(0.22, partenza + 0.015);
  regolaVolume.gain.exponentialRampToValueAtTime(0.0001, partenza + durata);

  // oscillatore → filtro → volume → casse
  oscillatore.connect(filtro);
  filtro.connect(regolaVolume);
  regolaVolume.connect(audio.destination);
  oscillatore.start(partenza);
  oscillatore.stop(partenza + durata + 0.02);
  return oscillatore;
}


/* ============================================================
   6. AVVIO
   ============================================================ */

/*
  Se l'app era stata chiusa proprio mentre finiva un blister,
  facciamo ora il passaggio al blister successivo.
*/
for (const medicina of medicine) {
  if (haBlister(medicina) && prossimaPillola(medicina) === -1) {
    passaAlBlisterSuccessivo(medicina);
  }
}
salvaTutto();

disegnaCampiOrario(); // prepara i campi orario del modulo
traduciPagina();      // scrive i testi fissi nella lingua scelta
aggiornaTutto();      // disegna la pagina per la prima volta
