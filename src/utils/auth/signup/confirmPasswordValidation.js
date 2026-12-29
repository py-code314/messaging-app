export function validateConfirmPasswordInput(
  confirmPassword,
  setValidFormData,
  setErrorMsgs,
  password
) {
  const trimmedConfirmPassword = confirmPassword.trim()

  if (!trimmedConfirmPassword) {
    setValidFormData((prevValid) => ({
      ...prevValid,
      confirmPassword: false,
    }))
    setErrorMsgs((prevErrors) => ({
      ...prevErrors,
      confirmPassword: 'Please re-enter your password',
    }))
  } else if (trimmedConfirmPassword !== password.trim()) {
    setValidFormData((prevValid) => ({
      ...prevValid,
      confirmPassword: false,
    }))
    setErrorMsgs((prevErrors) => ({
      ...prevErrors,
      confirmPassword: 'Passwords do not match',
    }))
  } else {
    setValidFormData((prevValid) => ({ ...prevValid, confirmPassword: true }))
    setErrorMsgs((prevErrors) => ({
      ...prevErrors,
      confirmPassword: '',
    }))
  }
}
