

import { useState } from 'react'
import './Batches.css'

function Batches({
  batches,
  courses,
  onAddBatch,
  onUpdateBatch,
  onDeleteBatch
}) {

  // Form States
  const [batchName, setBatchName] = useState('')
  const [course, setCourse] = useState('')
  const [startDate, setStartDate] = useState('')
  const [timing, setTiming] = useState('')

  // Editing State
  const [editingId, setEditingId] = useState(null)

  // Edit Batch Function
  const editBatch = (batch) => {
    setBatchName(batch.batchName)
    setCourse(batch.course)
    setStartDate(batch.startDate)
    setTiming(batch.timing)

    setEditingId(batch.id)
  }

  // Cancel Editing
  const cancelEdit = () => {
    setEditingId(null)
    setBatchName('')
    setCourse('')
    setStartDate('')
    setTiming('')
  }

  // Add / Update Batch
  const handleSubmit = (e) => {
    e.preventDefault()

    if (
      !batchName.trim() ||
      !course ||
      !startDate ||
      !timing.trim()
    ) {
      alert('Please fill all fields')
      return
    }

    if (editingId !== null) {

      // Update Existing Batch
      onUpdateBatch(editingId, {
        batchName: batchName.trim(),
        course,
        startDate,
        timing: timing.trim()
      })

    } else {

      // Add New Batch
      const newBatch = {
        id: Date.now(),
        batchName: batchName.trim(),
        course,
        startDate,
        timing: timing.trim()
      }

      onAddBatch(newBatch)
    }

    // Clear Form
    cancelEdit()
  }

  return (
    <main className="content batches-page">

      <h1>Batches</h1>
      <p>Manage student batches</p>

      {/* Batch Form */}
      <section className="student-form">

        <h2>
          {editingId !== null
            ? 'Edit Batch'
            : 'Add New Batch'}
        </h2>

        <form
          className="batch-form"
          onSubmit={handleSubmit}
        >

          <input
            type="text"
            placeholder="Enter Batch Name"
            value={batchName}
            onChange={(e) => setBatchName(e.target.value)}
          />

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

          <input
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
          />

          <input
            type="text"
            placeholder="Enter Batch Timing"
            value={timing}
            onChange={(e) => setTiming(e.target.value)}
          />

          <button type="submit">
            {editingId !== null
              ? 'Update Batch'
              : 'Add Batch'}
          </button>

          {editingId !== null && (
            <button
              type="button"
              onClick={cancelEdit}
            >
              Cancel
            </button>
          )}

        </form>

      </section>

      {/* Batch Records */}
      <section className="student-list">

        <h2>Batch Records</h2>

        <table>

          <thead>
            <tr>
              <th>Batch Name</th>
              <th>Course</th>
              <th>Start Date</th>
              <th>Timing</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>

            {batches.map((batch) => (

              <tr key={batch.id}>

                <td>{batch.batchName}</td>
                <td>{batch.course}</td>
                <td>{batch.startDate}</td>
                <td>{batch.timing}</td>

                <td>

                  <button
                    type="button"
                    className="edit-btn"
                    onClick={() => editBatch(batch)}
                  >
                    Edit
                  </button>

                  <button
                    type="button"
                    className="delete-btn"
                    onClick={() => {
                      onDeleteBatch(batch.id)

                      if (editingId === batch.id) {
                        cancelEdit()
                      }
                    }}
                  >
                    Delete
                  </button>

                </td>

              </tr>

            ))}

            {batches.length === 0 && (

              <tr>
                <td colSpan="5">
                  No batches added yet.
                </td>
              </tr>

            )}

          </tbody>

        </table>

      </section>

    </main>
  )
}

export default Batches
