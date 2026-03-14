import { useState } from 'react'
import './StudentManager.css'

const INITIAL_STUDENTS = [
  { id: 1, name: 'Aarav', course: 'FSAD' },
  { id: 2, name: 'Diya', course: 'React' },
  { id: 3, name: 'Ishaan', course: 'JavaScript' },
  { id: 4, name: 'Meera', course: 'Node.js' },
  { id: 5, name: 'Vihaan', course: 'MongoDB' },
]

export default function StudentManager() {
  const [students, setStudents] = useState(INITIAL_STUDENTS)
  const [newStudent, setNewStudent] = useState({
    id: '',
    name: '',
    course: '',
  })

  function handleChange(event) {
    const { name, value } = event.target
    setNewStudent((prev) => ({ ...prev, [name]: value }))
  }

  function handleAddStudent() {
    const idNumber = Number(newStudent.id)
    const name = newStudent.name.trim()
    const course = newStudent.course.trim()

    if (!newStudent.id || Number.isNaN(idNumber) || !name || !course) {
      return
    }

    setStudents((prev) => [...prev, { id: idNumber, name, course }])
    setNewStudent({ id: '', name: '', course: '' })
  }

  function handleDeleteStudent(id) {
    setStudents((prev) => prev.filter((student) => student.id !== id))
  }

  return (
    <div className="student-manager">
      <header className="student-manager__header">
        <h2>Student Manager</h2>
        <p>Add, display, and delete students instantly.</p>
      </header>

      <form
        className="student-manager__form"
        onSubmit={(e) => {
          e.preventDefault()
          handleAddStudent()
        }}
      >
        <div className="student-manager__fields">
          <label className="field">
            <span className="field__label">ID</span>
            <input
              name="id"
              type="number"
              min="1"
              inputMode="numeric"
              value={newStudent.id}
              onChange={handleChange}
              placeholder="e.g., 6"
            />
          </label>

          <label className="field">
            <span className="field__label">Name</span>
            <input
              name="name"
              type="text"
              value={newStudent.name}
              onChange={handleChange}
              placeholder="e.g., Priya"
            />
          </label>

          <label className="field">
            <span className="field__label">Course</span>
            <input
              name="course"
              type="text"
              value={newStudent.course}
              onChange={handleChange}
              placeholder="e.g., Full Stack"
            />
          </label>
        </div>

        <div className="student-manager__actions">
          <button className="btn btn--primary" type="submit">
            Add Student
          </button>
        </div>
      </form>

      <section className="student-manager__list" aria-label="Student list">
        {students.length === 0 ? (
          <p className="empty">No students available</p>
        ) : (
          <div className="table-wrap">
            <table className="students">
              <thead>
                <tr>
                  <th scope="col">ID</th>
                  <th scope="col">Name</th>
                  <th scope="col">Course</th>
                  <th scope="col">Action</th>
                </tr>
              </thead>
              <tbody>
                {students.map((student) => (
                  <tr key={student.id}>
                    <td>{student.id}</td>
                    <td>{student.name}</td>
                    <td>{student.course}</td>
                    <td>
                      <button
                        className="btn btn--ghost"
                        type="button"
                        onClick={() => handleDeleteStudent(student.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  )
}
