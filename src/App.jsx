import { useState } from 'react'
import 'bootstrap/dist/css/bootstrap.min.css'   // <-- import bootstrap here
import 'bootstrap/dist/js/bootstrap.bundle.min.js' // optional, for JS components like modals
import './App.css'
import FormSuperHeroe from './components/FormSuperHeroe'
import CardSuperHeroe from './components/CardSuperHeroe'

function App() {

  const [listSuperHeroe,setListSuperHeroe]= useState([])
  const [titulo, setTitulo] = useState("Welcome to the league of superheroes");
  
  return (
    <>
    <div>
      <div className="fade-in"> 
        <h1>{titulo}</h1>
      </div>
      <div>
        <FormSuperHeroe listSuperHeroe={listSuperHeroe} setListSuperHeroe={setListSuperHeroe} setTitulo={setTitulo}/>
      </div>
      <div className="card-container">
        {listSuperHeroe.map((s, index)=>(<CardSuperHeroe key ={index} index={index} name={s.name} lastName={s.lastName} email={s.email} password={s.password} confirm_password={s.confirm_password}  listSuperHeroe={listSuperHeroe} setListSuperHeroe={setListSuperHeroe}/>))}
      </div>
    </div>
    </>
  )
}

export default App
