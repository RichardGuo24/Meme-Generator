import { useState } from "react"
import { useEffect } from "react"


export default function Main()
{
  const [meme, setMeme] = useState({ topText: "One does not simply", bottomText: "Walk into Mordor", image: "http://i.imgflip.com/1bij.jpg" })

  function handleChange(event)
  {
    const { name, value } = event.currentTarget
    setMeme(prevMeme => ({ ...prevMeme, [name]: value }))
    /**
     * Challenge: update the topText value in the meme state
     * object every time the topText input box is changed
     * 
     * Note: don't worry about bottomText at this point.
     */
  }

  const [allMemes, setAllMemes] = useState([])

  function getNewMeme()
  {
    if (!allMemes.length) return  // guard while loading
    const id = Math.floor(Math.random() * allMemes.length);
    const url = allMemes[id].url;
    setMeme(prev => ({ ...prev, image: url }))
  }

  useEffect(() =>
  {

    fetch("https://api.imgflip.com/get_memes")
      .then(res => res.json())
      .then(data => setAllMemes(data.data.memes))
    console.log(allMemes)
  }, [])

  return (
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
            placeholder="Walk into Mordor"
            name="bottomText"
            onChange={handleChange}
            value={meme.bottomText}
          />
        </label>
        <button onClick={getNewMeme}>Get a new meme image 🖼</button>
      </div>
      <div className="meme">
        <img src={meme.image} />
        <span className="top">{meme.topText}</span>
        <span className="bottom">{meme.bottomText}</span>
      </div>
    </main>
  )
}