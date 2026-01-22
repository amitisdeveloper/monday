import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Mail, Lock, AlertCircle } from 'lucide-react'
import Button from '../components/Button'
import Input from '../components/Input'
import { login } from '../services/authService'

export default function Login() {
  const navigate = useNavigate()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setIsLoading(true)

    try {
      const data = await login({ username, password });

      localStorage.setItem('auth', JSON.stringify({
        token: (data as any).token || 'mock-token',
        user: (data as any).user || { id: (data as any).id, name: username, role: 'admin' }
      }))
      navigate('/newdashboard', { replace: true })
    } catch (err) {
      setError('Failed to connect to server. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-500 via-primary-600 to-primary-700 flex items-center justify-center p-md">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-2xl shadow-2xl p-2xl space-y-lg">
          <div className="text-center space-y-md">
            <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl flex items-center justify-center text-white text-2xl font-bold mx-auto">
              M
            </div>
            <div>
              <h1 className="text-heading-3 text-neutral-900">Welcome Back</h1>
              <p className="text-body text-neutral-600 mt-sm">
                Sign in to your account to continue
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-md">
            {error && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-md flex items-start gap-md">
                <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-xs" />
                <p className="text-sm text-red-700">{error}</p>
              </div>
            )}

            <Input
              label="Username"
              type="text"
              placeholder="admin"
              icon={<Mail className="w-4 h-4" />}
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />

            <Input
              label="Password"
              type="password"
              placeholder="Enter your password"
              icon={<Lock className="w-4 h-4" />}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-sm cursor-pointer">
                <input type="checkbox" className="rounded" />
                <span className="text-neutral-700">Remember me</span>
              </label>
              <button type="button" className="text-primary-600 hover:text-primary-700 font-medium">
                Forgot password?
              </button>
            </div>

            <Button
              type="submit"
              fullWidth
              size="lg"
              isLoading={isLoading}
            >
              Sign In
            </Button>
          </form>

          <p className="text-center text-sm text-neutral-600">
            Don&apos;t have an account?{' '}
            <button className="text-primary-600 hover:text-primary-700 font-medium">
              Sign up
            </button>
          </p>
        </div>

        <p className="text-center text-sm text-primary-100 mt-lg">
          Demo Credentials: admin/admin123 or alice/alice123
        </p>
      </div>
    </div>
  )
}
