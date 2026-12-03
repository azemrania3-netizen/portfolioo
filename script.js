/* ===== 1. Interaction n° 9 : compteurs animés (page d'accueil) ===== */
const compteurs = document.querySelectorAll('.compteur');

// Fait monter un nombre de 0 jusqu'à sa valeur (attribut data-cible)
function animerCompteur(element) {
  const cible = Number(element.dataset.cible);
  const duree = 2000;                 // durée en millisecondes
  const debut = performance.now();

  function etape(maintenant) {
    const progression = Math.min((maintenant - debut) / duree, 1); // de 0 à 1
    element.textContent = Math.floor(progression * cible);
    if (progression < 1) requestAnimationFrame(etape);
  }
  requestAnimationFrame(etape);
}

// Les autres pages n'ont pas de compteurs : on vérifie d'abord
if (compteurs.length > 0) {
  // L'animation démarre quand le compteur devient visible à l'écran
  const observateur = new IntersectionObserver((entrees, obs) => {
    entrees.forEach(entree => {
      if (entree.isIntersecting) {
        animerCompteur(entree.target);
        obs.unobserve(entree.target);   // une seule fois
      }
    });
  }, { threshold: 0.5 });
  compteurs.forEach(c => observateur.observe(c));
}

/* ===== 2. Validation du formulaire de contact ===== */
const form = document.querySelector('#form-contact');

if (form) {
  // Écrit un message d'erreur sous le champ (texte vide = pas d'erreur)
  function erreur(champ, texte) {
    champ.parentElement.querySelector('.erreur').textContent = texte;
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();                 // empêche le rechargement de la page
    let valide = true;

    // Tous les champs sont obligatoires
    form.querySelectorAll('input, select, textarea').forEach(champ => {
      if (champ.value.trim() === '') {
        erreur(champ, 'Ce champ est obligatoire.');
        valide = false;
      } else {
        erreur(champ, '');
      }
    });

    // Format de l'email
    const email = document.querySelector('#email');
    if (email.value.trim() !== '' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
      erreur(email, "Le format de l'email n'est pas valide.");
      valide = false;
    }

    // Message : au moins 20 caractères
    const message = document.querySelector('#message');
    if (message.value.trim() !== '' && message.value.trim().length < 20) {
      erreur(message, 'Le message doit contenir au moins 20 caractères.');
      valide = false;
    }

    // Tout est correct : confirmation, puis le formulaire est vidé
    const confirmation = document.querySelector('#confirmation');
    if (valide) {
      confirmation.textContent = 'Merci ! Votre message a bien été envoyé.';
      form.reset();
    } else {
      confirmation.textContent = '';
    }
  });
}
