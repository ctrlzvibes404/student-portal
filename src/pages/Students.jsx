
import { useState } from 'react'

function Students({
  students,
  courses,
  batches,
  onAddStudent,
  onUpdateStudent,
  onDeleteStudent
}) {

  // Search State
  const [search, setSearch] = useState('')

  // Editing State
  const [editingId, setEditingId] = useState(null)

  // Student Form States
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [course, setCourse] = useState('')
  const [batch, setBatch] = useState('')

  // Reset Form
  const resetForm = () => {
    setEditingId(null)
    setName('')
    setPhone('')
    setCourse('')
    setBatch('')
  }

  // Edit Student Function
  const editStudent = (student) => {
    setName(student.name)
    setPhone(student.phone)
    setCourse(student.course)
    setBatch(student.batch || '')
    setEditingId(student.id)
  }

  // Cancel Editing
  const cancelEdit = () => {
    resetForm()
  }

  // Add / Update Student
  const addStudent = (e) => {
    e.preventDefault()

    if (!name || !phone || !course || !batch) {
      alert('Please fill all fields')
      return
    }

    if (editingId !== null) {

      onUpdateStudent(editingId, {
        name,
        phone,
        course,
        batch
      })

    } else {

      const newStudent = {
        id: Date.now(),
        name,
        phone,
        course,
        batch
      }

      onAddStudent(newStudent)
    }

    resetForm()
  }

  // Filter Students
  const filteredStudents = students.filter((student) =>
    student.name.toLowerCase().includes(search.toLowerCase()) ||
    student.phone.includes(search) ||
    student.course.toLowerCase().includes(search.toLowerCase()) ||
    (student.batch || '').toLowerCase().includes(search.toLowerCase())
  )

  return (
    <main className="content">

      <h1>Student Management</h1>
      <p>Manage your institute students</p>

      {/* Student Form */}
      <section className="student-form">

        <h2>
          {editingId !== null ? 'Edit Student' : 'Add New Student'}
        </h2>

        <form onSubmit={addStudent}>

          <input
            type="text"
            placeholder="Student Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <input
            type="tel"
            placeholder="Phone Number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />

          {/* Course Dropdown */}
          <select
            value={course}
            onChange={(e) => setCourse(e.target.value)}
          >
            <option value="">Select Course</option>

            {courses.map((item) => (
              <option key={item.id} value={item.name}>
                {item.name}
              </option>
            ))}

          </select>

          {/* Batch Dropdown */}
          <select
            value={batch}
            onChange={(e) => setBatch(e.target.value)}
          >
            <option value="">Select Batch</option>

            {(batches || []).map((item) => (
              <option key={item.id} value={item.batchName}>
                {item.batchName}
              </option>
            ))}

          </select>

          <button type="submit">
            {editingId !== null ? 'Update Student' : 'Add Student'}
          </button>

          {editingId !== null && (
            <button type="button" onClick={cancelEdit}>
              Cancel
            </button>
          )}

        </form>

      </section>

      {/* Student Records */}
      <section className="student-list">

        <h2>Student Records</h2>

        {/* Search */}
        <div className="search-container">

          <input
            type="text"
            className="search-input"
            placeholder="Search by name, phone, course or batch..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

        </div>

        <table>

          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Phone</th>
              <th>Course</th>
              <th>Batch</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>

            {filteredStudents.map((student) => (

              <tr key={student.id}>

                <td>{student.id}</td>
                <td>{student.name}</td>
                <td>{student.phone}</td>
                <td>{student.course}</td>
                <td>{student.batch || 'Not assigned'}</td>

                <td>

                  <button
                    className="edit-btn"
                    onClick={() => editStudent(student)}
                  >
                    Edit
                  </button>

                  <button
                    className="delete-btn"
                    onClick={() => onDeleteStudent(student.id)}
                  >
                    Delete
                  </button>

                </td>

              </tr>

            ))}

            {filteredStudents.length === 0 && (

              <tr>
                <td colSpan="6">
                  {students.length === 0
                    ? 'No students added yet.'
                    : 'No matching students found.'}
                </td>
              </tr>

            )}

          </tbody>

        </table>

      </section>

    </main>
  )
}

export default Students
