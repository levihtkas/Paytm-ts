import {Route,Routes,BrowserRouter} from "react-router-dom"
import './App.css'
import { Dashboard, Signin, Signup,SendMoney } from "./components/config";


function App() {
  
  return (
   <div>

    <BrowserRouter>
      <Routes>
          <Route path='/signup' element={<Signup/>} />
          <Route path='/signin' element={<Signin/>}/>
          <Route path='/dashboard' element={<Dashboard/>}/>
          <Route path='/send' element={<SendMoney/>}/>
      </Routes>
    </BrowserRouter>
   </div>
  )
}

export default App
