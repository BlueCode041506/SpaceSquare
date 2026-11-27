const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.use((req, res, next) => {
console.log(`${req.method} ${req.path}`);
next();
});

const items = [
    {"id":11, "Name":"Hector", "Text":"He spoke only in his native tongue and caused our correspondants mind to explode... we can get another its fine...", "catagory":"Squalian", "desc":"Green cat like alien square.", "image":"images/Hector.png", "date":"8/25/26", "score":"10"},
    {"id":12, "Name":"Susan", "Text":"she cried and ran away...", "catagory":"Squalian", "desc":"Blue crying alien square.", "image":"images/Susan.png", "date":"8/27/26", "score":"5 pitty points"},
    {"id":13, "Name":"Anthony Frumsmodge", "Text":"'I'm concerned about the economy' said Anthony", "catagory":"Squalian", "desc":"Purple fringed alien square",  "image":"images/Anthony-Frumsmodge.png", "date":"8/30/26", "score":"10 for based"},
    {"id":14, "Name":"Huddy Bolly", "Text":"'whats with these homies dissing my girl?' Quote Huddy", "catagory":"Squalian", "desc":"Blue multi-color featured alien square.", "image":"images/HuddyBolly.png", "date":"9/29/26", "score":"Blue"},
    {"id":15, "Name":"Squmpkin", "Text":"'Did you know theres a light over in the frankenstiens place?' No, we didnt, but Squmpkin assures us its burning in the fireplace.", "catagory":"Squalian", "desc":"A pumpkin like alien", "image": "images/Squmpkin.png", "date":"10/17/26", "score":"[|87"},
    {"id":16, "Name":"Siggy", "Text":"but he lied to us. We can see right through him...", "catagory":"Squalian", "desc":"Little square ghost", "image":"images/Siggy_Sqhost.png", "date":"10/23/26", "score":"|300"},
    {"id":25, "Name":"Stupider", "Text":"You can go to Stupier to get more Jupiter! this makes it a fantastic vacation destination. We would recommend you stay away from the brain storm for it has slaughtered thousands who merely wished to get jupid", "catagory":"Planet", "desc":"A Purple square planet.", "image":"images/Stupider.png", "date":"8/25/26", "score":"7, points docked for saftey risk"},
    {"id":26, "Name":"RED", "Text":"This is planet RED! as you can guess, it is red. its a great place for anyone who likes red. To dogs its planet gray! to british dogs its planet grey.", "catagory":"Planet", "desc":"A red square planet with multiple rings.","image": "images/RED.png", "date":"8/27/26", "score":"|2 3 [)"},
    {"id":27, "Name":"Bummer", "Text":"It's not super pleasent to be around. kinda brings down the whole vibe. Go to planet bummer if you're in too good of a mood we guess...", "catagory":"Planet", "desc":"Gray depressing planet that is also a square.", "image":"images/Bummer-Planet.png", "date":"8/31/26", "score":"-10, who brought this planet to the function?"},
    {"id":28, "Name":"Pixel", "Text":"it displays images via panels of light on the planets surface. We have yet to decode what it means and when we asked the planets inhabitants they just laughed.", "catagory":"Planet", "desc":"A multi-colored patterned square planet.", "image":"images/PixelPlanet.png", "date":"9/29/26", "score":"1055"},
    {"id":29, "Name":"Spooks", "Text":"It is hollow inside! us too Spooks, us too...", "catagory":"Planet", "desc":"A skelatal looking square planet.", "image":"images/PlanetSpooks.png", "date":"10/17/26","score":"206/10"},
    {"id":30, "Name":"Creature", "Text":"THIS PLANETS NAME IS HEAILY DEBATED. Some name it after the squalian who created it from debris from dead planets, Others call it Creature, claiming 'It's alive', The planet thinks it ought to be Adam", "catagory":"Planet", "desc":"A stitched together planet", "image":"images/TheCreature.png", "date":"10/23/26", "score":"272/10"}
];

app.get("/api/health", (req, res) => {
res.status(200).json({ status: "ok" });
});

app.get("/api/items", (req, res) => {
res.status(200).json(items);
});

app.get("/api/items/:id", (req, res) => {
const id = Number(req.params.id);
const item = items.find(i => i.id === id);
if (!item) {
return res.status(404).json({ error: "Item not found" });
}
res.status(200).json(item);
});

app.post("/api/items", (req, res) => {
const newId = items.length > 0 ? Math.max(...items.map(i => i.id)) + 1 : 1;
const newItem = { ...req.body, id: newId };
items.push(newItem);
res.status(201).json(newItem);
});

app.put("/api/items/:id", (req, res) => {
const id = Number(req.params.id);
const index = items.findIndex(i => i.id === id);
if (index === -1) {
return res.status(404).json({ error: "Item not found" });
}
items[index] = { ...req.body, id: id };
res.status(200).json(items[index]);
});

app.delete("/api/items/:id", (req, res) => {
const id = Number(req.params.id);
const index = items.findIndex(i => i.id === id);
if (index === -1) {
return res.status(404).json({ error: "Item not found" });
}
const removed = items.splice(index, 1)[0];
res.status(200).json(removed);
});

app.listen(PORT, "0.0.0.0", () => {
console.log(`API listening on port ${PORT}`);
});