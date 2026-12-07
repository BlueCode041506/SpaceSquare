import { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router';
import Header from './components/Header.jsx';
import Home from './views/Home.jsx';
import About from './views/About.jsx';
import AddItem from './views/AddItem.jsx';
import { loadItems } from './api';
import './App.css';
  
export default function App(){
  const[items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedCategory, setSelectedCategory]= useState(() => {
    return localStorage.getItem('lastFilter') ||'';
});
  const[favoriteIds, setFavoriteIds] = useState(() => { const saved = localStorage.getItem('favorites');
    return saved? JSON.parse(saved):[];
  });
  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favoriteIds));
  }, [favoriteIds]);
  useEffect(() => {
loadItems()
.then(data => setItems(data))
.catch(err => setError(err.message))
.finally(() => setLoading(false));
}, []);
  function handleCategoryChange(event){
    const choice = event.target.value;
    setSelectedCategory(choice);
    localStorage.setItem('lastFilter',choice);
  }
  function handleToggleFavorite(itemId){
    const updated = favoriteIds.includes(itemId)
    ?favoriteIds.filter(id => id !== itemId):[...favoriteIds, itemId];
    setFavoriteIds(updated);
  }
  const filteredItems = selectedCategory===''
  ?items
  :items.filter(item => item.catagory === selectedCategory);
  function handleAddItem(newItem){
    setItems(currentItems => [...currentItems, newItem]);
  }
  return(
    <>
    <Header />
    {loading && <p>Loading squares...</p>}
    {error && <p>{error}</p>}
    <Routes>
      <Route path="/" element={<Home selectedCategory={selectedCategory} onCategoryChange={handleCategoryChange} items={filteredItems} favoriteIds={favoriteIds} onToggleFavorite={handleToggleFavorite} />} />
      <Route path="/about" element={<About />} />
      <Route path="/add" element={<AddItem onAddItem={handleAddItem} />} />
    </Routes>
    </>
    );
}



