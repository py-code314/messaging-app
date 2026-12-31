/* Function to check for empty inputs on form submission */
export function validateForm(signupFormData, setValidFormData, setErrorMsgs) {
  let isValid = true

  // Update state if input fields are empty
  if (!signupFormData.firstName.trim()) {
    setValidFormData((prevValid) => ({ ...prevValid, firstName: false }))
    setErrorMsgs((prevErrors) => ({
      ...prevErrors,
      firstName: 'Please enter your first name',
    }))
    isValid = false
  } else {
    setValidFormData((prevValid) => ({ ...prevValid, firstName: true }))
    setErrorMsgs((prevErrors) => ({
      ...prevErrors,
      firstName: '',
    }))
  }
 
  if (!signupFormData.lastName.trim()) {
    setValidFormData((prevValid) => ({ ...prevValid, lastName: false }))
    setErrorMsgs((prevErrors) => ({
      ...prevErrors,
      lastName: 'Please enter your last name',
    }))
    isValid = false
  } else {
    setValidFormData((prevValid) => ({ ...prevValid, lastName: true }))
    setErrorMsgs((prevErrors) => ({
      ...prevErrors,
      lastName: '',
    }))
  }
 
  if (!signupFormData.username.trim()) {
    setValidFormData((prevValid) => ({ ...prevValid, username: false }))
    setErrorMsgs((prevErrors) => ({
      ...prevErrors,
      username: 'Please enter a username',
    }))
    isValid = false
  } else {
    setValidFormData((prevValid) => ({ ...prevValid, username: true }))
    setErrorMsgs((prevErrors) => ({
      ...prevErrors,
      username: '',
    }))
  }

  if (!signupFormData.email.trim()) {
    setValidFormData((prevValid) => ({ ...prevValid, email: false }))
    setErrorMsgs((prevErrors) => ({
      ...prevErrors,
      email: 'Please enter your email address',
    }))
    isValid = false
  } else {
    setValidFormData((prevValid) => ({ ...prevValid, email: true }))
    setErrorMsgs((prevErrors) => ({
      ...prevErrors,
      email: '',
    }))
  }

  if (!signupFormData.password.trim()) {
    setValidFormData((prevValid) => ({ ...prevValid, password: false }))
    setErrorMsgs((prevErrors) => ({
      ...prevErrors,
      password: 'Please enter a password',
    }))
    isValid = false
  } else {
    setValidFormData((prevValid) => ({ ...prevValid, password: true }))
    setErrorMsgs((prevErrors) => ({
      ...prevErrors,
      password: '',
    }))
  }

  if (!signupFormData.confirmPassword.trim()) {
    setValidFormData((prevValid) => ({
      ...prevValid,
      confirmPassword: false,
    }))
    setErrorMsgs((prevErrors) => ({
      ...prevErrors,
      confirmPassword: 'Please re-enter your password',
    }))
    isValid = false
  } else {
    setValidFormData((prevValid) => ({
      ...prevValid,
      confirmPassword: true,
    }))
    setErrorMsgs((prevErrors) => ({
      ...prevErrors,
      confirmPassword: '',
    }))
  }

  return isValid
}
