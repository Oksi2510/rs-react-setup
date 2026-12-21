import styles from './CatalogPage.module.css';
import CharacterCard from '../../components/CharacterCard/CharacterCard';

function CatalogPage() {
  return (
    <div className={styles.wrapper}>
      <ul className={styles.list}>
        {/* TODO  будет создаватся автомотически через API*/}
        <CharacterCard />
        <CharacterCard />
        <CharacterCard />
        <CharacterCard />
      </ul>
    </div>
  );
}

export default CatalogPage;
