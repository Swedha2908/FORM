import "./formcomponent/Display.css"
import FormMain from "./formcomponent/FormMain"
export default function App() {
    return (
        <div>
            <FormMain />
        </div>

    )
}



// import { useState } from 'react';
// import EventSection from "./components/EventSection";
// import FormDisplay from "./formcomponent/FormDisplay";
// export default function App() {
//     const [tab, setTab] = useState("bookmyshow");
//     return (
//         <div>
//             <div>
//                 <nav>
//                     <button onClick={() => setTab("bookmyshow")}>Bookmyshow</button>
//                     <button onClick={() => setTab("form")}>FormDisplay</button>
//                 </nav>
//             </div>


//             <div className='container'>
//                 {tab === "bookmyshow" && <EventSection />}
//                 {tab === "form" && <FormDisplay />}
//             </div>
//         </div>
//     );
// }



// import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
// import EventSection from "./components/EventSection";
// import FormDisplay from "./formcomponent/FormDisplay";
// export default function App() {
//     return (
//         <div>
//             <BrowserRouter>
//                 <nav>
//                     <Link to="/">Form</Link>
//                     <Link to="/bms">Book my show</Link>
//                 </nav>
//                 <Routes>
//                     <Route path="/" element={<FormDisplay />} />
//                     <Route path="/bms" element={<EventSection />} />
//                 </Routes>
//             </BrowserRouter>
//         </div>
//     )
// }





