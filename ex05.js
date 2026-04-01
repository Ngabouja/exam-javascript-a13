function mentionExam(note) {
	if (note >= 75) {
		return "A2";
	}
	if (note >= 66) {
		return "A1";
	}
	if (note >= 30) {
		return "EC";
	}
	if (note >= 0) {
		return "NA";
	}
	if (note < 0) {
		return "NE";
	}
}

console.log(mentionExam(75)); // Résultat attendu : "A2"
console.log(mentionExam(68)); // Résultat attendu : "A1"
console.log(mentionExam(50)); // Résultat attendu : "EC"
console.log(mentionExam(33)); // Résultat attendu : "NA"
console.log(mentionExam(-7)); // Résultat attendu : "NE"

// Note >= 75 → "A2"
// Note >= 66 → "A1"
// Note >= 33 → "EC"
// Note >= 0 → "NA"
// Note < 0 → "NE"
