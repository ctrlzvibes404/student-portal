
import StatCard from '../components/StatCard.jsx'

function Dashboard({ students, courses }) {

  // Latest five students
  const recentStudents = [...students]
    .sort((a, b) => b.id - a.id)
    .slice(0, 5)

  // Calculate students in each course
  const courseStatistics = courses.map((course) => ({
    ...course,
    studentCount: students.filter(
      (student) => student.course === course.name
    ).length
  }))

  return (
    <main className="content">

      <h1>Dashboard</h1>
      <p>Manage your institute students</p>

      {/* Statistics Cards */}
      <div className="cards">

        <StatCard
          title="Total Students"
          value={students.length}
        />

        <StatCard
          title="Total Courses"
          value={courses.length}
        />

      </div>

      {/* Course Statistics */}
      <section className="student-list">

        <h2>Course-wise Student Statistics</h2>

        <table>
          <thead>
            <tr>
              <th>Course Name</th>
              <th>Duration</th>
              <th>Course Fees</th>
              <th>Total Students</th>
            </tr>
          </thead>

          <tbody>

            {courseStatistics.map((course) => (
              <tr key={course.id}>
                <td>{course.name}</td>
                <td>{course.duration}</td>
                <td>
                  {course.fee !== null
                    ? `₹${course.fee.toLocaleString('en-IN')}`
                    : 'Not set'}
                </td>
                <td>{course.studentCount}</td>
              </tr>
            ))}

            {courses.length === 0 && (
              <tr>
                <td colSpan="4">No courses available.</td>
              </tr>
            )}

          </tbody>
        </table>

      </section>

      {/* Recent Students */}
      <section className="student-list">

        <h2>Recent Student Registrations</h2>

        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Phone</th>
              <th>Course</th>
            </tr>
          </thead>

          <tbody>

            {recentStudents.map((student) => (
              <tr key={student.id}>
                <td>{student.name}</td>
                <td>{student.phone}</td>
                <td>{student.course}</td>
              </tr>
            ))}

            {recentStudents.length === 0 && (
              <tr>
                <td colSpan="3">
                  No students registered yet.
                </td>
              </tr>
            )}

          </tbody>
        </table>

      </section>

    </main>
  )
}

export default Dashboard
