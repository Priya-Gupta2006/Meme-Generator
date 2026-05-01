import { useState } from "react"

export default function Main(){

 const [meme, setMeme] = useState({
        topText: "One does not simply",
        bottomText: "Walk into Mordor",
        imageUrl: "http://i.imgflip.com/1bij.jpg"
    })
    
    function handleChange(event) {
        const {value,name} = event.currentTarget
        setMeme(prevMeme => ({
            ...prevMeme,
            [name]: value
            
        }))
        console.log(meme.topText)
    }

    
    return(
        <main>
            <div className="form">
                <label>Top Text
                    <input 
                        type="text" 
                        placeholder="One does not simply"
                        name="topText"
                        onChange={handleChange}
                        value={meme.topText}
                    />
                </label>
                <label>Bottom Text
                    <input 
                        type="text" 
                        placeholder="walk into Morder"
                        name="bottomText"
                        value={meme.bottomText}
                        onChange={handleChange}
                    />
                </label>
                <button>Get a new meme image 🖼</button>
            </div>
             <div className="meme">
                <img src="http://i.imgflip.com/1bij.jpg" />
                <span className="top">{meme.topText}</span>
                <span className="bottom">{meme.bottomText}</span>
            </div>
        </main>
    )
    
}