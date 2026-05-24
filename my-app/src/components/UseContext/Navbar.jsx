import React, {useContext} from 'react';
import ThemeContext from '../../context/useTheme';
import './Navbar.css';

const Navbar = () => {
    
    const { count, setCount } = useContext(ThemeContext)
    console.log ('navbar rerendered')
    return (
        <div className="buttonCount" style={{backgroundColor: "darkgreen"}}>
            <h1>Use Context</h1>
            <h1 style={{
                backgroundColor: "red", 
                borderColor: "black", 
                fontFamily: "emoji", 
                marginBottom: "12px"}}>{count}</h1>
            
            <button style={{
                justifyContent:"center",  
                alignItems: "center", 
                flexDirection:"row", 
                backgroundColor: "darkgrey", 
                fontSize: "30px", 
                marginBottom:"4px"}}
                onClick={() => setCount(prev => prev+1)}> Tambah </button>
            <button style={{
                justifyContent:"center",  
                alignItems: "center", 
                flexDirection:"row", 
                backgroundColor: "darkgrey", 
                fontSize: "30px"}} 
                onClick={() => setCount(prev => prev-1)}> Kurang </button>
            
        </div>
    )
}

export default Navbar;