import { useState } from "react"
import Login from "./assets/pages/Login.jsx";

const App = () => {
  const [text , setText] = useState("");

  function takeText(e){
    setText(e.target.value)
  }

  rerurn (
    <>
    {/* <div>
      App
    </div>
    <input
    type = "text"
    name = "sometext"
      id = "sometext"
      className = "border"
      onChange = {taketext}
      />

      <p> {text} </p>     */}
      <Login />
      export default App;
      export default Login;
    </>
  )
}