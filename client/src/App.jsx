import './index.css'
import Navbar from './components/Navbar'
import Home from './pages/home'
import { Route, Routes } from 'react-router-dom'
import TodoReduce from './pages/todoReduce'

function App() {


  return (
    <>
      <Navbar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/reducer' element={<TodoReduce />} />
      </Routes>

    </>
  )
}

export default App
