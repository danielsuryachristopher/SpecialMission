import React, { useContext } from 'react'
import ThemeContext from '../../context/useTheme'
import './ProductDetails.css';

const ProductDetails = () => {
    const {theme, setTheme} = useContext(ThemeContext)
    console.log('product details renderes')
    return (
        <div className="buttonColor">
            Theme:{theme}
            <br/>
            <button style={{
                justifyContent:"center",  
                alignItems: "center", 
                flexDirection:"row", 
                backgroundColor: "lightyellow", 
                fontSize: "20px", 
                marginBottom:"4px"
            }}
            onClick={() => setTheme(prev => prev === 'light' ? 'dark' : 'light')}> Change Theme </button>
        </div>
    )
}

export default ProductDetails



