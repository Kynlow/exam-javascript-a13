function estStrictementPositif(nombre) {
	if (nombre > 0) return true;
    else return false
}

console.log(estStrictementPositif(5));   // Résultat attendu : true
console.log(estStrictementPositif(-3));  // Résultat attendu : false
console.log(estStrictementPositif(0));   // Résultat attendu : false