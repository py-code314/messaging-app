export function validateUsernameInput(
  username,
  setValidFormData,
  setErrorMsgs
) {
  const trimmedName = username.trim()

  /* ------------------
  - Length between 3 and 32 characters
  - Minimum 3 alphabets
  - Allow letters, numbers, underscores, hyphens and dots
  - Must begin and end with alphanumeric
  - No consecutive special characters (._-)
  ----------------------- */
  const nameRegex =
    /^(?=(?:.*[A-Za-z]){3})[a-zA-Z0-9](?:[a-zA-Z0-9]|[._-](?=[a-zA-Z0-9])){2,31}$/

  if (!trimmedName) {
    setValidFormData((prevValid) => ({ ...prevValid, username: false }))
    setErrorMsgs((prevErrors) => ({
      ...prevErrors,
      username: 'Please enter a username',
    }))
  } else if (!nameRegex.test(trimmedName)) {
    setValidFormData((prevValid) => ({ ...prevValid, username: false }))
    setErrorMsgs((prevErrors) => ({
      ...prevErrors,
      username: 'Invalid username',
    }))
  } else {
    setValidFormData((prevValid) => ({ ...prevValid, username: true }))
    setErrorMsgs((prevErrors) => ({
      ...prevErrors,
      username: '',
    }))
  }
}
