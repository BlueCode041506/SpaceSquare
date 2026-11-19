export default function About(){
return(
    <main>
        <div className="Card">
            <article>
                <h1>About</h1>
                <h2>Bringing space square awarness</h2>
                    <p>For too long now space circles and spheres have been the center of attention. 
                    Space squares is a place for the squares of space to shine as bright as a square sun. </p>
            </article>
        </div>
        
        <div className="Card">
        <article>
        <h2>Who is this for?</h2>
            <p>What are you, a cop?</p>
        </article>
        </div>
        <div className="Card">
        <article>
        <h3>The collection we manage</h3>
            <p>We bring to you whatever news we find while exploring the depths of square space, Squace, if you will.
                we try to fing a new square planet and squarian biweekly.
            </p>
        </article>
        </div>
        <hr/>
        <div className="Card">
            <article>
                <div className="table-wrap">
                    <table>
                        <caption>Planned data fields</caption>
                            <thead>
                            <tr>
                                <th scope="col">Field</th>
                                <th scope="col">type</th>
                                <th scope="col">what it holds</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr>
                                <th scope="row">Team_Members</th>
                                <td>list</td>
                                <td>Our (fictional) team</td>
                            </tr>
                            <tr>
                                <th scope="row">Memorial</th>
                                <td>list</td>
                                <td>Those swallowed by the fathomless void</td>
                            </tr>
                            </tbody>
                     </table>
                </div>
         </article>
        </div>
    </main>
);
}