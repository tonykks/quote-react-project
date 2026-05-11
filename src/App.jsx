import { useEffect, useState } from 'react'
import './styles.css'

const QUOTES_KEY = 'quotes'
const THEME_KEY = 'theme'

const defaultQuotes = [
  { text: '시작이 반이다.', author: '아리스토텔레스' },
  { text: '행동은 모든 성공의 기초이다.', author: '파블로 피카소' },
  { text: '포기하지 않으면 반드시 길이 보인다.', author: '윈스턴 처칠' },
  { text: '어제보다 나은 오늘을 만들자.', author: '익명' },
]

function loadQuotes() {
  try {
    const saved = localStorage.getItem(QUOTES_KEY)
    if (!saved) {
      localStorage.setItem(QUOTES_KEY, JSON.stringify(defaultQuotes))
      return [...defaultQuotes]
    }
    const parsed = JSON.parse(saved)
    if (!Array.isArray(parsed) || parsed.length === 0) {
      return [...defaultQuotes]
    }
    return parsed
  } catch (error) {
    console.error('명언 데이터를 불러오는 중 오류가 발생했습니다.', error)
    return [...defaultQuotes]
  }
}

function pickRandomQuote(list) {
  if (!list || list.length === 0) return null
  const i = Math.floor(Math.random() * list.length)
  return list[i]
}

function initQuoteState() {
  const quotes = loadQuotes()
  return {
    quotes,
    displayQuote: pickRandomQuote(quotes),
  }
}

function App() {
  const [{ quotes, displayQuote }, setQuoteState] = useState(initQuoteState)
  const [theme, setTheme] = useState(
    () => localStorage.getItem(THEME_KEY) || 'light',
  )

  useEffect(() => {
    document.body.classList.toggle('dark', theme === 'dark')
    localStorage.setItem(THEME_KEY, theme)
  }, [theme])

  useEffect(() => {
    localStorage.setItem(QUOTES_KEY, JSON.stringify(quotes))
  }, [quotes])

  const showRandomQuote = () => {
    setQuoteState((prev) => ({
      ...prev,
      displayQuote: pickRandomQuote(prev.quotes),
    }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const form = event.currentTarget
    const text = form.quote.value.trim()
    const author = form.author.value.trim()
    if (!text || !author) return

    setQuoteState((prev) => {
      const next = [...prev.quotes, { text, author }]
      return {
        quotes: next,
        displayQuote: pickRandomQuote(next),
      }
    })
    form.reset()
  }

  const toggleTheme = () => {
    setTheme((t) => (t === 'dark' ? 'light' : 'dark'))
  }

  const themeLabel = theme === 'dark' ? '라이트모드' : '다크모드'

  return (
    <main className="app">
      <section className="card" aria-live="polite">
        <h1 className="title">오늘의 명언</h1>
        <blockquote className="quote-text">
          {displayQuote ? `"${displayQuote.text}"` : ''}
        </blockquote>
        <p className="quote-author">
          {displayQuote ? `- ${displayQuote.author}` : ''}
        </p>

        <div className="actions">
          <button type="button" onClick={showRandomQuote}>
            새 명언 보기
          </button>
          <button
            type="button"
            className="secondary"
            onClick={toggleTheme}
          >
            {themeLabel}
          </button>
        </div>
      </section>

      <section className="card form-card">
        <h2 className="subtitle">명언 추가하기</h2>
        <form className="quote-form" onSubmit={handleSubmit}>
          <label htmlFor="quoteInput">명언</label>
          <textarea
            id="quoteInput"
            name="quote"
            rows={3}
            placeholder="추가할 명언을 입력하세요"
            required
          />

          <label htmlFor="authorInput">저자</label>
          <input
            id="authorInput"
            name="author"
            type="text"
            placeholder="저자 이름"
            required
          />

          <button type="submit">명언 저장</button>
        </form>
      </section>
    </main>
  )
}

export default App
