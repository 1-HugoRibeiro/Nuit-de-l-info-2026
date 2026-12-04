const perso = document.getElementById('perso');
let score = 0;
let coffre = null;
let matrice = null;
let coffreOuvert = false;
let porte = [];

document.addEventListener('DOMContentLoaded', () => {
    const btn = document.getElementById('menuBtn');
    const menu = document.getElementById('navMenu');
    const overlay = document.getElementById('navOverlay');
    function close() { btn.classList.remove('active'); menu.classList.remove('active'); overlay.classList.remove('active'); }
    btn.addEventListener('click', () => { btn.classList.toggle('active'); menu.classList.toggle('active'); overlay.classList.toggle('active'); });
    overlay.addEventListener('click', close);
    menu.querySelectorAll('a').forEach(a => a.addEventListener('click', close));
    const obs = new IntersectionObserver(entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }), { threshold: 0.1 });
    document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
})

// Fonction qui génère une salle complète
function genererSalle() {
  porte.forEach(p => p.remove());
  porte = [];
  if (coffre) {
    coffre.remove();
    coffre = null;
  }
  if (matrice) {
    matrice.remove();
    matrice = null;
  }
  if (piece) {
    piece.remove();
    piece = null;
  }
  coffreOuvert = false;

  // Apparition du coffre (30 % de chances)
  const probabilite = 0.3;
  if (Math.random() < probabilite) {
    coffre = document.createElement('img');
    coffre.src = 'coffre_ferme.gif';
    coffre.style.position = 'absolute';
    coffre.style.top = Math.random() * 550 + "px";
    coffre.style.left = Math.random() * 1300 + "px";
    document.body.appendChild(coffre);
  }

  // Apparition des portes selon la proba
  const probaPortes = Math.random();

  // Porte Droite
  if (probaPortes < 1) {
    creerPorte("droite", 325, 1490);
  }
  // Porte Gauche
  if (probaPortes < 0.6) {
    creerPorte("gauche", 325, 0);
  }
  // Porte Bas
  if (probaPortes < 0.3) {
    creerPorte("bas", 650, 750);
  }
  // Porte Haut
  if (probaPortes < 0.1) {
    creerPorte("haut", 0, 750);
  }
}

// Fonction pour éviter de répéter 4 fois le même code de création
function creerPorte(cote, top, left) {
  const nouvellePorte = document.createElement('img');
  nouvellePorte.src = 'porte.png';
  nouvellePorte.style.position = 'absolute';
  nouvellePorte.style.top = top + "px";
  nouvellePorte.style.left = left + "px";
  nouvellePorte.style.width = "200px";
  nouvellePorte.style.height = "200px";
  
  // On sauvegarde le côté directement sur l'élément pour le reconnaître facilement
  nouvellePorte.dataset.cote = cote; 

  porte.push(nouvellePorte);
  document.body.appendChild(nouvellePorte);
}

// On lance la première salle au démarrage du jeu
genererSalle();


