/* ============================================================
   Sito Chiusi — script.js
   Contiene tre funzionalità principali:
     1. Toggle del tema (chiaro / scuro)
     2. Validazione del form di contatto
     3. Generazione dinamica di una curiosità casuale
   ============================================================ */

// Aspettiamo che il DOM sia caricato prima di eseguire qualsiasi cosa,
// così evitiamo errori se lo script viene letto prima degli elementi.
document.addEventListener('DOMContentLoaded', function() {

    // ----------------------------------------
    // 1) TOGGLE TEMA CHIARO / SCURO
    // ----------------------------------------
    const themeToggle = document.getElementById('theme-toggle');

    if (themeToggle) {
        themeToggle.addEventListener('click', function() {
            // Aggiungiamo / togliamo la classe "dark-mode" sul body.
            // Il CSS usa questa classe per cambiare le variabili dei colori.
            document.body.classList.toggle('dark-mode');
        });
    }


    // ----------------------------------------
    // 2) GENERATORE DI CURIOSITÀ (homepage)
    // ----------------------------------------

    // Array di curiosità sulla città di Chiusi.
    const curiosita = [
        "Chiusi era una delle dodici città-stato della Dodecapoli etrusca, la confederazione che dominava l'Etruria tra il VII e il V secolo a.C.",
        "Il re etrusco Lars Porsenna, alla fine del VI secolo a.C., assediò Roma e — secondo molti storici — la conquistò davvero, anche se la storiografia romana ufficiale ha sempre negato il fatto.",
        "Sotto le case del centro storico si snodano oltre 140 metri di cunicoli sotterranei scavati dagli Etruschi: erano un sistema di approvvigionamento idrico, non un labirinto sepolcrale.",
        "Nel territorio chiusino sono state ritrovate circa 3.000 iscrizioni etrusche: più di quante ne abbiano restituito Roma e Atene messe insieme nello stesso periodo.",
        "La Cattedrale di San Secondiano è una delle chiese più antiche della Toscana: fu costruita nel VI secolo dal vescovo Florentinus.",
        "Le diciotto colonne romane del Duomo sono tutte diverse fra loro, perché provengono da edifici antichi smontati e reimpiegati.",
        "Gli Etruschi chiamavano il lago di Chiusi \"Chiaro di luna\" perché, secondo la tradizione, vi si specchiava la dea del cielo Tiu.",
        "Santa Mustiola, patrona di Chiusi, secondo la leggenda attraversò il lago usando il proprio mantello come zattera per sfuggire ai persecutori romani.",
        "Le torri di confine \"Beccati Questo\" e \"Beccati Quello\" segnano il punto più stretto della Valdichiana, dove si fronteggiavano per secoli le truppe toscane e quelle umbre.",
        "Chiusi è citata da Dante nel Canto XVI del Paradiso come esempio di città illustre caduta in decadenza.",
        "L'antico nome etrusco di Chiusi era \"Clevsin\", diventato poi il latino \"Clusium\" e infine l'italiano \"Chiusi\".",
        "Sotto il campanile della cattedrale si trova una grande cisterna etrusco-romana del I secolo a.C., scoperta solo nel 1927.",
        "La Tomba della Scimmia, datata all'inizio del V secolo a.C., prende il nome da una piccola scimmietta dipinta che assiste ai giochi funebri.",
        "Chiusi ha tre musei diversi e con un solo biglietto unico si possono visitare tutti.",
        "Nonostante sia in Toscana, Chiusi è a soli 4 km dal confine umbro: dal lago si vede già la provincia di Perugia."
    ];

    const curiositaBtn = document.getElementById('curiosita-btn');
    const curiositaOutput = document.getElementById('curiosita-output');

    // Per evitare di estrarre la stessa curiosità due volte di seguito,
    // teniamo traccia dell'ultimo indice mostrato.
    let ultimoIndice = -1;

    if (curiositaBtn && curiositaOutput) {
        curiositaBtn.addEventListener('click', function() {

            // Estrazione casuale di un indice diverso da quello precedente.
            let indice;
            do {
                indice = Math.floor(Math.random() * curiosita.length);
            } while (indice === ultimoIndice && curiosita.length > 1);

            ultimoIndice = indice;

            // Piccolo effetto di fade per rendere il cambio meno brusco.
            curiositaOutput.classList.add('fade');

            setTimeout(function() {
                // Modifichiamo il contenuto del div tramite il DOM.
                curiositaOutput.textContent = curiosita[indice];
                curiositaOutput.classList.remove('fade');
            }, 200);
        });
    }


    // ----------------------------------------
    // 3) VALIDAZIONE DEL FORM DI CONTATTO
    // ----------------------------------------
    const form = document.getElementById('contact-form');

    if (form) {
        form.addEventListener('submit', function(event) {
            // Blocchiamo subito l'invio: lo riabiliteremo solo se tutto è ok.
            event.preventDefault();

            // Recuperiamo i campi del form.
            const nome = document.getElementById('nome');
            const email = document.getElementById('email');
            const messaggio = document.getElementById('messaggio');

            // Recuperiamo i div in cui mostrare gli errori.
            const errorNome = document.getElementById('error-nome');
            const errorEmail = document.getElementById('error-email');
            const errorMessaggio = document.getElementById('error-messaggio');
            const formSuccess = document.getElementById('form-success');

            // Resettiamo eventuali errori da invii precedenti.
            errorNome.textContent = '';
            errorEmail.textContent = '';
            errorMessaggio.textContent = '';
            nome.classList.remove('error');
            email.classList.remove('error');
            messaggio.classList.remove('error');
            formSuccess.hidden = true;

            // Flag per capire se ci sono errori.
            let isValid = true;

            // Controllo NOME: non deve essere vuoto.
            if (nome.value.trim() === '') {
                errorNome.textContent = 'Il campo nome non può essere vuoto.';
                nome.classList.add('error');
                isValid = false;
            } else if (nome.value.trim().length < 2) {
                errorNome.textContent = 'Il nome deve contenere almeno 2 caratteri.';
                nome.classList.add('error');
                isValid = false;
            }

            // Controllo EMAIL: non vuota e deve contenere "@".
            const valoreEmail = email.value.trim();
            if (valoreEmail === '') {
                errorEmail.textContent = 'Il campo email non può essere vuoto.';
                email.classList.add('error');
                isValid = false;
            } else if (valoreEmail.indexOf('@') === -1) {
                errorEmail.textContent = 'L\'email deve contenere il carattere @.';
                email.classList.add('error');
                isValid = false;
            }

            // Controllo MESSAGGIO: non vuoto.
            if (messaggio.value.trim() === '') {
                errorMessaggio.textContent = 'Devi scrivere un messaggio prima di inviare.';
                messaggio.classList.add('error');
                isValid = false;
            }

            // Se tutti i controlli sono passati, mostriamo il messaggio di successo.
            if (isValid) {
                formSuccess.hidden = false;
                form.reset();

                // Scroll fluido verso il messaggio di conferma.
                formSuccess.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        });
    }

});
