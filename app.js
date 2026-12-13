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
    tabBlister: "Medicine",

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
    mieiBlister: "Le mie medicine",
    suggerimentoBlister: "Tocca una pillola per staccarla. Tocca un buco vuoto per rimetterla.",
    vuotoBlister: "Qui compariranno i tuoi blister.",
    orari: "ore {orari}",
    badgeTitolo: "Blister che hai (compreso quello in uso)",
    vecchiaVersione: "Questa medicina è della versione precedente: tocca «Modifica» qui sotto e aggiungi i dati del blister.",
    nessunBlister: "Nessun blister rimasto",
    scortaFinita: "Scorta finita: compra una nuova confezione!",
    ultimoBlister: "Ultimo blister",
    piuBlister: "Blister",
    pillolaN: "Pillola {n}",
    conPlacebo: " (placebo)",
    giaPresa: ", già presa: tocca per rimetterla",
    restano: "Restano {rimaste}/{totale}",
    ultimePlacebo: " · {n} placebo",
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
    colorePillola: "Colore",
    rosa: "Rosa", lilla: "Lilla", celeste: "Celeste", menta: "Menta", pesca: "Pesca", giallo: "Giallo", corallo: "Corallo",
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

    // --- Tipo di medicina e giorni ---
    tipoMedicina: "Che cos'è?",
    tipoPillole: "Pillole",
    tipoGocce: "Gocce",
    tipoIniezione: "Iniezioni",
    tipoBustina: "Bustine",
    etichettaGocce: "Gocce",
    etichettaIniezione: "Iniezione",
    etichettaBustina: "Bustina",
    notaSenzaBlister: "Si spunta dalla pagina Oggi",
    esempioDosaggioGocce: "Es. 20 gocce",
    esempioDosaggioIniezione: "Es. 1 fiala",
    esempioDosaggioBustina: "Es. 1 bustina sciolta in acqua",
    tuttiIGiorni: "Tutti i giorni",
    qualiGiorni: "In quali giorni la prendi?",
    notaGiorni: "Tocca i giorni in cui la prendi.",
    erroreGiorni: "Scegli almeno un giorno.",
    confermaNonOggi: "Oggi non è un giorno in cui prendi {nome}. Vuoi staccare comunque una pillola?",

    // --- Siringa e boccetta ---
    contenutoSiringa: "Contenuto della siringa",
    doseIniezione: "Dose di ogni iniezione",
    contenutoBoccetta: "Contenuto della boccetta",
    unaGoccia: "Una goccia contiene",
    gocceVolta: "Gocce ogni volta",
    unita: "Unità",
    unitaUI: "UI",
    notaScorta: "Facoltativo: se lasci vuoto, la vedrai sempre piena.",
    erroreDoseSiringa: "Scrivi la dose di ogni iniezione (più di 0 e non più del contenuto).",
    erroreGocce: "Scrivi quanto contiene una goccia e quante gocce prendi (più di 0, non più del contenuto).",
    erroreContenuto: "Il contenuto deve essere più di 0.",
    restanoQuantita: "{rimasto}/{totale} {unita}",
    quanteSiringhe: "Quante siringhe hai?",
    quanteBoccette: "Quante boccette hai?",
    erroreSiringhe: "Scrivi quante siringhe hai: un numero da 1 a 99.",
    erroreBoccette: "Scrivi quante boccette hai: un numero da 1 a 99.",
    titoloSiringhe: "Siringhe che hai (compresa quella in uso)",
    titoloBoccette: "Boccette che hai (compresa quella in uso)",
    aggiungiSiringhe: "Aggiungi siringhe",
    aggiungiBoccette: "Aggiungi boccette",
    quanteSiringheComprate: "Quante siringhe nuove di {nome} hai comprato?",
    quanteBoccetteComprate: "Quante boccette nuove di {nome} hai comprato?",
    siringheAggiunte: "Aggiunte {n} siringhe di {nome}",
    boccetteAggiunte: "Aggiunte {n} boccette di {nome}",
    ultimaSiringa: "Ultima siringa",
    piuSiringhe: "Siringhe",
    ultimaBoccetta: "Ultima boccetta",
    piuBoccette: "Boccette",
    // Bustine
    quanteBustine: "Quante bustine hai?",
    notaBustine: "Facoltativo: se lo scrivi, ogni dose presa ne toglie una.",
    erroreBustine: "Scrivi quante bustine hai (da 0 a 999), oppure lascia vuoto.",
    piuBustine: "Bustine",
    aggiungiBustine: "Aggiungi bustine",
    quanteBustineComprate: "Quante bustine di {nome} hai comprato?",
    bustineAggiunte: "Aggiunte {n} bustine di {nome}",
    ultimeBustine: "Ultime bustine",
    bustineFinite: "Bustine di {nome} finite: è ora di comprarne altre",
    nienteBustine: "Bustine finite: tocca «+ Bustine»",
    titoloBustine: "Bustine che hai",
    etichettaBustinaTocca: "Prendi una bustina di {nome}",    nienteSiringhe: "Non hai altre siringhe: tocca «Aggiungi siringhe»",
    nienteBoccette: "Non hai altre boccette: tocca «Aggiungi boccette»",
    toccaSiringa: "Toccala quando la fai",
    toccaBoccetta: "Toccala quando le prendi",
    etichettaSiringa: "Siringa di {nome}: tocca per segnare l'iniezione",
    etichettaBoccetta: "Boccetta di {nome}: tocca per segnare le gocce",
    siringaVuota: "La siringa è vuota: tocca «Nuova siringa»",
    boccettaVuota: "La boccetta è vuota: tocca «Nuova boccetta»",
    siringaFinita: "Siringa di {nome} finita",
    boccettaFinita: "Boccetta di {nome} finita",
    nuovaSiringa: "Nuova",
    nuovaSiringaLungo: "Apri una nuova siringa",
    nuovaBoccetta: "Nuova",
    nuovaBoccettaLungo: "Apri una nuova boccetta",
    siringaPronta: "Nuova siringa di {nome} pronta",
    boccettaPronta: "Nuova boccetta di {nome} pronta",
    confermaDoseExtra: "Hai già preso tutte le dosi di oggi di {nome}. Vuoi segnarne comunque un'altra?",
    confermaNonOggiDose: "Oggi non è un giorno in cui prendi {nome}. Vuoi segnare comunque una dose?",
    daPrendereOggi: "Da prendere oggi alle {orari}",
    presaOggi: "Presa oggi",
    nonOggi: "Oggi non va presa",

    // --- Segnare più cose insieme ---
    segnaTutte: "Segna tutte le medicine prese",
    segnataUna: "1 dose segnata come presa",
    segnateTutte: "{n} dosi segnate come prese",
    domandaPrecedente1: "Prima di questa c'è ancora 1 pillola nel blister. Vuoi segnare come presa anche quella?",
    domandaPrecedenti: "Prima di questa ci sono ancora {n} pillole nel blister. Vuoi segnare come prese anche quelle?",
    pilloleStaccate: "{n} pillole di {nome} staccate",

    // --- La finestra dell'app (al posto di quelle grigie del browser) ---
    si: "Sì",
    no: "No",
    annullaScelta: "Annulla",
    aggiungiPulsante: "Aggiungi",
    unoInMeno: "Uno in meno",
    unoInPiu: "Uno in più",

    // --- Oggi: ritardi, prossima dose, momenti del giorno, serie ---
    inRitardo: "in ritardo",
    prossimaDose: "Prossima dose alle {ora}",
    mattina: "Mattina",
    pomeriggio: "Pomeriggio",
    sera: "Sera",
    serieGiorni: "{n} giorni di fila",
    serieTitolo: "Giorni di fila in cui hai preso tutto",
    fraseFesta: "Brava! Tutto fatto per oggi!",
    fraseFestaRecupero: "Brava! Giornata recuperata!",
    fraseRitardo: "Psst… c'è una dose in ritardo!",

    // --- Tema chiaro / scuro ---
    temaScuro: "Passa al tema scuro",
    temaChiaro: "Passa al tema chiaro",

    // --- Modulo semplificato ---
    altriDettagli: "Altri dettagli",
    facoltativi: "(facoltativi)",
    notaPilloleVuoto: "Se lasci vuoto il numero di pillole, ne conto 28.",
    eliminaMedicina: "Elimina medicina",

    // --- I tuoi dati (salva / carica una copia) ---
    tuoiDati: "I tuoi dati",
    notaDati: "Sono salvati solo su questo telefono. Ogni tanto salvane una copia: così non li perdi se cambi telefono o cancelli i dati del browser.",
    esporta: "Salva una copia",
    importa: "Carica una copia",
    copiaSalvata: "Copia salvata: la trovi tra i download",
    confermaImporta: "Vuoi sostituire tutti i dati di questa app con quelli della copia? Medicine nella copia: {n}.",
    caricaPulsante: "Carica",
    copiaCaricata: "Copia caricata",
    copiaNonValida: "Questo file non è una copia di Le mie medicine",

    // --- Promemoria (notifiche) ---
    promemoria: "Promemoria",
    promemoriaNota: "Ricevi una notifica all'ora delle medicine, anche con l'app chiusa. Se dopo 30 minuti non le hai ancora segnate, arriva un secondo avviso.",
    promemoriaAttiviNota: "Promemoria attivi su questo telefono. Al server mandiamo solo gli orari: i nomi delle medicine restano qui.",
    attivaPromemoria: "Attiva i promemoria",
    disattivaPromemoria: "Disattiva i promemoria",
    promemoriaAttivati: "Promemoria attivati",
    promemoriaDisattivati: "Promemoria disattivati",
    promemoriaNegato: "Le notifiche sono bloccate: puoi permetterle dalle impostazioni del telefono, poi riprova.",
    promemoriaErrore: "Non riesco a parlare con il server dei promemoria. Controlla la connessione e riprova",
    promemoriaIphone: "Su iPhone i promemoria funzionano solo con l'app nella schermata Home: tocca Condividi → Aggiungi alla schermata Home, poi apri l'app da lì.",
    promemoriaNonSupportati: "Questo browser non può ricevere notifiche.",
    chiediPromemoria: "Vuoi ricevere una notifica all'ora delle medicine, anche con l'app chiusa? Puoi cambiare idea quando vuoi nella pagina Medicine, scheda Promemoria.",
    siPromemoria: "Sì, avvisami",
    nonOra: "Non ora",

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
    tabBlister: "Medicines",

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
    mieiBlister: "My medicines",
    suggerimentoBlister: "Tap a pill to pop it. Tap an empty hole to put it back.",
    vuotoBlister: "Your blisters will appear here.",
    orari: "at {orari}",
    badgeTitolo: "Blisters you have (including the one in use)",
    vecchiaVersione: "This medicine is from the previous version: tap “Edit” below and add the blister details.",
    nessunBlister: "No blisters left",
    scortaFinita: "Out of stock: buy a new pack!",
    ultimoBlister: "Last blister",
    piuBlister: "Blister",
    pillolaN: "Pill {n}",
    conPlacebo: " (placebo)",
    giaPresa: ", already taken: tap to put it back",
    restano: "{rimaste}/{totale} left",
    ultimePlacebo: " · {n} placebo",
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
    colorePillola: "Colour",
    rosa: "Pink", lilla: "Lilac", celeste: "Sky blue", menta: "Mint", pesca: "Peach", giallo: "Yellow", corallo: "Coral",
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

    // --- Medicine type and days ---
    tipoMedicina: "What is it?",
    tipoPillole: "Pills",
    tipoGocce: "Drops",
    tipoIniezione: "Injections",
    tipoBustina: "Sachets",
    etichettaGocce: "Drops",
    etichettaIniezione: "Injection",
    etichettaBustina: "Sachet",
    notaSenzaBlister: "Tick it off on the Today page",
    esempioDosaggioGocce: "E.g. 20 drops",
    esempioDosaggioIniezione: "E.g. 1 vial",
    esempioDosaggioBustina: "E.g. 1 sachet dissolved in water",
    tuttiIGiorni: "Every day",
    qualiGiorni: "Which days do you take it?",
    notaGiorni: "Tap the days you take it.",
    erroreGiorni: "Choose at least one day.",
    confermaNonOggi: "Today isn't one of your {nome} days. Pop a pill anyway?",

    // --- Syringe and bottle ---
    contenutoSiringa: "Syringe content",
    doseIniezione: "Dose per injection",
    contenutoBoccetta: "Bottle content",
    unaGoccia: "One drop contains",
    gocceVolta: "Drops each time",
    unita: "Unit",
    unitaUI: "IU",
    notaScorta: "Optional: leave it empty and it will always look full.",
    erroreDoseSiringa: "Type the dose per injection (more than 0 and no more than the content).",
    erroreGocce: "Type how much one drop contains and how many drops you take (more than 0, no more than the content).",
    erroreContenuto: "The content must be more than 0.",
    restanoQuantita: "{rimasto}/{totale} {unita}",
    quanteSiringhe: "How many syringes do you have?",
    quanteBoccette: "How many bottles do you have?",
    erroreSiringhe: "Type how many syringes you have: a number from 1 to 99.",
    erroreBoccette: "Type how many bottles you have: a number from 1 to 99.",
    titoloSiringhe: "Syringes you have (including the one in use)",
    titoloBoccette: "Bottles you have (including the one in use)",
    aggiungiSiringhe: "Add syringes",
    aggiungiBoccette: "Add bottles",
    quanteSiringheComprate: "How many new {nome} syringes did you buy?",
    quanteBoccetteComprate: "How many new {nome} bottles did you buy?",
    siringheAggiunte: "Added {n} syringes of {nome}",
    boccetteAggiunte: "Added {n} bottles of {nome}",
    ultimaSiringa: "Last syringe",
    piuSiringhe: "Syringes",
    ultimaBoccetta: "Last bottle",
    piuBoccette: "Bottles",
    // Sachets
    quanteBustine: "How many sachets do you have?",
    notaBustine: "Optional: if you fill it in, each dose taken removes one.",
    erroreBustine: "Write how many sachets you have (0 to 999), or leave it empty.",
    piuBustine: "Sachets",
    aggiungiBustine: "Add sachets",
    quanteBustineComprate: "How many {nome} sachets did you buy?",
    bustineAggiunte: "Added {n} {nome} sachets",
    ultimeBustine: "Last sachets",
    bustineFinite: "{nome} sachets finished: time to buy more",
    nienteBustine: "No sachets left: tap “+ Sachets”",
    titoloBustine: "Sachets you have",
    etichettaBustinaTocca: "Take a {nome} sachet",    nienteSiringhe: "No more syringes: tap “Add syringes”",
    nienteBoccette: "No more bottles: tap “Add bottles”",
    toccaSiringa: "Tap it when you inject",
    toccaBoccetta: "Tap it when you take them",
    etichettaSiringa: "{nome} syringe: tap to mark the injection",
    etichettaBoccetta: "{nome} bottle: tap to mark the drops",
    siringaVuota: "The syringe is empty: tap “New syringe”",
    boccettaVuota: "The bottle is empty: tap “New bottle”",
    siringaFinita: "{nome} syringe finished",
    boccettaFinita: "{nome} bottle finished",
    nuovaSiringa: "New",
    nuovaSiringaLungo: "Open a new syringe",
    nuovaBoccetta: "New",
    nuovaBoccettaLungo: "Open a new bottle",
    siringaPronta: "New {nome} syringe ready",
    boccettaPronta: "New {nome} bottle ready",
    confermaDoseExtra: "You've already taken all of today's doses of {nome}. Mark another one anyway?",
    confermaNonOggiDose: "Today isn't one of your {nome} days. Mark a dose anyway?",
    daPrendereOggi: "To take today at {orari}",
    presaOggi: "Taken today",
    nonOggi: "Not today",

    // --- Marking several things at once ---
    segnaTutte: "Mark all medicines as taken",
    segnataUna: "1 dose marked as taken",
    segnateTutte: "{n} doses marked as taken",
    domandaPrecedente1: "There's still 1 pill before this one in the blister. Mark it as taken too?",
    domandaPrecedenti: "There are still {n} pills before this one in the blister. Mark them as taken too?",
    pilloleStaccate: "{n} {nome} pills popped",

    // --- The app's own pop-up ---
    si: "Yes",
    no: "No",
    annullaScelta: "Cancel",
    aggiungiPulsante: "Add",
    unoInMeno: "One less",
    unoInPiu: "One more",

    // --- Today: late doses, next dose, times of day, streak ---
    inRitardo: "late",
    prossimaDose: "Next dose at {ora}",
    mattina: "Morning",
    pomeriggio: "Afternoon",
    sera: "Evening",
    serieGiorni: "{n} days in a row",
    serieTitolo: "Days in a row you took everything",
    fraseFesta: "Well done! All done for today!",
    fraseFestaRecupero: "Well done! Day caught up!",
    fraseRitardo: "Psst… a dose is running late!",

    // --- Light / dark theme ---
    temaScuro: "Switch to dark theme",
    temaChiaro: "Switch to light theme",

    // --- Simpler form ---
    altriDettagli: "More details",
    facoltativi: "(optional)",
    notaPilloleVuoto: "If you leave the number of pills empty, I'll count 28.",
    eliminaMedicina: "Delete medicine",

    // --- Your data (save / load a copy) ---
    tuoiDati: "Your data",
    notaDati: "It's saved only on this phone. Save a copy now and then, so you don't lose it if you change phone or clear your browser data.",
    esporta: "Save a copy",
    importa: "Load a copy",
    copiaSalvata: "Copy saved: you'll find it in your downloads",
    confermaImporta: "Replace all the data in this app with the copy? Medicines in the copy: {n}.",
    caricaPulsante: "Load",
    copiaCaricata: "Copy loaded",
    copiaNonValida: "This file isn't a copy of My medicines",

    // --- Reminders (notifications) ---
    promemoria: "Reminders",
    promemoriaNota: "Get a notification when it's time for your medicines, even with the app closed. If you haven't checked them off after 30 minutes, a second reminder arrives.",
    promemoriaAttiviNota: "Reminders are on for this phone. Only the times are sent to the server: medicine names stay here.",
    attivaPromemoria: "Turn on reminders",
    disattivaPromemoria: "Turn off reminders",
    promemoriaAttivati: "Reminders on",
    promemoriaDisattivati: "Reminders off",
    promemoriaNegato: "Notifications are blocked: allow them in your phone settings, then try again.",
    promemoriaErrore: "Can't reach the reminder server. Check your connection and try again",
    promemoriaIphone: "On iPhone, reminders only work with the app on the Home Screen: tap Share → Add to Home Screen, then open the app from there.",
    promemoriaNonSupportati: "This browser can't receive notifications.",
    chiediPromemoria: "Want a notification when it's time for your medicines, even with the app closed? You can change your mind anytime on the Medicines page, in Reminders.",
    siPromemoria: "Yes, remind me",
    nonOra: "Not now",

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
  sincronizzaPromemoria(); // se i promemoria sono attivi, il server riceve gli orari aggiornati
  forseChiediPromemoria(); // la prima volta che ci sono medicine, chiediamo se vuoi le notifiche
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

