


let notes = [
    [85, 72, 90, 85], // Étudiant 1
    [60, 68, 75, 80], // Étudiant 2
    [95, 88, 90, 91], // Étudiant 3
    [45, 52, 60, 65], // Étudiant 4
];


console.log("\n\n\n\n= = = = = AFFICHE TOUTES LES NOTES = = = = =");
console.log("\nRésultat des étudiants");

for (i = 0; i < notes.length; i++) {
    console.log(`Étudiant ${i}: ${notes[i].join(" - ")}`)
};

console.log("\n\n= = = = = MOYENNE DES NOTES = = = = =");
console.log("\nMoyenne des étudiants");


function calcMoyenne(notesArray) {
    let sum = 0;
    for (let i = 0; i < notesArray.length; i++) {
        sum += notesArray[i];
    }

    let moyenne = sum / notesArray.length;
    moyenne = moyenne.toPrecision(2);

    return moyenne;
}

let noteMoyenne = [];

for (let i = 0; i < 4; i++){
    noteMoyenne[i] = calcMoyenne(notes[i]);
};

for (let i = 0; i < noteMoyenne.length; i++) {
    console.log(`Étudiant ${i}: ${noteMoyenne[i]}`);

};


let réussite = [];
let échec = [];

for (let i = 0; i < noteMoyenne.length; i++) {
    if (noteMoyenne[i] < 60) {
        échec.push(noteMoyenne.indexOf(noteMoyenne[i]) + 1); /* + 1 pour faire que sa commence a 1 et non 0 */
    }
    else if (noteMoyenne[i] >= 60) {
        réussite.push(noteMoyenne.indexOf(noteMoyenne[i]) + 1);
    }
};

console.log(`\nÉtudiant en réussite : ${réussite}`);
console.log(`Étudiant en échec : ${échec}`);

console.log("\n\n= = = = = MOYENNE PAR COURS = = = = =")
console.log("\nMoyenne")

function calcMoyenneCours(tab, position) {
    let sum = 0;
    for (let i = 0; i < tab.length; i++){
        sum += tab[i][position]
    }
    let moyenne = sum / tab.length;
    moyenne = moyenne.toPrecision(2);
    return moyenne;
}

let moyenneParCours = [];

for (let i = 0; i < 4; i++){
    moyenneParCours[i] = calcMoyenneCours(notes, i);
};



console.log(`Outils informatiques : ${moyenneParCours[0]}%`)
console.log(`Fonctionnement de l'ordinateur  : ${moyenneParCours[1]}%`)
console.log(`Design Web  : ${moyenneParCours[2]}%`)
console.log(`Programmation 1  : ${moyenneParCours[3]}%`)


console.log("\n\n\n\n\n")