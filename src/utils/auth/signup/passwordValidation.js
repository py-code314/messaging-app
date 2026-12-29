export function validatePasswordInput(
  password,
  setValidFormData,
  setErrorMsgs
) {
  const trimmedPassword = password.trim()
  const passwordRegExp =
    /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[!@#$%^&*])[a-zA-Z0-9!@#$%^&*]{8,}$/

  if (!trimmedPassword) {
    setValidFormData((prevValid) => ({ ...prevValid, password: false }))
    setErrorMsgs((prevErrors) => ({
      ...prevErrors,
      password: 'Please enter a password',
    }))
  } else if (!passwordRegExp.test(trimmedPassword)) {
    setValidFormData((prevValid) => ({ ...prevValid, password: false }))
    setErrorMsgs((prevErrors) => ({
      ...prevErrors,
      password: 'Please enter a valid password',
    }))
  } else {
    setValidFormData((prevValid) => ({ ...prevValid, password: true }))
    setErrorMsgs((prevErrors) => ({
      ...prevErrors,
      password: '',
    }))
  }
}
