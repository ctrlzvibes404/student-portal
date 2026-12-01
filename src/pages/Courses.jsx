

import { useState } from 'react'

function Courses({
  courses,
  onAddCourse,
  onUpdateCourse,
  onDeleteCourse
}) {

  const [name, setName] = useState('')
  const [duration, setDuration] = useState('')
  const [fee, setFee] = useState('')

  const [editingId, setEditingId] = useState(null)

  // Add or Update Course
  const handleSubmit = (e) => {
    e.preventDefault()

    if (!name.trim() || !duration.trim() || fee === '') {
      alert('Please fill all fields')
      return
    }

    const courseData = {
      name: name.trim(),
      duration: duration.trim(),
      fee: Number(fee)
    }

    if (editingId !== null) {

      onUpdateCourse(editingId, courseData)

      alert('Course updated successfully!')

      setEditingId(null)

    } else {

      const newCourse = {
        id: Date.now(),
        ...courseData
      }

      onAddCourse(newCourse)

      alert('Course added successfully!')
    }

    setName('')
    setDuration('')
    setFee('')
  }

  // Edit Course
  const handleEdit = (course) => {
    setEditingId(course.id)
    setName(course.name)
    setDuration(course.duration)
    setFee(course.fee !== null ? String(course.fee) : '')

    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    })
  }

  // Cancel Edit
  const handleCancel = () => {
    setEditingId(null)
    setName('')
    setDuration('')
    setFee('')
  }

  return (
    <main className="content">

      <h1>Course Management</h1>
      <p>Manage all institute courses</p>

      {/* Add / Edit Course Form */}
      <section className="student-form">

        <h2>
          {editingId !== null ? 'Edit Course' : 'Add New Course'}
        </h2>

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            placeholder="Course Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <input
            type="text"
            placeholder="Duration (e.g. 3 Months)"
            value={duration}
            onChange={(e) => setDuration(e.target.value)}
          />

          <input
            type="number"
            min="0"
            placeholder="Course Fees (₹)"
            value={fee}
            onChange={(e) => setFee(e.target.value)}
          />

          <button type="submit">
            {editingId !== null ? 'Update Course' : 'Add Course'}
          </button>

          {editingId !== null && (
            <button
              type="button"
              onClick={handleCancel}
              className="cancel-btn"
            >
              Cancel
            </button>
          )}

        </form>

      </section>

      {/* Course Records */}
      <section className="student-list">

        <h2>Course Records</h2>

        <table>

          <thead>
            <tr>
              <th>Course Name</th>
              <th>Duration</th>
              <th>Fees (₹)</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>

            {courses.map((course) => (

              <tr key={course.id}>

                <td>{course.name}</td>

                <td>{course.duration}</td>

                <td>
                  {course.fee !== null
                    ? Number(course.fee).toLocaleString('en-IN')
                    : 'Not set'}
                </td>

                <td>

                  <button
                    type="button"
                    className="edit-btn"
                    onClick={() => handleEdit(course)}
                  >
                    Edit
                  </button>

                  <button
                    type="button"
                    className="delete-btn"
                    onClick={() => {
                      if (window.confirm('Are you sure you want to delete this course?')) {
                        onDeleteCourse(course.id)

                        if (editingId === course.id) {
                          handleCancel()
                        }
                      }
                    }}
                  >
                    Delete
                  </button>

                </td>

              </tr>

            ))}

            {courses.length === 0 && (
              <tr>
                <td colSpan="4">
                  No courses added yet.
                </td>
              </tr>
            )}

          </tbody>

        </table>

      </section>

    </main>
  )
}

export default Courses
