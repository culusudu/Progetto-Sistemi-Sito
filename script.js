function mostraAlert() {
    alert("Benvenuto in Chivasso Digital Solutions! Esplora le nostre pagine.");
}

if (form) {
    const form = document.getElementById('contactForm');
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        const nome = document.getElementById('nome').value;
        const email = document.getElementById('email').value;
        
        if (nome && email) {
            alert(`Grazie ${nome}! Ti risponderemo a breve all'indirizzo ${email}.`);
            form.reset();
        }
    });
}