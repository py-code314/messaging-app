/* -------------------- Styles -------------------- */
import styles from './Hero.module.css'
/* -------------------- Icons -------------------- */

/* -------------------- Images -------------------- */
import messagesImg from '../../../assets/images/messages.webp'
/* -------------------- Components -------------------- */
import SignupForm from '../../forms/auth/signup/SignupForm'

const Hero = () => {
  return (
    <>
      <section className={styles.hero}>
        <div className={styles.imgWrapper}>
          {/* Hero image  */}
          <img
            className={styles.messagesImg}
            src={messagesImg}
            alt="A woman using her smart phone at home office."
            width={560}
            height={600}
          />
        </div>
        <div>Signup wrapper
          {/* // TODO: Add * all fields are required  */}
        <SignupForm />
        </div>
      </section>
    </>
  )
}

export default Hero
