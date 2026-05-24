import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import './Navbar.css';

const Navbar = () => {
  
  const state = useSelector(state => state);
  const dispatch = useDispatch()
  return (
    <div className= "box" style={{backgroundColor: "lightcoral"}}> 
      <h1 className= "judul" >Redux</h1>
      <h2 className= "count" >Count: {state.count}</h2>
      
      
      <button style={{
        justifyContent:"center",  
        alignItems: "center", 
        flexDirection:"row", 
        backgroundColor: "darkgrey", 
        fontSize: "30px", 
        marginBottom:"4px"}} 
        onClick={() => dispatch({type:'increment'})}>Tambah</button>

      <button style={{
        justifyContent:"center",  
        alignItems: "center", 
        flexDirection:"row", 
        backgroundColor: "darkgrey", 
        fontSize: "30px", 
        marginBottom:"4px"}} 
        onClick={() => dispatch({type:'decreament'})}>Kurang</button>

      
      <h2 className= "color" 
      >Theme: {state.theme}</h2>
      <button 
      
      style={{
        justifyContent:"center",  
        alignItems: "center", 
        flexDirection:"row", 
        backgroundColor: "darkgrey", 
        fontSize: "20px", 
        marginBottom:"4px"}} 

      onClick={() => dispatch({type:'changeColor'})}>Atur Warna</button>
    </div>
  )
}

export default Navbar
