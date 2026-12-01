
import { useState } from 'react'
import './Fees.css'

function getTodayDate() {
  const today = new Date()
  const year = today.getFullYear()
  const month = String(today.getMonth() + 1).padStart(2, '0')
  const day = String(today.getDate()).padStart(2, '0')

  return `${year}-${month}-${day}`
}

function Fees({ students = [], courses = [], feePayments = [], setFeePayments }) {

  // Payment Form State
  const [selectedStudentId, setSelectedStudentId] = useState('')
  const [amount, setAmount] = useState('')
  const [paymentDate, setPaymentDate] = useState(getTodayDate())
  const [paymentMethod, setPaymentMethod] = useState('Cash')
  const [editingId, setEditingId] = useState(null)

  // Find Selected Student
  const selectedStudent = students.find(
    (student) =>
      String(student.id) === selectedStudentId
  )

  // Find Student Course
  const selectedCourse = courses.find(
    (course) =>
      course.name === selectedStudent?.course
  )

  // Get Student Payments
  const studentPayments = feePayments.filter(
    (payment) =>
      String(payment.studentId) === selectedStudentId
  )

  // Calculate Total Course Fee
  const studentTotalFee = Number(selectedCourse?.fee) || 0

  // Exclude the currently edited payment while validating
  const studentPaidFee = studentPayments
    .filter((payment) => payment.id !== editingId)
    .reduce(
      (total, payment) => total + Number(payment.amount),
      0
    )

  const studentPendingFee = Math.max(
    0,
    studentTotalFee - studentPaidFee
  )

  // Calculate Overall Total Fees
  const totalFees = students.reduce((total, student) => {
    const course = courses.find(
      (item) => item.name === student.course
    )

    return total + (Number(course?.fee) || 0)
  }, 0)

  // Calculate Collected Fees
  const totalCollected = feePayments.reduce(
    (total, payment) =>
      total + Number(payment.amount),
    0
  )

  // Calculate Pending Fees
  const totalPending = students.reduce((total, student) => {
    const course = courses.find(
      (item) => item.name === student.course
    )

    const courseFee = Number(course?.fee) || 0

    const paid = feePayments
      .filter(
        (payment) =>
          String(payment.studentId) === String(student.id)
      )
      .reduce(
        (sum, payment) =>
          sum + Number(payment.amount),
        0
      )

    return total + Math.max(0, courseFee - paid)
  }, 0)

  // Get Student Payment Status
  const getPaymentStatus = (studentId) => {
    const student = students.find(
      (item) => String(item.id) === String(studentId)
    )

    const course = courses.find(
      (item) => item.name === student?.course
    )

    const totalFee = Number(course?.fee) || 0

    const paid = feePayments
      .filter(
        (payment) =>
          String(payment.studentId) === String(studentId)
      )
      .reduce(
        (sum, payment) =>
          sum + Number(payment.amount),
        0
      )

    if (!totalFee) return 'Not Set'
    if (paid >= totalFee) return 'Paid'
    if (paid > 0) return 'Partial'

    return 'Pending'
  }

  // Reset Payment Form
  const resetForm = () => {
    setSelectedStudentId('')
    setAmount('')
    setPaymentDate(getTodayDate())
    setPaymentMethod('Cash')
    setEditingId(null)
  }

  // Add or Update Payment
  const handleSubmit = (e) => {
    e.preventDefault()

    if (!selectedStudent) {
      alert('Please select a student')
      return
    }

    if (!selectedCourse || !Number(selectedCourse.fee)) {
      alert('Course fee is not set. Please update the course fee first.')
      return
    }

    const paymentAmount = Number(amount)

    if (!Number.isFinite(paymentAmount) || paymentAmount <= 0) {
      alert('Please enter a valid payment amount')
      return
    }

    if (paymentAmount > studentPendingFee) {
      alert('Payment cannot be greater than pending fees')
      return
    }

    if (!paymentDate) {
      alert('Please select payment date')
      return
    }

    const paymentData = {
      id: editingId !== null ? editingId : Date.now(),
      studentId: selectedStudent.id,
      studentName: selectedStudent.name,
      courseName: selectedCourse.name,
      amount: paymentAmount,
      date: paymentDate,
      method: paymentMethod
    }

    if (editingId !== null) {
      setFeePayments((prev) =>
        prev.map((payment) =>
          payment.id === editingId
            ? paymentData
            : payment
        )
      )

      alert('Payment updated successfully!')
    } else {
      setFeePayments((prev) => [
        ...prev,
        paymentData
      ])

      alert('Payment added successfully!')
    }

    resetForm()
  }

  // Edit Payment
  const handleEdit = (payment) => {
    setEditingId(payment.id)
    setSelectedStudentId(String(payment.studentId))
    setAmount(String(payment.amount))
    setPaymentDate(payment.date)
    setPaymentMethod(payment.method)
  }

  // Delete Payment
  const handleDelete = (id) => {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this payment?'
    )

    if (!confirmDelete) return

    setFeePayments((prev) =>
      prev.filter((payment) => payment.id !== id)
    )

    if (editingId === id) {
      resetForm()
    }

    alert('Payment deleted successfully!')
  }

  return (
    <main className="content fees-page">

      <h1>Fees Management</h1>
      <p>Manage student fees and payments</p>

      {/* Fee Summary Cards */}
      <section className="fee-summary">

        <div className="fee-card">
          <h3>Total Fees</h3>
          <h2>
            ₹{totalFees.toLocaleString('en-IN')}
          </h2>
        </div>

        <div className="fee-card">
          <h3>Collected Fees</h3>
          <h2>
            ₹{totalCollected.toLocaleString('en-IN')}
          </h2>
        </div>

        <div className="fee-card">
          <h3>Pending Fees</h3>
          <h2>
            ₹{totalPending.toLocaleString('en-IN')}
          </h2>
        </div>

        <div className="fee-card">
          <h3>Total Payments</h3>
          <h2>{feePayments.length}</h2>
        </div>

      </section>

      {/* Payment Form */}
      <section className="fee-form">

        <h2>
          {editingId !== null ? 'Edit Payment' : 'Record Fee Payment'}
        </h2>

        <form onSubmit={handleSubmit}>

          <label>Select Student</label>

          <select
            value={selectedStudentId}
            onChange={(e) =>
              setSelectedStudentId(e.target.value)
            }
            required
          >
            <option value="">Select Student</option>

            {students.map((student) => (
              <option
                key={student.id}
                value={String(student.id)}
              >
                {student.name}
              </option>
            ))}

          </select>

          {/* Student Fee Details */}
          {selectedStudent && (

            <div className="student-fee-details">

              <p>
                Course:
                <strong>
                  {selectedCourse?.name || 'Not found'}
                </strong>
              </p>

              <p>
                Total Course Fee:
                <strong>
                  ₹{studentTotalFee.toLocaleString('en-IN')}
                </strong>
              </p>

              <p>
                Already Paid:
                <strong>
                  ₹{studentPaidFee.toLocaleString('en-IN')}
                </strong>
              </p>

              <p>
                Pending Amount:
                <strong>
                  ₹{studentPendingFee.toLocaleString('en-IN')}
                </strong>
              </p>

              {!selectedCourse?.fee && (
                <p className="fee-warning">
                  Please set the course fee first.
                </p>
              )}

            </div>

          )}

          <label>Payment Amount (₹)</label>

          <input
            type="number"
            placeholder="Enter payment amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            min="1"
            required
          />

          <label>Payment Date</label>

          <input
            type="date"
            value={paymentDate}
            onChange={(e) =>
              setPaymentDate(e.target.value)
            }
            required
          />

          <label>Payment Method</label>

          <select
            value={paymentMethod}
            onChange={(e) =>
              setPaymentMethod(e.target.value)
            }
          >
            <option value="Cash">Cash</option>
            <option value="UPI">UPI</option>
            <option value="Bank Transfer">Bank Transfer</option>
            <option value="Card">Card</option>
          </select>

          <button
            type="submit"
            className="save-fee-btn"
          >
            {editingId !== null ? 'Update Payment' : 'Add Payment'}
          </button>

          {editingId !== null && (
            <button
              type="button"
              className="cancel-fee-btn"
              onClick={resetForm}
            >
              Cancel Edit
            </button>
          )}

        </form>

      </section>

      {/* Student Fee Status */}
      <section className="fee-history">

        <h2>Student Fee Status</h2>

        <div className="table-container">

          <table>
            <thead>
              <tr>
                <th>Student Name</th>
                <th>Course</th>
                <th>Total Fees</th>
                <th>Paid Fees</th>
                <th>Remaining Fees</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>

              {students.map((student) => {

                const course = courses.find(
                  (item) => item.name === student.course
                )

                const total = Number(course?.fee) || 0

                const paid = feePayments
                  .filter(
                    (payment) =>
                      String(payment.studentId) === String(student.id)
                  )
                  .reduce(
                    (sum, payment) =>
                      sum + Number(payment.amount),
                    0
                  )

                const pending = Math.max(0, total - paid)
                const status = getPaymentStatus(student.id)

                return (
                  <tr key={student.id}>
                    <td>{student.name}</td>
                    <td>{student.course || 'Not set'}</td>
                    <td>₹{total.toLocaleString('en-IN')}</td>
                    <td>₹{paid.toLocaleString('en-IN')}</td>
                    <td>₹{pending.toLocaleString('en-IN')}</td>
                    <td>
                      <span className={`payment-status ${status.toLowerCase().replace(' ', '-')}`}>
                        {status}
                      </span>
                    </td>
                  </tr>
                )
              })}

              {students.length === 0 && (
                <tr>
                  <td colSpan="6">
                    No students found.
                  </td>
                </tr>
              )}

            </tbody>
          </table>

        </div>

      </section>

      {/* Payment History */}
      <section className="fee-history">

        <h2>Payment History</h2>

        <div className="table-container">

          <table>

            <thead>
              <tr>
                <th>Student Name</th>
                <th>Course</th>
                <th>Amount</th>
                <th>Date</th>
                <th>Payment Method</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>

              {feePayments.map((payment) => (

                <tr key={payment.id}>

                  <td>{payment.studentName}</td>

                  <td>{payment.courseName}</td>

                  <td>
                    ₹{Number(payment.amount).toLocaleString('en-IN')}
                  </td>

                  <td>{payment.date}</td>

                  <td>{payment.method}</td>

                  <td>
                    <span className={`payment-status ${getPaymentStatus(payment.studentId).toLowerCase()}`}>
                      {getPaymentStatus(payment.studentId)}
                    </span>
                  </td>

                  <td className="payment-actions">

                    <button
                      type="button"
                      className="edit-payment-btn"
                      onClick={() => handleEdit(payment)}
                    >
                      Edit
                    </button>

                    <button
                      type="button"
                      className="delete-payment-btn"
                      onClick={() => handleDelete(payment.id)}
                    >
                      Delete
                    </button>

                  </td>

                </tr>

              ))}

              {feePayments.length === 0 && (
                <tr>
                  <td colSpan="7">
                    No payment records found.
                  </td>
                </tr>
              )}

            </tbody>

          </table>

        </div>

      </section>

    </main>
  )
}

export default Fees
