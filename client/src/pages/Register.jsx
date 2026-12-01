import { useState, useEffect } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { dashboardPathForRole } from '../utils/dashboardPath'
import { Button, Field, Input, Alert, Select } from '../components/ui'
import api from '../api/axios'

const CATEGORY_CONTEXT = {
  cybersecurity: {
    label: 'Cybersecurity',
    intro: 'Start building real security skills — network defense, ethical hacking, and compliance.',
  },
  development: {
    label: 'Development',
    intro: 'Start building real software skills — frontend, backend, and full-stack projects.',
  },
  networking: {
    label: 'Networking',
    intro: 'Start building real networking skills — routing, switching, and cloud infrastructure.',
  },
  creative: {
    label: 'Creative Works',
    intro: 'Start building real creative skills — design, motion, and digital content creation.',
  },
}

function Register() {
  const { register } = useAuth()
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [categoryId, setCategoryId] = useState('')
  const [error, setError] = useState(null)
  const [submitting, setSubmitting] = useState(false)
  const [categories, setCategories] = useState([])
  const [categoriesLoading, setCategoriesLoading] = useState(true)

  const categorySlug = searchParams.get('category')
  const categoryContext = CATEGORY_CONTEXT[categorySlug] ?? null

  // Fetch available categories for the registration selector.
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await api.get('/categories')
        setCategories(res.data.categories || [])
      } catch {
        setCategories([])
      } finally {
        setCategoriesLoading(false)
      }
    }

    fetchCategories()
  }, [])

  // ══ handlers ══

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError(null)

    if (!categoryId) {
      setError('Please select a category before registering.')
      return
    }

    setSubmitting(true)
    try {
      const { user } = await register(name, email, password, categoryId)
      navigate(dashboardPathForRole(user.role))
    } catch (err) {
      setError(err.response?.data?.error || 'Registration failed. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="page-shell min-h-screen flex flex-col">
      <header className="relative z-[1] w-[min(1200px,calc(100%-48px))] mx-auto pt-[22px] pb-2.5 flex items-center justify-between border-b border-[rgba(148,175,211,0.15)]">
        <div className="inline-flex items-center gap-2.5">
          <div className="bg-gradient-to-br from-cyan-default to-cyan-strong text-[#021522] font-black text-[0.8rem] rounded-lg grid place-items-center w-7 h-7 shadow-[0_0_20px_rgba(56,215,255,0.35)]">
            IS
          </div>
          <span className="font-semibold">IS Hub Academy</span>
        </div>

        <Link to="/login" className="btn btn-ghost">
          Login
        </Link>
      </header>

      <main className="relative z-[1] flex-1 flex items-center justify-center p-6 py-12">
        <div
          aria-hidden="true"
          className="absolute top-[8%] left-1/2 -translate-x-1/2 w-[420px] h-[220px] rounded-[50%] bg-[radial-gradient(circle,rgba(45,212,167,0.22),transparent_60%)] blur-[24px] pointer-events-none animate-float-glow"
        />

        <div className="w-full max-w-md panel-strong p-8 md:p-10 flex flex-col gap-7 animate-fade-up shadow-[0_20px_60px_rgba(2,11,23,0.6),0_0_40px_rgba(13,190,255,0.08)]">
          <div>
            <p className="eyebrow text-green-default">{categoryContext ? `Join ${categoryContext.label}` : 'Get started'}</p>
            <h1 className="text-2xl md:text-3xl font-black tracking-tight m-0">
              Create your account
            </h1>
            <span className="block text-sm text-muted mt-1.5">
              {categoryContext ? categoryContext.intro : 'Join IS Hub Academy and start building real skills.'}
            </span>
          </div>

          <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
            <Field label="First Name" htmlFor="register-name">
              <Input
                id="register-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="John"
                required
              />
            </Field>

            <Field label="Email" htmlFor="register-email">
              <Input
                id="register-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="john@example.com"
                required
              />
            </Field>

            <Field label="Password" htmlFor="register-password">
              <Input
                id="register-password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Min. 6 characters"
                required
              />
            </Field>

            <Field label="Category" htmlFor="register-category">
              <Select
                id="register-category"
                value={categoryId}
                onChange={(e) => setCategoryId(e.target.value)}
                required
              >
                <option value="">Select a category</option>
                {categoriesLoading ? (
                  <option disabled>Loading categories…</option>
                ) : (
                  categories.map((category) => (
                    <option key={category.id} value={category.id}>
                      {category.name}
                    </option>
                  ))
                )}
              </Select>
            </Field>

            {error && <Alert tone="error">{error}</Alert>}

            <Button
              type="submit"
              className="mt-1 w-full"
              size="lg"
              disabled={submitting}
            >
              {submitting ? (
                <>
                  <span
                    className="mr-2 h-3.5 w-3.5 animate-spin rounded-full border-2 border-cyan-default border-t-transparent"
                    aria-hidden="true"
                  />
                  Creating account…
                </>
              ) : (
                'Register'
              )}
            </Button>
          </form>

          <p className="m-0 text-center text-sm text-muted pt-4 border-t border-[rgba(143,170,205,0.1)]">
            Already have an account?{' '}
            <Link to="/login" className="no-underline font-semibold text-cyan-default hover:text-cyan-strong transition-colors">
              Login
            </Link>
          </p>
        </div>
      </main>
    </div>
  )
}

export default Register
