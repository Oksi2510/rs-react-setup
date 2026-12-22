import type { MouseEventHandler } from 'react';
import styles from './CharacterCard.module.css';
import type { Character } from '../../types/Character';
import { Link } from '@tanstack/react-router';

function CharacterCard({
  character,
}: {
  onOpen?: MouseEventHandler<HTMLElement>;
  character: Character;
}) {
  return (
    <li className={styles.card}>
      <Link to="/catalog/$characterId" params={{ characterId: String(character.id) }} search={true}>
        <h3 className={styles.name}>{character.name}</h3>
        <div className={styles.img_box}>
          <img className={styles.img} src={character.image} alt="character" />
        </div>
      </Link>
    </li>
  );
}

export default CharacterCard;
