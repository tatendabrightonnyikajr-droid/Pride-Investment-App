import React, {useState, useEffect} from 'react';
import axios from 'axios';
import ProductList from './ProductList';
import CategoryFilter from './CategoryFilter';
import CartSidebar from './CartSideBar';
import './dashboard.css';

function Dashboard({onLogout}){
    const[searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory]=useState('All');
    const [cart, setCart] =useState([]);
    const [showCheckout, setShowCheckout]=useState(false);
    const [branches, setBranches]=useState([]);
    const[AddToCart, setAddToCart]=useState([]);

    useEffect(()=>{
axios.get('http://localhost:5000/api/branches')
.then(res => setBranches (res.data))
.catch(err=>console.error(err))
    },[]);
    const addToCart =(product)=>{
        setCart(prev=>{
            const existing=prev.find(item=>item.productId === productid);
            if(existing){
                return prev.map(item=>
                    item.productId === product.id ? {...item, quantity: item.quantity + 1}: item
                );
            }
            return[...prev, {productId: product.id, name: product.name, price: product.price, quantity:1}];

        });
    };
    const updateQuantity = (productId, delta) =>{
        setCart(prev=>prev.map(item=>{
            if(item.productId === productId){
                const newQty = item.quantity + delta;
                if (newQty <=0 ) return null;
                return{...item, quantity:newQty};
            }
            return item;
        }).filter(Boolean));

    };
    const totalAmount = cart.reduce((sum, item)=> sum + (item.price * item.quantity),0);
    const placeOrder = async (orderDetails)=>{
        const token = localStorage.getItem('token');
        try{
            await axios.post('http://localhost:5000//api/orders',{
                items: cart,
                totalAmount,
                branchId: orderDetails.branchId,
                collectionDate: orderDetails.collectionDate
            },{
                headers:{Authorization: `Bearer ${token}`}
            });
            alert('Order placed! Receipt sent to your email');
            setCart([]);
            setShowCheckout(false);
        }catch(err){
            alert('Order failed:'+err.response?.data?.error)
        }
    };
    return(
        <div className="dashboard">
            <header className="dashboard-header">
                <h1> Pride Hardware</h1>
                <div className="header-actions">
                    <span>Hello, User</span>
                    <button onClick={onLogout}>Logout</button>
                    </div>
                    </header>
                    <div className="main-content">
                        <div className="left-panel">
                            <input
                            type="text"
                            placeholder="search, hammer, wire, pipe.."
                            value={searchTerm}
                            onChange={e => setSearchTerm(e.target.value)}
                            className="seach-bar"
                            />
                            <CategoryFilter selectedCategory = {selectedCategory} onSelectCategory={setSelectedCategory}/>
                            <ProductList searchTerm={searchTerm} category={selectedCategory} onAddToCart={AddToCart}/>
                            </div>
                            <CartSidebar cart={cart}updateQuantity={updateQuantity} totalAmount={totalAmount} onCheckout={()=>setShowCheckout(true)}/>
                                </div>
                            {showCheckout &&(
                                <CheckoutModal branches  = {branches} onConfirm ={placeOrder}onClose={()=>setShowCheckout(true)}/>

                            )}
                            </div>
        );
        }
        export default Dashboard