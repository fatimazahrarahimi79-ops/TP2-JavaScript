console.log("Exercice 1");

function addition(a, b) {
    return a + b;
}

function estPair(n) {
    return n % 2 === 0;
}

console.log(addition(5, 3));
console.log(addition(10, 20));
console.log(estPair(4));
console.log(estPair(7));


console.log("Exercice 2");

const additionAnonyme = function(a, b) {
    return a + b;
};

const estPairAnonyme = function(n) {
    return n % 2 === 0;
};

const multiplier = function(a, b) {
    return a * b;
};

const maximum = function(a, b) {
    return a > b ? a : b;
};

console.log(additionAnonyme(5, 3));
console.log(estPairAnonyme(4));
console.log(multiplier(4, 5));
console.log(maximum(10, 20));


console.log("Exercice 3");

const multiplierFlechee = (a, b) => a * b;

const maximumFlechee = (a, b) => a > b ? a : b;

const carre = n => n * n;

const estMajeur = age => age >= 18;

const calculerPrixTTC = prixHT => prixHT * 1.20;

console.log(multiplierFlechee(4, 5));
console.log(maximumFlechee(10, 20));
console.log(carre(5));
console.log(estMajeur(20));
console.log(estMajeur(16));
console.log(calculerPrixTTC(100));


console.log("Exercice 4");

const notes = [12, 8, 15, 6, 18, 10, 14];

const calculerMoyenne = function(notes) {
    let somme = 0;

    for (let note of notes) {
        somme += note;
    }

    return somme / notes.length;
};

const estAdmis = note => note >= 10;

console.log(calculerMoyenne(notes));
console.log(estAdmis(12));
console.log(estAdmis(8));

const notesAdmises = notes.filter(note => note >= 10);

console.log(notesAdmises);

const nouvellesNotes = notes.map(note => Math.min(note + 1, 20));

console.log(nouvellesNotes);

notes.forEach(note => console.log(note));


console.log("Exercice 5");

function calculer(a, b, operation) {
    return operation(a, b);
}

console.log(calculer(10, 5, function(a, b) {
    return a + b;
}));

console.log(calculer(10, 5, (a, b) => a + b));

console.log(calculer(10, 5, (a, b) => a - b));