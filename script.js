// Fonction qui s'exécute quand on clique sur le bouton
function lancer() {
  // Récupérer les paris des deux joueurs
  const pari1 = parseInt(document.getElementById("pari1").value);
  const pari2 = parseInt(document.getElementById("pari2").value);

  // Vérifier que les paris sont valides
  if (isNaN(pari1) || pari1 < 2 || pari1 > 12 ||
      isNaN(pari2) || pari2 < 2 || pari2 > 12) {
    document.getElementById("resultat").innerText = "⚠️ Entrez des paris valides entre 2 et 12.";
    return;
  }

  // Lancer deux dés
  const de1 = Math.floor(Math.random() * 6) + 1;
  const de2 = Math.floor(Math.random() * 6) + 1;
  const somme = de1 + de2;

  // Construire le message du résultat
  let message = `Dé 1: ${de1}, Dé 2: ${de2} → Somme = ${somme}\n\n`;

  // Déterminer le gagnant
  if (pari1 === somme && pari2 === somme) {
    message += "🎉 Les deux joueurs ont gagné !";
  } else if (pari1 === somme) {
    message += "🏆 Joueur 1 a gagné !";
  } else if (pari2 === somme) {
    message += "🏆 Joueur 2 a gagné !";
  } else {
    // Si aucun pari exact : qui est le plus proche ?
    const ecart1 = Math.abs(somme - pari1);
    const ecart2 = Math.abs(somme - pari2);

    if (ecart1 < ecart2) {
      message += "Aucun pari exact, mais Joueur 1 était le plus proche.";
    } else if (ecart2 < ecart1) {
      message += "Aucun pari exact, mais Joueur 2 était le plus proche.";
    } else {
      message += "Égalité parfaite, aucun gagnant.";
    }
  }

  // Afficher le résultat dans la page
  document.getElementById("resultat").innerText = message;
}

// On "branche" le bouton pour qu'il appelle lancer() quand on clique
document.getElementById("btnLancer").addEventListener("click", lancer);
