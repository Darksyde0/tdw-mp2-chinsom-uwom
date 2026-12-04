import { useState } from 'react'
import { Link } from 'react-router-dom'
import styles from './AuthForm.module.css'

// One form used by both Login and Register. The page passes in the
// mutation, so the form only deals with inputs, errors and loading.
export default function AuthForm({
  title,
  subtitle,
  submitLabel,
  mutation,
  onSuccess,
  switchText,
  switchLabel,
  switchTo,
}) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    mutation.mutate({ email: email.trim(), password }, { onSuccess })
  }

  return (
    <section className={styles.page}>
      <form className={styles.card} onSubmit={handleSubmit}>
        <h1 className={styles.title}>{title}</h1>
        <p className={styles.subtitle}>{subtitle}</p>

        <label className={styles.field}>
          <span>Email</span>
          <input
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
        </label>

        <label className={styles.field}>
          <span>Password</span>
          <input
            type="password"
            autoComplete={
              submitLabel === 'Log in' ? 'current-password' : 'new-password'
            }
            required
            minLength={6}
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
        </label>

        {mutation.isError && (
          <p className={styles.error} role="alert">
            {mutation.error.message}
          </p>
        )}

        <button
          type="submit"
          className={styles.submit}
          disabled={mutation.isPending}
        >
          {mutation.isPending ? 'Please wait…' : submitLabel}
        </button>

        <p className={styles.switch}>
          {switchText} <Link to={switchTo}>{switchLabel}</Link>
        </p>
      </form>
    </section>
  )
}
