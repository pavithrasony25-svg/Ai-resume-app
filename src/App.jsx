
import { Route, Routes } from 'react-router-dom'
import './App.css'
import Home from './Pages/Home'
import Resumeform from './Pages/Resumeform'
import Allresume from './Pages/Allresume'
import Downloads from './Pages/Downloads'
import Pnf from './Pages/Pnf'
import Resumesteps from './Pages/Resumesteps'
import Header from './Components/Header'
import View from './Pages/View'
import { ToastContainer } from 'react-toastify'
import Edit from './Components/Edit'

function App() {


  return (
    <>

      <Header />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/steps' element={<Resumesteps />} />
        <Route path='/form' element={<Resumeform />} />
        <Route path='/view/:id' element={<View />} />
        <Route path='/all-resumes' element={<Allresume />} />
        <Route path='/downloads' element={<Downloads />} />
        {/*  */}
        <Route path='/*' element={<Pnf />} />

      </Routes>

<ToastContainer position="top-right"
autoClose={3000} theme='colored'/>

    </>
  )
}

// path parameter
export default App
