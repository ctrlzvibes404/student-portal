
import { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Header from './components/Header.jsx'
import Sidebar from './components/Sidebar.jsx'

import Dashboard from './pages/Dashboard.jsx'
import Students from './pages/Students.jsx'
import Courses from './pages/Courses.jsx'
import Batches from './pages/Batches.jsx'
import Attendance from './pages/Attendance.jsx'
import Fees from './pages/Fees.jsx'
import Reports from './pages/Reports.jsx'
import Settings from './pages/Settings.jsx'
import NotFound from './pages/NotFound.jsx'

import './App.css'

function App() {

  // Students State
  // Students State
const [students, setStudents] = useState(() => {
  try {
    const savedStudents = localStorage.getItem('students')
    return savedStudents ? JSON.parse(savedStudents) : []
  } catch (error) {
    console.error('Error loading students:', error)
    return []
  }
})

// Save Students
useEffect(() => {
  localStorage.setItem(
    'students',
    JSON.stringify(students)
  )
}, [students])

  // Courses State
  const [courses, setCourses] = useState([
    { id: 1, name: 'Linux', duration: 'Not set', fee: null },
    { id: 2, name: 'AWS', duration: 'Not set', fee: null },
    { id: 3, name: 'DevOps', duration: 'Not set', fee: null },
    { id: 4, name: 'Hardware & Networking', duration: 'Not set', fee: null },
    { id: 5, name: 'MS Office', duration: 'Not set', fee: null },
    { id: 6, name: 'Web Development', duration: 'Not set', fee: null },
    { id: 7, name: 'Data Science & AI', duration: '6 Months', fee: 35000 }
  ])

  // Batches State
  const [batches, setBatches] = useState([])

  // Attendance State
  const [attendanceRecords, setAttendanceRecords] = useState(() => {
    try {
      const savedAttendance = localStorage.getItem('attendanceRecords')
      return savedAttendance ? JSON.parse(savedAttendance) : []
    } catch (error) {
      console.error('Error loading attendance:', error)
      return []
    }
  })

  // Save Attendance
  useEffect(() => {
    localStorage.setItem(
      'attendanceRecords',
      JSON.stringify(attendanceRecords)
    )
  }, [attendanceRecords])

  // Fee Payments State
  const [feePayments, setFeePayments] = useState(() => {
    try {
      const savedPayments = localStorage.getItem('feePayments')
      const parsed = savedPayments ? JSON.parse(savedPayments) : []

      return Array.isArray(parsed) ? parsed : []
    } catch (error) {
      console.error('Error loading payments:', error)
      return []
    }
  })

  // Save Fee Payments
  useEffect(() => {
    localStorage.setItem(
      'feePayments',
      JSON.stringify(feePayments)
    )
  }, [feePayments])

  // Add Batch
  const addBatch = (newBatch) => {
    setBatches((prev) => [...prev, newBatch])
  }

  // Update Batch
  const updateBatch = (id, updatedData) => {
    setBatches((prev) =>
      prev.map((batch) =>
        batch.id === id
          ? { ...batch, ...updatedData }
          : batch
      )
    )
  }

  // Delete Batch
  const deleteBatch = (id) => {
    setBatches((prev) =>
      prev.filter((batch) => batch.id !== id)
    )
  }

  // Add Student
  const addStudent = (newStudent) => {
    setStudents((prev) => [...prev, newStudent])
  }

  // Update Student
  const updateStudent = (id, updatedData) => {
    setStudents((prev) =>
      prev.map((student) =>
        student.id === id
          ? { ...student, ...updatedData }
          : student
      )
    )
  }

  // Delete Student
  const deleteStudent = (id) => {
    setStudents((prev) =>
      prev.filter((student) => student.id !== id)
    )
  }

  // Save Attendance
  const saveAttendance = (newRecord) => {
    setAttendanceRecords((prev) => {
      const existingRecord = prev.find(
        (record) =>
          record.batchName === newRecord.batchName &&
          record.date === newRecord.date
      )

      if (existingRecord) {
        return prev.map((record) =>
          record.batchName === newRecord.batchName &&
          record.date === newRecord.date
            ? newRecord
            : record
        )
      }

      return [...prev, newRecord]
    })
  }

  // Add Course
  const addCourse = (newCourse) => {
    setCourses((prev) => [...prev, newCourse])
  }

  // Update Course
  const updateCourse = (id, updatedData) => {
    setCourses((prev) =>
      prev.map((course) =>
        course.id === id
          ? { ...course, ...updatedData }
          : course
      )
    )
  }

  // Delete Course
  const deleteCourse = (id) => {
    setCourses((prev) =>
      prev.filter((course) => course.id !== id)
    )
  }

  return (
    <BrowserRouter>
      <Header />

      <div className="layout">
        <Sidebar />

        <Routes>

          {/* Dashboard */}
          <Route
            path="/"
            element={
              <Dashboard
                students={students}
                courses={courses}
              />
            }
          />

          {/* Students */}
          <Route
            path="/students"
            element={
              <Students
                students={students}
                courses={courses}
                batches={batches}
                onAddStudent={addStudent}
                onUpdateStudent={updateStudent}
                onDeleteStudent={deleteStudent}
              />
            }
          />

          {/* Courses */}
          <Route
            path="/courses"
            element={
              <Courses
                courses={courses}
                onAddCourse={addCourse}
                onUpdateCourse={updateCourse}
                onDeleteCourse={deleteCourse}
              />
            }
          />

          {/* Batches */}
          <Route
            path="/batches"
            element={
              <Batches
                batches={batches}
                courses={courses}
                onAddBatch={addBatch}
                onUpdateBatch={updateBatch}
                onDeleteBatch={deleteBatch}
              />
            }
          />

          {/* Attendance */}
          <Route
            path="/attendance"
            element={
              <Attendance
                students={students}
                batches={batches}
                attendanceRecords={attendanceRecords}
                onSaveAttendance={saveAttendance}
              />
            }
          />

          {/* Fees */}
          <Route
            path="/fees"
            element={
              <Fees
                students={students}
                courses={courses}
                feePayments={feePayments}
                setFeePayments={setFeePayments}
              />
            }
          />

          {/* Reports */}
          <Route
            path="/reports"
            element={
              <Reports
                students={students}
                courses={courses}
                feePayments={feePayments}
              />
            }
          />

          {/* Settings */}
          <Route
            path="/settings"
            element={<Settings />}
          />

          {/* Not Found */}
          <Route
            path="*"
            element={<NotFound />}
          />

        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App
