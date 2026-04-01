function trouverPlusAge(tabPersonnes) {
	let exemplePersonne = {};
	let isFirst = true;
	for (let i = 0; i < tabPersonnes.length; i++) {
		if (isFirst == true) {
			isFirst = false;
			exemplePersonne = tabPersonnes[i];
		} else if (tabPersonnes[i].age > tabPersonnes[i - 1].age) {
			exemplePersonne = tabPersonnes[i];
		}
	}
	return exemplePersonne;
}

console.log(
	trouverPlusAge([
		{ prenom: "Alice", nom: "Martin", age: 30 },
		{ prenom: "Bob", nom: "Dupont", age: 25 },
		{ prenom: "Clara", nom: "Lefèvre", age: 42 },
	]),
);
// Résultat attendu : { prenom: "Clara", nom: "Lefèvre", age: 42 }

console.log(
	trouverPlusAge([
		{ prenom: "Luis", nom: "Garcia", age: 19 },
		{ prenom: "Diego", nom: "Lopez", age: 34 },
	]),
);
// Résultat attendu : { prenom: "Diego", nom: "Lopez", age: 34 }
