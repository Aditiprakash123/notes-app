import { useState } from 'react'
import './App.css'
import bgimage from './assets/Components/bgimage.avif'
import Header from './assets/Header'
import CreateNotes from './assets/CreateNotes'
import Footer from './assets/Footer'



function App() {
  const [count, setCount] = useState(0)

  return (
    <div  className="h-screen bg-cover bg-center "
      style={{ backgroundImage: `url(${bgimage})` }}>
  <Header/>
  <CreateNotes/>
  {/* <Footer/> */}
</div>

  )
}

export default App
