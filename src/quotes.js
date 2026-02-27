const quotes = [
	{
		id: 1,
		text: "Будьте тем изменением, которое вы хотите увидеть в мире.",
		author: "Махатма Ганди",
	},
	{
		id: 2,
		text: "Жизнь - это то, что с тобой происходит, пока ты строишь планы.",
		author: "Джон Леннон",
	},
	{
		id: 3,
		text: "В трёх словах я могу описать всё, что узнал о жизни: она продолжается.",
		author: "Роберт Фрост",
	},
	{
		id: 4,
		text: "Будущее зависит от того, что вы делаете сегодня.",
		author: "Махатма Ганди",
	},
	{
		id: 5,
		text: "Лучший способ предсказать будущее — создать его.",
		author: "Питер Друкер",
	},
];

export function getRandomQuote() {
	const randomIndex = Math.floor(Math.random() * quotes.length);
	return quotes[randomIndex];
}

export function setupQuoteGenerator(displayElement) {
	let lastQuoteId = null;

	const updateQuote = () => {
		let availableQuotes = quotes;

		if (lastQuoteId !== null) {
			availableQuotes = quotes.filter(
				(quote) => quote.id !== lastQuoteId,
			);
		}

		if (availableQuotes.length === 0) {
			availableQuotes = quotes;
		}

		const randomIndex = Math.floor(Math.random() * availableQuotes.length);
		const quote = availableQuotes[randomIndex];

		lastQuoteId = quote.id;

		displayElement.innerHTML = `
      <div class="quote-text">"${quote.text}"</div>
      <div class="quote-author">— ${quote.author}</div>
    `;
	};

	const button = document.querySelector("#quoteButton");
	if (button) {
		button.addEventListener("click", updateQuote);
	}

	updateQuote();
}
