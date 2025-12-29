// import React , {useEffect} from "react";

//  export default function Hooks(){


//   useEffect(()=>{
//     alert("Hello 👋🏻 Welcome To My Page 💐")
//   },[1])

//   return(
//     <>
//     <h1>We're learning react hooks</h1>
//     </>
//   )
// }

// import React, {useRef} from "react";

// function InputFocus(){
//     const inputData = useRef();
//     const handleBtn = ()=>{
//         inputData.current.focus()
//     }
//     return(
//         <>
//         <div>
//             <input type="text" placeholder="Enter Your Name" ref={inputData}/>
//             <button onClick={handleBtn}>Focus me</button>
//         </div>
//         </>
//     )
// }
// export default InputFocus;

import React, { useRef, useState } from "react";
import './App.css';

function App() {
  const nameRef = useRef();
  const emailRef = useRef();
  const [data, setData] = useState({});
  const [submitted, setSubmitted] = useState(false);

  function submit(e) {
    e.preventDefault();

    setData({
      name: nameRef.current.value,
      email: emailRef.current.value
    });

    setSubmitted(true);

    // Clear inputs
    nameRef.current.value = "";
    emailRef.current.value = "";

    // Remove result after 5s (optional)
    setTimeout(() => setSubmitted(false), 5000);
  }

  return (
    <div className="container">
      <form onSubmit={submit} className="form">
        <h2 className="gradient-text">Simple Form</h2>

        <input placeholder="Name" ref={nameRef} required />
        <input placeholder="Email" type="email" ref={emailRef} required />

        <button type="submit">Submit</button>

        {submitted && data.name && (
          <div className="result-box">
            <p><b>Name:</b> {data.name}</p>
            <p><b>Email:</b> {data.email}</p>
          </div>
        )}
      </form>
    </div>
  );
}

export default App;
