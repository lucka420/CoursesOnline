import { useState } from 'react'
import './App.css'

type Course = {
  id: string
  title: string
  description: string
  price: number
  termsCount: number
}

const courses: Course[] = [
  {
    id: 'online-marketing',
    title: 'Online marketing',
    description:
      'Naučíte se základy reklamy na sociálních sítích a ve vyhledávačích. 40 hodin, online.',
    price: 4900,
    termsCount: 3,
  },
  {
    id: 'zaklady-ucetnictvi',
    title: 'Základy účetnictví',
    description:
      'Zorientujete se v účetních dokladech, základech evidence a každodenní agendě účetní.',
    price: 5900,
    termsCount: 3,
  },
  {
    id: 'sprava-socialnich-siti',
    title: 'Správa sociálních sítí',
    description:
      'Naučíte se plánovat obsah, připravovat příspěvky a vyhodnocovat komunikaci na sociálních sítích.',
    price: 4500,
    termsCount: 2,
  },
]

const priceFormatter = new Intl.NumberFormat('cs-CZ')

function App() {
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null)

  return (
    <main className="course-page">
      <header className="page-header">
        <p className="eyebrow">Rekvalifikační kurzy</p>
        <h1>Vyberte si kurz pro další profesní krok</h1>
        <p className="page-intro">
          Praktické online kurzy, které zvládnete bez předchozích zkušeností.
        </p>
      </header>

      <section aria-label="Nabídka kurzů">
        <ul className="course-grid">
          {courses.map((course) => (
            <li className="course-card" key={course.id}>
              <h2>{course.title}</h2>
              <p className="course-description">{course.description}</p>

              <dl className="course-meta">
                <div>
                  <dt>Cena</dt>
                  <dd>{priceFormatter.format(course.price)} Kč</dd>
                </div>
                <div>
                  <dt>Termíny</dt>
                  <dd>
                    {course.termsCount}{' '}
                    {course.termsCount === 1 ? 'termín' : 'termíny'}
                  </dd>
                </div>
              </dl>

              <button
                className="order-button"
                type="button"
                onClick={() => setSelectedCourse(course)}
              >
                Objednat kurz
              </button>
            </li>
          ))}
        </ul>
      </section>

      {selectedCourse && (
        <section className="order-panel" aria-labelledby="order-heading">
          <h2 id="order-heading">Objednávka kurzu</h2>
          <label htmlFor="selected-course">Vybraný kurz</label>
          <select
            id="selected-course"
            value={selectedCourse.id}
            onChange={(event) => {
              const course = courses.find((item) => item.id === event.target.value)
              if (course) setSelectedCourse(course)
            }}
          >
            {courses.map((course) => (
              <option key={course.id} value={course.id}>
                {course.title}
              </option>
            ))}
          </select>
        </section>
      )}
    </main>
  )
}

export default App
