import styles from './CatalogPage.module.css';
import CharacterDetails from '../../components/CharacterDetails/CharacterDetails';
import CharacterCard from '../../components/CharacterCard/CharacterCard';
import { useState } from 'react';
import type { Character } from '../../types/Character';

function CatalogPage() {
  const [selectedCharacter, setSelectedCharacter] = useState<Character | null>(null);

  const handleCloseDetails = () => {
    setSelectedCharacter(null);
    // TODO при подключении роутера мы будем навигировать на родительский роут при закрытии детального окна персонажа
  };

  return (
    <div className={styles.wrapper}>
      <div className={styles.list_wrapper}>
        <ul className={styles.list}>
          {/* TODO  будет создаватся автомотически через API*/}
          <CharacterCard onOpen={() => setSelectedCharacter({ name: 'Oksana Mirasova' })} />
          <CharacterCard onOpen={() => setSelectedCharacter({ name: 'Oksana ' })} />
          <CharacterCard />
          <CharacterCard />
        </ul>
      </div>
      <div
        className={
          selectedCharacter === null
            ? `${styles.character} ${styles.character_closed}`
            : styles.character
        }
      >
        {/* TODO  будет подставлятся через аутлет вложенным роутом*/}
        {selectedCharacter !== null && (
          <CharacterDetails dataCharacter={selectedCharacter} onClose={handleCloseDetails} />
        )}
      </div>
    </div>
  );
}

export default CatalogPage;
