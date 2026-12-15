const taches=[
    {id:1, titre:"Maquette", statut:"done", joursRestants:0},
    {id:2, titre:"API", statut:"doing", joursRestants:-2},
    {id:3, titre:"Tests", statut:"todo", joursRestants:5},
    {id:4, titre:"Déploiement", statut:"todo", joursRestants:1},

];

const liste=document.querySelector("#liste-taches");
const compteur=document.querySelector("#compteur-taches");

function creerElementTache(tache){
    const li=document.createElement("li");
    li.textContent=`${tache.titre} - ${tache.statut} - ${tache.joursRestants} jours restants`;
    if (tache.statut ==="done"){
        li.classList.add("tache-terminee");
    }else if(tache.joursRestants<0){li.classList.add("tache-en-retard");
    }
    
    return li;
}

taches.forEach((tache) => liste.appendChild(creerElementTache(tache)));
compteur.textContent=`Nombre de taches : ${taches.length}`;