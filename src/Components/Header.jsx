import favicon from "/Images/favicon.svg"

export default function Header(){
    return(
        <header className="header">
            <img
                src={favicon}
            />
            <h1>Meme Generator</h1>
        </header>
    )
}