


import './Attendance.css'
import { useState, useEffect } from 'react'

function Attendance({
  students,
  batches,
  attendanceRecords = [],
  onSaveAttendance
}) {

  const [selectedBatch, setSelectedBatch] = useState('')
  const [attendanceDate, setAttendanceDate] = useState('')
  const [attendance, setAttendance] = useState({})

  // Filter students according to selected batch
  const filteredStudents = students.filter(
    (student) => student.batch === selectedBatch
  )

  // Automatically load saved attendance
  useEffect(() => {

    if (!selectedBatch || !attendanceDate) {
      setAttendance({})
      return
    }

    const existingRecord = attendanceRecords.find(
      (record) =>
        record.batchName === selectedBatch &&
        record.date === attendanceDate
    )

    setAttendance(existingRecord?.attendance || {})

  }, [selectedBatch, attendanceDate, attendanceRecords])

  // Handle Batch Change
  const handleBatchChange = (batchName) => {
    setSelectedBatch(batchName)
  }

  // Handle Date Change
  const handleDateChange = (date) => {
    setAttendanceDate(date)
  }

  // Update Attendance Status
  const handleAttendance = (studentId, status) => {
    setAttendance((prev) => ({
      ...prev,
      [String(studentId)]: status
    }))
  }

  // Save Attendance
  const handleSaveAttendance = () => {

    if (!selectedBatch || !attendanceDate) {
      alert('Please select batch and date')
      return
    }

    if (filteredStudents.length === 0) {
      alert('No students found in this batch')
      return
    }

    const incomplete = filteredStudents.some(
      (student) => !attendance[String(student.id)]
    )

    if (incomplete) {
      alert('Please mark attendance for all students')
      return
    }

    const newRecord = {
      batchName: selectedBatch,
      date: attendanceDate,
      attendance: { ...attendance }
    }

    onSaveAttendance(newRecord)

    alert('Attendance saved successfully!')
  }

  return (
    <main className="content attendance-page">

      <h1>Attendance</h1>
      <p>Manage student attendance</p>

      <p>Total Students: {students.length}</p>
      <p>Total Batches: {batches.length}</p>

      {/* Attendance Form */}
      <section className="student-form">

        <h2>Mark Attendance</h2>

        <form onSubmit={(e) => e.preventDefault()}>

          {/* Batch Dropdown */}
          <select
            value={selectedBatch}
            onChange={(e) => handleBatchChange(e.target.value)}
          >
            <option value="">Select Batch</option>

            {batches.map((batch) => (
              <option key={batch.id} value={batch.batchName}>
                {batch.batchName}
              </option>
            ))}

          </select>

          {/* Date Picker */}
          <input
            type="date"
            value={attendanceDate}
            onChange={(e) => handleDateChange(e.target.value)}
          />

        </form>

      </section>

      {/* Student Attendance List */}
      {selectedBatch && attendanceDate && (

        <section className="student-list">

          <h2>Student Attendance List</h2>

          <p>
            Batch: <strong>{selectedBatch}</strong>
          </p>

          <p>
            Date: <strong>{attendanceDate}</strong>
          </p>

          <table>

            <thead>
              <tr>
                <th>Student Name</th>
                <th>Phone</th>
                <th>Attendance Status</th>
              </tr>
            </thead>

            <tbody>

              {filteredStudents.map((student) => (

                <tr key={student.id}>

                  <td>{student.name}</td>

                  <td>{student.phone}</td>

                  <td>
                    <select
                      value={attendance[String(student.id)] || ''}
                      onChange={(e) =>
                        handleAttendance(
                          student.id,
                          e.target.value
                        )
                      }
                    >
                      <option value="">Select Status</option>
                      <option value="Present">Present</option>
                      <option value="Absent">Absent</option>
                    </select>
                  </td>

                </tr>

              ))}

              {filteredStudents.length === 0 && (
                <tr>
                  <td colSpan="3">
                    No students found in this batch.
                  </td>
                </tr>
              )}

            </tbody>

          </table>

          {/* Save Button */}
          {filteredStudents.length > 0 && (
            <button
              type="button"
              onClick={handleSaveAttendance}
              className="save-attendance-btn"
            >
              Save Attendance
            </button>
          )}

        </section>

      )}

    </main>
  )
}

export default Attendance
