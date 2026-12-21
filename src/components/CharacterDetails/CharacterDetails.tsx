import styles from './CharacterDetails.module.css';
import oksi from '../../assets/oksi2510/oksiRun.png';
import type { Character } from '../../types/Character';

interface CharacterDetailsProps {
  onClose: () => void;
  dataCharacter: Character | null;
}

function CharacterDetails({ onClose, dataCharacter }: CharacterDetailsProps) {
  if (dataCharacter === null) {
    return;
  }
  return (
    <>
      <div className={styles.img_wrapper}>
        <img className={styles.img} src={oksi} alt="" />
      </div>
      <div className={styles.text}>
        <h2 className={styles.heading}>{dataCharacter.name}</h2>
        <p>Status: Alive</p>
        <p>Species: Human</p>
        <p>Gender: Female</p>
        <p>Origin: Earth (Dimension Oksi-2510)</p>
        <p>Episodes appeared in: 1</p>
      </div>
      <button onClick={onClose} className={styles.btn}>
        close
      </button>
    </>
  );
}

export default CharacterDetails;
