// Script de base pour le portfolio

// Message de bienvenue personnalisé
window.addEventListener('DOMContentLoaded', function() {
    alert('Salut, bienvenue à toi dans le portfolio de Mr Mondia Kellian !');

    // Message personnalisé selon l'heure
    const heure = new Date().getHours();
    let message = '';
    if (heure >= 5 && heure < 12) {
        message = 'Bonjour et bonne matinée !';
    } else if (heure >= 12 && heure < 18) {
        message = 'Bon après-midi !';
    } else if (heure >= 18 && heure < 22) {
        message = 'Bonsoir !';
    } else {
        message = 'Bonne nuit !';
    }
    // Création et ajout du message sur la page
    const divMsg = document.createElement('div');
    divMsg.textContent = message;
    divMsg.style.textAlign = 'center';
    divMsg.style.margin = '20px';
    divMsg.style.fontWeight = 'bold';
    document.body.prepend(divMsg);
});

document.querySelector('form').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Merci pour votre message !');
    this.reset();
});