// Mouvements du personnage
document.addEventListener('keydown', function(event) {
  let top = parseInt(perso.style.top) || 0;
  let left = parseInt(perso.style.left) || 0;

  if (event.code === "ArrowUp") {
    top -= 30;
    perso.src = "kirby_marche.gif";
  }
  if (event.code === "ArrowDown") {
    top += 30;
    perso.src = "kirby_marche.gif";
  }
  if (event.code === "ArrowLeft") {
    left -= 30;
    perso.src = "kirby_marche_gauche.gif";
  }
  if (event.code === "ArrowRight") {
    left += 30;
    perso.src = "kirby_marche.gif";
  }

  if (event.key.toLowerCase() === "a") {
    perso.src = "kirby_attaque_marteau.gif";

    if (!matrice) return;

    const rectPerso = perso.getBoundingClientRect();
    const rectMatrice = matrice.getBoundingClientRect();

    if (rectPerso.bottom >= rectMatrice.top && rectPerso.top <= rectMatrice.bottom && rectPerso.right >= rectMatrice.left && rectPerso.left <= rectMatrice.right) {
      let proba_salle = Math.random();
      if (proba_salle < 0.3) { 
        window.location.href = "../Défi Casino/casino.html";
      } else if (proba_salle < 0.6) {
        const n = Math.floor(Math.random() * 41) + 6;   // nombre entre 6 et 46
        const annee = String(n).padStart(2, "0");        // 6 => "06", 23 => "23"

        window.location.href = `../sujet_principal/annee_20${annee}.html`;
      } else {
        const site_casser = document.createElement('img');
        site_casser.src = 'casse_site.jpg';
        site_casser.style.width = "1980px";
        site_casser.style.height = "1080px";
        document.body.appendChild(site_casser);
        setTimeout(() => {
          site_casser.remove();
          genererSalle();
        }, 2000);
      }
    }
  }

  // Limites de la zone
  if (top < 0) top = 0;
  if (top > 700 - 60) top = 700 - 60;
  if (left < 0) left = 0;
  if (left > 1500 - 60) left = 1500 - 60;

  perso.style.top = top + 'px';
  perso.style.left = left + 'px';
  
  ouverture();
  changer_salle();
});

document.addEventListener('keyup', function() {
  perso.src = "kirby.gif";
});

function ouverture() {
  if (!coffre || coffreOuvert) return;

  const rectPerso = perso.getBoundingClientRect();
  const rectCoffre = coffre.getBoundingClientRect();

  const collision = 
    rectPerso.bottom >= rectCoffre.top &&
    rectPerso.top <= rectCoffre.bottom &&
    rectPerso.right >= rectCoffre.left &&
    rectPerso.left <= rectCoffre.right;

  if (collision) {
    coffreOuvert = true;
    score++;
    coffre.src = "coffre_ouvert.gif";
    if (Math.random() < 0.5) {
      matrice = document.createElement('img');
      matrice.src = 'matrice.png';
      matrice.style.position = 'absolute';
      matrice.style.top = coffre.style.top;
      matrice.style.left = coffre.style.left;
      matrice.style.width = "200px";
      matrice.style.height = "200px";
      document.body.appendChild(matrice);
    } else {
      piece = document.createElement('img');
      piece.src = 'piece.png';
      piece.style.position = 'absolute';
      piece.style.top = coffre.style.top;
      piece.style.left = coffre.style.left;
      piece.style.width = "200px";
      piece.style.height = "200px";
      document.body.appendChild(piece);
      SetTimeout(() => {
        piece.remove();
      }, 200);
    }
  }
}

function changer_salle() {
  const rectPerso = perso.getBoundingClientRect();

  // On utilise une boucle pour pouvoir arrêter la vérification dès qu'une porte est prise
  for (let i = 0; i < porte.length; i++) {
    const unePorte = porte[i];
    const rectPorte = unePorte.getBoundingClientRect();

    const collision = 
      rectPerso.bottom >= rectPorte.top &&
      rectPerso.top <= rectPorte.bottom &&
      rectPerso.right >= rectPorte.left &&
      rectPerso.left <= rectPorte.right;

    if (collision) {
      const cotePris = unePorte.dataset.cote;

      // On téléporte le perso du côté opposé (avec un décalage de 220px pour ne pas retoucher la porte d'en face)
      if (cotePris === "droite") {
        perso.style.left = "220px";
        perso.style.top = "325px";
      } else if (cotePris === "gauche") {
        perso.style.left = "1250px";
        perso.style.top = "325px";
      } else if (cotePris === "bas") {
        perso.style.left = "750px";
        perso.style.top = "220px";
      } else if (cotePris === "haut") {
        perso.style.left = "750px";
        perso.style.top = "430px";
      }

      // On génère la nouvelle salle et on quitte la fonction
      genererSalle();
      break; 
    }
  }
}
