const QUOTES_KEY = "quotes";
const THEME_KEY = "theme";

const defaultQuotes = [
  { text: "시작이 반이다.", author: "아리스토텔레스" },
  { text: "행동은 모든 성공의 기초이다.", author: "파블로 피카소" },
  { text: "포기하지 않으면 반드시 길이 보인다.", author: "윈스턴 처칠" },
  { text: "어제보다 나은 오늘을 만들자.", author: "익명" },
];

const quoteTextEl = document.getElementById("quoteText");
const quoteAuthorEl = document.getElementById("quoteAuthor");
const newQuoteBtn = document.getElementById("newQuoteBtn");
const quoteForm = document.getElementById("quoteForm");
const quoteInput = document.getElementById("quoteInput");
const authorInput = document.getElementById("authorInput");
const themeToggleBtn = document.getElementById("themeToggleBtn");

let quotes = loadQuotes();

function loadQuotes() {
  try {
    const saved = localStorage.getItem(QUOTES_KEY);
    if (!saved) {
      localStorage.setItem(QUOTES_KEY, JSON.stringify(defaultQuotes));
      return [...defaultQuotes];
    }
    const parsed = JSON.parse(saved);
    if (!Array.isArray(parsed) || parsed.length === 0) {
      return [...defaultQuotes];
    }
    return parsed;
  } catch (error) {
    console.error("명언 데이터를 불러오는 중 오류가 발생했습니다.", error);
    return [...defaultQuotes];
  }
}

function saveQuotes() {
  localStorage.setItem(QUOTES_KEY, JSON.stringify(quotes));
}

function showRandomQuote() {
  if (quotes.length === 0) return;
  const randomIndex = Math.floor(Math.random() * quotes.length);
  const randomQuote = quotes[randomIndex];
  quoteTextEl.textContent = `"${randomQuote.text}"`;
  quoteAuthorEl.textContent = `- ${randomQuote.author}`;
}

function applyTheme(theme) {
  document.body.classList.toggle("dark", theme === "dark");
  themeToggleBtn.textContent = theme === "dark" ? "라이트모드" : "다크모드";
}

function initTheme() {
  const savedTheme = localStorage.getItem(THEME_KEY) || "light";
  applyTheme(savedTheme);
}

newQuoteBtn.addEventListener("click", showRandomQuote);

quoteForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const text = quoteInput.value.trim();
  const author = authorInput.value.trim();

  if (!text || !author) return;

  quotes.push({ text, author });
  saveQuotes();
  quoteForm.reset();
  showRandomQuote();
});

themeToggleBtn.addEventListener("click", () => {
  const nextTheme = document.body.classList.contains("dark") ? "light" : "dark";
  localStorage.setItem(THEME_KEY, nextTheme);
  applyTheme(nextTheme);
});

initTheme();
showRandomQuote();
