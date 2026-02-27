import "./style.css";
import javascriptLogo from "./javascript.svg";
import viteLogo from "/vite.svg";
import { setupQuoteGenerator } from "./quotes.js";

document.querySelector("#app").innerHTML = `
  <div>
    <a href="https://vite.dev" target="_blank">
      <img src="${viteLogo}" class="logo" alt="Vite logo" />
    </a>
    <a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript" target="_blank">
      <img src="${javascriptLogo}" class="logo vanilla" alt="JavaScript logo" />
    </a>
    <h1>Генератор случайных цитат</h1>
    <div class="card">
      <button id="quoteButton" type="button">Нажми для новой цитаты</button>
    </div>
    <div id="quoteDisplay" class="quote-container">
      
    </div>
    <p class="read-the-docs">
      Кликай на кнопку, чтобы получить новую цитату
    </p>
  </div>
`;

setupQuoteGenerator(document.querySelector("#quoteDisplay"));
