
import { useState, useEffect } from 'react'
import './Settings.css'

// Load saved settings safely
const loadSettings = (key, defaultValue) => {
  try {
    const saved = localStorage.getItem(key)
    return saved ? { ...defaultValue, ...JSON.parse(saved) } : defaultValue
  } catch (error) {
    console.error('Error loading settings:', error)
    return defaultValue
  }
}

function Settings() {

  // Institute Profile
  const [institute, setInstitute] = useState(() =>
    loadSettings('instituteSettings', {
      name: 'Single Click Institute',
      address: '',
      phone: '',
      email: ''
    })
  )

  // Admin Profile
  const [admin, setAdmin] = useState(() =>
    loadSettings('adminSettings', {
      name: '',
      phone: '',
      email: ''
    })
  )

  // Password
  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')

  const [message, setMessage] = useState('')

  // Save institute and admin settings
  const handleSaveSettings = (e) => {
    e.preventDefault()

    try {
      localStorage.setItem('instituteSettings', JSON.stringify(institute))
      localStorage.setItem('adminSettings', JSON.stringify(admin))

      setMessage('Settings saved successfully!')
    } catch (error) {
      console.error('Error saving settings:', error)
      setMessage('Unable to save settings.')
    }
  }

  // Change Password
  const handleChangePassword = (e) => {
    e.preventDefault()

    const savedPassword = localStorage.getItem('adminPassword')

    // First-time password setup
    if (!savedPassword) {
      if (currentPassword.trim() !== '') {
        setMessage('No password is configured yet. Leave Current Password empty.')
        return
      }
    } else if (currentPassword !== savedPassword) {
      setMessage('Current password is incorrect.')
      return
    }

    if (newPassword.length < 6) {
      setMessage('New password must contain at least 6 characters.')
      return
    }

    if (newPassword !== confirmPassword) {
      setMessage('New password and confirm password do not match.')
      return
    }

    localStorage.setItem('adminPassword', newPassword)

    setCurrentPassword('')
    setNewPassword('')
    setConfirmPassword('')

    setMessage('Password updated successfully!')
  }

  useEffect(() => {
    if (!message) return

    const timeout = setTimeout(() => {
      setMessage('')
    }, 4000)

    return () => clearTimeout(timeout)
  }, [message])

  return (
    <main className="content settings-page">

      <h1>Settings</h1>
      <p className="settings-subtitle">Manage your institute and admin settings</p>

      {message && (
        <div className="settings-message" role="status">
          {message}
        </div>
      )}

      <form onSubmit={handleSaveSettings}>

        {/* Institute Profile */}
        <section className="settings-card">

          <h2>Institute Profile</h2>

          <div className="settings-grid">

            <div className="settings-field">
              <label>Institute Name</label>
              <input
                type="text"
                value={institute.name}
                onChange={(e) =>
                  setInstitute({ ...institute, name: e.target.value })
                }
                placeholder="Enter institute name"
                required
              />
            </div>

            <div className="settings-field">
              <label>Phone Number</label>
              <input
                type="tel"
                value={institute.phone}
                onChange={(e) =>
                  setInstitute({ ...institute, phone: e.target.value })
                }
                placeholder="Enter phone number"
              />
            </div>

            <div className="settings-field">
              <label>Email Address</label>
              <input
                type="email"
                value={institute.email}
                onChange={(e) =>
                  setInstitute({ ...institute, email: e.target.value })
                }
                placeholder="Enter institute email"
              />
            </div>

            <div className="settings-field">
              <label>Institute Address</label>
              <textarea
                value={institute.address}
                onChange={(e) =>
                  setInstitute({ ...institute, address: e.target.value })
                }
                placeholder="Enter institute address"
                rows="3"
              />
            </div>

          </div>
        </section>

        {/* Admin Profile */}
        <section className="settings-card">

          <h2>Admin Profile</h2>

          <div className="settings-grid">

            <div className="settings-field">
              <label>Admin Name</label>
              <input
                type="text"
                value={admin.name}
                onChange={(e) =>
                  setAdmin({ ...admin, name: e.target.value })
                }
                placeholder="Enter admin name"
              />
            </div>

            <div className="settings-field">
              <label>Admin Phone</label>
              <input
                type="tel"
                value={admin.phone}
                onChange={(e) =>
                  setAdmin({ ...admin, phone: e.target.value })
                }
                placeholder="Enter admin phone"
              />
            </div>

            <div className="settings-field">
              <label>Admin Email</label>
              <input
                type="email"
                value={admin.email}
                onChange={(e) =>
                  setAdmin({ ...admin, email: e.target.value })
                }
                placeholder="Enter admin email"
              />
            </div>

          </div>
        </section>

        <button type="submit" className="settings-save-btn">
          Save Settings
        </button>

      </form>

      {/* Change Password */}
      <form onSubmit={handleChangePassword}>
        <section className="settings-card password-card">

          <h2>Change Password</h2>

          <div className="settings-grid">

            <div className="settings-field">
              <label>Current Password</label>
              <input
                type="password"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                placeholder="Enter current password"
                autoComplete="current-password"
              />
              <small>
                Leave empty when setting your password for the first time.
              </small>
            </div>

            <div className="settings-field">
              <label>New Password</label>
              <input
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="Enter new password"
                autoComplete="new-password"
                required
              />
            </div>

            <div className="settings-field">
              <label>Confirm New Password</label>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirm new password"
                autoComplete="new-password"
                required
              />
            </div>

          </div>

          <button type="submit" className="settings-password-btn">
            Update Password
          </button>

        </section>
      </form>

    </main>
  )
}

export default Settings
