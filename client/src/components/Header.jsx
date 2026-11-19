import { Link } from 'react-router';

export default function Header(){
return(
    <>
    <nav>
        <ul>
            <li><Link to="/"><img className="Gif-fade" src="/images/rainbow-blob-blob.gif" alt="blob blob gif"/>Index</Link></li>
            <li><Link to="/about"><img className="Gif-fade" src="/images/rainbow-blob-blob.gif" alt="blob blob gif"/>About</Link></li>
            <li><Link to="/add"><img className="Gif-fade" src="/images/rainbow-blob-blob.gif" alt="blob blob gif"/>Add</Link></li>
        </ul>
    </nav>
    
    <header className="header">
        <h1>SPACE SQUARE!</h1>
    </header>
    </>
);
}