import './App.css'
import Header from './Header'
import Post from './Post'
import SideMenu from './SideMenu'



function App() {
  return (
    <>
      <Header/>
      <div style={{display:"flex",justifyContent:"center",alignItems:"center"}}>
      <div style={{display:"flex" , width:"60%"}}>
        <div style={{width:"60%"}}>
        <Post/>
        <Post/>
        <Post/>
        <Post/>
        <Post/>
        <Post/> 
      </div>
      <div style={{width:"40%"}}>
        <SideMenu/>
        
      </div>
      </div>
      </div>
    </>
  )
}

export default App
