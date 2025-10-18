import { useState } from "react"
import styles from '../css/FormSuperHeroe.module.css'

const FormSuperHeroe = ({listSuperHeroe,setListSuperHeroe, setTitulo})=>{

    const [errores, setErrores]= useState({})
    const [name, setName]= useState("")
    const [lastName, setLastName]= useState("")
    const [email, setEmail]= useState("")
    const [password, setPassword]= useState("")
    const [confirm_password, setConfirm_password]= useState("")

    const agregarSuperHeroe=(e)=>{
        e.preventDefault()

        const erroresCopia ={...errores}

        if(!name){
            erroresCopia.name = "Name is required.";

        }else if (name.length < 4) {
            erroresCopia.name = "Minimum 4 letters.";
        }else{
            erroresCopia.name = "";
        }

        if(!lastName){
            erroresCopia.lastName = "LastName is required.";

        }else if (lastName.length < 4) {
            erroresCopia.lastName = "Minimum 4 letters.";
        }else{
            erroresCopia.lastName = "";
        }

        if(!email){
            erroresCopia.email = "Email is required.";

        }else if (email.length < 10) {
            erroresCopia.email = "Minimum 10 letters.";
        }else if(!email.includes("@")){
            erroresCopia.email = "Invalid email address.";
        }else{
            erroresCopia.email = "";
        }

        if(!password){
            erroresCopia.password = "Password is required.";
        }
        else if (password.length < 12) {
            erroresCopia.password = "Minimum 12 letters.";
        } else{
            erroresCopia.password = "";
        }

        if (confirm_password !== password || !confirm_password) {
            erroresCopia.confirm_password = "Passwords do not match.";
        } else {
            erroresCopia.confirm_password = "";
        }






        setErrores(erroresCopia)

        if (!name || !lastName || !email || !password || !confirm_password) {
        return;
        }
        
        setListSuperHeroe([...listSuperHeroe,{name,lastName, email,password, confirm_password}])
        setTitulo(`Welcome, ${name}!`);
        setName("");
        setLastName("");
        setEmail("");
        setPassword("")
        setConfirm_password("")

    }

    return (
        <form onSubmit={agregarSuperHeroe}>
            <div>
                <h2 className={styles.title}>Superheroes Registry</h2>
            </div>
            <div>
                <label htmlFor="name">Name</label>
                <input type="text" name="name" id="name" value={name} onChange={(e)=>setName(e.target.value)}/>
                {errores.name && <p className={styles.textDanger}>{errores.name}</p>}
            </div>
            <div>
                <label htmlFor="lastName">Last Name</label>
                <input type="text" name="lastName" id="lastName" value={lastName}  onChange={(e)=>setLastName(e.target.value)}/>
                {errores.lastName && <p className={styles.textDanger}>{errores.lastName}</p>}
            </div>
            <div>
                <label htmlFor="email">Email</label>
                <input type="text" name="email" id="email" value={email}  onChange={(e)=>setEmail(e.target.value)}/>
                {errores.email && <p className={styles.textDanger}>{errores.email}</p>}
            </div>
            <div>
                <label htmlFor="password">Password</label>
                <input type="password" name="password" id="password" value={password}  onChange={(e)=>setPassword(e.target.value)}/>
                {errores.password && <p className={styles.textDanger}>{errores.password}</p>}
            </div>
            <div>
                <label htmlFor="confirm_password">Confirm password</label>
                <input type="password" name="confirm_password" id="confirm_password" value={confirm_password}  onChange={(e)=>setConfirm_password(e.target.value)}/>
                {errores.confirm_password && <p className={styles.textDanger}>{errores.confirm_password}</p>}             
            </div>
            <div>
                <button>Create SuperHero</button>
            </div>

        </form>

    )
}

export default FormSuperHeroe