import { oprema } from './podaci.js';
import { provjeriPolje } from './validacija.js';

const obrazac = document.getElementById('obrazac');
const naziv = document.getElementById('naziv');
const kategorija = document.getElementById('kategorija');
const cijena = document.getElementById('cijena');
const polja = [naziv, kategorija, cijena];
const popis = document.getElementById('popis');
let sljedeciId = 6;
let pokusajSlanja = false;
const stanje = { pretraga: '', kategorija: '', sortiranje: 'naziv' };

// Kombiniranje pretrage, kategorije i sortiranja.
function iscrtaj() {
    const prikaz = [];
    for (const zapis of oprema) {
        const odgovaraNaziv = zapis.naziv.toLowerCase().includes(stanje.pretraga);
        const odgovaraKategorija = stanje.kategorija === '' || zapis.kategorija === stanje.kategorija;
        if (odgovaraNaziv && odgovaraKategorija) {
            prikaz.push(zapis);
        }
    }
    if (stanje.sortiranje === 'cijena') {
        prikaz.sort((a, b) => a.cijena - b.cijena);
    } else if (stanje.sortiranje === 'cijenaDesc') {
        prikaz.sort((a, b) => b.cijena - a.cijena);
    } else {
        prikaz.sort((a, b) => a.naziv.localeCompare(b.naziv, 'hr'));
    }
    popis.replaceChildren();
    for (const o of prikaz) {
        const stavka = document.createElement('article');
        stavka.classList.add('stavka', o.kupljeno ? 'kupljeno' : 'nekupljeno');
        const opis = document.createElement('div');
        const naslov = document.createElement('h3');
        naslov.textContent = o.naziv;
        const detalji = document.createElement('p');
        detalji.textContent = `${o.kategorija} · ${o.cijena.toFixed(2)} € · ${o.kupljeno ? 'Kupljeno' : 'Nije kupljeno'}`;
        opis.append(naslov, detalji);
        const gumbi = document.createElement('div');
        gumbi.classList.add('gumbi');
        const oznaci = document.createElement('button');
        oznaci.type = 'button';
        oznaci.dataset.id = o.id;
        oznaci.dataset.akcija = 'stanje';
        oznaci.textContent = o.kupljeno ? 'Poništi' : 'Označi kupljeno';

        const obrisi = document.createElement('button');
        obrisi.type = 'button';
        obrisi.dataset.id = o.id;
        obrisi.dataset.akcija = 'brisi';
        obrisi.textContent = 'Obriši';
        gumbi.append(oznaci, obrisi);
        stavka.append(opis, gumbi);
        popis.append(stavka);
    }
    document.getElementById('brojac').textContent = `Prikazano ${prikaz.length} od ${oprema.length}`;
    document.getElementById('prazno').hidden = prikaz.length !== 0;
}

obrazac.addEventListener('submit', e => {
    e.preventDefault();
    pokusajSlanja = true;
    let ispravno = true;
    for (const polje of polja) {
        if (!provjeriPolje(polje, oprema, true)) {
            ispravno = false;
        }
    }
    if (!ispravno) return;
    oprema.push({ id: sljedeciId++, naziv: naziv.value.trim(), kategorija: kategorija.value, cijena: Number(cijena.value), kupljeno: false });
    obrazac.reset();
    pokusajSlanja = false;
    for (const polje of polja) {
        provjeriPolje(polje, oprema, false);
    }
    naziv.focus();
    iscrtaj();
});
for (const polje of polja) {
    polje.addEventListener('input', () => provjeriPolje(polje, oprema, pokusajSlanja));
    polje.addEventListener('change', () => provjeriPolje(polje, oprema, pokusajSlanja));
}
// Jedan delegirani slušatelj za sve gumbe u popisu.
popis.addEventListener('click', e => {
    const gumb = e.target.closest('button[data-akcija][data-id]');
    if (!gumb || !popis.contains(gumb)) return;
    const indeks = oprema.findIndex(o => o.id === Number(gumb.dataset.id));
    if (indeks === -1) return;
    if (gumb.dataset.akcija === 'stanje') oprema[indeks].kupljeno = !oprema[indeks].kupljeno;
    if (gumb.dataset.akcija === 'brisi') oprema.splice(indeks, 1);
    provjeriPolje(naziv, oprema, pokusajSlanja);
    iscrtaj();
});
document.getElementById('pretraga').addEventListener('input', e => {
    stanje.pretraga = e.target.value.trim().toLowerCase(); iscrtaj();
});
document.getElementById('filter').addEventListener('change', e => {
    stanje.kategorija = e.target.value; iscrtaj();
});
document.getElementById('sortiranje').addEventListener('change', e => {
    stanje.sortiranje = e.target.value; iscrtaj();
});
iscrtaj();