/*
  Il tipo di medicina: "pillole", "gocce", "iniezione" o "bustina".
  Le medicine create prima di questa versione non hanno il tipo: erano tutte pillole.
*/
function tipoDi(medicina) {
  return medicina.tipo || "pillole";
}

/* Le pillole create con la prima versione non hanno informazioni sul blister. */
function eVecchiaVersione(medicina) {
  return tipoDi(medicina) === "pillole" && typeof medicina.pilloleBlister !== "number";
}

/* Vero se la medicina è a pillole e ha i dati del blister (anche se la scorta è finita). */
function usaBlister(medicina) {
  return tipoDi(medicina) === "pillole" && !eVecchiaVersione(medicina);
}

/* Vero se la medicina ha un blister in uso (cioè ne hai almeno uno). */
function haBlister(medicina) {
  return usaBlister(medicina) && medicina.blisterRimasti > 0;
}

/*
  ---------- Siringa e boccetta ----------
  Per iniezioni e gocce puoi scrivere quanto contiene la siringa (o la boccetta)
  e quanto ne usi ogni volta. Li ricordiamo in medicina.scorta:
  {
    totale: 3,       ← quanto contiene quando è piena
    unita: "ml",     ← "ml", "mg" o "UI"
    dose: 0.5,       ← quanto ne usi ogni volta
    rimasto: 2.5,    ← quanto ne resta adesso
    perGoccia: 0.05, gocceVolta: 20   ← solo per le gocce: dose = perGoccia × gocceVolta
  }
  Se non li hai scritti, scorta è null: la siringa (o la boccetta) resta sempre piena.
*/

/* Vero se è una medicina con siringa o boccetta. */
function usaContenitore(medicina) {
  return tipoDi(medicina) === "iniezione" || tipoDi(medicina) === "gocce";
}

/* Vero se per questa siringa/boccetta sappiamo quanto contiene. */
function haScorta(medicina) {
  return usaContenitore(medicina) && medicina.scorta && typeof medicina.scorta.totale === "number";
}

/*
  Quante siringhe/boccette hai, compresa quella in uso (come per i blister).
  Le medicine create prima di questa versione non lo sanno: contiamo 1.
*/
function quantiContenitori(medicina) {
  return typeof medicina.contenitori === "number" ? medicina.contenitori : 1;
}

/* Vero se non ne resta abbastanza per un'altra dose. */
function scortaVuota(medicina) {
  // 0.0001: un piccolissimo margine, perché i numeri con la virgola nei computer non sono sempre esatti.
  return haScorta(medicina) && medicina.scorta.rimasto < medicina.scorta.dose - 0.0001;
}

/* Quanto è piena, da 0 (vuota) a 1 (piena). Senza dati: sempre piena. */
function livello(medicina) {
  if (!haScorta(medicina)) {
    return 1;
  }
  return Math.max(0, medicina.scorta.rimasto / medicina.scorta.totale);
}

/* Arrotonda a 3 cifre dopo la virgola (es. 2.4999999 → 2.5). */
function arrotonda(numero) {
  return Math.round(numero * 1000) / 1000;
}

/* Scrive un numero nella lingua scelta: 2.5 → "2,5" in italiano, "2.5" in inglese. */
function scriviQuantita(numero) {
  return arrotonda(numero).toLocaleString(FORMATO_DATE[lingua]);
}

/* Il nome dell'unità da mostrare ("UI" in italiano, "IU" in inglese). */
function nomeUnita(unita) {
  return unita === "UI" ? t("unitaUI") : unita;
}

/*
  Toglie una dose dalla siringa/boccetta, se possibile.
  Restituisce quanto ha tolto (o null se non c'era niente da togliere).
*/
function consumaDose(medicina) {
  if (!haScorta(medicina) || scortaVuota(medicina)) {
    return null;
  }
  medicina.scorta.rimasto = arrotonda(medicina.scorta.rimasto - medicina.scorta.dose);
  return medicina.scorta.dose;
}

/*
  ---------- Le bustine ----------
  medicina.bustine = quante bustine hai nella scatola (un numero), oppure null/assente
  se non vuoi contarle. Ogni dose presa ne toglie una.
*/

/* Vero se per questa medicina a bustine teniamo il conto. */
function contaBustine(medicina) {
  return tipoDi(medicina) === "bustina" && typeof medicina.bustine === "number";
}

/* Toglie una bustina dalla scatola, se ce n'è. Restituisce true se l'ha tolta. */
function consumaBustina(medicina) {
  if (!contaBustine(medicina) || medicina.bustine <= 0) {
    return false;
  }
  medicina.bustine = medicina.bustine - 1;
  return true;
}

/*
  ---------- I giorni della settimana ----------
  JavaScript numera i giorni così: 0 = domenica, 1 = lunedì, ... 6 = sabato.
  medicina.giorni è la lista dei giorni in cui la prendi, es. [1, 3, 5] = lunedì, mercoledì, venerdì.
  Se non c'è (o è null) la prendi tutti i giorni.
*/
const ORDINE_GIORNI = [1, 2, 3, 4, 5, 6, 0]; // da lunedì a domenica, l'ordine in cui li mostriamo

/* Vero se la medicina va presa in quella data. */
function siPrendeNelGiorno(medicina, data) {
  if (!Array.isArray(medicina.giorni)) {
    return true; // nessuna lista: tutti i giorni
  }
  // getDay() dice che giorno della settimana è una data (0-6).
  return medicina.giorni.includes(dataDaTesto(data).getDay());
}

/*
  Il nome corto di un giorno della settimana, nella lingua scelta: 1 → "Lun" / "Mon".
  Trucco: il 7 gennaio 2024 era una domenica, quindi 7 + n è il giorno della settimana "n".
*/
function nomeGiornoSettimana(n) {
  const testo = new Date(2024, 0, 7 + n).toLocaleDateString(FORMATO_DATE[lingua], { weekday: "short" });
  return testo.charAt(0).toUpperCase() + testo.slice(1);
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
  // Se oggi non è uno dei suoi giorni, non c'è nessuna dose di oggi da collegare.
  if (!siPrendeNelGiorno(medicina, dataDiOggi())) {
    return undefined;
  }
  const dosiDiOggi = dosiDelGiorno(dataDiOggi());
  return medicina.orari.find(function (orario) {
    return !(codiceDose(medicina, orario) in dosiDiOggi); // "in" controlla se il codice esiste
  });
}

