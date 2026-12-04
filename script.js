/* Met à jour l'affichage principal lors du survol (onmouseover) ou du focus clavier (onfocus) */
function upDate(previewPic) {
    console.log("Événement déclenché sur :", previewPic.alt);
    
    const displayDiv = document.getElementById("image");
    displayDiv.style.backgroundImage = "url('" + previewPic.src + "')";
    displayDiv.innerHTML = previewPic.alt;
}

/* Réinitialise l'affichage principal (onmouseleave et onblur) */
function unDo() {
    const displayDiv = document.getElementById("image");
    displayDiv.style.backgroundImage = "url('')";
    displayDiv.innerHTML = "Survolez ou sélectionnez une image ci-dessous avec la touche Tab pour l'afficher ici.";
}

/* Fonction appelée par onload pour ajouter l'attribut tabindex à chaque image */
function initializeGallery() {
    console.log("Chargement terminé : initialisation de la galerie et ajout des attributs tabindex.");

    const images = document.querySelectorAll(".preview");

    for (let i = 0; i < images.length; i++) {
        images[i].setAttribute("tabindex", "0");
    }
}