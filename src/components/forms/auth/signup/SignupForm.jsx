/* ------------------------- Styles ------------------------------- */
import styles from './SignupForm.module.css'
/* ------------------------- Icons -------------------------------- */
// import checkMarkIcon from '../../../../assets/icons/icon-checkmark.svg'
// import errorIcon from '../../../../assets/icons/icon-error.svg'
/* ------------------------- Hooks -------------------------------- */
import { useRef, useEffect } from 'react'
/* ----------------------- Components ----------------------------- */
import Button from '../../../core/button/Button'
/* ------------------------ Functions ----------------------------- */

const SignupForm = () => {
  const firstNameInputRef = useRef(null)

  useEffect(() => {
    // Focus first name field after page load
    if (firstNameInputRef.current) {
      firstNameInputRef.current.focus()
    }
  }, [])

  return (
    <div className={styles.formContainer}>
      {/* Sign-up form */}
      <form
        className={styles.form}
        noValidate
        // onSubmit={handleFormSubmit}
      >
        {/* First name */}
        <div className={styles.formControl}>
          <label htmlFor="firstName" className={styles.formLabel}>
            First Name <span>*</span>
          </label>

          <div className={styles.formValid}>
            <input
              type="text"
              name="firstName"
              id="firstName"
              placeholder="Michael"
              className={styles.formInput}
              autoComplete="given-name"

              required
              ref={firstNameInputRef}
            />
          </div>
        </div>

        {/* Last name  */}
        <div className={styles.formControl}>
          <label htmlFor="lastName" className={styles.formLabel}>
            Last Name <span>*</span>
          </label>

          <div className={styles.formValid}>
            <input
              type="text"
              name="lastName"
              id="lastName"
              placeholder="Scott"
              className={styles.formInput}
              autoComplete="family-name"
              required
            />
          </div>
        </div>

        {/* User name  */}
        <div className={styles.formControl}>
          <label htmlFor="username" className={styles.formLabel}>
            Username <span>*</span>
          </label>

          <div className={styles.formValid}>
            <input
              type="text"
              name="username"
              id="username"
              placeholder="mike"
              className={styles.formInput}
              autoComplete="username"
              required
            />
          </div>
        </div>

        {/* Email input */}
        <div className={styles.formControl}>
          <label htmlFor="email" className={styles.formLabel}>
            Email <span>*</span>
          </label>
          <p className={styles.formHint} id="email-hint">
            Eg. michael.scott@example.com
          </p>

          <div className={styles.formValid}>
            <input
              type="email"
              name="email"
              id="email"
              placeholder="michael.scott@gmail.com"
              className={styles.formInput}
              autoComplete="email"
              inputMode="email"
              required
            />
          </div>
        </div>

        {/* Password */}
        <div className={styles.formControl}>
          <label className={styles.formLabel} htmlFor="password">
            Password <span>*</span>
          </label>
          <p className={styles.formHint}>
            Minimum 8 characters with at least one lowercase (a - z) and one
            uppercase (A - Z) letter, one number (0 - 9), and one special
            character (!@#$%^&amp;*)
          </p>
          <div className={styles.formValid}>
            <input
              className={styles.formInput}
              id="password"
              name="password"
              type="password"
              min={8}
              placeholder="#tMz6YjYqm$G234m"
              pattern="^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*]).{8,}$"
              autoComplete="new-password"
              required
            />
          </div>
        </div>

        {/* Confirm password */}
        <div className={styles.formControl}>
          <label className={styles.formLabel} htmlFor="confirmPassword">
            Confirm Password <span>*</span>
          </label>
          <div className={styles.formValid}>
            <input
              className={styles.formInput}
              id="confirmPassword"
              name="confirmPassword"
              type="password"
              min={8}
              placeholder="#tMz6YjYqm$G234m"
              autoComplete="new-password"
              required
            />
          </div>
        </div>

        {/* Sign up button */}
        <Button className="signupBtn" title="Signup" type="submit">
          Get Started
        </Button>
      </form>
    </div>
  )
}

export default SignupForm