/*
  Le dosi di questa medicina che NON hai segnato nei giorni passati (al massimo 60 giorni fa),
  in ordine dalla più vecchia alla più recente. Es. [{ data: "2026-12-05", orario: "08:00" }, ...]
*/
function dosiDimenticate(medicina) {
  const oggi = dataDiOggi();
  const elenco = [];
  for (let quantiGiorniFa = GIORNI_DA_TENERE; quantiGiorniFa >= 1; quantiGiorniFa--) {
    const data = spostaGiorni(oggi, -quantiGiorniFa);
    // "continue" salta al giorno successivo: in questo giorno la medicina non andava presa.
    if (!esisteNelGiorno(medicina, data) || !siPrendeNelGiorno(medicina, data)) {
      continue;
    }
    const registrate = storico[data] || {};
    for (const orario of medicina.orari) {
      if (!(codiceDose(medicina, orario) in registrate)) {
        elenco.push({ data: data, orario: orario });
      }
    }
  }
  return elenco;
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
    if (esisteNelGiorno(medicina, data) && siPrendeNelGiorno(medicina, data)) {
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

/* Vero se in quel giorno c'erano dosi e le hai segnate TUTTE. */
function giornataCompleta(data) {
  const previste = dosiPreviste(data);
  if (previste.length === 0) {
    return false;
  }
  const registrate = storico[data] || {};
  // every() risponde "vero" solo se TUTTI gli elementi soddisfano la condizione.
  return previste.every(function (dose) {
    return codiceDose(dose.medicina, dose.orario) in registrate;
  });
}

/*
  La "serie": quanti giorni di fila hai preso tutto.
  Partiamo da oggi (se hai già finito) oppure da ieri, e andiamo indietro finché troviamo
  un giorno con qualcosa di dimenticato. I giorni senza nessuna dose non contano e non la interrompono.
  Lo storico più vecchio di GIORNI_DA_TENERE viene cancellato, quindi oltre non possiamo contare.
*/
function serieDiGiorni() {
  const oggi = dataDiOggi();
  let giorno = giornataCompleta(oggi) ? oggi : spostaGiorni(oggi, -1);
  let quanti = 0;
  for (let i = 0; i < GIORNI_DA_TENERE; i++) {
    if (dosiPreviste(giorno).length > 0) {
      if (!giornataCompleta(giorno)) {
        break; // "break" interrompe il ciclo: la serie finisce qui
      }
      quanti = quanti + 1;
    }
    giorno = spostaGiorni(giorno, -1);
  }
  return quanti;
}

/* "08:30" → 510 (i minuti passati dalla mezzanotte). Così è facile confrontare gli orari. */
function minutiDi(orario) {
  const pezzi = orario.split(":"); // "08:30" → ["08", "30"]
  return Number(pezzi[0]) * 60 + Number(pezzi[1]);
}

/* I minuti passati dalla mezzanotte, adesso. */
function minutiAdesso() {
  const adesso = new Date();
  return adesso.getHours() * 60 + adesso.getMinutes();
}

/*
  Una dose di oggi è "in ritardo" se non l'hai ancora segnata e il suo orario è passato
  da più di MARGINE_RITARDO minuti (così alle 08:01 non ti diamo già della ritardataria).
*/
const MARGINE_RITARDO = 30;
function eInRitardo(orario) {
  return minutiAdesso() > minutiDi(orario) + MARGINE_RITARDO;
}

/* Il momento della giornata di un orario: prima delle 12 mattina, prima delle 18 pomeriggio, poi sera. */
function momentoDi(orario) {
  const minuti = minutiDi(orario);
  if (minuti < 12 * 60) return "mattina";
  if (minuti < 18 * 60) return "pomeriggio";
  return "sera";
}

/* Le dosi di oggi non ancora segnate e già in ritardo. */
function dosiInRitardoOggi() {
  const oggi = dataDiOggi();
  const registrate = storico[oggi] || {};
  return dosiPreviste(oggi).filter(function (dose) {
    return !(codiceDose(dose.medicina, dose.orario) in registrate) && eInRitardo(dose.orario);
  });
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

/*
  ---------- La finestra dell'app ----------
  Prende il posto delle finestrelle grigie del browser (confirm e prompt), che sono brutte
  e su iPhone sembrano quasi un errore. La nostra sale dal basso, con lo stile dell'app.

  Come funziona: la finestra non "blocca" il codice come faceva confirm(). Restituisce invece
  una PROMESSA (Promise): un "ti farò sapere". Chi la usa scrive
      const risposta = await chiediConferma("Sei sicura?");
  e "await" aspetta che tu tocchi un pulsante prima di andare avanti.
  (Per poter usare await, la funzione che lo contiene deve essere "async".)
*/
const veloFinestra = document.getElementById("velo-finestra");
const testoFinestra = document.getElementById("testo-finestra");
const contatoreFinestra = document.getElementById("contatore-finestra");
const valoreFinestra = document.getElementById("valore-finestra");
const pulsanteMenoFinestra = document.getElementById("meno-finestra");
const pulsantePiuFinestra = document.getElementById("piu-finestra");
const pulsanteSiFinestra = document.getElementById("si-finestra");
const pulsanteNoFinestra = document.getElementById("no-finestra");

let rispondiFinestra = null; // la funzione che "mantiene la promessa" con la risposta (null = finestra chiusa)
let numeroFinestra = 1;      // il numero mostrato nel contatore "−  1  +"
let azioneSubitoFinestra = null; // cosa fare SUBITO, dentro il tocco su "Sì" (vedi alSi qui sotto)

/*
  Apre la finestra. opzioni = { testo, si, no, numero, alSi }:
  - testo: la domanda;
  - si / no: le scritte dei due pulsanti;
  - numero: true se deve comparire il contatore (allora la risposta è il numero, o null);
  - alSi (facoltativo): una funzione da eseguire nel momento stesso in cui tocchi "Sì".
    Serve per il permesso delle notifiche: l'iPhone lo concede solo se chiesto
    proprio mentre stai toccando un pulsante.
*/
function apriFinestra(opzioni) {
  return new Promise(function (risolvi) {
    testoFinestra.textContent = opzioni.testo;
    pulsanteSiFinestra.textContent = opzioni.si;
    pulsanteNoFinestra.textContent = opzioni.no;
    contatoreFinestra.hidden = !opzioni.numero;
    numeroFinestra = 1;
    valoreFinestra.textContent = "1";
    veloFinestra.hidden = false;
    rispondiFinestra = risolvi;
    azioneSubitoFinestra = opzioni.alSi || null;
    pulsanteSiFinestra.focus(); // così con la tastiera basta premere Invio
  });
}

/* Chiude la finestra e dà la risposta a chi aspettava. */
function chiudiFinestra(risposta) {
  if (rispondiFinestra === null) {
    return;
  }
  const risolvi = rispondiFinestra;
  rispondiFinestra = null;
  azioneSubitoFinestra = null;
  veloFinestra.hidden = true;
  risolvi(risposta);
}

/* Una domanda sì/no. Risponde true (sì) o false (no). */
function chiediConferma(testo, testoSi, testoNo) {
  return apriFinestra({ testo: testo, si: testoSi || t("si"), no: testoNo || t("no"), numero: false });
}

/* Chiede un numero da 1 a 99 con il contatore. Risponde il numero, o null se annulli. */
function chiediNumero(testo) {
  return apriFinestra({ testo: testo, si: t("aggiungiPulsante"), no: t("annullaScelta"), numero: true });
}

/* Cambia il numero del contatore (senza scendere sotto 1 né salire sopra 99). */
function cambiaNumeroFinestra(di) {
  numeroFinestra = Math.min(99, Math.max(1, numeroFinestra + di));
  valoreFinestra.textContent = numeroFinestra;
  suonoTic();
}

pulsanteMenoFinestra.addEventListener("click", function () {
  cambiaNumeroFinestra(-1);
});
pulsantePiuFinestra.addEventListener("click", function () {
  cambiaNumeroFinestra(1);
});
pulsanteSiFinestra.addEventListener("click", function () {
  const azioneSubito = azioneSubitoFinestra; // la leggiamo prima che chiudiFinestra la cancelli
  chiudiFinestra(contatoreFinestra.hidden ? true : numeroFinestra);
  if (azioneSubito) {
    azioneSubito();
  }
});
pulsanteNoFinestra.addEventListener("click", function () {
  chiudiFinestra(contatoreFinestra.hidden ? false : null);
});
// Toccare il velo scuro fuori dalla finestra (o premere Esc) è come dire "No".
veloFinestra.addEventListener("click", function (evento) {
  if (evento.target === veloFinestra) {
    chiudiFinestra(contatoreFinestra.hidden ? false : null);
  }
});
document.addEventListener("keydown", function (evento) {
  if (evento.key === "Escape" && rispondiFinestra !== null) {
    chiudiFinestra(contatoreFinestra.hidden ? false : null);
  }
});


/* ============================================================
   3. LE AZIONI
   ============================================================ */

/*
  Spunta una dose dalla lista (in un certo giorno, anche passato):
  stacca la prossima pillola del blister.
*/
function prendiDose(medicina, orario, data) {
  const eraCompleta = giornataCompleta(data); // per la festa (anche se stai sistemando un giorno passato)
  ricordaPerAnnulla(); // la "fotocopia" per poter annullare
  registraDose(medicina, orario, data);
  salvaTutto();
  vibra();
  suonoSpunta();
  aggiornaTutto();
  mostraAvviso(t("segnataPresa", { nome: medicina.nome }), true);
  forseFesta(eraCompleta, data);
  controllaBlisterFinito(medicina);
  controllaScortaFinita(medicina);
  controllaBustineFinite(medicina);
}

/*
  Il "cuore" di prendiDose: segna la dose nello storico e, se è una pillola, stacca la prossima
  dal blister. Non salva e non ridisegna: lo fa chi la chiama (così si può usare anche per
  segnare tante dosi insieme).
*/
function registraDose(medicina, orario, data) {
  let registrazione = { b: null, p: null };

  if (haBlister(medicina)) {
    // Se il blister in uso è finito ma ne hai altri, apriamo subito quello nuovo.
    if (prossimaPillola(medicina) === -1 && medicina.blisterRimasti > 1) {
      passaAlBlisterSuccessivo(medicina);
    }
    const i = prossimaPillola(medicina);
    if (i !== -1) {
      medicina.scoppiate[i] = true;
      registrazione = { b: medicina.numeroBlister, p: i };
      ultimaStaccata = { id: medicina.id, p: i };
    }
  }

  // Siringa o boccetta: togliamo una dose e ricordiamo quanto (q), per poterla rimettere.
  const tolta = consumaDose(medicina);
  if (tolta !== null) {
    registrazione.q = tolta;
  }

  // Bustina: ne togliamo una dalla scatola e lo ricordiamo (s = 1), per poterla rimettere.
  if (consumaBustina(medicina)) {
    registrazione.s = 1;
  }

  dosiDelGiorno(data)[codiceDose(medicina, orario)] = registrazione;
}

/* Il pulsante "Segna tutte le medicine prese": spunta tutte le dosi mancanti del giorno scelto. */
function segnaTutteLePrese() {
  const data = giornoScelto;
  const registrate = storico[data] || {};
  // filter tiene solo le dosi non ancora segnate.
  const daSegnare = dosiPreviste(data).filter(function (dose) {
    return !(codiceDose(dose.medicina, dose.orario) in registrate);
  });
  if (daSegnare.length === 0) {
    return;
  }

  const eraCompleta = giornataCompleta(data);
  ricordaPerAnnulla(); // una sola "fotocopia": Annulla toglie tutte le spunte insieme
  for (const dose of daSegnare) {
    registraDose(dose.medicina, dose.orario, data);
  }
  ultimaStaccata = null; // tante pillole insieme: niente animazione della singola pillola

  salvaTutto();
  vibra();
  suonoSalva();
  aggiornaTutto();
  if (daSegnare.length === 1) {
    mostraAvviso(t("segnataUna"), true);
  } else {
    mostraAvviso(t("segnateTutte", { n: daSegnare.length }), true);
  }
  forseFesta(eraCompleta, data);
  // Qualche blister potrebbe essere appena finito.
  for (const medicina of medicine) {
    controllaBlisterFinito(medicina);
    controllaScortaFinita(medicina);
    controllaBustineFinite(medicina);
  }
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
  // Siringa o boccetta: rimettiamo la dose che avevamo tolto (senza superare il pieno).
  if (registrazione && registrazione.q && haScorta(medicina)) {
    medicina.scorta.rimasto = arrotonda(Math.min(medicina.scorta.totale, medicina.scorta.rimasto + registrazione.q));
  }
  // Bustina: la rimettiamo nella scatola.
  if (registrazione && registrazione.s && contaBustine(medicina)) {
    medicina.bustine = medicina.bustine + 1;
  }

  delete dosi[codice]; // delete toglie una voce da un oggetto
  salvaTutto();
  suonoTogli();
  aggiornaTutto();
  mostraAvviso(t("spuntaTolta", { nome: medicina.nome }), true);
}

/*
  Hai toccato una bolla del blister.
  "async": dentro usiamo "await" per aspettare le risposte alla finestra dell'app.
*/
async function toccaPillola(medicina, i) {
  // Se la bolla è vuota, vuoi rimettere la pillola.
  if (medicina.scoppiate[i]) {
    rimettiPillola(medicina, i);
    return;
  }

  // Le pillole ancora nel blister PRIMA di quella toccata (le loro posizioni).
  const precedenti = [];
  for (let j = 0; j < i; j++) {
    if (!medicina.scoppiate[j]) {
      precedenti.push(j);
    }
  }

  // Se ne hai saltata qualcuna, chiediamo se vuoi segnare come prese anche quelle.
  let segnaPrecedenti = false;
  if (precedenti.length === 1) {
    segnaPrecedenti = await chiediConferma(t("domandaPrecedente1"));
  } else if (precedenti.length > 1) {
    segnaPrecedenti = await chiediConferma(t("domandaPrecedenti", { n: precedenti.length }));
  }

  const oggi = dataDiOggi();
  const orario = primoOrarioLibero(medicina);
  // Nessuna dose di oggi da collegare: chiediamo conferma prima di staccare
  // (non serve se hai appena risposto "sì" alla domanda sulle pillole precedenti).
  if (orario === undefined && !segnaPrecedenti) {
    let domanda = t("confermaPillolaExtra", { nome: medicina.nome });     // hai già preso tutto
    if (!siPrendeNelGiorno(medicina, oggi)) {
      domanda = t("confermaNonOggi", { nome: medicina.nome });            // oggi non è un suo giorno
    }
    if (!(await chiediConferma(domanda))) {
      return;
    }
  }

  const eraCompleta = giornataCompleta(oggi); // per la festa, se con questa pillola finisci tutto
  ricordaPerAnnulla(); // la "fotocopia" prima di staccare
  if (orario !== undefined) {
    // Colleghiamo la pillola alla prima dose di oggi non ancora presa: così si spunta anche in alto.
    dosiDelGiorno(oggi)[codiceDose(medicina, orario)] = { b: medicina.numeroBlister, p: i };
  }
  medicina.scoppiate[i] = true;

  if (segnaPrecedenti) {
    /*
      Le pillole saltate le colleghiamo alle dosi dimenticate dei giorni passati, le più recenti:
      così anche quei giorni risultano "presi". slice(-n) prende gli ultimi n elementi di una lista.
      Se le dosi dimenticate sono meno delle pillole, le prime pillole vengono solo staccate.
    */
    const dimenticate = dosiDimenticate(medicina).slice(-precedenti.length);
    const senzaGiorno = precedenti.length - dimenticate.length;
    for (let k = 0; k < precedenti.length; k++) {
      const posizione = precedenti[k];
      medicina.scoppiate[posizione] = true;
      if (k >= senzaGiorno) {
        const dose = dimenticate[k - senzaGiorno];
        dosiDelGiorno(dose.data)[codiceDose(medicina, dose.orario)] = { b: medicina.numeroBlister, p: posizione };
      }
    }
  }

  ultimaStaccata = { id: medicina.id, p: i };
  salvaTutto();
  vibra();
  suonoPop(); // "pop!" (ogni volta un po' diverso)
  aggiornaTutto();
  if (segnaPrecedenti) {
    mostraAvviso(t("pilloleStaccate", { n: precedenti.length + 1, nome: medicina.nome }), true);
  } else {
    mostraAvviso(t("pillolaStaccata", { nome: medicina.nome }), true);
  }
  forseFesta(eraCompleta);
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

/*
  Ricorda quale siringa/boccetta hai appena toccato e quanto era piena PRIMA,
  così al prossimo disegno il liquido può "scendere" con un'animazione.
*/
let ultimoContenitore = null;

/* Hai toccato una siringa o una boccetta nella pagina Medicine. ("async": usa la finestra dell'app.) */
async function toccaContenitore(medicina) {
  const eGocce = tipoDi(medicina) === "gocce";

  // Vuota: non si può usare finché non ne prendi una nuova.
  if (scortaVuota(medicina)) {
    suonoErrore();
    // Se era l'ultima, ti diciamo di aggiungerne altre; se no, di aprirne una nuova.
    let chiave = eGocce ? "boccettaVuota" : "siringaVuota";
    if (quantiContenitori(medicina) <= 1) {
      chiave = eGocce ? "nienteBoccette" : "nienteSiringhe";
    }
    mostraAvviso(t(chiave), false);
    return;
  }

  const oggi = dataDiOggi();
  const orario = primoOrarioLibero(medicina);
  if (orario === undefined) {
    // Nessuna dose di oggi da segnare: chiediamo conferma prima di contarne una in più.
    let domanda = t("confermaDoseExtra", { nome: medicina.nome });
    if (!siPrendeNelGiorno(medicina, oggi)) {
      domanda = t("confermaNonOggiDose", { nome: medicina.nome });
    }
    if (!(await chiediConferma(domanda))) {
      return;
    }
  }

  const eraCompleta = giornataCompleta(oggi);
  ricordaPerAnnulla();
  const prima = livello(medicina); // quanto era piena prima del tocco
  if (orario !== undefined) {
    registraDose(medicina, orario, oggi); // segna la dose di oggi (e toglie la dose dalla siringa)
  } else {
    consumaDose(medicina);                // dose in più: togliamo solo la quantità
  }
  ultimoContenitore = { id: medicina.id, prima: prima };

  salvaTutto();
  vibra();
  if (eGocce) {
    // Tanti "plip" quante sono le gocce, ma al massimo 3 (senza dati: uno solo).
    suonoGocce(haScorta(medicina) ? medicina.scorta.gocceVolta : 1);
  } else {
    suonoSiringa();
  }
  aggiornaTutto();
  mostraAvviso(t("segnataPresa", { nome: medicina.nome }), true);
  forseFesta(eraCompleta);
  controllaScortaFinita(medicina);
}

/*
  "Nuova siringa" / "Nuova boccetta": butti quella in uso e ne apri una nuova, piena.
  Così il numero di siringhe/boccette che hai scende di 1 (come quando finisce un blister).
*/
function nuovaScorta(medicina) {
  const eGocce = tipoDi(medicina) === "gocce";
  // Se è l'ultima che hai, non c'è niente di nuovo da aprire.
  if (quantiContenitori(medicina) <= 1) {
    suonoErrore();
    mostraAvviso(t(eGocce ? "nienteBoccette" : "nienteSiringhe"), false);
    return;
  }
  ricordaPerAnnulla();
  if (haScorta(medicina)) {
    // Il liquido "risale" con l'animazione, dal livello di prima a pieno.
    ultimoContenitore = { id: medicina.id, prima: livello(medicina) };
    medicina.scorta.rimasto = medicina.scorta.totale;
  }
  medicina.contenitori = quantiContenitori(medicina) - 1;
  salvaTutto();
  suonoSalva();
  aggiornaTutto();
  const chiave = tipoDi(medicina) === "gocce" ? "boccettaPronta" : "siringaPronta";
  mostraAvviso(t(chiave, { nome: medicina.nome }), true);
}

/* Se la siringa/boccetta è appena finita, dopo un secondo lo diciamo (come per i blister). */
function controllaScortaFinita(medicina) {
  if (!scortaVuota(medicina)) {
    return;
  }
  setTimeout(function () {
    const m = trovaMedicina(medicina.id);
    if (!m || !scortaVuota(m)) {
      return; // nel frattempo hai annullato o preso una nuova siringa
    }
    suonoScortaFinita();
    const chiave = tipoDi(m) === "gocce" ? "boccettaFinita" : "siringaFinita";
    mostraAvviso(t(chiave, { nome: m.nome }), ultimaCopia !== null);
  }, 1000);
}

/* Toglie il blister finito e, se ce ne sono altri, ne mette uno nuovo pieno. */
function passaAlBlisterSuccessivo(medicina) {
  medicina.blisterRimasti = medicina.blisterRimasti - 1;
  medicina.numeroBlister = medicina.numeroBlister + 1;
  medicina.scoppiate = nuovoBlister(medicina.pilloleBlister);
}

/*
  Hai comprato altre siringhe/boccette: le aggiungiamo a quelle che hai.
  (Quella in uso resta com'è: le nuove sono "di scorta".)
*/
async function aggiungiContenitori(medicina) {
  const eGocce = tipoDi(medicina) === "gocce";
  const domanda = t(eGocce ? "quanteBoccetteComprate" : "quanteSiringheComprate", { nome: medicina.nome });
  // La finestra con il contatore "−  1  +": risponde il numero, o null se annulli.
  const quante = await chiediNumero(domanda);
  if (quante === null) {
    return;
  }
  ricordaPerAnnulla();
  medicina.contenitori = Math.min(99, quantiContenitori(medicina) + quante);
  salvaTutto();
  aggiornaTutto();
  suonoSalva();
  mostraAvviso(t(eGocce ? "boccetteAggiunte" : "siringheAggiunte", { n: quante, nome: medicina.nome }), true);
}

/*
  Ricorda quale scatola di bustine hai appena toccato: al prossimo disegno
  la bustina "si strappa" e vola via con un'animazione.
*/
let ultimaBustina = null;

/* Hai toccato una bustina nella pagina Medicine: segna la dose di oggi e toglie una bustina. */
async function toccaBustina(medicina) {
  // Scatola vuota: prima devi aggiungerne altre.
  if (contaBustine(medicina) && medicina.bustine <= 0) {
    suonoErrore();
    mostraAvviso(t("nienteBustine"), false);
    return;
  }
  const oggi = dataDiOggi();
  const orario = primoOrarioLibero(medicina);
  if (orario === undefined) {
    // Nessuna dose di oggi da segnare: chiediamo conferma prima di contarne una in più.
    let domanda = t("confermaDoseExtra", { nome: medicina.nome });
    if (!siPrendeNelGiorno(medicina, oggi)) {
      domanda = t("confermaNonOggiDose", { nome: medicina.nome });
    }
    if (!(await chiediConferma(domanda))) {
      return;
    }
  }
  const eraCompleta = giornataCompleta(oggi);
  ricordaPerAnnulla();
  if (orario !== undefined) {
    registraDose(medicina, orario, oggi); // segna la dose (e toglie la bustina)
  } else {
    consumaBustina(medicina);             // bustina in più: la togliamo e basta
  }
  ultimaBustina = medicina.id;
  salvaTutto();
  vibra();
  suonoSpunta();
  aggiornaTutto();
  mostraAvviso(t("segnataPresa", { nome: medicina.nome }), true);
  forseFesta(eraCompleta);
  controllaBustineFinite(medicina);
}

/* Se le bustine sono appena finite, dopo un secondo lo diciamo (come per i blister). */
function controllaBustineFinite(medicina) {
  if (!contaBustine(medicina) || medicina.bustine > 0) {
    return;
  }
  setTimeout(function () {
    const m = trovaMedicina(medicina.id);
    if (!m || !contaBustine(m) || m.bustine > 0) {
      return; // nel frattempo hai annullato o ne hai aggiunte
    }
    suonoScortaFinita();
    mostraAvviso(t("bustineFinite", { nome: m.nome }), ultimaCopia !== null);
  }, 1000);
}

/* Hai comprato altre bustine: le aggiungiamo alla scatola. */
async function aggiungiBustine(medicina) {
  const quante = await chiediNumero(t("quanteBustineComprate", { nome: medicina.nome }));
  if (quante === null) {
    return;
  }
  ricordaPerAnnulla();
  // Se prima non le contavi, iniziamo a contarle da adesso.
  const prima = contaBustine(medicina) ? medicina.bustine : 0;
  medicina.bustine = Math.min(999, prima + quante);
  salvaTutto();
  aggiornaTutto();
  suonoSalva();
  mostraAvviso(t("bustineAggiunte", { n: quante, nome: medicina.nome }), true);
}

/* Hai comprato altri blister: li aggiungiamo alla scorta. */
async function aggiungiScorta(medicina) {
  // La finestra dell'app con il contatore: niente da scrivere, solo − e +. null = hai annullato.
  const quanti = await chiediNumero(t("quantiComprati", { nome: medicina.nome }));
  if (quanti === null) {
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
  cestino: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16"/><path d="M10 11v6M14 11v6"/><path d="M6 7l1 13h10l1-13"/><path d="M9 7V4h6v3"/></svg>',
  // Le icone dei tipi di medicina (hanno lo stesso nome del tipo, così ICONE[tipo] trova quella giusta).
  gocce: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.5C9 8 6.5 11 6.5 14.5a5.5 5.5 0 0 0 11 0C17.5 11 15 8 12 3.5z"/><path d="M9.5 15a2.5 2.5 0 0 0 2.5 2.5"/></svg>',
  iniezione: '<svg viewBox="0 0 24 24" aria-hidden="true"><g transform="rotate(45 12 12)"><rect x="9" y="6" width="6" height="10" rx="1.2"/><path d="M12 16v5.5M9.5 3h5M12 3v3M9 9h2.5M9 12h2.5"/></g></svg>',
  // La bustina: un sacchetto con i bordi seghettati sopra e sotto, e due righe di "scritta".
  bustina: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 5l1.5-1.5L9 5l1.5-1.5L12 5l1.5-1.5L15 5l1.5-1.5L18 5v14l-1.5 1.5L15 19l-1.5 1.5L12 19l-1.5 1.5L9 19l-1.5 1.5L6 19z"/><path d="M9 10h6M9 13.5h4"/></svg>',
  // I momenti della giornata (pagina Oggi): sole, sole con nuvoletta, luna.
  mattina: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6L7 7M17 17l1.4 1.4M5.6 18.4L7 17M17 7l1.4-1.4"/></svg>',
  pomeriggio: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8.5 9.5a4 4 0 0 1 7.4-1.3M12 2.5v1.8M4.6 5.1l1.3 1.3M19.4 5.1l-1.3 1.3M2.5 11.5h1.8"/><path d="M8 20h9a3.5 3.5 0 0 0 .4-7 5 5 0 0 0-9.6 1.3A2.9 2.9 0 0 0 8 20z"/></svg>',
  sera: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 14.5A7.5 7.5 0 0 1 9.5 5a7.5 7.5 0 1 0 9.5 9.5z"/></svg>',
  // La fiammella della serie di giorni.
  fiamma: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21.5c-3.9 0-6.5-2.7-6.5-6.2 0-3.8 3-5.6 3.6-9.3 2.3 1.3 3.5 3.4 3.6 5.6 1-.6 1.7-1.7 1.9-3 2 1.6 3.9 4.1 3.9 6.7 0 3.5-2.6 6.2-6.5 6.2z"/><path d="M12 21.5c-1.6 0-2.7-1.1-2.7-2.6 0-1.7 1.4-2.5 2.7-4.1 1.3 1.6 2.7 2.4 2.7 4.1 0 1.5-1.1 2.6-2.7 2.6z"/></svg>',
  // Due frecce in cerchio: "apri una nuova" siringa/boccetta.
  ricarica: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12a7 7 0 0 1-12.2 4.7"/><path d="M5 12a7 7 0 0 1 12.2-4.7"/><path d="M17.5 3.5v4h-4"/><path d="M6.5 20.5v-4h4"/></svg>',
  // Le icone dello stato di oggi (pagina Medicine): orologio = da prendere, spunta = presa, luna = oggi no.
  orologio: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>',
  spunta: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
  luna: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 14.5A7.5 7.5 0 0 1 9.5 5a7.5 7.5 0 1 0 9.5 9.5z"/></svg>'
};

/*
  Crea un pulsante tondo con SOLO l'icona (es. la matita per modificare).
  - descrizione: la frase che spiega cosa fa (per i lettori vocali e il suggerimento);
  - icona:       una delle icone qui sopra;
  - classe:      classi CSS in più.
*/
function creaPulsanteIcona(descrizione, icona, classe) {
  const pulsante = document.createElement("button");
  pulsante.type = "button";
  pulsante.className = "pulsante-icona " + classe;
  pulsante.innerHTML = icona; // icona nostra, sicura
  // Non c'è scritta: la descrizione la sentono i lettori vocali e compare tenendo il dito/mouse sopra.
  pulsante.setAttribute("aria-label", descrizione);
  pulsante.title = descrizione;
  return pulsante;
}

/*
  Un pulsantino a "pillola" con icona e una parola sola (es. "+ Blister", "↻ Nuova").
  "descrizione" è la frase intera, per i lettori vocali e il suggerimento.
*/
function creaPulsantino(testo, icona, descrizione) {
  const pulsante = document.createElement("button");
  pulsante.type = "button";
  pulsante.className = "pulsante-nuova";
  pulsante.innerHTML = icona; // icona nostra, sicura
  const scritta = document.createElement("span");
  scritta.textContent = testo;
  pulsante.appendChild(scritta);
  pulsante.setAttribute("aria-label", descrizione);
  pulsante.title = descrizione;
  return pulsante;
}

/* L'etichetta color pesca "Ultimo blister" / "Ultima siringa": ricorda di comprarne altri. */
function creaEtichettaUltimo(testo) {
  const etichetta = document.createElement("span");
  etichetta.className = "etichetta-ultimo";
  etichetta.textContent = testo;
  return etichetta;
}

/* Troviamo una volta sola gli elementi della pagina che ci servono (tramite il loro id). */
const elementoSaluto = document.getElementById("saluto");
const elementoDataOggi = document.getElementById("data-oggi");
const elementoRiepilogo = document.getElementById("riepilogo");
const barra = document.getElementById("barra");
const barraPiena = document.getElementById("barra-piena");
const bannerOggi = document.getElementById("banner-oggi"); // la fascia colorata con titolo e barra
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
const pulsanteSegnaTutte = document.getElementById("segna-tutte");
pulsanteSegnaTutte.addEventListener("click", segnaTutteLePrese);
const elementoSerie = document.getElementById("serie");
const elementoProssima = document.getElementById("prossima-dose");
const suggerimentoBlister = document.getElementById("suggerimento-blister");
// Le due "pagine" e le due linguette del menu in basso.
const vistaOggi = document.getElementById("vista-oggi");
const vistaBlister = document.getElementById("vista-blister");
const tabOggi = document.getElementById("tab-oggi");
const tabBlister = document.getElementById("tab-blister");

/* Saluto in base all'ora e data di oggi. */
function mostraIntestazione() {
  const ora = new Date().getHours();
  // "momento" sceglie il cielo dietro il saluto: sole che sorge, sole alto o luna (lo mostra il CSS).
  let momento;
  if (ora < 12) {
    elementoSaluto.textContent = t("buongiorno");
    momento = "mattina";
  } else if (ora < 18) {
    elementoSaluto.textContent = t("buonPomeriggio");
    momento = "pomeriggio";
  } else {
    elementoSaluto.textContent = t("buonasera");
    momento = "sera";
  }
  document.getElementById("cielo").dataset.momento = momento;
  // La mascotte in basso ha anche la NOTTE (dalle 22 alle 5): dorme sotto la coperta stellata.
  document.getElementById("mascotte").dataset.momento = (ora >= 22 || ora < 5) ? "notte" : momento;
  elementoDataOggi.textContent = dataLunga(dataDiOggi());

  // La serie di giorni: la mostriamo da 2 giorni in su (1 giorno "di fila" non è ancora una serie).
  const serie = serieDiGiorni();
  elementoSerie.hidden = serie < 2;
  // La fiammella (icona nostra) e il testo accanto.
  elementoSerie.innerHTML = ICONE.fiamma;
  const testoSerie = document.createElement("span");
  testoSerie.textContent = t("serieGiorni", { n: serie });
  elementoSerie.appendChild(testoSerie);
  elementoSerie.title = t("serieTitolo");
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
  // Il titolo, con l'ULTIMA parola sottolineata a mano (es. "Le dosi di <oggi>"), come nel catalogo Playful Pop.
  const testoTitolo = titoloDelGiorno(giornoScelto);
  const ultimoSpazio = testoTitolo.lastIndexOf(" ");
  titoloGiorno.textContent = testoTitolo.slice(0, ultimoSpazio + 1); // tutto fino all'ultimo spazio
  const parolaSottolineata = document.createElement("span");
  parolaSottolineata.className = "pp-sottolinea";
  parolaSottolineata.textContent = testoTitolo.slice(ultimoSpazio + 1); // l'ultima parola
  titoloGiorno.appendChild(parolaSottolineata);

  let quantePrese = 0;
  const eOggi = giornoScelto === oggi;
  let prossima = null; // la prima dose di oggi ancora da prendere e non in ritardo

  /*
    I momenti della giornata (☀️ Mattina, 🌤️ Pomeriggio, 🌙 Sera): mettiamo i titoletti
    solo se le dosi sono in almeno due momenti diversi (con un momento solo sarebbero inutili).
    "new Set(...)" tiene i valori senza doppioni: .size dice quanti momenti diversi ci sono.
  */
  const momentiDiversi = new Set(dosi.map(function (dose) {
    return momentoDi(dose.orario);
  })).size;
  let ultimoMomento = null;

  for (const dose of dosi) {
    const medicina = dose.medicina;
    const codice = codiceDose(medicina, dose.orario);
    const giaPresa = codice in dosiRegistrate;
    if (giaPresa) {
      quantePrese = quantePrese + 1;
    }
    // Solo oggi: è in ritardo? Oppure è la prossima da prendere?
    const ritardo = eOggi && !giaPresa && eInRitardo(dose.orario);
    if (eOggi && !giaPresa && !ritardo && prossima === null) {
      prossima = dose.orario;
    }

    // Il titoletto del momento, quando cambia (prima della prima dose di ogni momento).
    const momento = momentoDi(dose.orario);
    if (momentiDiversi > 1 && momento !== ultimoMomento) {
      const titoletto = document.createElement("li");
      // La classe "momento-mattina/pomeriggio/sera" sceglie il colore del cerchietto dell'icona.
      titoletto.className = "titolo-momento momento-" + momento;
      // L'icona del momento dentro un cerchietto colorato (disegnata da noi: innerHTML va bene) e il nome.
      const cerchietto = document.createElement("span");
      cerchietto.className = "icona-momento";
      cerchietto.innerHTML = ICONE[momento];
      titoletto.appendChild(cerchietto);
      const nomeMomento = document.createElement("span");
      nomeMomento.textContent = t(momento);
      titoletto.appendChild(nomeMomento);
      listaOggi.appendChild(titoletto);
      ultimoMomento = momento;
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
    if (ritardo) {
      pulsante.classList.add("in-ritardo"); // riga color pesca
    }
    // aria-pressed dice ai lettori vocali se il pulsante è "attivo" (dose presa) o no.
    pulsante.setAttribute("aria-pressed", giaPresa ? "true" : "false");
    // Nei giorni futuri non si può spuntare: disabled "spegne" il pulsante.
    pulsante.disabled = eFuturo;
    // Passiamo al CSS il colore della medicina tramite la variabile --colore.
    pulsante.style.setProperty("--colore", medicina.colore || "#f9a8d4");

    // Il cerchio da spuntare, con dentro la spunta disegnata (si vede solo quando la dose è presa).
    const spunta = document.createElement("span");
    spunta.className = "spunta";
    spunta.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5.5 12.5l4.2 4.2L18.5 7.5"/></svg>';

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
    // L'etichetta "in ritardo", accanto al nome.
    if (ritardo) {
      const etichettaRitardo = document.createElement("span");
      etichettaRitardo.className = "etichetta-ritardo";
      etichettaRitardo.textContent = t("inRitardo");
      nome.appendChild(etichettaRitardo);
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
  // "Segna tutte le medicine prese" compare solo se c'è ancora qualcosa da spuntare (e non nel futuro).
  pulsanteSegnaTutte.hidden = eFuturo || dosi.length === 0 || quantePrese === dosi.length;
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
  // "Prossima dose alle 20:00": solo oggi, se c'è ancora una dose in arrivo.
  elementoProssima.hidden = prossima === null;
  if (prossima !== null) {
    // L'orologino (lo stesso delle etichette della pagina Medicine) e il testo.
    elementoProssima.innerHTML = ICONE.orologio;
    const testoProssima = document.createElement("span");
    testoProssima.textContent = t("prossimaDose", { ora: prossima });
    elementoProssima.appendChild(testoProssima);
  }

  // Math.round arrotonda; la barra si riempie in proporzione (es. 2 su 5 = 40%).
  const percentuale = dosi.length === 0 ? 0 : Math.round((quantePrese / dosi.length) * 100);
  barraPiena.style.width = percentuale + "%";

  // Quando hai preso tutto, la testa della scheda cambia un po' (barra turchese, stellina gialla).
  const tuttoPreso = dosi.length > 0 && !eFuturo && quantePrese === dosi.length;
  bannerOggi.classList.toggle("completa", tuttoPreso);
}

/*
  Com'è messa oggi questa medicina? Risponde con un oggetto:
  - { stato: "da-prendere", mancanti: ["08:00", ...] } → ci sono ancora dosi da prendere;
  - { stato: "presa" } → tutte le dosi di oggi sono segnate;
  - { stato: "non-oggi" } → oggi non è un suo giorno.
*/
function statoOggi(medicina) {
  const oggi = dataDiOggi();
  if (!esisteNelGiorno(medicina, oggi) || !siPrendeNelGiorno(medicina, oggi)) {
    return { stato: "non-oggi" };
  }
  const registrate = storico[oggi] || {};
  // filter() tiene solo gli orari non ancora segnati oggi.
  const mancanti = medicina.orari.filter(function (orario) {
    return !(codiceDose(medicina, orario) in registrate);
  });
  return mancanti.length > 0 ? { stato: "da-prendere", mancanti: mancanti } : { stato: "presa" };
}

/* Crea l'etichetta con l'icona: 🕗 08:00 (da prendere), ✓ (presa), 🌙 (oggi no). */
function creaEtichettaOggi(info) {
  const etichetta = document.createElement("span");
  etichetta.className = "etichetta-oggi stato-" + info.stato;
  let descrizione;
  if (info.stato === "da-prendere") {
    etichetta.innerHTML = ICONE.orologio; // icona nostra, sicura
    const orari = document.createElement("span");
    orari.textContent = info.mancanti.join(" · ");
    etichetta.appendChild(orari);
    descrizione = t("daPrendereOggi", { orari: info.mancanti.join(", ") });
  } else if (info.stato === "presa") {
    etichetta.innerHTML = ICONE.spunta;
    descrizione = t("presaOggi");
  } else {
    etichetta.innerHTML = ICONE.luna;
    descrizione = t("nonOggi");
  }
  // Chi usa un lettore di schermo sente la frase intera; tenendo il dito sopra compare il suggerimento.
  etichetta.setAttribute("role", "img");
  etichetta.setAttribute("aria-label", descrizione);
  etichetta.title = descrizione;
  return etichetta;
}

/*
  I disegni della siringa e della boccetta (SVG scritti da noi, quindi sicuri con innerHTML).
  Le parti che si muovono hanno una classe, usata dal CSS:
  - liquido-siringa / liquido-boccetta: si accorciano in base a --livello (da 0 a 1);
  - stantuffo: scorre in avanti man mano che la siringa si svuota;
  - gocciolina / goccia-che-cade: compaiono solo durante l'animazione del tocco.
*/
/*
  Stile Playful Pop: forme piatte con il contorno scuro (Ink #171426), la "grana" (filter="url(#grana)")
  e un'ombra a puntini (fill="url(#retino)"). Grana e retino sono definiti una volta sola in index.html.
*/
const INK = "#171426";
const DISEGNO_SIRINGA =
  '<svg viewBox="0 0 210 60" aria-hidden="true" focusable="false">' +
    '<g filter="url(#grana)">' +
      // Lo stantuffo (asta + impugnatura + testa), dentro un gruppo per la "spinta" quando non ci sono dati.
      '<g class="stantuffo"><g class="spinta">' +
        '<rect x="6" y="27" width="38" height="6" rx="2" fill="#6E4FD8" stroke="' + INK + '" stroke-width="2"/>' +
        '<rect x="2" y="13" width="9" height="34" rx="3.5" fill="#9B7CF4" stroke="' + INK + '" stroke-width="2.2"/>' +
        '<rect x="42" y="20" width="7" height="20" rx="2" fill="#6E4FD8" stroke="' + INK + '" stroke-width="2"/>' +
      '</g></g>' +
      // Il liquido: un rettangolo colorato che si accorcia verso l'ago.
      '<rect class="liquido-siringa" x="47" y="21" width="103" height="18" rx="3"/>' +
      // L'ombra a retino sulla parte bassa del cilindro.
      '<rect x="44" y="32" width="106" height="8" rx="3" fill="url(#retino)" opacity="0.45"/>' +
      // Il cilindro trasparente con contorno Ink, il riflesso e le tacche.
      '<rect x="40" y="18" width="112" height="24" rx="6" fill="#ffffff" fill-opacity="0.3" stroke="' + INK + '" stroke-width="2.5"/>' +
      '<path d="M50 23 H92" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round" opacity="0.9"/>' +
      '<path d="M64 18v7M82 18v5M100 18v7M118 18v5M136 18v7" stroke="' + INK + '" stroke-width="1.8" stroke-linecap="round"/>' +
      // Le alette per le dita.
      '<rect x="33" y="7" width="7" height="46" rx="3.5" fill="#9B7CF4" stroke="' + INK + '" stroke-width="2.2"/>' +
      // La punta e l'ago.
      '<path d="M152 25 L164 27.5 V32.5 L152 35 Z" fill="#9B7CF4" stroke="' + INK + '" stroke-width="2" stroke-linejoin="round"/>' +
      '<path d="M164 30 H199" stroke="' + INK + '" stroke-width="2" stroke-linecap="round"/>' +
    '</g>' +
    // La gocciolina che esce dall'ago.
    '<circle class="gocciolina" cx="202" cy="30" r="3.2" stroke="' + INK + '" stroke-width="1.2"/>' +
  '</svg>';

const DISEGNO_BOCCETTA =
  '<svg viewBox="0 0 120 120" aria-hidden="true" focusable="false">' +
    '<g class="corpo-boccetta" filter="url(#grana)">' +
      // La pompetta del contagocce (si "strizza" al tocco) e il collo.
      '<ellipse class="pompetta" cx="60" cy="20" rx="10" ry="12" fill="#FF704F" stroke="' + INK + '" stroke-width="2.5"/>' +
      '<rect x="47" y="30" width="26" height="16" rx="3" fill="#9B7CF4" stroke="' + INK + '" stroke-width="2.5"/>' +
      '<path d="M52 34 V42 M60 34 V42 M68 34 V42" stroke="' + INK + '" stroke-width="1.6" stroke-linecap="round" opacity="0.6"/>' +
      // Il vetro, il liquido che scende.
      '<rect x="34" y="44" width="52" height="68" rx="14" fill="#ffffff"/>' +
      '<rect class="liquido-boccetta" x="38" y="50" width="44" height="58" rx="10"/>' +
      // L'ombra a retino sul lato destro del vetro, il riflesso di luce e il contorno Ink.
      '<rect x="68" y="48" width="15" height="61" rx="8" fill="url(#retino)" opacity="0.5"/>' +
      '<rect x="42" y="54" width="5" height="30" rx="2.5" fill="#ffffff" opacity="0.85"/>' +
      '<rect x="34" y="44" width="52" height="68" rx="14" fill="none" stroke="' + INK + '" stroke-width="2.8"/>' +
    '</g>' +
    // La goccia che cade di lato.
    '<path class="goccia-che-cade" d="M100 30 C97 35 95 38 95 41 a5 5 0 0 0 10 0 C105 38 103 35 100 30 Z" stroke="' + INK + '" stroke-width="1.5"/>' +
  '</svg>';

/* Crea la siringa (o la boccetta) da toccare, già al livello giusto. */
function creaContenitore(medicina) {
  const eGocce = tipoDi(medicina) === "gocce";
  const pulsante = document.createElement("button");
  pulsante.type = "button";
  pulsante.className = "contenitore " + (eGocce ? "contenitore-gocce" : "contenitore-iniezione");
  pulsante.innerHTML = eGocce ? DISEGNO_BOCCETTA : DISEGNO_SIRINGA;
  pulsante.setAttribute("aria-label", t(eGocce ? "etichettaBoccetta" : "etichettaSiringa", { nome: medicina.nome }));
  if (!haScorta(medicina)) {
    pulsante.classList.add("senza-scorta"); // senza dati: resta piena, ma l'animazione c'è lo stesso
  }
  if (scortaVuota(medicina)) {
    pulsante.classList.add("vuota");
  }

  const ora = livello(medicina);
  if (ultimoContenitore && ultimoContenitore.id === medicina.id) {
    // L'hai appena toccata: partiamo dal livello di prima e facciamo partire le animazioni...
    pulsante.style.setProperty("--livello", ultimoContenitore.prima);
    pulsante.classList.add("usata");
    // ...poi, un attimo dopo (quando il browser l'ha già disegnata), mettiamo il livello nuovo:
    // il CSS lo fa scendere piano grazie a "transition".
    setTimeout(function () {
      pulsante.style.setProperty("--livello", ora);
    }, 50);
  } else {
    pulsante.style.setProperty("--livello", ora);
  }

  pulsante.addEventListener("click", function () {
    toccaContenitore(medicina);
  });
  return pulsante;
}

/*
  Il disegno di UNA bustina: un sacchetto con i bordi seghettati sopra e sotto,
  la riga tratteggiata dove si strappa, un'etichetta bianca, la grana e l'ombra a retino.
  Il colore è quello della medicina (classe "carta-bustina", colorata dal CSS).
*/
const DISEGNO_BUSTINA =
  '<svg viewBox="0 0 40 56" aria-hidden="true" focusable="false">' +
    '<g filter="url(#grana)">' +
      '<path class="carta-bustina" d="M2 6 L5 2 L8 6 L11 2 L14 6 L17 2 L20 6 L23 2 L26 6 L29 2 L32 6 L35 2 L38 6 V50 L35 54 L32 50 L29 54 L26 50 L23 54 L20 50 L17 54 L14 50 L11 54 L8 50 L5 54 L2 50 Z"/>' +
      '<rect x="27" y="7" width="10" height="42" fill="url(#retino)" opacity="0.35"/>' +
    '</g>' +
    '<path d="M2 6 L5 2 L8 6 L11 2 L14 6 L17 2 L20 6 L23 2 L26 6 L29 2 L32 6 L35 2 L38 6 V50 L35 54 L32 50 L29 54 L26 50 L23 54 L20 50 L17 54 L14 50 L11 54 L8 50 L5 54 L2 50 Z" fill="none" stroke="' + INK + '" stroke-width="2" stroke-linejoin="round"/>' +
    '<path d="M4 11 H36" stroke="' + INK + '" stroke-width="1.4" stroke-dasharray="2.5 2.5" opacity="0.55"/>' +
    '<rect x="8" y="19" width="24" height="18" rx="3" fill="#ffffff" stroke="' + INK + '" stroke-width="1.6"/>' +
    '<path d="M12 25 H28 M12 30.5 H23" stroke="' + INK + '" stroke-width="1.8" stroke-linecap="round"/>' +
    '<rect x="6" y="14" width="3" height="30" rx="1.5" fill="#ffffff" opacity="0.6"/>' +
  '</svg>';

/*
  Il ventaglio di bustine da toccare: ne disegniamo al massimo 5 (il numero vero è nel bollino "×N").
  Se non le conti ne vediamo 3; se sono finite, una bustina "fantasma" tratteggiata.
*/
function creaScatolaBustine(medicina) {
  const pulsante = document.createElement("button");
  pulsante.type = "button";
  pulsante.className = "contenitore contenitore-bustine";
  pulsante.setAttribute("aria-label", t("etichettaBustinaTocca", { nome: medicina.nome }));

  const conta = contaBustine(medicina);
  let daDisegnare = conta ? Math.min(medicina.bustine, 5) : 3;
  const finite = conta && medicina.bustine === 0;
  if (finite) {
    daDisegnare = 1;
    pulsante.classList.add("vuota");
  }
  for (let i = 0; i < daDisegnare; i++) {
    const bustina = document.createElement("span");
    bustina.className = "bustina";
    // Ognuna un po' ruotata in modo diverso: sembrano appoggiate a mano.
    bustina.style.setProperty("--giro", ((i % 2 === 0 ? -1 : 1) * (3 + (i % 3) * 2)) + "deg");
    bustina.innerHTML = DISEGNO_BUSTINA; // disegno fisso scritto da noi: innerHTML va bene
    pulsante.appendChild(bustina);
  }
  // L'hai appena toccata: una bustina in più "vola via" dalla cima del mucchio.
  if (ultimaBustina === medicina.id) {
    const via = document.createElement("span");
    via.className = "bustina vola-via-bustina";
    via.innerHTML = DISEGNO_BUSTINA;
    pulsante.appendChild(via);
    ultimaBustina = null;
  }
  pulsante.addEventListener("click", function () {
    toccaBustina(medicina);
  });
  return pulsante;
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
  titoli.appendChild(nome);

  /*
    Sotto il nome, una riga piccola SOLO se serve: il dosaggio e i giorni (se non è tutti i giorni).
    Gli orari non li ripetiamo: sono già nell'etichetta a destra e nella pagina Oggi.
  */
  const pezzi = [];
  if (medicina.dosaggio) {
    pezzi.push(medicina.dosaggio);
  }
  if (Array.isArray(medicina.giorni)) {
    const nomi = [];
    for (const n of ORDINE_GIORNI) {
      if (medicina.giorni.includes(n)) {
        nomi.push(nomeGiornoSettimana(n));
      }
    }
    pezzi.push(nomi.join(", "));
  }
  // Sotto il nome: l'etichetta con lo stato di oggi (orologio, spunta o luna) e, accanto, la riga piccola.
  // Stanno sotto e non a destra, così il nome ha tutto lo spazio e non va a capo.
  const rigaStato = document.createElement("div");
  rigaStato.className = "riga-stato";
  const comeVaOggi = statoOggi(medicina);
  if (comeVaOggi.stato === "non-oggi") {
    scheda.classList.add("non-oggi"); // la scheda diventa un po' più tenue
  } else if (comeVaOggi.stato === "presa") {
    scheda.classList.add("presa-oggi"); // già fatto: sfondo lilla e scheda meno evidente
  }
  rigaStato.appendChild(creaEtichettaOggi(comeVaOggi));
  if (pezzi.length > 0) {
    const sottotitolo = document.createElement("span");
    sottotitolo.className = "sottotitolo";
    sottotitolo.textContent = pezzi.join(" · ");
    rigaStato.appendChild(sottotitolo);
  }
  titoli.appendChild(rigaStato);

  testa.appendChild(pallino);
  testa.appendChild(titoli);
  // (Il bollino "×2" con i blister che hai ora sta sull'angolo del blister, più sotto.)

  // La matita per modificare: un pulsantino tondo, solo icona, in fondo alla riga del titolo.
  const matita = creaPulsanteIcona(t("modifica") + ": " + medicina.nome, ICONE.matita, "modifica-scheda");
  matita.addEventListener("click", function () {
    iniziaModifica(medicina);
  });
  testa.appendChild(matita);

  scheda.appendChild(testa);

  // --- Il corpo: cinque casi possibili ---
  if (usaContenitore(medicina)) {
    // Caso A: iniezione o gocce → la siringa o la boccetta da toccare, con la scritta sotto.
    const eGocce = tipoDi(medicina) === "gocce";
    const quante = quantiContenitori(medicina);

    // Un riquadro che contiene il disegno e il bollino "×2" (quante ne hai) nell'angolo in basso a destra,
    // proprio come sul blister.
    const riquadro = document.createElement("div");
    riquadro.className = "riquadro-contenitore";
    riquadro.appendChild(creaContenitore(medicina));
    const badge = document.createElement("span");
    badge.className = "badge-scorta";
    badge.textContent = "×" + quante;
    badge.title = t(eGocce ? "titoloBoccette" : "titoloSiringhe");
    badge.setAttribute("role", "img");
    badge.setAttribute("aria-label", badge.title + ": " + quante);
    riquadro.appendChild(badge);
    scheda.appendChild(riquadro);

    /*
      Sotto, UNA sola riga con tutto: quanto resta, l'avviso "Ultima" (se serve),
      il pulsantino "↻ Nuova" (se ne hai un'altra da aprire) e "+ Siringhe/Boccette".
    */
    const rigaInfo = document.createElement("div");
    rigaInfo.className = "riga-info";
    // Quanto resta (es. "18/30 ml"): solo se hai scritto quanto contiene.
    // Se non l'hai scritto non mettiamo scritte: il disegno da toccare si spiega da solo.
    if (haScorta(medicina)) {
      const info = document.createElement("p");
      info.className = "info-blister";
      info.textContent = t("restanoQuantita", {
        rimasto: scriviQuantita(Math.max(0, medicina.scorta.rimasto)),
        unita: nomeUnita(medicina.scorta.unita),
        totale: scriviQuantita(medicina.scorta.totale)
      });
      rigaInfo.appendChild(info);
    }

    if (quante === 1) {
      // Stai usando l'ultima: un'etichetta color pesca, corta.
      rigaInfo.appendChild(creaEtichettaUltimo(t(eGocce ? "ultimaBoccetta" : "ultimaSiringa")));
    } else {
      // Ne hai un'altra da aprire: il pulsantino "↻ Nuova".
      const nuova = creaPulsantino(t(eGocce ? "nuovaBoccetta" : "nuovaSiringa"), ICONE.ricarica,
        t(eGocce ? "nuovaBoccettaLungo" : "nuovaSiringaLungo"));
      // Se è vuota lo facciamo risaltare: è proprio il momento di aprirne una nuova.
      if (scortaVuota(medicina)) {
        nuova.classList.add("evidenzia");
      }
      nuova.addEventListener("click", function () {
        nuovaScorta(medicina);
      });
      rigaInfo.appendChild(nuova);
    }

    // "+ Siringhe" / "+ Boccette": quando ne compri altre.
    const aggiungi = creaPulsantino(t(eGocce ? "piuBoccette" : "piuSiringhe"), ICONE.piu,
      t(eGocce ? "aggiungiBoccette" : "aggiungiSiringhe"));
    aggiungi.addEventListener("click", function () {
      aggiungiContenitori(medicina);
    });
    rigaInfo.appendChild(aggiungi);
    scheda.appendChild(rigaInfo);

  } else if (tipoDi(medicina) === "bustina") {
    // Caso 0: bustine → un ventaglio di bustine da toccare, con il bollino "×N" e la riga sotto.
    const conta = contaBustine(medicina);
    const quante = conta ? medicina.bustine : null;

    const riquadro = document.createElement("div");
    riquadro.className = "riquadro-contenitore";
    riquadro.appendChild(creaScatolaBustine(medicina));
    if (conta) {
      const badge = document.createElement("span");
      badge.className = "badge-scorta";
      badge.textContent = "×" + quante;
      badge.title = t("titoloBustine");
      badge.setAttribute("role", "img");
      badge.setAttribute("aria-label", badge.title + ": " + quante);
      riquadro.appendChild(badge);
    }
    scheda.appendChild(riquadro);

    const rigaInfo = document.createElement("div");
    rigaInfo.className = "riga-info";
    if (conta && quante > 0 && quante <= 3) {
      // Ne restano poche: l'etichetta color pesca, come per l'ultimo blister.
      rigaInfo.appendChild(creaEtichettaUltimo(t("ultimeBustine")));
    }
    const aggiungi = creaPulsantino(t("piuBustine"), ICONE.piu, t("aggiungiBustine"));
    if (conta && quante === 0) {
      aggiungi.classList.add("evidenzia"); // finite: è il momento di aggiungerne
    }
    aggiungi.addEventListener("click", function () {
      aggiungiBustine(medicina);
    });
    rigaInfo.appendChild(aggiungi);
    scheda.appendChild(rigaInfo);

  } else if (eVecchiaVersione(medicina)) {
    // Caso 1: medicina della prima versione, senza dati sul blister.
    const messaggio = document.createElement("p");
    messaggio.className = "blister-finito";
    messaggio.textContent = t("vecchiaVersione");
    scheda.appendChild(messaggio);

  } else if (medicina.blisterRimasti === 0) {
    // Caso 2: la scorta è finita. Un riquadro tratteggiato e, sotto, "+ Blister" bello in evidenza.
    const finito = document.createElement("p");
    finito.className = "blister-finito";
    finito.textContent = t("scortaFinita");
    scheda.appendChild(finito);

    const rigaInfo = document.createElement("div");
    rigaInfo.className = "riga-info";
    const aggiungi = creaPulsantino(t("piuBlister"), ICONE.piu, t("hoComprato"));
    aggiungi.classList.add("evidenzia");
    aggiungi.addEventListener("click", function () {
      aggiungiScorta(medicina);
    });
    rigaInfo.appendChild(aggiungi);
    scheda.appendChild(rigaInfo);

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

    // Il bollino "×2" sull'angolo in basso a destra, proprio sopra la pila dei blister di scorta:
    // così si capisce che indica quanti blister hai (compreso quello in uso).
    const badge = document.createElement("span");
    badge.className = "badge-scorta";
    badge.textContent = "×" + medicina.blisterRimasti;
    badge.title = t("badgeTitolo");
    badge.setAttribute("role", "img");
    badge.setAttribute("aria-label", t("badgeTitolo") + ": " + medicina.blisterRimasti);
    blister.appendChild(badge);

    scheda.appendChild(blister);

    /*
      Sotto il blister, UNA sola riga: quante pillole restano, "Ultimo" (se è l'ultimo blister)
      e il pulsantino "+ Blister" per quando ne compri altri.
    */
    const rigaInfo = document.createElement("div");
    rigaInfo.className = "riga-info";
    const info = document.createElement("p");
    info.className = "info-blister";
    let testoInfo = t("restano", { rimaste: pilloleRimaste(medicina), totale: medicina.pilloleBlister });
    if (medicina.placebo > 0) {
      testoInfo = testoInfo + t("ultimePlacebo", { n: medicina.placebo });
    }
    info.textContent = testoInfo;
    rigaInfo.appendChild(info);

    if (medicina.blisterRimasti === 1) {
      rigaInfo.appendChild(creaEtichettaUltimo(t("ultimoBlister")));
    }

    const aggiungi = creaPulsantino(t("piuBlister"), ICONE.piu, t("hoComprato"));
    aggiungi.addEventListener("click", function () {
      aggiungiScorta(medicina);
    });
    rigaInfo.appendChild(aggiungi);
    scheda.appendChild(rigaInfo);
  }

  // (Niente più barra delle azioni in fondo: la matita è in alto, "+ Blister" nella riga qui sopra,
  //  ed "Elimina" sta dentro "Modifica", perché si usa di rado.)
  return scheda; // "return" restituisce la scheda pronta a chi ha chiamato la funzione
}

/* L'ordine delle schede nella pagina Medicine (un elenco di id). null = da ricalcolare. */
let ordineSchede = null;

/* Disegna tutte le schede dei blister. */
function mostraBlister() {
  listaBlister.innerHTML = "";
  // L'ordine lo ricalcoliamo solo quando entri nella pagina (o se non c'è ancora):
  // così, se tocchi una siringa mentre la guardi, la scheda non "salta" via da sotto il dito.
  if (ordineSchede === null || vistaBlister.hidden) {
    // Prima quelle ancora da prendere oggi, poi quelle già prese, in fondo quelle che oggi non vanno prese.
    const ordine = { "da-prendere": 0, "presa": 1, "non-oggi": 2 };
    // slice() fa una copia, così l'ordine salvato delle medicine non cambia.
    ordineSchede = medicine.slice().sort(function (a, b) {
      return ordine[statoOggi(a).stato] - ordine[statoOggi(b).stato];
    }).map(function (medicina) {
      return medicina.id;
    });
  }
  // Mettiamo le medicine nell'ordine deciso; una medicina nuova (non ancora nell'elenco) va in fondo.
  const ordinate = medicine.slice().sort(function (a, b) {
    const posA = ordineSchede.indexOf(a.id);
    const posB = ordineSchede.indexOf(b.id);
    return (posA === -1 ? Infinity : posA) - (posB === -1 ? Infinity : posB);
  });
  for (const medicina of ordinate) {
    listaBlister.appendChild(creaSchedaBlister(medicina));
  }
  vuotoBlister.hidden = medicine.length > 0;

  // Il suggerimento "Tocca una pillola per staccarla..." serve solo se hai almeno un blister
  // e non hai ancora mai staccato una pillola (dopo, l'hai capito!).
  const conBlister = medicine.filter(haBlister);
  const maiStaccata = conBlister.every(function (m) {
    return m.numeroBlister === 1 && !m.scoppiate.includes(true);
  });
  suggerimentoBlister.hidden = conBlister.length === 0 || !maiStaccata;
}

/* Ridisegna tutto. La chiamiamo dopo ogni modifica. */
function aggiornaTutto() {
  controllaCambioGiorno();
  mostraIntestazione();
  mostraStrisciaGiorni();
  mostraListaGiorno();
  mostraBlister();
  aggiornaMascotte();
  ultimaStaccata = null;     // le animazioni sono state assegnate: le dimentichiamo
  ultimoContenitore = null;
  if (medicine.length === 0) {
    pannelloAggiungi.open = true; // se non ci sono medicine, apriamo subito il modulo
  }
  aggiornaPulsanteFisso();
}

/*
  Ogni minuto controlliamo se l'ora è cambiata: così, se l'app resta aperta,
  le dosi diventano "in ritardo" e la "prossima dose" si aggiorna da sole.
  (Ridisegniamo solo la pagina Oggi e la mascotte: è veloce e non disturba la pagina Medicine.)
*/
setInterval(function () {
  if (!document.hidden) {
    controllaCambioGiorno();
    mostraIntestazione();
    mostraListaGiorno();
    aggiornaMascotte();
  }
}, 60 * 1000);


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
const pulsanteEliminaMedicina = document.getElementById("elimina-medicina");
const altriDettagli = document.getElementById("altri-dettagli");
// I pezzi del modulo che servono solo per le pillole (forma, dimensione, blister...).
const campiSoloPillole = document.querySelectorAll(".solo-pillole");
// ...solo per le iniezioni (la siringa) e solo per le gocce (la boccetta).
const campiSoloIniezione = document.querySelector(".solo-iniezione");
const campiSoloGocce = document.querySelector(".solo-gocce");
const campoSiringaTotale = document.getElementById("siringa-totale");
const campoSiringaUnita = document.getElementById("siringa-unita");
const campoSiringaDose = document.getElementById("siringa-dose");
const campoBoccettaTotale = document.getElementById("boccetta-totale");
const campoBoccettaUnita = document.getElementById("boccetta-unita");
const campoGocciaQuantita = document.getElementById("goccia-quantita");
const campoGocceVolta = document.getElementById("gocce-volta");
const campoQuanteSiringhe = document.getElementById("quante-siringhe");
const campoQuanteBoccette = document.getElementById("quante-boccette");
// ...e solo per le bustine: quante ne hai.
const campiSoloBustina = document.querySelector(".solo-bustina");
const campoQuanteBustine = document.getElementById("quante-bustine");
// "Tutti i giorni" e le 7 caselline dei giorni della settimana (con il riquadro che le contiene).
const casellaTuttiIGiorni = document.getElementById("tutti-i-giorni");
const sceltaGiorni = document.getElementById("scelta-giorni");
const caselleGiorni = form.querySelectorAll('input[name="giorni"]');

/* Mostra i giorni della settimana solo se "Tutti i giorni" NON è spuntata. */
function aggiornaCampiGiorni() {
  sceltaGiorni.hidden = casellaTuttiIGiorni.checked;
}

/* Quando togli (o rimetti) "Tutti i giorni": i giorni ripartono tutti vuoti, da scegliere. */
casellaTuttiIGiorni.addEventListener("change", function () {
  for (const casella of caselleGiorni) {
    casella.checked = false;
  }
  aggiornaCampiGiorni();
});

/* Il tipo scelto nel modulo: "pillole", "gocce", "iniezione" o "bustina". */
function tipoScelto() {
  return form.querySelector('input[name="tipo"]:checked').value;
}

/*
  Mostra i campi del blister solo per le pillole,
  e cambia l'esempio grigio del dosaggio in base al tipo.
*/
function aggiornaCampiTipo() {
  const tipo = tipoScelto();
  for (const campo of campiSoloPillole) {
    campo.hidden = tipo !== "pillole";
  }
  campiSoloIniezione.hidden = tipo !== "iniezione";
  campiSoloGocce.hidden = tipo !== "gocce";
  campiSoloBustina.hidden = tipo !== "bustina";
  if (tipo === "gocce") {
    campoDosaggio.placeholder = t("esempioDosaggioGocce");
  } else if (tipo === "iniezione") {
    campoDosaggio.placeholder = t("esempioDosaggioIniezione");
  } else if (tipo === "bustina") {
    campoDosaggio.placeholder = t("esempioDosaggioBustina");
  } else {
    campoDosaggio.placeholder = t("esempioDosaggio");
  }
}

/* Quando scegli un altro tipo, aggiorniamo subito il modulo. */
for (const scelta of form.querySelectorAll('input[name="tipo"]')) {
  scelta.addEventListener("change", aggiornaCampiTipo);
}

/*
  Il codice della medicina che stai modificando.
  null = non stai modificando niente: il modulo serve ad AGGIUNGERE una medicina nuova.
*/
let idInModifica = null;
const elementoErrore = document.getElementById("errore");

/*
  Mostra un errore con il suo "bonk bonk".
  "campi" sono i campi sbagliati (uno solo o una lista): li coloriamo di rosso,
  scriviamo il messaggio proprio SOTTO il primo e ci portiamo lì la pagina.
  Il messaggio resta anche in fondo, vicino a "Salva", dove stai guardando.
*/
function mostraErrore(testo, campi) {
  togliErrori();
  elementoErrore.textContent = testo;
  suonoErrore();

  // Accettiamo sia un campo solo sia una lista: in ogni caso lavoriamo con una lista.
  const lista = Array.isArray(campi) ? campi : (campi ? [campi] : []);
  if (lista.length === 0) {
    return;
  }
  for (const campo of lista) {
    campo.classList.add("campo-errato");
    campo.setAttribute("aria-invalid", "true"); // i lettori vocali dicono "non valido"
  }

  // Il messaggio sotto il primo campo sbagliato. Se il campo sta in una riga (l'orario)
  // o in due colonne affiancate, lo mettiamo sotto tutta la riga: così ha spazio e non si schiaccia.
  const primo = lista[0];
  const dopoDiChi = primo.closest(".riga-orario, .due-colonne") || primo;
  const messaggio = document.createElement("p");
  messaggio.className = "errore-campo";
  messaggio.textContent = testo;
  dopoDiChi.after(messaggio); // after() mette il messaggio subito dopo l'elemento

  // Portiamo il campo al centro dello schermo e, se è un campo da scrivere, ci mettiamo il cursore.
  primo.scrollIntoView({ behavior: "smooth", block: "center" });
  if (primo.matches("input, select")) {
    primo.focus({ preventScroll: true });
  }
}

/* Toglie il rosso da tutti i campi e i messaggi sotto i campi. */
function togliErrori() {
  for (const campo of form.querySelectorAll(".campo-errato")) {
    campo.classList.remove("campo-errato");
    campo.removeAttribute("aria-invalid");
  }
  for (const messaggio of form.querySelectorAll(".errore-campo")) {
    messaggio.remove();
  }
}

/* Come mostraErrore, ma il problema è in "Altri dettagli": lo apriamo, così vedi subito il campo. */
function erroreNeiDettagli(testo, campi) {
  altriDettagli.open = true;
  mostraErrore(testo, campi);
}

/*
  Appena correggi un campo rosso (scrivi, scegli un orario, spunti un giorno), il rosso sparisce.
  "input" scatta a ogni lettera, "change" quando spunti una casella o scegli dal menu.
*/
function quandoCorreggi(evento) {
  const campo = evento.target;
  // Se rimetti "Tutti i giorni", i giorni spariscono: via anche il loro errore.
  if (campo.id === "tutti-i-giorni" && campo.checked) {
    togliErrori();
    elementoErrore.textContent = "";
    return;
  }
  // Il campo stesso, oppure il gruppo di caselle (i giorni) che lo contiene.
  const rosso = campo.closest(".campo-errato");
  if (!rosso) {
    return;
  }
  rosso.classList.remove("campo-errato");
  rosso.removeAttribute("aria-invalid");
  // Se non resta nessun campo rosso, togliamo anche i messaggi.
  if (!form.querySelector(".campo-errato")) {
    togliErrori();
    elementoErrore.textContent = "";
  }
}
form.addEventListener("input", quandoCorreggi);
form.addEventListener("change", quandoCorreggi);

/* "Elimina medicina" (dentro Modifica): si può sempre annullare con il pulsante dell'avviso. */
pulsanteEliminaMedicina.addEventListener("click", function () {
  const medicina = trovaMedicina(idInModifica);
  if (medicina) {
    eliminaMedicina(medicina); // chiude anche il modulo
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
});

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

  // Il tipo (pillole, gocce, iniezione): mostra o nasconde i campi del blister.
  selezionaScelta("tipo", tipoDi(medicina));
  aggiornaCampiTipo();

  // I giorni: "Tutti i giorni" se non c'è una lista, altrimenti spuntiamo quelli della lista.
  const haGiorni = Array.isArray(medicina.giorni);
  casellaTuttiIGiorni.checked = !haGiorni;
  for (const casella of caselleGiorni) {
    casella.checked = haGiorni && medicina.giorni.includes(Number(casella.value));
  }
  aggiornaCampiGiorni();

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

  // Quante siringhe/boccette hai (le medicine create prima di questa versione non lo sanno: 1).
  if (usaContenitore(medicina)) {
    const quante = quantiContenitori(medicina);
    campoQuanteSiringhe.value = quante;
    campoQuanteBoccette.value = quante;
  }

  // Quante bustine hai (vuoto se non le contavi).
  campoQuanteBustine.value = contaBustine(medicina) ? medicina.bustine : "";

  // I dati della siringa o della boccetta, se li avevi scritti.
  if (haScorta(medicina)) {
    const scorta = medicina.scorta;
    if (tipoDi(medicina) === "iniezione") {
      campoSiringaTotale.value = scorta.totale;
      campoSiringaUnita.value = scorta.unita;
      campoSiringaDose.value = scorta.dose;
    } else {
      campoBoccettaTotale.value = scorta.totale;
      campoBoccettaUnita.value = scorta.unita;
      campoGocciaQuantita.value = scorta.perGoccia;
      campoGocceVolta.value = scorta.gocceVolta;
    }
  }

  // I dati del blister (gocce, iniezioni e pillole della prima versione non li hanno: campi vuoti).
  if (usaBlister(medicina)) {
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
  pulsanteEliminaMedicina.hidden = false;
  altriDettagli.open = true; // quando modifichi, ti mostriamo tutto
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
  aggiornaCampiTipo();   // dopo il reset il tipo torna "Pillole"...
  aggiornaCampiGiorni(); // ...e "Tutti i giorni" torna spuntata
  disegnaCampiOrario();
  elementoErrore.textContent = "";
  togliErrori();
  aggiornaTestiModulo();
  iconaPannello.innerHTML = ICONE.piu;
  pulsanteAnnulla.hidden = true;
  pulsanteEliminaMedicina.hidden = true;
  altriDettagli.open = false;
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
  // Le cose che valgono per tutti i tipi: basta sostituirle.
  medicina.tipo = dati.tipo;
  medicina.giorni = dati.giorni;
  medicina.nome = dati.nome;
  medicina.dosaggio = dati.dosaggio;
  medicina.colore = dati.colore;
  medicina.orari = dati.orari;
  togliSpunteOrariVecchi(medicina);

  // Siringa o boccetta.
  if (dati.scorta) {
    const vecchia = medicina.scorta;
    // Stesso contenuto e stessa unità: teniamo quanto ne restava (senza superare il pieno).
    // Altrimenti è come una siringa/boccetta nuova: piena.
    if (vecchia && vecchia.totale === dati.scorta.totale && vecchia.unita === dati.scorta.unita) {
      dati.scorta.rimasto = Math.min(vecchia.rimasto, dati.scorta.totale);
    } else {
      dati.scorta.rimasto = dati.scorta.totale;
    }
  }
  medicina.scorta = dati.scorta;
  medicina.bustine = dati.bustine; // null = non le contiamo
  if (dati.contenitori !== null) {
    medicina.contenitori = dati.contenitori;
  }

  // Gocce, iniezioni e bustine non hanno blister: abbiamo finito.
  // (Se prima era a pillole, i dati del blister restano da parte, nel caso tornasse a pillole.)
  if (dati.tipo !== "pillole") {
    return;
  }

  // Non ha ancora i dati del blister: è della prima versione, oppure prima era gocce/iniezione.
  const eraVecchia = typeof medicina.pilloleBlister !== "number";
  medicina.forma = dati.forma;
  medicina.dimensione = dati.dimensione;
  medicina.colonne = dati.colonne;
  medicina.placebo = dati.placebo;

  if (eraVecchia) {
    // Le diamo il suo primo blister, pieno.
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
}

/* Dopo una modifica, toglie dallo storico le spunte degli orari che non esistono più. */
function togliSpunteOrariVecchi(medicina) {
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
  togliErrori(); // ricominciamo i controlli da zero: niente più rosso

  // Leggiamo tutti i valori del modulo.
  const nome = campoNome.value.trim();      // trim toglie gli spazi all'inizio e alla fine
  const dosaggio = campoDosaggio.value.trim();
  const colore = form.querySelector('input[name="colore"]:checked').value;
  const tipo = tipoScelto();
  // I giorni spuntati, come numeri (1 = lunedì ... 0 = domenica).
  const giorniScelti = [];
  for (const casella of caselleGiorni) {
    if (casella.checked) {
      giorniScelti.push(Number(casella.value));
    }
  }
  const forma = form.querySelector('input[name="forma"]:checked').value;
  const dimensione = form.querySelector('input[name="dimensione"]:checked').value;
  // Il campo delle righe può restare vuoto: in quel caso parseInt dà NaN ("non è un numero").
  const righe = parseInt(campoRighe.value, 10);
  const righeScelte = campoRighe.value !== "";
  // Array.from trasforma l'elenco dei campi in una lista vera (così possiamo usare filter più sotto).
  const campiOrario = Array.from(contenitoreOrari.querySelectorAll("input"));
  const orari = campiOrario.map(function (campo) {
    return campo.value;
  });
  // Pillole in un blister: se lasci vuoto ne contiamo 28 (il blister più comune).
  const pillole = campoPillole.value === "" ? 28 : parseInt(campoPillole.value, 10);
  const quantiBlister = parseInt(campoQuantiBlister.value, 10);
  const placebo = casellaPlacebo.checked ? parseInt(campoPlacebo.value, 10) : 0;
  // (condizione ? A : B) significa: "se la condizione è vera usa A, altrimenti B".

  // Controlliamo che sia tutto a posto; al primo problema mostriamo un messaggio e ci fermiamo.
  // Solo il nome è obbligatorio: il dosaggio può restare vuoto.
  if (nome === "") {
    mostraErrore(t("erroreNome"), campoNome);
    return;
  }
  if (orari.includes("")) {
    mostraErrore(t("erroreOrari"), campiOrario.filter(function (campo) { return campo.value === ""; }));
    return;
  }
  // Un "Set" tiene solo valori diversi: se è più corto della lista, c'erano orari doppi.
  if (new Set(orari).size !== orari.length) {
    // In rosso solo gli orari ripetuti (quelli che compaiono più di una volta).
    mostraErrore(t("erroreOrarioDoppio"), campiOrario.filter(function (campo) {
      return orari.indexOf(campo.value) !== orari.lastIndexOf(campo.value);
    }));
    return;
  }
  // Se hai tolto "Tutti i giorni", devi sceglierne almeno uno.
  if (!casellaTuttiIGiorni.checked && giorniScelti.length === 0) {
    mostraErrore(t("erroreGiorni"), form.querySelector(".gruppo-giorni"));
    return;
  }

  let colonne = null;

  // I controlli sul blister servono solo per le pillole.
  if (tipo === "pillole") {
    if (isNaN(pillole) || pillole < 1 || pillole > 100) {
      erroreNeiDettagli(t("errorePillole"), campoPillole);
      return;
    }
    // Quando modifichi puoi scrivere anche 0 (scorta finita); quando aggiungi, almeno 1.
    const minimoBlister = idInModifica !== null ? 0 : 1;
    if (isNaN(quantiBlister) || quantiBlister < minimoBlister || quantiBlister > 99) {
      erroreNeiDettagli(t("erroreBlister", { minimo: minimoBlister }), campoQuantiBlister);
      return;
    }
    if (casellaPlacebo.checked && (isNaN(placebo) || placebo < 1 || placebo >= pillole)) {
      erroreNeiDettagli(t("errorePlacebo"), campoPlacebo);
      return;
    }

    /*
      Le righe (facoltative).
      - Campo vuoto → colonne = null: la disposizione la decide l'app.
      - Righe scelte → calcoliamo le pillole per riga dividendo e arrotondando in su
        (Math.ceil arrotonda per eccesso: 28 pillole in 3 righe = 9,33 → 10 per riga).
    */
    if (righeScelte) {
      if (isNaN(righe) || righe < 1 || righe > pillole) {
        erroreNeiDettagli(t("erroreRighe", { massimo: pillole }), campoRighe);
        return;
      }
      colonne = Math.ceil(pillole / righe);

      // Controllo: a volte le righe vere vengono meno di quelle chieste.
      // Esempio: 10 pillole in 6 righe → 2 per riga → in realtà bastano 5 righe.
      const righeVere = Math.ceil(pillole / colonne);
      if (righeVere !== righe) {
        erroreNeiDettagli(t("erroreRigheImpossibili", { pillole: pillole, righe: righe, righeVere: righeVere }), campoRighe);
        return;
      }
    }
  }

  /*
    Siringa o boccetta (facoltative): se hai scritto il contenuto, servono anche le dosi.
    Se il contenuto è vuoto, scorta resta null e la siringa/boccetta sarà sempre piena.
  */
  // Quante siringhe o boccette hai (compresa quella in uso): da 1 a 99.
  let contenitori = null;
  if (tipo === "iniezione" || tipo === "gocce") {
    const campo = tipo === "gocce" ? campoQuanteBoccette : campoQuanteSiringhe;
    contenitori = parseInt(campo.value, 10);
    if (isNaN(contenitori) || contenitori < 1 || contenitori > 99) {
      erroreNeiDettagli(t(tipo === "gocce" ? "erroreBoccette" : "erroreSiringhe"), campo);
      return;
    }
  }

  // Quante bustine hai (facoltativo): vuoto = non le contiamo (null).
  let bustine = null;
  if (tipo === "bustina" && campoQuanteBustine.value !== "") {
    bustine = parseInt(campoQuanteBustine.value, 10);
    if (isNaN(bustine) || bustine < 0 || bustine > 999) {
      erroreNeiDettagli(t("erroreBustine"), campoQuanteBustine);
      return;
    }
  }

  let scorta = null;
  if (tipo === "iniezione" && campoSiringaTotale.value !== "") {
    const totale = Number(campoSiringaTotale.value);
    const dose = Number(campoSiringaDose.value);
    if (!(totale > 0)) {
      erroreNeiDettagli(t("erroreContenuto"), campoSiringaTotale);
      return;
    }
    if (campoSiringaDose.value === "" || !(dose > 0) || dose > totale) {
      erroreNeiDettagli(t("erroreDoseSiringa"), campoSiringaDose);
      return;
    }
    scorta = { totale: totale, unita: campoSiringaUnita.value, dose: dose };
  }
  if (tipo === "gocce" && campoBoccettaTotale.value !== "") {
    const totale = Number(campoBoccettaTotale.value);
    const perGoccia = Number(campoGocciaQuantita.value);
    // Se non scrivi quante gocce, contiamo 1 goccia alla volta.
    const gocceVolta = campoGocceVolta.value === "" ? 1 : parseInt(campoGocceVolta.value, 10);
    if (!(totale > 0)) {
      erroreNeiDettagli(t("erroreContenuto"), campoBoccettaTotale);
      return;
    }
    const dose = arrotonda(perGoccia * gocceVolta);
    if (campoGocciaQuantita.value === "" || !(perGoccia > 0) || !(gocceVolta > 0) || dose > totale) {
      // In rosso i due campi delle gocce (il problema può essere in uno o nell'altro).
      erroreNeiDettagli(t("erroreGocce"), [campoGocciaQuantita, campoGocceVolta]);
      return;
    }
    scorta = { totale: totale, unita: campoBoccettaUnita.value, dose: dose, perGoccia: perGoccia, gocceVolta: gocceVolta };
  }

  orari.sort();
  // "Tutti i giorni" (o tutti e 7 spuntati): salviamo null, come per le medicine vecchie.
  const giorni = casellaTuttiIGiorni.checked || giorniScelti.length === 7 ? null : giorniScelti;

  // Se stiamo MODIFICANDO una medicina, aggiorniamo quella e ci fermiamo qui (return).
  if (idInModifica !== null) {
    const medicina = trovaMedicina(idInModifica);
    if (medicina) {
      ricordaPerAnnulla(); // la "fotocopia" prima di cambiare la medicina
      applicaModifiche(medicina, {
        tipo: tipo,
        giorni: giorni,
        scorta: scorta,
        contenitori: contenitori,
        bustine: bustine,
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
    tipo: tipo,
    nome: nome,
    dosaggio: dosaggio,
    colore: colore,
    orari: orari,
    giorni: giorni
  };
  // Siringa o boccetta nuova: all'inizio è piena.
  if (scorta) {
    scorta.rimasto = scorta.totale;
    nuovaMedicina.scorta = scorta;
  }
  if (contenitori !== null) {
    nuovaMedicina.contenitori = contenitori; // quante siringhe/boccette hai
  }
  if (bustine !== null) {
    nuovaMedicina.bustine = bustine;         // quante bustine hai
  }
  // Solo le pillole hanno forma, dimensione e blister.
  if (tipo === "pillole") {
    nuovaMedicina.forma = forma;
    nuovaMedicina.dimensione = dimensione;
    nuovaMedicina.colonne = colonne;
    nuovaMedicina.pilloleBlister = pillole;
    nuovaMedicina.placebo = placebo;
    nuovaMedicina.blisterRimasti = quantiBlister;
    nuovaMedicina.numeroBlister = 1;
    nuovaMedicina.scoppiate = nuovoBlister(pillole);
  }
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
  if (!eOggi) {
    // Entri nella pagina Medicine: rimettiamo in cima quelle ancora da prendere.
    ordineSchede = null;
    mostraBlister();
  }
  window.scrollTo(0, 0); // torniamo in cima alla pagina
  aggiornaPulsanteFisso();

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

/*
  Apre il modulo per AGGIUNGERE una medicina (dalla pagina Oggi, dal pulsante "+" o dalla lista vuota).
  Se stavi modificando un'altra medicina, quella modifica viene lasciata perdere.
*/
function apriModuloAggiungi() {
  if (idInModifica !== null) {
    terminaModifica();
  }
  mostraVista("blister");
  pannelloAggiungi.open = true;
  pannelloAggiungi.scrollIntoView({ behavior: "smooth", block: "start" });
  aggiornaPulsanteFisso();
}

pulsanteVaiAdAggiungi.addEventListener("click", apriModuloAggiungi);

/*
  Il pulsante rotondo "+" fisso in basso a destra.
  Lo nascondiamo quando il modulo è già aperto nella pagina Medicine (lì non servirebbe).
*/
const pulsanteFisso = document.getElementById("pulsante-aggiungi-fisso");
pulsanteFisso.addEventListener("click", function () {
  suonoTic();
  apriModuloAggiungi();
});
function aggiornaPulsanteFisso() {
  pulsanteFisso.hidden = !vistaBlister.hidden && pannelloAggiungi.open;
}
// "toggle" scatta ogni volta che il <details> si apre o si chiude.
pannelloAggiungi.addEventListener("toggle", aggiornaPulsanteFisso);


/* ============================================================
   I TUOI DATI: SALVA UNA COPIA / CARICA UNA COPIA
   ============================================================
   La copia è un piccolo file di testo in formato JSON con tutte le medicine e lo storico.
   Nessun server: il file lo scarica il tuo telefono, e sei tu a tenerlo dove vuoi.
*/
const CODICE_COPIA = "le-mie-medicine"; // per riconoscere i NOSTRI file quando li ricarichi

/* "Salva una copia": prepara il file e lo fa scaricare. */
function esportaDati() {
  const copia = {
    app: CODICE_COPIA,
    versione: 1,
    salvataIl: new Date().toISOString(),
    medicine: medicine,
    storico: storico
  };
  // JSON.stringify(..., null, 2) scrive il testo "in bella", con gli a capo.
  // Un Blob è un "file in memoria"; createObjectURL gli dà un indirizzo temporaneo.
  const file = new Blob([JSON.stringify(copia, null, 2)], { type: "application/json" });
  const indirizzo = URL.createObjectURL(file);
  // Un link invisibile con l'attributo "download": cliccarlo scarica il file con quel nome.
  const link = document.createElement("a");
  link.href = indirizzo;
  link.download = "medicine-copia-" + dataDiOggi() + ".json";
  document.body.appendChild(link);
  link.click();
  link.remove();
  // Dopo un attimo liberiamo l'indirizzo temporaneo.
  setTimeout(function () {
    URL.revokeObjectURL(indirizzo);
  }, 1000);
  suonoSalva();
  mostraAvviso(t("copiaSalvata"), false);
}

/* Controlla che il contenuto del file sia davvero una nostra copia. */
function eCopiaValida(dati) {
  return dati !== null && typeof dati === "object" &&
    dati.app === CODICE_COPIA &&
    Array.isArray(dati.medicine) &&
    dati.storico !== null && typeof dati.storico === "object";
}

/* Hai scelto un file: lo leggiamo, chiediamo conferma e sostituiamo i dati. */
async function importaDati(file) {
  let dati = null;
  try {
    // file.text() legge il contenuto del file (await: aspettiamo che finisca di leggerlo).
    dati = JSON.parse(await file.text());
  } catch (errore) {
    dati = null; // non era un file JSON
  }
  if (!eCopiaValida(dati)) {
    suonoErrore();
    mostraAvviso(t("copiaNonValida"), false);
    return;
  }

  const vuoi = await chiediConferma(
    t("confermaImporta", { n: dati.medicine.length }),
    t("caricaPulsante"),
    t("annullaScelta")
  );
  if (!vuoi) {
    return;
  }

  ricordaPerAnnulla(); // se ti sei sbagliata, "Annulla" rimette i dati di prima
  medicine = dati.medicine;
  storico = dati.storico;
  if (idInModifica !== null) {
    terminaModifica();
    pannelloAggiungi.open = false;
  }
  ordineSchede = null;
  salvaTutto();
  aggiornaTutto();
  suonoSalva();
  mostraAvviso(t("copiaCaricata"), true);
}

const campoFileImporta = document.getElementById("file-importa");
document.getElementById("esporta").addEventListener("click", esportaDati);
// "Carica una copia" apre la scelta del file (il campo vero è nascosto).
document.getElementById("importa").addEventListener("click", function () {
  campoFileImporta.click();
});
campoFileImporta.addEventListener("change", function () {
  const file = campoFileImporta.files[0];
  campoFileImporta.value = ""; // così puoi scegliere di nuovo lo stesso file, se serve
  if (file) {
    importaDati(file);
  }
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
    sincronizzaPromemoria(); // e ricordiamo al server i prossimi giorni
  }
});


/* ============================================================
   PROMEMORIA (le notifiche all'ora delle medicine)
   ============================================================
   Come funziona, in breve:
   1. Tocchi "Attiva i promemoria": il telefono chiede il permesso per le notifiche.
   2. Il telefono ci dà un "indirizzo per le notifiche" (lo crea Apple o Google).
   3. Mandiamo al NOSTRO server (su Cloudflare) quell'indirizzo e gli ORARI delle dosi
      ancora da prendere nei prossimi 30 giorni. Solo gli orari, niente nomi.
   4. Il server, all'ora giusta, manda un messaggio; il service worker (sw.js) lo riceve
      e mostra la notifica con i nomi, che legge da una copia salvata qui nel telefono.
   Ogni volta che segni una dose o cambi una medicina, il server riceve gli orari aggiornati:
   così non ti avvisa per una dose che hai già preso.
*/

/* L'indirizzo del server dei promemoria (il tuo Worker su Cloudflare). Finché è vuoto, la scheda resta nascosta. */
const INDIRIZZO_SERVER = "https://timeclock.martina-dellacqua.workers.dev";

const CHIAVE_PROMEMORIA = "medicine-promemoria"; // nel localStorage: { id: "codice del telefono", attivi: true/false }
const GIORNI_CALENDARIO = 30;                    // per quanti giorni in avanti mandiamo gli orari
const CACHE_PROMEMORIA = "medicine-promemoria";  // dove salviamo i nomi per il service worker (gli stessi nomi di sw.js)
const FILE_NOMI = "promemoria-nomi.json";

let statoPromemoria = caricaDati(CHIAVE_PROMEMORIA, { id: null, attivi: false });

const sezionePromemoria = document.getElementById("sezione-promemoria");
const notaPromemoria = document.getElementById("nota-promemoria");
const pulsanteAttivaPromemoria = document.getElementById("attiva-promemoria");
const pulsanteDisattivaPromemoria = document.getElementById("disattiva-promemoria");

/* Registriamo il service worker (sw.js) appena si apre l'app. */
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("sw.js").catch(function () {
    // se non riesce (es. aperta come file dal computer), semplicemente niente promemoria
  });
}

/* Vero se questo browser sa ricevere notifiche "push". */
function notificheSupportate() {
  return "serviceWorker" in navigator && "PushManager" in window && "Notification" in window;
}

/* Vero su iPhone/iPad quando l'app è aperta in Safari e NON dalla schermata Home. */
function eIPhoneNonInstallato() {
  const apple = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const installata = navigator.standalone === true || window.matchMedia("(display-mode: standalone)").matches;
  return apple && !installata;
}

/* Scrive nella scheda la spiegazione giusta e mostra solo i pulsanti che servono. */
function mostraStatoPromemoria() {
  sezionePromemoria.hidden = INDIRIZZO_SERVER === "";
  let nota = t("promemoriaNota");
  let puoAttivare = true;
  if (eIPhoneNonInstallato()) {
    nota = t("promemoriaIphone");
    puoAttivare = false;
  } else if (!notificheSupportate()) {
    nota = t("promemoriaNonSupportati");
    puoAttivare = false;
  } else if (Notification.permission === "denied") {
    nota = t("promemoriaNegato");
  } else if (statoPromemoria.attivi) {
    nota = t("promemoriaAttiviNota");
  }
  notaPromemoria.textContent = nota;
  pulsanteAttivaPromemoria.hidden = !puoAttivare || statoPromemoria.attivi;
  pulsanteDisattivaPromemoria.hidden = !statoPromemoria.attivi;
}

/* Parla con il server: GET se non ci sono dati, POST se ci sono. Restituisce la risposta già letta. */
async function chiamaServer(percorso, dati) {
  const opzioni = dati
    ? { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(dati) }
    : { method: "GET" };
  const risposta = await fetch(INDIRIZZO_SERVER.replace(/\/$/, "") + percorso, opzioni);
  const contenuto = await risposta.json();
  if (!risposta.ok) {
    const errore = new Error(contenuto.errore || "errore " + risposta.status);
    errore.stato = risposta.status; // es. 429 = "aspetta un attimo"
    throw errore;
  }
  return contenuto;
}

/* La chiave del server arriva come testo "base64url": il telefono la vuole come byte. */
function daBase64url(testo) {
  const normale = testo.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((testo.length + 3) % 4);
  return Uint8Array.from(atob(normale), function (c) {
    return c.charCodeAt(0);
  });
}

/*
  Le dosi ancora da prendere da IERI ai prossimi 30 giorni, raggruppate per orario:
  - calendario: { "2026-12-13": ["08:00", "20:00"], ... }   ← va al server (solo orari)
  - nomi:       { "2026-12-13": { "08:00": ["Pillola"] } } ← resta nel telefono, per il service worker
  Ieri serve per le dosi di tarda sera: una dose delle 23:45 ha il secondo avviso alle 00:15.
*/
function calcolaPromemoria() {
  const calendario = {};
  const nomi = {};
  for (let i = -1; i < GIORNI_CALENDARIO; i++) {
    const data = spostaGiorni(dataDiOggi(), i);
    const registrate = storico[data] || {};
    const perOrario = {};
    for (const dose of dosiPreviste(data)) {
      if (codiceDose(dose.medicina, dose.orario) in registrate) {
        continue; // già presa: niente notifica
      }
      if (!perOrario[dose.orario]) {
        perOrario[dose.orario] = [];
      }
      perOrario[dose.orario].push(dose.medicina.nome);
    }
    calendario[data] = Object.keys(perOrario).sort();
    nomi[data] = perOrario;
  }
  return { calendario: calendario, nomi: nomi };
}

/*
  Salva la copia dei nomi dove il service worker la può leggere (la "Cache" del browser).
  Ci mettiamo anche indirizzo del server e codice del telefono: servono al service worker
  se il browser rinnova da solo l'iscrizione alle notifiche (vedi sw.js).
*/
async function salvaNomiPerNotifiche(nomi) {
  const cache = await caches.open(CACHE_PROMEMORIA);
  const contenuto = JSON.stringify({ lingua: lingua, giorni: nomi, server: INDIRIZZO_SERVER, id: statoPromemoria.id });
  await cache.put(FILE_NOMI, new Response(contenuto, { headers: { "Content-Type": "application/json" } }));
}

/* Toglie dal telefono le notifiche delle dosi che nel frattempo hai segnato. */
async function chiudiNotificheGiaPrese(registrazione, calendario) {
  const notifiche = await registrazione.getNotifications();
  for (const notifica of notifiche) {
    const info = notifica.data || {};
    const daPrendere = calendario[info.data]; // gli orari ancora da prendere in QUEL giorno
    if (info.orario && daPrendere && !daPrendere.includes(info.orario)) {
      notifica.close();
    }
  }
}

/* Manda al server indirizzo, fuso orario e orari aggiornati. Se qualcosa va storto, lancia un errore. */
async function inviaAlServer() {
  const registrazione = await navigator.serviceWorker.ready;
  const iscrizione = await registrazione.pushManager.getSubscription();
  if (!iscrizione) {
    // Il telefono ha tolto l'iscrizione (es. hai bloccato le notifiche): i promemoria sono spenti.
    statoPromemoria.attivi = false;
    salvaDati(CHIAVE_PROMEMORIA, statoPromemoria);
    mostraStatoPromemoria();
    return;
  }
  const dati = calcolaPromemoria();
  await salvaNomiPerNotifiche(dati.nomi);
  await chiudiNotificheGiaPrese(registrazione, dati.calendario);
  await chiamaServer("/sincronizza", {
    id: statoPromemoria.id,
    iscrizione: iscrizione.toJSON(),
    fuso: Intl.DateTimeFormat().resolvedOptions().timeZone, // es. "Europe/Rome"
    calendario: dati.calendario
  });
}

/*
  Chiamata dopo ogni salvataggio. Aspetta un secondo e mezzo prima di partire:
  se tocchi tre pillole di fila, il server riceve UN solo aggiornamento.
*/
let attesaSincronizza = null;
function sincronizzaPromemoria() {
  if (!statoPromemoria.attivi || INDIRIZZO_SERVER === "" || !notificheSupportate()) {
    return;
  }
  clearTimeout(attesaSincronizza);
  attesaSincronizza = setTimeout(function () {
    inviaAlServer().catch(function () {
      // Senza internet non importa: riproveremo al prossimo salvataggio o quando riapri l'app.
    });
  }, 1500);
}

/*
  Un codice a caso per riconoscere questo telefono sul server (non dice niente di te).
  Funziona come una password: è impossibile da indovinare e resta solo qui e sul server.
*/
function nuovoCodiceTelefono() {
  if (crypto.randomUUID) {
    return crypto.randomUUID();
  }
  // Riserva per browser vecchi: 16 byte casuali "da crittografia", scritti come 32 lettere/numeri.
  const byte = crypto.getRandomValues(new Uint8Array(16));
  return Array.from(byte, function (b) {
    return b.toString(16).padStart(2, "0");
  }).join("");
}

/* Se segni una dose senza internet, appena la connessione torna mandiamo gli orari aggiornati. */
window.addEventListener("online", sincronizzaPromemoria);

/* "Attiva i promemoria". */
async function attivaPromemoria() {
  // Il permesso va chiesto SUBITO dopo il tocco (l'iPhone lo pretende).
  const permesso = await Notification.requestPermission();
  if (permesso !== "granted") {
    mostraAvviso(t("promemoriaNegato"), false);
    mostraStatoPromemoria();
    return;
  }
  pulsanteAttivaPromemoria.disabled = true;
  try {
    const registrazione = await navigator.serviceWorker.register("sw.js");
    await navigator.serviceWorker.ready;
    const risposta = await chiamaServer("/chiave");
    // Se c'era già una vecchia iscrizione la togliamo, così ripartiamo puliti.
    const vecchia = await registrazione.pushManager.getSubscription();
    if (vecchia) {
      await vecchia.unsubscribe();
    }
    await registrazione.pushManager.subscribe({
      userVisibleOnly: true, // promettiamo che ogni messaggio mostrerà una notifica
      applicationServerKey: daBase64url(risposta.chiave)
    });
    if (!statoPromemoria.id) {
      statoPromemoria.id = nuovoCodiceTelefono();
    }
    statoPromemoria.attivi = true;
    salvaDati(CHIAVE_PROMEMORIA, statoPromemoria);
    await inviaAlServer();
    suonoSalva();
    mostraAvviso(t("promemoriaAttivati"), false);
  } catch (errore) {
    statoPromemoria.attivi = false;
    salvaDati(CHIAVE_PROMEMORIA, statoPromemoria);
    suonoErrore();
    mostraAvviso(t("promemoriaErrore"), false);
  }
  pulsanteAttivaPromemoria.disabled = false;
  mostraStatoPromemoria();
}

/* "Disattiva i promemoria": togliamo l'iscrizione dal telefono e diciamo al server di dimenticarci. */
async function disattivaPromemoria() {
  statoPromemoria.attivi = false;
  salvaDati(CHIAVE_PROMEMORIA, statoPromemoria);
  mostraStatoPromemoria();
  try {
    const registrazione = await navigator.serviceWorker.ready;
    const iscrizione = await registrazione.pushManager.getSubscription();
    if (iscrizione) {
      await iscrizione.unsubscribe();
    }
    await chiamaServer("/disattiva", { id: statoPromemoria.id });
  } catch (errore) {
    // Se il server non risponde, ci dimenticherà comunque da solo dopo un po'.
  }
  suonoTogli();
  mostraAvviso(t("promemoriaDisattivati"), false);
}

/*
  La PRIMA volta che apri l'app (con almeno una medicina) ti chiediamo noi se vuoi i promemoria.
  Lo chiediamo una volta sola: se rispondi "Non ora", puoi attivarli quando vuoi
  dalla scheda Promemoria nella pagina Medicine.
  Se l'app non ha ancora medicine, la domanda arriva subito dopo che ne aggiungi una.
*/
function forseChiediPromemoria() {
  if (statoPromemoria.chiesto || statoPromemoria.attivi || INDIRIZZO_SERVER === "" ||
      medicine.length === 0 || !notificheSupportate() || eIPhoneNonInstallato() ||
      Notification.permission === "denied") {
    return;
  }
  // Aspettiamo un attimo, così la pagina è già disegnata quando compare la domanda.
  setTimeout(function () {
    if (statoPromemoria.chiesto || rispondiFinestra !== null) {
      return; // già chiesto, oppure c'è già un'altra domanda aperta: riproveremo al prossimo salvataggio
    }
    statoPromemoria.chiesto = true;
    salvaDati(CHIAVE_PROMEMORIA, statoPromemoria);
    // alSi: il permesso viene chiesto proprio nel tocco su "Sì, avvisami" (l'iPhone lo pretende).
    apriFinestra({ testo: t("chiediPromemoria"), si: t("siPromemoria"), no: t("nonOra"), numero: false, alSi: attivaPromemoria });
  }, 800);
}

pulsanteAttivaPromemoria.addEventListener("click", attivaPromemoria);
pulsanteDisattivaPromemoria.addEventListener("click", disattivaPromemoria);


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
  // el.dataset.testo legge il valore di data-testo (es. "mieiBlister").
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

  // I nomi dei giorni sulle caselline ("Lun", "Mar"... / "Mon", "Tue"...).
  // previousElementSibling è l'elemento subito prima: la casella con il numero del giorno.
  for (const nomeGiorno of form.querySelectorAll(".nome-giorno-settimana")) {
    nomeGiorno.textContent = nomeGiornoSettimana(Number(nomeGiorno.previousElementSibling.value));
  }

  aggiornaCampiTipo(); // anche l'esempio del dosaggio dipende dalla lingua
  aggiornaTestiModulo();
  scriviFumetto();
  aggiornaPulsanteTema(); // la descrizione del pulsante luna/sole
  mostraStatoPromemoria(); // la spiegazione nella scheda Promemoria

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
  sincronizzaPromemoria(); // le notifiche parleranno la nuova lingua
}

pulsanteLinguaIt.addEventListener("click", function () {
  cambiaLingua("it");
});


/* ============================================================
   TEMA CHIARO / SCURO
   ============================================================
   Il tema è scritto come attributo su <html>: data-tema="scuro" (oppure niente = chiaro).
   Il CSS, quando lo vede, cambia i colori delle variabili. La scelta la ricordiamo nel browser.
   (Il tema iniziale lo sceglie già il piccolo script in cima a index.html, prima che la pagina compaia.)
*/
const CHIAVE_TEMA = "medicine-tema";
const pulsanteTema = document.getElementById("cambia-tema");
// Il colore della barra del telefono (quella con l'ora e la batteria) per ogni tema.
const COLORE_BARRA = { chiaro: "#FFFFFF", scuro: "#14111F" }; // gli sfondi di Playful Pop

function temaAttuale() {
  return document.documentElement.dataset.tema === "scuro" ? "scuro" : "chiaro";
}

/* Aggiorna la descrizione del pulsante e il colore della barra del telefono. */
function aggiornaPulsanteTema() {
  const scuro = temaAttuale() === "scuro";
  // Nel tema chiaro il pulsante porta allo scuro, e viceversa.
  pulsanteTema.setAttribute("aria-label", t(scuro ? "temaChiaro" : "temaScuro"));
  pulsanteTema.title = pulsanteTema.getAttribute("aria-label");
  document.querySelector('meta[name="theme-color"]').setAttribute("content", scuro ? COLORE_BARRA.scuro : COLORE_BARRA.chiaro);
}

pulsanteTema.addEventListener("click", function () {
  const nuovo = temaAttuale() === "scuro" ? "chiaro" : "scuro";
  if (nuovo === "scuro") {
    document.documentElement.dataset.tema = "scuro";
  } else {
    delete document.documentElement.dataset.tema; // niente attributo = tema chiaro
  }
  localStorage.setItem(CHIAVE_TEMA, nuovo);
  suonoTic();
  aggiornaPulsanteTema();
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

/*
  Una frase "speciale" che vince sulle altre: "fraseFesta" (hai preso tutto) o "fraseRitardo"
  (c'è una dose in ritardo). null = nessuna: si vede la frase normale (o "Toccami!").
*/
let fraseSpeciale = null;
/* L'umore attuale della mascotte: "normale", "felice" o "preoccupata". */
let umoreMascotte = null;

/* Scrive nel fumetto la frase attuale, nella lingua scelta. */
function scriviFumetto() {
  if (fraseSpeciale !== null) {
    fumetto.textContent = t(fraseSpeciale);
  } else if (indiceFrase === -1) {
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

/* Hai toccato la mascotte o il fumetto: una frase a caso (mai uguale a quella di prima), un saltello e un suono. */
function nuovaFrase() {
  const quanteFrasi = TESTI[lingua].frasi.length;
  let nuovo = indiceFrase;
  // Math.random() dà un numero a caso tra 0 e 1; moltiplicato e arrotondato in giù
  // diventa una posizione a caso nella lista. Ripetiamo finché non è diversa dalla precedente.
  while (nuovo === indiceFrase) {
    nuovo = Math.floor(Math.random() * quanteFrasi);
  }
  indiceFrase = nuovo;
  fraseSpeciale = null; // l'hai toccata: torna alle frasi divertenti
  scriviFumetto();
  ripartiAnimazione(mascotte, "salta");
  ripartiAnimazione(fumetto, "nuova-frase");
  suonoMascotte(fumetto.textContent); // la vocina "legge" la frase
}

// La stessa cosa succede toccando la mascotte oppure il fumetto con la scritta.
mascotte.addEventListener("click", nuovaFrase);
fumetto.addEventListener("click", nuovaFrase);

/*
  La mascotte reagisce a come va la giornata:
  - felice (sorriso e stelline) se oggi hai preso tutto;
  - preoccupata, cioè triste (sopracciglia tristi, bocca all'ingiù e lacrimuccia),
    se hai dimenticato una dose (è in ritardo);
  - normale negli altri casi.
  Quando l'umore CAMBIA, cambia anche la frase nel fumetto.
*/
function aggiornaMascotte() {
  let umore = "normale";
  if (giornataCompleta(dataDiOggi())) {
    umore = "felice";
  } else if (dosiInRitardoOggi().length > 0) {
    umore = "preoccupata";
  }
  mascotte.classList.toggle("felice", umore === "felice");
  mascotte.classList.toggle("preoccupata", umore === "preoccupata");

  if (umore !== umoreMascotte) {
    umoreMascotte = umore;
    if (umore === "felice") {
      fraseSpeciale = "fraseFesta";
    } else if (umore === "preoccupata") {
      fraseSpeciale = "fraseRitardo";
    } else {
      fraseSpeciale = null;
    }
    scriviFumetto();
  }
}

/*
  Se con l'ultima azione hai appena finito TUTTE le dosi di un giorno (prima no, adesso sì): festa!
  - eraCompleta: com'era quel giorno PRIMA dell'azione;
  - data: il giorno che hai appena sistemato (se non lo diciamo, è oggi).
  Vale anche per i giorni passati: se recuperi le dosi dimenticate di ieri, festa anche lì.
*/
function forseFesta(eraCompleta, data) {
  const giorno = data || dataDiOggi();
  if (!eraCompleta && giornataCompleta(giorno)) {
    festeggia(giorno);
  }
}

/* La festa: coriandoli, una musichetta e la mascotte che salta. */
function festeggia(giorno) {
  // Per un giorno passato la mascotte dice una frase sua ("Giornata recuperata!"),
  // perché "Tutto fatto per oggi" non sarebbe vero.
  if (giorno !== dataDiOggi()) {
    fraseSpeciale = "fraseFestaRecupero";
    scriviFumetto();
  }
  // Un attimo di pausa, così il suono dell'azione (pop, spunta...) finisce prima della musichetta.
  setTimeout(function () {
    suonoEvviva();
    ripartiAnimazione(mascotte, "salta");
    ripartiAnimazione(fumetto, "nuova-frase");
    lanciaCoriandoli();
  }, 350);
}

/*
  I coriandoli: tanti pezzettini colorati che cadono dall'alto e poi spariscono.
  Ognuno ha posizione, colore, ritardo e velocità a caso (Math.random) per sembrare naturale.
  Se nelle impostazioni del telefono hai chiesto "meno movimento", non li lanciamo.
*/
const contenitoreCoriandoli = document.getElementById("coriandoli");
const COLORI_CORIANDOLI = ["#9275BD", "#C4B5FD", "#F9A8D4", "#86EFAC", "#FDE047", "#FDBA74", "#93C5FD", "#FCA5A5"];

function lanciaCoriandoli() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return;
  }
  contenitoreCoriandoli.innerHTML = "";
  for (let i = 0; i < 40; i++) {
    const pezzo = document.createElement("span");
    pezzo.className = "coriandolo";
    pezzo.style.left = Math.random() * 100 + "%";
    pezzo.style.background = COLORI_CORIANDOLI[i % COLORI_CORIANDOLI.length];
    pezzo.style.animationDelay = Math.random() * 0.4 + "s";
    pezzo.style.animationDuration = 1.6 + Math.random() * 1.2 + "s";
    // --giro: di quanti gradi ruota cadendo; --deriva: quanto si sposta di lato (usati dal CSS).
    pezzo.style.setProperty("--giro", Math.round(Math.random() * 720 - 360) + "deg");
    pezzo.style.setProperty("--deriva", Math.round(Math.random() * 120 - 60) + "px");
    if (i % 3 === 0) {
      pezzo.classList.add("tondo"); // qualche coriandolo tondo, gli altri rettangolini
    }
    contenitoreCoriandoli.appendChild(pezzo);
  }
  // Dopo 3,5 secondi li togliamo tutti.
  setTimeout(function () {
    contenitoreCoriandoli.innerHTML = "";
  }, 3500);
}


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

/*
  Hai preso tutto per oggi: una piccola fanfara "ta-da-da-DAAN!".
  Due strati: le note principali (triangolo, morbide) e un "brillio" acuto sopra (sinusoide, piano).
*/
function suonoEvviva() {
  const audio = prendiAudio();
  if (!audio) return;
  // ritardo, frequenza, durata: quattro note veloci e l'ultima lunga.
  const note = [[0, 523, 0.12], [0.11, 659, 0.12], [0.22, 784, 0.12], [0.36, 1047, 0.45]];
  for (const n of note) {
    nota(audio, "triangle", n[1], n[1], n[0], n[2], 0.17);
  }
  // Il brillio: tre notine acute alla fine, che salgono.
  nota(audio, "sine", 2093, 2093, 0.42, 0.12, 0.05);
  nota(audio, "sine", 2637, 2637, 0.5, 0.12, 0.05);
  nota(audio, "sine", 3136, 3136, 0.58, 0.2, 0.05);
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

/*
  Un breve "soffio" (rumore filtrato), come l'aria o il liquido che esce dalla siringa.
  Il rumore è una serie di numeri a caso: suonati di fila fanno "shhh".
  Il filtro "passa-banda" ne tiene solo una fascia, così diventa un "psst" morbido.
*/
function soffio(audio, ritardo, durata, frequenza, volume) {
  const campioni = Math.floor(audio.sampleRate * durata); // quanti "puntini" di suono servono
  const buffer = audio.createBuffer(1, campioni, audio.sampleRate);
  const dati = buffer.getChannelData(0);
  for (let i = 0; i < campioni; i++) {
    dati[i] = Math.random() * 2 - 1; // un numero a caso tra -1 e 1
  }
  const sorgente = audio.createBufferSource();
  sorgente.buffer = buffer;
  const filtro = audio.createBiquadFilter();
  filtro.type = "bandpass";
  filtro.frequency.value = frequenza;
  filtro.Q.value = 0.8;
  const regolaVolume = audio.createGain();
  const partenza = audio.currentTime + ritardo;
  regolaVolume.gain.setValueAtTime(0.0001, partenza);
  regolaVolume.gain.exponentialRampToValueAtTime(volume, partenza + 0.03);
  regolaVolume.gain.exponentialRampToValueAtTime(0.0001, partenza + durata);
  sorgente.connect(filtro);
  filtro.connect(regolaVolume);
  regolaVolume.connect(audio.destination);
  sorgente.start(partenza);
  sorgente.stop(partenza + durata + 0.02);
}

/* La siringa: "clic" dello stantuffo, un "psst" morbido e un "ding" piccolino alla fine. */
function suonoSiringa() {
  const audio = prendiAudio();
  if (!audio) return;
  nota(audio, "sine", 900, 650, 0, 0.04, 0.12);
  soffio(audio, 0.04, 0.25, 2200, 0.2);
  nota(audio, "sine", 1320, 1320, 0.3, 0.12, 0.1);
}

/* Le gocce: un "plip" che sale, ripetuto (al massimo 3 volte). */
function suonoGocce(quante) {
  const audio = prendiAudio();
  if (!audio) return;
  const volte = Math.max(1, Math.min(3, quante || 1));
  for (let i = 0; i < volte; i++) {
    const x = 0.92 + Math.random() * 0.16; // ogni goccia un po' diversa
    nota(audio, "sine", 520 * x, 1500 * x, i * 0.13, 0.07, 0.25);
  }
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
