function mentionExam(note) {
	if (note >= 75) return "A2"
    if (note >= 66 && note < 75) return "A1"
    if (note >= 45 && note < 66) return "EC"
    if (note >= 33 && note < 45) return "NA"
    if (note < 0 && note < 33) return "NE"
}

console.log(mentionExam(75)); // Résultat attendu : "A2"
console.log(mentionExam(68)); // Résultat attendu : "A1"
console.log(mentionExam(50)); // Résultat attendu : "EC"
console.log(mentionExam(33)); // Résultat attendu : "NA"
console.log(mentionExam(-7));  // Résultat attendu : "NE"