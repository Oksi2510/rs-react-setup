import styles from './NotFoundPage.module.css';
import error404 from '../../assets/images/error404.png';

function NotFoundPage() {
  return (
    <div className={styles.wrapper}>
      <img className={styles.img} src={error404} alt="error 404" />
      <p className={styles.text}>Looks like we ended up in the wrong dimension…</p>
    </div>
  );
}

export default NotFoundPage;
