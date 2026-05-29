
import {useState} from 'react';
import axios from 'axios';
import {useNavigate} from 'react-router-dom';

const Login=()=>{
    const[email, setEmail]=useState('');
    const[password, setPassword]=useState('');
    const[error, setError]= useState('');
    const[loading, setLoading]=useState(false);
    const [message, setMessage]= useState('');
    const navigate = useNavigate();

    const handleLogin= async (e) =>{
        e.preventDefault();
        setError('');
        setLoading(false);
        
        // simple client side validation
        if(!email.trim() || !password.trim()){
            setError('Both fields are required');
            setLoading(false);
            return;

        }
        try{
            const response = await axios.post('http://localhost:5000/api/login',{
                email,
                password
            });
            console.log('Token received:',response.data.token);
            // Store token in localStorage (for session storage)
            localStorage.setItem('token', response.data.token);
            console.log('Token stored:', localStorage.getItem('token'));
            
            //redirect to dashboard

            navigate('/dash-board');

        }catch (err){
            const message = err.response?.data?.message || ' login failed... try again.' ;
            setError(message);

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
        <div style={{maxWidth:500, margin: '50px auto',padding:70, border:'1px solid #1680c2',borderRadius: 12}}>
            <h2 style={{textAlign:'center'}}>login</h2>
            <form onSubmit ={handleLogin}>
                <div style={{marginTop:'20px'}}>
                    <label>Email  📧:</label>
                    <input
                    type="email"
                    value={email}
                    onChange= {(e)=> setEmail(e.target.value)}
                    required
                    style= {{width: '100%',padding: 8, margin:'8px 0',borderRadius:'25px',outline:'none',border:'1px solid #2fe3d4'}}
                    />
                    </div>
                    <div>
                        <label>Password 🔑 :</label>
                        <input
                        type="password"
                        value={password}
                        onChange={(e)=>setPassword(e.target.value)}
                        required
                        style= {{width: '100%',padding: 8, margin:'8px 0',borderRadius:'25px',outline:'none',border:'1px solid #2fe3d4'}}
                        />
                        </div>
                        <button type ="submit"disabled ={loading} style ={{width: '100%', padding: 10, background: '#28a745', color: 'white',border: 'none', borderRadius: 4}}>
                            {loading ?'logging in...': 'Login'}
                            </button>
                        
                            {message && <p>{message}</p>}

                            
                            </form>
        </div>
                            </div>
                            
    );
}
export default Login;
