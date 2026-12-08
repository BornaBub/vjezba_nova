// Provjera pojedinog polja i prikaz poruke uz njega.
export function provjeriPolje(polje, oprema, prikazi) {
    polje.setCustomValidity('');
    if (polje.id === 'naziv') {
        const naziv = polje.value.trim();
        if (naziv.length < 3) {
            polje.setCustomValidity('Unesi najmanje 3 znaka.');
        } else if (oprema.some(o => o.naziv.toLowerCase() === naziv.toLowerCase())) {
            polje.setCustomValidity('Oprema s tim nazivom već postoji.');
        }
    }
    const ispravno = polje.checkValidity();
    const greska = document.getElementById(polje.id + '-greska');
    let poruka = polje.validationMessage;
    if (!ispravno && polje.id === 'kategorija') poruka = 'Odaberi kategoriju.';
    if (!ispravno && polje.id === 'cijena') poruka = 'Unesi cijenu od 0,01 do 10000 € (najviše dvije decimale).';
    if (prikazi && !ispravno) {
        greska.textContent = poruka;
        polje.classList.add('neispravno');
    } else {
        greska.textContent = '';
        polje.classList.remove('neispravno');
    }
    polje.setAttribute('aria-invalid', String(prikazi && !ispravno));
    return ispravno;
}
