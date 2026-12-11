import { useEffect, useState } from 'react'
import { getStaffAccess, unlockStaff, lockStaff } from '../services'
import Button from './Button'
import Spinner from './Spinner'

const formatTime = (seconds) =>
  `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`

export default function StaffGate({ children }) {
  const [access, setAccess] = useState(null)
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [now, setNow] = useState(Date.now())

  const refresh = () => getStaffAccess().then(setAccess)

  useEffect(() => { refresh() }, [])

  // While locked: tick every second, and re-check when the lock expires.
  useEffect(() => {
    if (!access?.lockedUntil) return
    const id = setInterval(() => {
      setNow(Date.now())
      if (Date.now() >= access.lockedUntil) refresh()
    }, 1000)
    return () => clearInterval(id)
  }, [access?.lockedUntil])

  async function handleSubmit(e) {
    e.preventDefault()
    const res = await unlockStaff(password)
    setPassword('')
    if (res.ok) setError('')
    else if (res.error === 'WRONG_PASSWORD')
      setError(`Wrong password. ${res.attemptsLeft} attempt(s) left.`)
    else setError('')
    refresh()
  }

  async function handleLock() {
    await lockStaff()
    refresh()
  }

  if (!access) return <Spinner />

  if (access.unlocked) {
    return (
      <>
        <div className="container pt-3 text-end">
          <Button variant="secondary" onClick={handleLock}>Lock panel</Button>
        </div>
        {children}
      </>
    )
  }

  const secondsLeft = access.lockedUntil
    ? Math.max(0, Math.ceil((access.lockedUntil - now) / 1000))
    : 0

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-12 col-md-6 col-lg-4">
          <div className="card">
            <div className="card-body">
              <h1 className="h4">Staff access</h1>
              <p className="text-muted">Enter the staff password to manage the queue.</p>

              {access.lockedUntil ? (
                <div className="alert alert-danger mb-0">
                  Too many failed attempts. Try again in {formatTime(secondsLeft)}.
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <input
                    type="password"
                    className="form-control mb-2"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    autoComplete="off"
                    autoFocus
                  />
                  {error && <div className="alert alert-warning py-2">{error}</div>}
                  <Button type="submit" disabled={!password}>Unlock</Button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}