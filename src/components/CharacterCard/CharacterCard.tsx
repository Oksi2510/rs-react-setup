import type { MouseEventHandler } from 'react';
import styles from './CharacterCard.module.css';
import example from '../../assets/oksi2510/oksiRun.png';

function CharacterCard({ onOpen }: { onOpen?: MouseEventHandler<HTMLButtonElement> }) {
  return (
    <li className={styles.card}>
      <h3 className={styles.name}>
        {onOpen ? (
          <button type="button" className={styles.open} onClick={onOpen}>
            Name
          </button>
        ) : (
          'Name'
        )}
      </h3>
      <div className={styles.img_box}>
        <img className={styles.img} src={example} alt="character" />
      </div>
    </li>
  );
}

export default CharacterCard;
