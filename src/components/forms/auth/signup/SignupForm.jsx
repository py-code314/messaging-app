/* ------------------------- Styles ------------------------------- */
import styles from './SignupForm.module.css'
/* ------------------------- Icons -------------------------------- */
// import checkMarkIcon from '../../../../assets/icons/icon-checkmark.svg'
// import errorIcon from '../../../../assets/icons/icon-error.svg'
/* ------------------------- Hooks -------------------------------- */
import { useRef, useEffect, useState, useCallback } from 'react'
/* ----------------------- Components ----------------------------- */
import Button from '../../../core/button/Button'
/* ------------------------ Functions ----------------------------- */

const SignupForm = () => {
  const firstNameInputRef = useRef(null)

  // State variables
  const defaultSignupFormData = {
    firstName: '',
    lastName: '',
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
  }
  const [signupFormData, setSignupFormData] = useState(defaultSignupFormData)

  useEffect(() => {
    // Focus first name field after page load
    if (firstNameInputRef.current) {
      firstNameInputRef.current.focus()
    }
  }, [])

  // Handle form fields
  const handleFirstNameChange = useCallback(
    (e) => {
      const firstName = e.target.value
      setSignupFormData((prevFormData) => ({
        ...prevFormData,
        firstName,
      }))
    },
    [setSignupFormData]
  )

  const handleLastNameChange = useCallback(
    (e) => {
      const lastName = e.target.value
      setSignupFormData((prevFormData) => ({
        ...prevFormData,
        lastName,
      }))
    },
    [setSignupFormData]
  )

  const handleUsernameChange = useCallback(
    (e) => {
      const username = e.target.value
      setSignupFormData((prevFormData) => ({
        ...prevFormData,
        username,
      }))
    },
    [setSignupFormData]
  )

  const handleEmailChange = useCallback(
    (e) => {
      const email = e.target.value
      setSignupFormData((prevFormData) => ({
        ...prevFormData,
        email,
      }))
    },
    [setSignupFormData]
  )

  const handlePasswordChange = useCallback(
    (e) => {
      const password = e.target.value
      setSignupFormData((prevFormData) => ({
        ...prevFormData,
        password,
      }))
    },
    [setSignupFormData]
  )

  const handleConfirmPasswordChange = useCallback(
    (e) => {
      const confirmPassword = e.target.value
      //  const password = signupFormData.password
      setSignupFormData((prevFormData) => ({
        ...prevFormData,
        confirmPassword,
      }))
    },
    [setSignupFormData]
  )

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
              value={signupFormData.firstName}
              onChange={handleFirstNameChange}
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
              value={signupFormData.lastName}
              onChange={handleLastNameChange}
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
              value={signupFormData.username}
              onChange={handleUsernameChange}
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
              value={signupFormData.email}
              onChange={handleEmailChange}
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
              value={signupFormData.password}
              onChange={handlePasswordChange}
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
              value={signupFormData.confirmPassword}
              onChange={handleConfirmPasswordChange}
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
