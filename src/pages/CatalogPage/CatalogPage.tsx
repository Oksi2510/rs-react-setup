import styles from './CatalogPage.module.css';
import CharacterCard from '../../components/CharacterCard/CharacterCard';
import type { Character } from '../../types/Character';
import { Outlet } from '@tanstack/react-router';

function CatalogPage({ characters }: { characters: Character[] }) {
  return (
    <div className={styles.wrapper}>
      <div className={styles.list_wrapper}>
        <ul className={styles.list}>
          {characters.map((character) => {
            return <CharacterCard key={character.id} character={character} />;
          })}
        </ul>
      </div>
      <div className={styles.character}>
        <Outlet />
      </div>
    </div>
  );
}

export default CatalogPage;
