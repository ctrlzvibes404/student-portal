
import './Reports.css'

function Reports({
  students = [],
  courses = [],
  feePayments = []
}) {

  // Basic Statistics
  const totalStudents = students.length
  const totalCourses = courses.length

  // Calculate Total Fees
  const totalFees = students.reduce((total, student) => {
    const course = courses.find(
      (item) => item.name === student.course
    )

    return total + (Number(course?.fee) || 0)
  }, 0)

  // Calculate Collected Fees
  const totalCollected = feePayments.reduce(
    (total, payment) =>
      total + Number(payment.amount || 0),
    0
  )

  // Calculate Pending Fees
  const totalPending = Math.max(
    0,
    totalFees - totalCollected
  )

  // Total Payments
  const totalPayments = feePayments.length

  return (
    <main className="content reports-page">

      <h1>Reports</h1>
      <p>Institute reports and statistics</p>

      {/* Reports Summary */}
      <section className="reports-summary">

        <div className="report-card">
          <h3>Total Students</h3>
          <h2>{totalStudents}</h2>
        </div>

        <div className="report-card">
          <h3>Total Courses</h3>
          <h2>{totalCourses}</h2>
        </div>

        <div className="report-card">
          <h3>Total Fees</h3>
          <h2>₹{totalFees.toLocaleString('en-IN')}</h2>
        </div>

        <div className="report-card">
          <h3>Collected Fees</h3>
          <h2>₹{totalCollected.toLocaleString('en-IN')}</h2>
        </div>

        <div className="report-card">
          <h3>Pending Fees</h3>
          <h2>₹{totalPending.toLocaleString('en-IN')}</h2>
        </div>

        <div className="report-card">
          <h3>Total Payments</h3>
          <h2>{totalPayments}</h2>
        </div>

      </section>

      {/* Course-wise Student Report */}
      <section className="report-table">

        <h2>Course-wise Student Report</h2>

        <table>
          <thead>
            <tr>
              <th>Course Name</th>
              <th>Duration</th>
              <th>Students</th>
            </tr>
          </thead>

          <tbody>

            {courses.map((course) => {

              const count = students.filter(
                (student) => student.course === course.name
              ).length

              return (
                <tr key={course.id}>
                  <td>{course.name}</td>
                  <td>{course.duration || 'Not set'}</td>
                  <td>{count}</td>
                </tr>
              )
            })}

            {courses.length === 0 && (
              <tr>
                <td colSpan="3">
                  No courses found.
                </td>
              </tr>
            )}

          </tbody>
        </table>

      </section>

      {/* Fee Collection Report */}
      <section className="report-table">

        <h2>Fee Collection Report</h2>

        <table>
          <thead>
            <tr>
              <th>Student Name</th>
              <th>Course</th>
              <th>Total Fees</th>
              <th>Paid Fees</th>
              <th>Pending Fees</th>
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
                    sum + Number(payment.amount || 0),
                  0
                )

              const pending = Math.max(0, total - paid)

              return (
                <tr key={student.id}>
                  <td>{student.name}</td>
                  <td>{student.course || 'Not set'}</td>
                  <td>₹{total.toLocaleString('en-IN')}</td>
                  <td>₹{paid.toLocaleString('en-IN')}</td>
                  <td>₹{pending.toLocaleString('en-IN')}</td>
                </tr>
              )
            })}

            {students.length === 0 && (
              <tr>
                <td colSpan="5">
                  No student records found.
                </td>
              </tr>
            )}

          </tbody>
        </table>

      </section>

    </main>
  )
}

export default Reports
