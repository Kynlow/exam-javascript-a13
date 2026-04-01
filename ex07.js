function trouverMinimum(tab) {
    let min = tab[0]
	for (let i = 0; i < tab.length; i++) {
        if (tab[i+1] < min) min = tab[i + 1]
    }
    return min
}

console.log(trouverMinimum([3, 1, 7, 2, 9])); // Résultat attendu : 1
console.log(trouverMinimum([10, -5, 3, 0]));  // Résultat attendu : -5
console.log(trouverMinimum([42]));             // Résultat attendu : 42