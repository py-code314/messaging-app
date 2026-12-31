/* Function to display server errors for invalid sign-up form data */
export function displayServerValidationErrors(
  errors,
  setValidFormData,
  setErrorMsgs
) {
  // Display error messages taken from 'errors' array from backend
  errors.forEach((error) => {
    if (error.path === 'firstName') {
      setValidFormData((prevValid) => ({
        ...prevValid,
        firstName: false,
      }))
      setErrorMsgs((prevErrors) => ({
        ...prevErrors,
        firstName: error.msg,
      }))
    } else if (error.path === 'lastName') {
      setValidFormData((prevValid) => ({
        ...prevValid,
        lastName: false,
      }))
      setErrorMsgs((prevErrors) => ({
        ...prevErrors,
        lastName: error.msg,
      }))
    } else if (error.path === 'username') {
      setValidFormData((prevValid) => ({
        ...prevValid,
        username: false,
      }))
      setErrorMsgs((prevErrors) => ({
        ...prevErrors,
        username: error.msg,
      }))
    } else if (error.path === 'email') {
      setValidFormData((prevValid) => ({ ...prevValid, email: false }))
      setErrorMsgs((prevErrors) => ({
        ...prevErrors,
        email: error.msg,
      }))
    } else if (error.path === 'password') {
      setValidFormData((prevValid) => ({
        ...prevValid,
        password: false,
      }))
      setErrorMsgs((prevErrors) => ({
        ...prevErrors,
        password: error.msg,
      }))
    } else if (error.path === 'confirmPassword') {
      setValidFormData((prevValid) => ({
        ...prevValid,
        confirmPassword: false,
      }))
      setErrorMsgs((prevErrors) => ({
        ...prevErrors,
        confirmPassword: error.msg,
      }))
    }
  })
}
