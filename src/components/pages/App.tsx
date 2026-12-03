import { useState } from 'react'
import BurgerBuilder from "../burgerBuilder/burgerBuilder.tsx";

const App = () => {
  const [count, setCount] = useState(0)

  return (
    <>
<BurgerBuilder/>
    </>
  )
}

export default App
