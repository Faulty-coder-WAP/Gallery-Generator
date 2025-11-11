import { useEffect, useState } from "react"
import Holder from "./components/holder"


function App() {
  const [gallery, setGallery] = useState([])
  const [index, setIndex] = useState(1)

  const getdata = async () => {
    const response = await fetch(`https://picsum.photos/v2/list?page=${index}&limit=8`)
    const data = await response.json()
    setGallery(data)
  }

  const prevHandler = () => {
    if (index > 0) {
      setIndex(index - 1)
      setGallery([])
    }
  }

  const nextHandler = () => {
    setIndex(index + 1)
    setGallery([])
  }

  useEffect(() => {
    getdata()
  }, [index])




  return (
    <>

      <div className="buttons">
        <div className="gallery">
          {gallery.map((elem, idx) => {
            return <Holder key={idx} url={elem.download_url} author={elem.author} ref={elem.url} />
          })}
        </div>
        <div className="btncls">
          <button className="Prev" onClick={prevHandler}>Prev</button>
          <h3>Page {index}</h3>
          <button className="Next" onClick={nextHandler} >Next</button>
        </div>
      </div>
    </>
  )
}

export default App
