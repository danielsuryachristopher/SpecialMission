import { useState } from 'react'
// import './App.css'
import Navbar from '../components/UseContext/Navbar'
import Products from '../components/UseContext/Products'
import Checkout from '../components/UseContext/Checkout'
import ThemeContext from '../context/useTheme'
import NavbarRedux from '../components/Redux/Navbar'
import NavbarZustand from '../components/Zustand/Navbar.jsx'
import { Provider } from 'react-redux'
import { store } from '../reducer/counter'

import './StateManagement.css'

const products = [
  { id: 1, name: "Gelas" },
  { id: 2, name: "Buku" }
]
function App() {

  const [listofProduct, setListofProduct] = useState(products)
  const [theme, setTheme] = useState('light');
  const [count, setCount] = useState(0);

  return (
    <>
      {/* useContext */}
      <ThemeContext value={{ theme, count, setCount, setTheme }}>
        <div style={{backgroundColor:"darkgreen"}}>
        <Navbar />
        <Products />
        <Checkout listofProduct={listofProduct} />
        </div>
      </ThemeContext>

      <br />
      {/* React Redux */}
      <Provider store={store}>
        <NavbarRedux />
      </Provider>

      <br/>
      {/* Zustand */}
      <NavbarZustand/>

    </>
  )
}

export default App

