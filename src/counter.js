export function setupCounter(element) {
	let counter = 0;
	const setCounter = (count) => {
		counter = count;
		element.innerHTML = counter;
	};
	document
		.querySelector("#plus")
		.addEventListener("click", () => setCounter(counter + 1));
	document
		.querySelector("#minus")
		.addEventListener("click", () => setCounter(counter - 1));
	setCounter(0);
}
