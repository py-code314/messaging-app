export function validateEmailInput(email, setValidFormData, setErrorMsgs) {
  const trimmedEmail = email.trim()

  /* ----------------------
  - Can't start or end with a dot
  - Can't have two dots in a row
  - Sub domains are allowed
  ------------------------- */
  const emailRegExp =
    /^(?!\.)(?!.*\.\.)([a-z0-9_'+.-]*)[a-z0-9_+-]@([a-z0-9][a-z0-9-]*\.)+[a-z]{2,}$/i

  if (!trimmedEmail) {
    setValidFormData((prevValid) => ({ ...prevValid, email: false }))
    setErrorMsgs((prevErrors) => ({
      ...prevErrors,
      email: 'Please enter your email address',
    }))
  } else if (!emailRegExp.test(trimmedEmail)) {
    setValidFormData((prevValid) => ({ ...prevValid, email: false }))
    setErrorMsgs((prevErrors) => ({
      ...prevErrors,
      email: 'Please enter a valid email address',
    }))
  } else {
    setValidFormData((prevValid) => ({ ...prevValid, email: true }))
    setErrorMsgs((prevErrors) => ({
      ...prevErrors,
      email: '',
    }))
  }
}
