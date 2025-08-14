
var nodoNumeroDomanda;
var nodoTestoDomanda;
var nodoRisposta0, nodoTestoRisposta0;
var nodoRisposta1, nodoTestoRisposta1;
var nodoRisposta2, nodoTestoRisposta2;
var nodoRisposta3, nodoTestoRisposta3;
var nodoRisposta4, nodoTestoRisposta4;
var nodoAvanti, nodoRisultato, nodoInizia;

var numeroDomande;
var numeroDomandaCorrente;
var punteggi;

var tipiPelle = [
    "Pelle normale",
    "Pelle secca",
    "Pelle grassa",
    "Pelle mista",
    "Pelle sensibile"
];

var quiz = [
{
    domanda: "Come appare la tua pelle al mattino?",
    risposte: [
        {testo: "Equilibrata, né oleosa né secca", tipo: 0},
        {testo: "Tesa e disidratata", tipo: 1},
        {testo: "Oleosa", tipo: 2},
        {testo: "Oleosa nella zona T, secca altrove", tipo: 3},
        {testo: "Tende ad arrossarsi", tipo: 4}
    ]
},
{
    domanda: "Come reagisce la tua pelle ai cambiamenti di clima?",
    risposte: [
        {testo: "Si adatta bene", tipo: 0},
        {testo: "Si screpola facilmente", tipo: 1},
        {testo: "Diventa più lucida", tipo: 2},
        {testo: "Cambia a seconda delle zone", tipo: 3},
        {testo: "Diventa irritata", tipo: 4}
    ]
},
{
    domanda: "Dopo la detersione, come ti senti?",
    risposte: [
        {testo: "Pulita e fresca", tipo: 0},
        {testo: "Molto tesa", tipo: 1},
        {testo: "Oleosa in fretta", tipo: 2},
        {testo: "Tesa in alcune zone, oleosa in altre", tipo: 3},
        {testo: "Arrossata o con bruciore", tipo: 4}
    ]
},
{
    domanda: "Quanto spesso la tua pelle diventa lucida?",
    risposte: [
        {testo: "Raramente", tipo: 0},
        {testo: "Mai", tipo: 1},
        {testo: "Molto spesso", tipo: 2},
        {testo: "Solo nella zona T", tipo: 3},
        {testo: "Dipende dalla stagione", tipo: 4}
    ]
},
{
    domanda: "Soffri di rossori o irritazioni?",
    risposte: [
        {testo: "Raramente", tipo: 0},
        {testo: "Spesso in inverno", tipo: 1},
        {testo: "Quasi mai", tipo: 2},
        {testo: "A volte, in zone specifiche", tipo: 3},
        {testo: "Molto frequentemente", tipo: 4}
    ]
},
{
    domanda: "Come reagisce la tua pelle ai cosmetici nuovi?",
    risposte: [
        {testo: "Bene, senza reazioni", tipo: 0},
        {testo: "Si secca o tira", tipo: 1},
        {testo: "Nessun problema", tipo: 2},
        {testo: "Alcune zone reagiscono", tipo: 3},
        {testo: "Si arrossa facilmente", tipo: 4}
    ]
},
{
    domanda: "Come sono i tuoi pori?",
    risposte: [
        {testo: "Normali", tipo: 0},
        {testo: "Molto piccoli", tipo: 1},
        {testo: "Visibili e dilatati", tipo: 2},
        {testo: "Visibili nella zona T", tipo: 3},
        {testo: "Normali ma pelle sensibile", tipo: 4}
    ]
},
{
    domanda: "Come descriveresti la texture della tua pelle?",
    risposte: [
        {testo: "Uniforme e liscia", tipo: 0},
        {testo: "Ruvida e disidratata", tipo: 1},
        {testo: "Oleosa e spessa", tipo: 2},
        {testo: "Mista: liscia in alcune aree, secca o oleosa in altre", tipo: 3},
        {testo: "Sottile e delicata", tipo: 4}
    ]
}
];

function gestoreLoad() {
    nodoNumeroDomanda = document.getElementById("numeroDomanda");
    nodoTestoDomanda = document.getElementById("testoDomanda");

    nodoRisposta0 = document.getElementById("risposta0");
    nodoTestoRisposta0 = document.getElementById("testoRisposta0");
    nodoRisposta1 = document.getElementById("risposta1");
    nodoTestoRisposta1 = document.getElementById("testoRisposta1");
    nodoRisposta2 = document.getElementById("risposta2");
    nodoTestoRisposta2 = document.getElementById("testoRisposta2");
    nodoRisposta3 = document.getElementById("risposta3");
    nodoTestoRisposta3 = document.getElementById("testoRisposta3");
    nodoRisposta4 = document.getElementById("risposta4");
    nodoTestoRisposta4 = document.getElementById("testoRisposta4");

    nodoAvanti = document.getElementById("avanti");
    nodoRisultato = document.getElementById("risultato");
    nodoInizia = document.getElementById("inizia");

    nodoAvanti.onclick = gestoreClickAvanti;
    nodoInizia.onclick = nuovoQuiz;

    numeroDomande = quiz.length;
    nuovoQuiz();
}
window.onload = gestoreLoad;

function nuovoQuiz() {
    numeroDomandaCorrente = 0;
    punteggi = [0, 0, 0, 0, 0];
    aggiornaDomanda(numeroDomandaCorrente);
    scriviMessaggio(nodoRisultato, "");
}

function aggiornaDomanda(i) {
    scriviMessaggio(nodoNumeroDomanda, "Domanda " + (i+1) + " di " + numeroDomande);
    var parte = quiz[i];
    scriviMessaggio(nodoTestoDomanda, parte.domanda);

    scriviMessaggio(nodoTestoRisposta0, parte.risposte[0].testo);
    scriviMessaggio(nodoTestoRisposta1, parte.risposte[1].testo);
    scriviMessaggio(nodoTestoRisposta2, parte.risposte[2].testo);
    scriviMessaggio(nodoTestoRisposta3, parte.risposte[3].testo);
    scriviMessaggio(nodoTestoRisposta4, parte.risposte[4].testo);

    nodoRisposta0.checked = false;
    nodoRisposta1.checked = false;
    nodoRisposta2.checked = false;
    nodoRisposta3.checked = false;
    nodoRisposta4.checked = false;
}

function scriviMessaggio(nodo, messaggio) {
    var nodoTesto = document.createTextNode(messaggio);
    if (nodo.childNodes.length === 0) {
        nodo.appendChild(nodoTesto);
    } else {
        nodo.replaceChild(nodoTesto, nodo.firstChild);
    }
}

function gestoreClickAvanti() {
    var scelta = -1;
    if (nodoRisposta0.checked) scelta = 0;
    if (nodoRisposta1.checked) scelta = 1;
    if (nodoRisposta2.checked) scelta = 2;
    if (nodoRisposta3.checked) scelta = 3;
    if (nodoRisposta4.checked) scelta = 4;
    if (scelta === -1) return;

    punteggi[quiz[numeroDomandaCorrente].risposte[scelta].tipo]++;

    numeroDomandaCorrente++;
    if (numeroDomandaCorrente < numeroDomande) {
        aggiornaDomanda(numeroDomandaCorrente);
    } else {
        mostraRisultato();
    }
}

function mostraRisultato() {
    var maxPunteggio = Math.max(...punteggi);
    var indice = punteggi.indexOf(maxPunteggio);
    scriviMessaggio(nodoRisultato, "Il tuo tipo di pelle è: " + tipiPelle[indice]);
}