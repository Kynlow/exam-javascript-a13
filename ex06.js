function categorieAge(age) {
	if (age < 13) return "Enfant";
    if (age < 18 && age > 13) return "Adolescent";
    if (age < 65 && age > 18) return "Adulte";
    if (age >= 65) return "Senior";

}

console.log(categorieAge(8));  // Résultat attendu : "Enfant"
console.log(categorieAge(15)); // Résultat attendu : "Adolescent"
console.log(categorieAge(34)); // Résultat attendu : "Adulte"
console.log(categorieAge(70)); // Résultat attendu : "Senior"