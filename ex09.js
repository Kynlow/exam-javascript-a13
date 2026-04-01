function tableauCarres(tab) {
	let newTab = [];
	for (let i = 0; i < tab.length; i++) {
		newTab.push(tab[i] * tab[i]);
	}
	return newTab;
}

console.log(tableauCarres([1, 2, 3, 4])); // Résultat attendu : [1, 4, 9, 16]
console.log(tableauCarres([0, 5, -3])); // Résultat attendu : [0, 25, 9]
console.log(tableauCarres([7])); // Résultat attendu : [49]
