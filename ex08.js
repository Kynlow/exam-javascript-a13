function compterNegatifs(tab) {
	let total = 0;
    for (let i = 0; i < tab.length; i++) {
        if (tab[i] < 0) total++
    }
    return total
}

console.log(compterNegatifs([1, -2, -5, 0, 3])); // Résultat attendu : 2
console.log(compterNegatifs([4, 8, 15, 16]));     // Résultat attendu : 0
console.log(compterNegatifs([-1, -2, -3]));        // Résultat attendu : 3