 
import './App.css'
import Item from './components/Item'
import Cart from './components/Cart'

function App() {
   

  return (
    <>
      <Item name="MacBook pr"  price="100000"/>
      <Item name="Pendrive"  price="4000"/>
      <Item name=" Mpbile"  price="35000"/>
      <Cart/>
    </>
    
  )
}

export default App
