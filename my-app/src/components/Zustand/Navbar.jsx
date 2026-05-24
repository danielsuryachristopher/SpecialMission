import React from 'react'
import useCounter from '../hooks/useCounter'
import './Navbar.css';

const Navbar = () => {
    const { color, setRed, setBlue, setGreen, reset } = useCounter();
    const count = useCounter(state => state.count)
    const increament = useCounter((state) => state.increaseCounter)
    const decreament = useCounter((state) => state.decreaseCounter)
    return (
        <div>
            <div style={{
                textAlign: "center",
                marginTop: "40px",
                width: "auto",
                height: "auto",
                backgroundColor: color,
                padding: "20px",
                // margin: "20px 20px",
            }}>
                <h1 className = "judul">Zustand</h1>
                <div className = "buttonColor">
                <button style={{fontSize: "20px", backgroundColor:"red", margin:"3px"}}onClick={setRed}>Red</button>
                <button style={{fontSize: "20px", backgroundColor:"blue", margin:"3px"}} onClick={setBlue}>Blue</button>
                <button style={{fontSize: "20px", backgroundColor:"green", margin:"3px"}} onClick={setGreen}>Green</button>
                <button style={{fontSize: "20px", backgroundColor:"yellow", margin:"3px"}} onClick={reset}>Reset</button>
                </div>

                <div className = "count">
                    count: {count}
                    <br/>
                    <div className = "buttonCount">
                    <button style={{fontSize: "20px", backgroundColor:"lightyellow", margin:"3px"}} onClick={increament}>Tambah</button>
                    <button style={{fontSize: "20px", backgroundColor:"lightyellow", margin:"3px"}} onClick={decreament}>Kurang</button>
                    </div>
                </div>
            </div>

        </div>
    )
}

export default Navbar
