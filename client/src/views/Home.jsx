import ItemList from '../components/ItemList.jsx';

export default function Home({selectedCategory, onCategoryChange, items, favoriteIds, onToggleFavorite}){
    return(
        <main>
            <label htmlFor="filter">🝖 Sort by category </label>
                <select className="select" id="filter" value={selectedCategory} onChange={onCategoryChange}>
                    <option value=""> All </option>
                    <option value="Squalian">Squalian</option>
                    <option value="Planet">Planet</option>
                </select>
            <ItemList items = {items} favoriteIds = {favoriteIds} onToggleFavorite = {onToggleFavorite}/>   
        </main>
    );
}