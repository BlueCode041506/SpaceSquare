import { createItem } from '../api';
import { useState } from 'react';
export default function AddItem({onAddItem}){
const[name, setName] = useState('');
const[text, setText]=useState('');
const [desc, setDesc] = useState('');
const[category, setCategory] = useState('Squalian');
async function handleSubmit(event) {
event.preventDefault();
const newItem = {
Name: name,
Text: text,
catagory: category,
desc: desc,
image: "/images/Icon.png",
date: "11/18/26",
score: "New!"
}
try {
const created = await createItem(newItem);
onAddItem(created);
} catch (err) {
console.error(err);
alert("Could not add the item. Is the server running?");
}
};



return(
    <main>
        <div className="add">
        <form onSubmit={handleSubmit}>
            <label htmlFor="name">Name</label>
            <input id="name" required type="text" value={name} onChange={(event)=>setName(event.target.value)}/>
            <label htmlFor="text">Text</label>
            <input id="text" required type="text" value={text} onChange={(event)=>setText(event.target.value)}/>
            <label htmlFor="desc">Desc</label>
            <input id="desc" required type="text" value={desc} onChange={(event)=>setDesc(event.target.value)}/>
            <label htmlFor="category">Category</label>
            <select className="select" id="category" value={category} onChange={(event)=> setCategory(event.target.value)}>
                <option value="Squalian">Squalian</option>
                <option value="Planet">Planet</option>
            </select>
            <button className="submit" type="submit">Add Item</button>
        </form>
        </div>
    </main>
);
}