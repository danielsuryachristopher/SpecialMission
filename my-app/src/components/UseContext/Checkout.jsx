import { useContext } from "react"
import ThemeContext from "../../context/useTheme"


const Checkout = () => {
    const { count } = useContext(ThemeContext)
    return <>
        <div style={{
            display:"flex",
            color:"white",
            backgroundColor: "darkgreen",
            justifyContent: "center",
            alignItems: "center",
            // flexDirection:"row", 
            fontSize: "30px",
            // marginBottom:"4px"
        }}
        >
            Checkout: {count}
        </div>

    </>

}

export default Checkout