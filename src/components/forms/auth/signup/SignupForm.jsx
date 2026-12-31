/* ------------------------- Styles ------------------------------- */
import styles from './SignupForm.module.css'
/* ------------------------- Icons -------------------------------- */
import checkMarkIcon from '../../../../assets/icons/icon-check-mark.svg'
import errorIcon from '../../../../assets/icons/icon-error.svg'
/* ------------------------- Hooks -------------------------------- */
import { useRef, useEffect, useState } from 'react'
// import { useNavigate } from 'react-router'
/* ----------------------- Components ----------------------------- */
import Button from '../../../core/button/Button'
/* ------------------------ Functions ----------------------------- */
import {
  validateFirstNameInput,
  validateLastNameInput,
  validateUsernameInput,
  validateEmailInput,
  validatePasswordInput,
  validateConfirmPasswordInput,
  validateForm,
  displayServerValidationErrors,
} from '../../../../utils/auth/signup/index.js'
/* ------------------------ Errors ----------------------------- */
import { ERROR_MESSAGES } from '../../../../errors/errorMessages.js'

const SignupForm = () => {
  // Refs
  const firstNameInputRef = useRef(null)

  // const navigate = useNavigate()

  // Configure API
  const baseURL = import.meta.env.VITE_REACT_APP_API_URL
  const signupEndpoint = `${baseURL}/signup`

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

  const defaultValidFormData = {
    firstName: null,
    lastName: null,
    username: null,
    email: null,
    password: null,
    confirmPassword: null,
  }
  const [validFormData, setValidFormData] = useState(defaultValidFormData)

  const defaultErrorMsgs = {
    firstName: '',
    lastName: '',
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
  }
  const [errorMsgs, setErrorMsgs] = useState(defaultErrorMsgs)

  const [signupErrorMsg, setSignupErrorMsg] = useState('')

  useEffect(() => {
    // Focus first name field after page load
    if (firstNameInputRef.current) {
      firstNameInputRef.current.focus()
    }
  }, [])

  // Handle form fields
  const handleFirstNameChange = (e) => {
    const firstName = e.target.value
    setSignupFormData((prevFormData) => ({
      ...prevFormData,
      firstName,
    }))

    validateFirstNameInput(firstName, setValidFormData, setErrorMsgs)
  }

  const handleLastNameChange = (e) => {
    const lastName = e.target.value
    setSignupFormData((prevFormData) => ({
      ...prevFormData,
      lastName,
    }))

    validateLastNameInput(lastName, setValidFormData, setErrorMsgs)
  }

  const handleUsernameChange = (e) => {
    const username = e.target.value
    setSignupFormData((prevFormData) => ({
      ...prevFormData,
      username,
    }))

    validateUsernameInput(username, setValidFormData, setErrorMsgs)
  }

  const handleEmailChange = (e) => {
    const email = e.target.value
    setSignupFormData((prevFormData) => ({
      ...prevFormData,
      email,
    }))

    validateEmailInput(email, setValidFormData, setErrorMsgs)
  }

  const handlePasswordChange = (e) => {
    const password = e.target.value
    setSignupFormData((prevFormData) => ({
      ...prevFormData,
      password,
    }))

    validatePasswordInput(password, setValidFormData, setErrorMsgs)
  }

  const handleConfirmPasswordChange = (e) => {
    const confirmPassword = e.target.value
    const password = signupFormData.password
    setSignupFormData((prevFormData) => ({
      ...prevFormData,
      confirmPassword,
    }))

    validateConfirmPasswordInput(
      confirmPassword,
      setValidFormData,
      setErrorMsgs,
      password
    )
  }

  const handleFormSubmit = async (e) => {
    e.preventDefault()
    setSignupErrorMsg('')

    // Check for empty form fields
    // const isValid = true
    const isValid = validateForm(signupFormData, setValidFormData, setErrorMsgs)

    if (!isValid) return

    try {
      const response = await fetch(signupEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(signupFormData),
      })

      const data = await response.json()

      if (!response.ok) {
        if (Array.isArray(data?.errors) && data.errors.length > 0) {
          // Display form errors under respective form fields
          displayServerValidationErrors(
            data.errors,
            setValidFormData,
            setErrorMsgs
          )
        } else {
          // Backend error message
          const backendMsg = data?.errorCode

          // Change technical backend error message into user friendly error message
          const errorMsg =
            ERROR_MESSAGES[backendMsg] ||
            'An unexpected error occurred. Please try again.'

          setSignupErrorMsg(errorMsg)
        }

        return
      }

      // Close modal if score is successfully submitted
      if (data.success) {
        // Reset state
        setSignupFormData(defaultSignupFormData)
        setValidFormData(defaultValidFormData)
        setErrorMsgs(defaultErrorMsgs)

        // Navigate to login page and show success message
        // navigate('/login', {
        //   replace: true,
        //   state: {
        //     message: '✅ Signup successful! Please log in to continue.',
        //   },
        // })
      }
    } catch (err) {
      console.error('System or Network Error:', err)

      setSignupErrorMsg('Something went wrong. Please try again.')
    }
  }

  return (
    <div className={styles.formContainer}>
      <p className={styles.instructions}>
        <span className={styles.asterisk}>*</span> All fields are required
      </p>

      {/* Display server and network errors  */}
      {signupErrorMsg && (
        <p className={styles.signupError} aria-live="polite" >
          {signupErrorMsg}
        </p>
      )}

      {/* Sign-up form */}
      <form className={styles.form} noValidate onSubmit={handleFormSubmit}>
        {/* First name */}
        <div className={styles.formControl}>
          <label htmlFor="firstName" className={styles.formLabel}>
            First Name <span className={styles.asterisk}>*</span>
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
            {validFormData.firstName && (
              <img
                className={styles.checkmark}
                aria-hidden="true"
                src={checkMarkIcon}
                alt=""
                width={25}
                height={25}
              />
            )}
          </div>
          {validFormData.firstName === false && (
            <div className={styles.formError}>
              <img
                className={styles.errorIcon}
                aria-hidden="true"
                src={errorIcon}
                alt=""
                width={16}
                height={16}
              />
              <p className={styles.formErrorMsg} aria-live="polite">
                {errorMsgs.firstName}
              </p>
            </div>
          )}
        </div>

        {/* Last name  */}
        <div className={styles.formControl}>
          <label htmlFor="lastName" className={styles.formLabel}>
            Last Name <span className={styles.asterisk}>*</span>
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
            {validFormData.lastName && (
              <img
                className={styles.checkmark}
                aria-hidden="true"
                src={checkMarkIcon}
                alt=""
                width={25}
                height={25}
              />
            )}
          </div>
          {validFormData.lastName === false && (
            <div className={styles.formError}>
              <img
                className={styles.errorIcon}
                aria-hidden="true"
                src={errorIcon}
                alt=""
                width={16}
                height={16}
              />
              <p className={styles.formErrorMsg} aria-live="polite">
                {errorMsgs.lastName}
              </p>
            </div>
          )}
        </div>

        {/* Username  */}
        <div className={styles.formControl}>
          <label htmlFor="username" className={styles.formLabel}>
            Username <span className={styles.asterisk}>*</span>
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
            {validFormData.username && (
              <img
                className={styles.checkmark}
                aria-hidden="true"
                src={checkMarkIcon}
                alt=""
                width={25}
                height={25}
              />
            )}
          </div>
          {validFormData.username === false && (
            <div className={styles.formError}>
              <img
                className={styles.errorIcon}
                aria-hidden="true"
                src={errorIcon}
                alt=""
                width={16}
                height={16}
              />
              <p className={styles.formErrorMsg} aria-live="polite">
                {errorMsgs.username}
              </p>
            </div>
          )}
        </div>

        {/* Email input */}
        <div className={styles.formControl}>
          <label htmlFor="email" className={styles.formLabel}>
            Email <span className={styles.asterisk}>*</span>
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
            {validFormData.email && (
              <img
                className={styles.checkmark}
                aria-hidden="true"
                src={checkMarkIcon}
                alt=""
                width={25}
                height={25}
              />
            )}
          </div>
          {validFormData.email === false && (
            <div className={styles.formError}>
              <img
                className={styles.errorIcon}
                aria-hidden="true"
                src={errorIcon}
                alt=""
                width={16}
                height={16}
              />
              <p className={styles.formErrorMsg} aria-live="polite">
                {errorMsgs.email}
              </p>
            </div>
          )}
        </div>

        {/* Password */}
        <div className={styles.formControl}>
          <label className={styles.formLabel} htmlFor="password">
            Password <span className={styles.asterisk}>*</span>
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
            {validFormData.password && (
              <img
                className={styles.checkmark}
                aria-hidden="true"
                src={checkMarkIcon}
                alt=""
                width={25}
                height={25}
              />
            )}
          </div>
          {validFormData.password === false && (
            <div className={styles.formError}>
              <img
                className={styles.errorIcon}
                aria-hidden="true"
                src={errorIcon}
                alt=""
                width={16}
                height={16}
              />
              <p className={styles.formErrorMsg} aria-live="polite">
                {errorMsgs.password}
              </p>
            </div>
          )}
        </div>

        {/* Confirm password */}
        <div className={styles.formControl}>
          <label className={styles.formLabel} htmlFor="confirmPassword">
            Confirm Password <span className={styles.asterisk}>*</span>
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
            {validFormData.confirmPassword && (
              <img
                className={styles.checkmark}
                aria-hidden="true"
                src={checkMarkIcon}
                alt=""
                width={25}
                height={25}
              />
            )}
          </div>
          {validFormData.confirmPassword === false && (
            <div className={styles.formError}>
              <img
                className={styles.errorIcon}
                aria-hidden="true"
                src={errorIcon}
                alt=""
                width={16}
                height={16}
              />
              <p className={styles.formErrorMsg} aria-live="polite">
                {errorMsgs.confirmPassword}
              </p>
            </div>
          )}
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
