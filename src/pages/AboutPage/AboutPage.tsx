import styles from './AboutPage.module.css';
import oksiAvatar from '../../assets/oksi2510/oksiAvatar.png';
import oksiPS from '../../assets/oksi2510/oksiPS.png';

const AboutPage = () => {
  return (
    <div className={styles.about}>
      <div className={styles.about_me}>
        <div className={styles.block}>
          <h2 className={styles.heading}>Oksana</h2>
          <p className={styles.text}>
            Studied restaurant management but chose a different path: front-end development. She’s
            lived in Asia for several years, and the next stop on her map is Australia. She hopes to
            move there after landing a job offer with relocation support.
          </p>
          <p className={styles.text}>
            This is her second course at RS School. She studied Angular in her first course and is
            now{' '}
            <a className={styles.link} href="https://rs.school/courses/reactjs">
              learning React
            </a>
            . In this project, she’s learning how to build an interface from components, keep search
            and pagination in sync with the URL, and test how the app works.
          </p>
        </div>
        <div className={styles.img_box}>
          <img className={styles.img} src={oksiAvatar} alt="Oksana's avatar" />
        </div>
      </div>
      <div className={styles.about_project}>
        <div className={styles.img_box}>
          <img className={styles.img} src={oksiPS} alt="Oksana" />
        </div>
        <div className={styles.block}>
          <h2 className={styles.heading}>About the App</h2>
          <p className={styles.text}>
            This is a catalog of characters from the animated series Rick and Morty. You can browse
            the list or search for characters by name. Click a character card to open a side panel
            with more details while keeping the list in view. Character names, images, and details
            come from the Rick and Morty API (at least, that was the original plan).
          </p>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
