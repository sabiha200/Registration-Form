import { BrowserRouter, Route, Routes } from 'react-router'
import LogIn from './Pages/LogIn'
import Registration from './Pages/Registration'

function App() {

  return (
    <> 
    <BrowserRouter>
      <Routes>       
          <Route index element={<LogIn />} /> 
          <Route path='/register' element={<Registration/>}/>
      </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
