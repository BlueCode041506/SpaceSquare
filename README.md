Space Square!
A webpage about a Square in space,
maybe even more space squares. 
THERE WILL BE NO SPACE CIRCLES! 
Spherical space objects get too much attention already. 
If you want to hear about space circles go to NASA's web page.

## Project Deployment

- GitHub Repository: https://github.com/BlueCode041506/SpaceSquare
- Live Site: https://citc2375-tstap-project.onrender.com
- Project Topic: My project will be a parody page "documenting" known space squares. 

## Planned Data Model

- `team_members`(list) - list of team members (fictional) 
- `memorial`(list) - list of team members (fictional) who parished in square space
- `date_added`(date) - when new square planets/ squarians were added
- `category`(string) - type/classification of the item
- `button_that_does_nothing`(bool) - a button that does nothing to our knowlage
- `feedback`(string) - a feedback input on the add page
- `suggestions` (string) - a suggestion input for squarians and square planets

## Project Progress

- Galaxy Banner
- Black Background
- White Text
- Text Centered
- Image Centered, standerized size, and gived a white boarder
- Styled Links
- Garamond font, Sans-Serif backup
- made card items
- applied flex to the cards
- added fade in gif on hover @ nav links
- implemented :root
- removed static color elements, replaced with var elements declaired in :root
- used @media to allow for thinner screen size with no horizontal scroll
- add.html added and stylized
- starter table added to about.html and stylized
- form added to add.html
- added both required and optional inputs in add form
- added select, text and radio inputs in add form
- added app.js to js folder
- declared four const variables (two num, one string, one bool)
- created string from template literal
- created numaric calculation useing declared variables
- added data.js file
- created item array
- created search bar on idex.html
- linked search bar with array search function in data.js
- created search by category function
- created json converter
- I chose grid over flex box for the item list element because flex box was causing the card to orientate oddly. 
    Since squarians and planets are the same format split by unique titles and text, .item-list is used on both.
- cleaned up css to make more readable
- fixed js errors
- moved away from hardcoded cards to rendered in ones
- added a filter
- added a favorites mechanism 
- applied local storage to both filter and favorites
## Project Description
- Space Squares, I'm not gonna lie, was made up in the moment cause I couldn't think of what I wanted to make. 
It's a gag site thats a spoof of square space where I try my best to come up with a bit in ms paint with square aliens and 
planets. I did come upwith a better idea mid semester but I was too deep into this to convert it.
Square space serves no functional purpose aside from showing that I now know how to make a website.
## Features
- space square uses react funtionality to filter items, implment a favorites system with local storage and add items to the home page.
## Technology
- space square uses React, Typescript, Vite, Node.js, Express, CORS, GitHub and Render in it's functionality
## Local Setup
- to run space square locally, downlad the files and in the termainal run both npm run dev(in client) and npm start (in server)
## API End points
- GET /api/health: checks it the server is alive. Returns {"status":"ok"}
- GET /api/items
- GET /api/items/:id:
- POST /api/items: creates a new Item. The serverpicks the id. Returns 404 if it doesn't exist.
- PUT /api/items/:id:
- DELETE /api/items/:id: removes an item. Returns 404 if it doesnt exist.
## Deployment
- its not set on my computer so the site uses localhost:3000. On Render the site holds the live API address.
## Known limition 
- The API keeps its item and array in memeory and not a database so anyhting added only lasts so long as the server is up.