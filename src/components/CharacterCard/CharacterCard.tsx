import type { MouseEventHandler } from 'react';
import styles from './CharacterCard.module.css';
import type { Character } from '../../types/Character';

function CharacterCard({
  character,
}: {
  onOpen?: MouseEventHandler<HTMLElement>;
  character: Character;
}) {
  return (
    <li className={styles.card}>
      <h3 className={styles.name}>{character.name}</h3>
      <div className={styles.img_box}>
        <img className={styles.img} src={character.image} alt="character" />
      </div>
    </li>
  );
}

export default CharacterCard;
