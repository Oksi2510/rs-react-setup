import styles from './CharacterDetails.module.css';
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
        <img className={styles.img} src={dataCharacter.image} alt="" />
      </div>
      <div className={styles.text}>
        <h2 className={styles.heading}>{dataCharacter.name}</h2>
        <p>Status: {dataCharacter.status}</p>
        <p>Species: {dataCharacter.species}</p>
        <p>Gender: {dataCharacter.gender}</p>
        <p>Origin: {dataCharacter.origin.name}</p>
        <p>Episodes appeared in: {dataCharacter.episode}</p>
      </div>
      <button onClick={onClose} className={styles.btn}>
        close
      </button>
    </>
  );
}

export default CharacterDetails;
