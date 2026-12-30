/* -------------------- Styles -------------------- */
import styles from './Hero.module.css'
/* -------------------- Icons -------------------- */

/* -------------------- Images -------------------- */
import messagesImg from '../../../assets/images/messages.webp'

/* -------------------- Components -------------------- */
import SignupPanel from '../signup/SignupPanel'

const Hero = () => {
  return (
    <>
      <section className={styles.hero}>
        <div className={styles.imgWrapper}>
          {/* Hero image  */}
          <img
            className={styles.messagesImg}
            src={messagesImg}
            alt="Woman using a smartphone with chat icons in the background."
            width={560}
            height={600}
          />
        </div>

        <SignupPanel />
      </section>
    </>
  )
}

export default Hero
