
import {useState} from 'react';
import axios from 'axios';
import{Link} from 'react-router-dom'


function Signup({onSwitch}){//on sign up is a prop to notify parent app that user logged in
 const [name, setName]=useState('');
 const [email, setEmail]=useState('');
 const [password, setPassword]= useState('');
 const [message, setMessage] = useState('');
 const [role, setRole]=useState('customer')
 const [loading, setLoading]= useState(false);
 
 
 const handleSubmit = async(e)=>{
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try{
        const response = await axios.post('http://localhost:5000/api/register',{
            name,
            email,
            password,
            role

        });
        //success
        setMessage('Signup successful! ----Login');
        //Redirect after 1 second
        setTimeout(()=>{
            window.location.href = '/login';// change to your route
        },1000);
    }catch(err){
        const errorMsg = err.response?.data?.error || 'Signup Fail';
        setMessage(errorMsg);
    }finally{
        setLoading(false);
    }
 };
return(
    
        <div style={{background:'linear-gradient(135deg, #7de1e4 0%, #3c2a98 100%)',
            minHeight:'100mvh',//makes it cover full screen
            display: 'flex',
            alignItems:'center',
            justifyContent:'center'
        }}>
    
    <div style={{maxWidth:500, margin: '50px auto',padding:'40px', border:'1px solid #43acd9',borderRadius: 12}}>
        <h2 style={{textAlign:'center'}}>Sign Up</h2>
        <form onSubmit = {handleSubmit}>
            <div>
                <label>Full Name</label>
                <input
                type="text"
                value={name}
                onChange = {(e)=>setName(e.target.value)}
                required
                style = {{width:'100%',padding: 8,margin: '8px 0',borderRadius:'25px',border:'1px solid #2fe3d4',outline:'none'}}
                />
                </div>
                <div>
                    <label>Email</label>
                    <input
                    type = "email"
                    value ={email}
                    onChange ={(e)=> setEmail(e.target.value)}
                    required
                    style = {{width:'100%',padding:8, margin: '8px 0',borderRadius:'25px',border:'1px solid #2fe3d4',outline:'none'}}
                    />
                    </div>
                    <div style={{marginBottom:'20px'}}>
                        <label>Password</label>
                        <input
                        type ="password"
                        value={password}
                        onChange = {(e)=> setPassword(e.target.value)}
                        required
                        style= {{width: '100%',padding: 8, margin:'8px 0',borderRadius:'25px',outline:'none',border:'1px solid #2fe3d4'}}
                        
                        />
                        </div>
                        {/*Register As*/}
                        <div style={{marginBotton:'8px',}}>
                            <label>Register As:</label>
                            <div style={{display:'flex',gap:'20px', marginTop:'10px',marginBottom:'20px'}}>
                                <label style={{display:'flex',alignItems:'center',cursor:'pointer'}}>
                                    <input
                                    type="radio"
                                    name="role"
                                    value="customer"
                                    checked={role=== 'customer'}
                                    onChange={(e)=>setRole(e.target.value)}
                                    style={{marginRight:'8px'}}
                                    />
                                    Customer
                                    </label>
                                    <label style={{display:'flex',alignItems:'center',cursor:'pointer'}}>
                                    <input
                                    type="radio"
                                    name="role"
                                    value="admin"
                                    checked={role=== 'admin'}
                                    onChange={(e)=>setRole(e.target.value)}
                                    style={{marginRight:'8px'}}
                                    />
                                    Admin
                                    </label>
                                    </div>
                                    </div>
                                
                        <button type ="submit"disabled ={loading} style ={{width: '100%', padding: 10, background: '#28a745', color: 'white',border: 'none', borderRadius: 4}}>
                            {loading? 'Creating account....': 'Sign Up'}
                            </button>
                            
                            {message && <p style={{marginTop: 16, color: message.includes('successful')?'green': 'red'}}>{message}</p>}
                            </form>
                            <p> Already have an account?
                                <span onClick={onSwitch}style={{color:'blue',cursor:'pointer'}}>Login</span>
                                </p>
                            </div>
                            </div>
                            
);
}
export default Signup;