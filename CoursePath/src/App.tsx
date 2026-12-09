import { useState } from 'react'
import './App.css'

type Course = {
  id: string
  title: string
  term: string
}

const courses: Course[] = [
  {
    id: 'figma-zacatecnici-2027-01-20',
    title: 'Figma pro začátečníky',
    term: '20. 1. 2027',
  },
]

function App() {
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null)

  return (
    <main>
      <h1>Online prodej kurzů</h1>
      <section aria-labelledby="courses-heading">
        <h2 id="courses-heading">Nabídka kurzů</h2>
        {courses.map((course) => (
          <article key={course.id}>
            <h3>{course.title}</h3>
            <p>Termín: {course.term}</p>
            <button type="button" onClick={() => setSelectedCourse(course)}>
              Objednat kurz
            </button>
          </article>
        ))}
      </section>

      {selectedCourse && (
        <section aria-labelledby="order-heading">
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
                {course.title} – {course.term}
              </option>
            ))}
          </select>
        </section>
      )}
    </main>
  )
}

export default App
