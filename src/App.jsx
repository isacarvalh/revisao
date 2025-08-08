import {useState} from "react"

export function App() {
  const [num1, setNum1] = useState(0)
  const [num2, setNum2] = useState(0)
  const [r, setR] = useState(0)

  function somar(){
    setR(num1+num2)
  }


  return(
    <main>
      <div>
        <form action="">
          <input type="number" placeholder="Digite o numero 1 "></input>
          <input type="number"  placeholder="Digite o numero 2 "></input>
          
          <button>Somar</button>
          
        </form>
      </div>

      <p>Resultado: {r}</p>
    </main>
  )
}

export default App
