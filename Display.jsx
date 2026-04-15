import { UserContext } from "./FormMain";   //new
import { useContext } from "react";        //new

export default function Display() {
     const {user} = useContext(UserContext);  //new

    return (
        <table>
            <thead>
                <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Team</th>
                </tr>
            </thead>

            <tbody>
                {user?.map((item, index) => (
                    <tr key={index} className={item.color.toLowerCase()}>
                        <td>{item.name}</td>
                        <td>{item.email}</td>
                        <td>{item.color}</td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
}