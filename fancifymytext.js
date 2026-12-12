function makeBigger() {
	document.getElementById("text-input").style.fontSize = "24pt";
}

function applyStyle() {
	const textArea = document.getElementById("text-input");
	const fancy = document.getElementById("fancy");

	if (fancy.checked) {
		textArea.style.fontWeight = "bold";
		textArea.style.color = "blue";
		textArea.style.textDecoration = "underline";
	} else {
		textArea.style.fontWeight = "normal";
		textArea.style.color = "black";
		textArea.style.textDecoration = "none";
	}
}

function mooText() {
	const textArea = document.getElementById("text-input");
	let text = textArea.value.toUpperCase();
	let sentences = text.split(".");
	textArea.value = sentences.join("-Moo.");
}
