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
  const passRef = useRef();
  const confirmRef = useRef();

  const [data, setData] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  function submit(e) {
    e.preventDefault();

    if (passRef.current.value !== confirmRef.current.value) {
      setError("Passwords do not match");
      return;
    }

    setError("");
    setData({
      name: nameRef.current.value,
      email: emailRef.current.value,
    });

    setSubmitted(true);

    // clear inputs
    nameRef.current.value = "";
    emailRef.current.value = "";
    passRef.current.value = "";
    confirmRef.current.value = "";
  }

  return (
    <div className="container">
      <form onSubmit={submit} className="form">
        <h2 className="gradient-text">Registration Form</h2>

        <input placeholder="Full Name" ref={nameRef} required />
        <input type="email" placeholder="Email Address" ref={emailRef} required />
        <input type="password" placeholder="Password" ref={passRef} required />
        <input type="password" placeholder="Confirm Password" ref={confirmRef} required />

        {error && <p className="error-text">{error}</p>}

        <button type="submit">Register</button>

        {submitted && (
          <div className="result-box">
            <p><b>Name:</b> {data.name}</p>
            <p><b>Email:</b> {data.email}</p>
            <p><b>Status:</b> Registered ✅</p>
          </div>
        )}

        <p className="credit">
          Made by <span>Lujaina Ali</span>
        </p>
      </form>
    </div>
  );
}

export default App;

