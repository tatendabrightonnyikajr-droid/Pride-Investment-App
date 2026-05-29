import{BrowserRouter, Routes,Route,Navigate} from 'react-router-dom';
import{useState} from 'react';
import Home from './Home';
import Signup from './Signup';
import Login from './login';
import Dashboard from './dash-board';

function App(){
  
    const [showSignup, setShowSignup]=useState(true);

    const handleLogin =(user)=>{
    console.log('Logged in user');
    //you can redirect or update app state
  };
  const handleSignUp = (user)=>{
    console.log('Signed up user:', user );
    //
  };
  return (
    
      
    
      <BrowserRouter>
      <Routes>
      
        <Route path="/" element={<Home/>}/>
        <Route path="/home"element={<Home/>}/>
        <Route path="/login" element={<Login onLogin={handleLogin} onSwitch={()=> setShowSignup(true)}/>}/>
        <Route path="/register"element={<Signup onSignUp={handleSignUp} onSwitch={()=> setShowSignup(false)}/>}/>
          <Route path="/dash-board" element={<Dashboard/>}/>
          <Route path ="*" element = {<Navigate to="/home"replace />}/>
 </Routes>
      </BrowserRouter>
  );

}
export default App;
