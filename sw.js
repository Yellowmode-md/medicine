/* ============================================================
   IL SERVICE WORKER (l'aiutante che resta sveglio nel telefono)
   ============================================================
   Un service worker è un piccolo programma che il browser tiene attivo
   anche quando l'app è chiusa. Qui fa una sola cosa: quando arriva un
   messaggio dal server dei promemoria, mostra la notifica.

   Il server manda solo l'orario (es. "08:00"). I NOMI delle medicine li
   prende da una piccola copia che l'app salva nel telefono (nella "Cache"),
   perché il service worker non può leggere il localStorage.
*/

const CACHE_PROMEMORIA = "medicine-promemoria";
const FILE_NOMI = "promemoria-nomi.json";

/* Appena installato, il service worker si attiva subito (senza aspettare). */
self.addEventListener("install", function () {
  self.skipWaiting();
});
self.addEventListener("activate", function (evento) {
  evento.waitUntil(self.clients.claim());
});

/* I testi della notifica, in italiano e in inglese. */
const TESTI = {
  it: {
    titolo: "È ora delle medicine",
    richiamo: "Non hai ancora segnato le medicine",
    provaTitolo: "I promemoria funzionano!",
    provaTesto: "Ti avviserò così all'ora delle medicine.",
    generico: "Apri l'app per vedere cosa prendere."
  },
  en: {
    titolo: "Time for your medicines",
    richiamo: "You haven't checked off your medicines yet",
    provaTitolo: "Reminders are working!",
    provaTesto: "This is how I'll remind you when it's time.",
    generico: "Open the app to see what to take."
  }
};

/* Legge la copia dei nomi salvata dall'app: { lingua: "it", giorni: { "2026-12-13": { "08:00": ["Pillola"] } } } */
async function leggiNomi() {
  try {
    const cache = await caches.open(CACHE_PROMEMORIA);
    const risposta = await cache.match(FILE_NOMI);
    return risposta ? await risposta.json() : {};
  } catch (errore) {
    return {};
  }
}

/* ---------- È arrivato un messaggio dal server ---------- */
self.addEventListener("push", function (evento) {
  evento.waitUntil(mostraNotifica(evento));
});

async function mostraNotifica(evento) {
  let messaggio = {};
  try {
    messaggio = evento.data ? evento.data.json() : {};
  } catch (errore) {
    messaggio = {};
  }
  const copia = await leggiNomi();
  const testi = TESTI[copia.lingua] || TESTI.it;
  const opzioni = {
    icon: "icona-192.png",
    badge: "icona-192.png",
    lang: copia.lingua || "it"
  };

  // La notifica di prova (dal pulsante "Prova").
  if (messaggio.prova) {
    return self.registration.showNotification(testi.provaTitolo, Object.assign(opzioni, {
      body: testi.provaTesto,
      tag: "prova"
    }));
  }

  // Quali medicine vanno prese a quell'ora, in quel giorno.
  const giorno = (copia.giorni && copia.giorni[messaggio.data]) || {};
  const nomi = giorno[messaggio.orario] || [];
  const elenco = nomi.length > 0 ? nomi.join(", ") : testi.generico;
  return self.registration.showNotification(messaggio.richiamo ? testi.richiamo : testi.titolo, Object.assign(opzioni, {
    body: (messaggio.orario ? messaggio.orario + " · " : "") + elenco,
    // Il "tag" fa sì che il secondo avviso SOSTITUISCA il primo, invece di aggiungersi.
    tag: "dose-" + messaggio.data + "-" + messaggio.orario,
    renotify: true,
    data: { data: messaggio.data, orario: messaggio.orario } // serve all'app per chiuderla quando segni la dose
  }));
}

/*
  ---------- Il browser ha rinnovato da solo l'iscrizione alle notifiche ----------
  Ogni tanto il browser cambia l'"indirizzo per le notifiche". Se non lo dicessimo al server,
  le notifiche smetterebbero di arrivare. Qui ci iscriviamo di nuovo e mandiamo il nuovo
  indirizzo al server, con gli orari presi dalla copia salvata dall'app.
*/
self.addEventListener("pushsubscriptionchange", function (evento) {
  evento.waitUntil(rinnovaIscrizione(evento));
});

async function rinnovaIscrizione(evento) {
  const copia = await leggiNomi();
  if (!copia.server || !copia.id) {
    return; // promemoria mai attivati: niente da fare
  }
  const server = copia.server.replace(/\/$/, "");
  let nuova = evento.newSubscription;
  if (!nuova) {
    const risposta = await fetch(server + "/chiave");
    const dati = await risposta.json();
    nuova = await self.registration.pushManager.subscribe({
      userVisibleOnly: true,
      applicationServerKey: daBase64url(dati.chiave)
    });
  }
  // Gli orari ancora da prendere, ricavati dalla copia dei nomi: { "2026-12-13": ["08:00"] }
  const calendario = {};
  for (const data in copia.giorni || {}) {
    calendario[data] = Object.keys(copia.giorni[data]).sort();
  }
  await fetch(server + "/sincronizza", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      id: copia.id,
      iscrizione: nuova.toJSON(),
      fuso: Intl.DateTimeFormat().resolvedOptions().timeZone,
      calendario: calendario
    })
  });
}

/* La chiave del server arriva come testo "base64url": il browser la vuole come byte. */
function daBase64url(testo) {
  const normale = testo.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((testo.length + 3) % 4);
  return Uint8Array.from(atob(normale), function (c) {
    return c.charCodeAt(0);
  });
}

/* ---------- Hai toccato la notifica: apriamo l'app ---------- */
self.addEventListener("notificationclick", function (evento) {
  evento.notification.close();
  evento.waitUntil((async function () {
    // Se l'app è già aperta, la portiamo davanti; altrimenti la apriamo.
    const finestre = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    for (const finestra of finestre) {
      if ("focus" in finestra) {
        return finestra.focus();
      }
    }
    return self.clients.openWindow("./");
  })());
});
