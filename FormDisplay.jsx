import "./Display.css"
import { useState } from "react";
import Display from "./Display"

import { useContext } from "react";  //new
import { UserContext } from "./FormMain";  // new

export default function FormDisplay() {

    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [color, setColor] = useState("");
    const { user, setUser } = useContext(UserContext); //new


    function handleSubmit(event) {
        event.preventDefault();
        const newEntry = {
            name, email, color
        }
        //data is your current array
        //...data = spreads old values
        //newEntry = adds new object
        setUser([...user, newEntry]);
        //After submit → inputs become empty
        setName("");
        setEmail("")
        setColor("")
    }

    function handleName(event) {
        setName(event.target.value)
    }

    function handleEmail(event) {
        setEmail(event.target.value)
    }

    function handleColor(event) {
        setColor(event.target.value);
    }

    return (
        <div>
            <form onSubmit={handleSubmit}>
                <input type="text" placeholder="Enter Name" value={name} onChange={handleName} required /><br />
                <input type="email" placeholder="Enter Email" value={email} onChange={handleEmail} required /><br />
                <select value={color} onChange={handleColor} required>
                    <option value="">Select Team Color</option>
                    <option value="Red">Red</option>
                    <option value="Green">Green</option>
                    <option value="Blue">Blue</option>
                </select>
                <br />
                <button type="submit">Submit</button>
            </form>
        </div>
    )
}