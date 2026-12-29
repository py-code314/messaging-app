/* ------------------------- Styles ------------------------------- */
import styles from './SignupPanel.module.css'
/* ------------------------ Components ---------------------------- */
import SignupForm from '../../../components/forms/auth/signup/SignupForm'
import { Link } from 'react-router'


const SignupPanel = () => {
  return (
      <div className={styles.signupContainer}>
        {/* Heading */}
        <div className={styles.headingContainer}>
          <h2 className={styles.heading}>Create an account</h2>
          <p className={styles.textSmall}>
            Join in seconds and stay connected with the people who matter most.
          </p>
        </div>
        {/* Signup form  */}
      <div className={styles.formContainer}>
          <SignupForm />
          <p className={`${styles.textSmall} ${styles.textLogin}`}>
            Already have an account?{' '}
            <Link className={styles.linkLogin} to={'/login'}>
              Login
            </Link>
          </p>
        </div>
        {/* Legal notice  */}
        <p className={`${styles.textSmall} ${styles.textTerms}`}>
          By creating an account, you agree to our{' '}
          <span className={styles.terms}>terms of use</span>
        </p>
      </div>
      
  )
}

export default SignupPanel
