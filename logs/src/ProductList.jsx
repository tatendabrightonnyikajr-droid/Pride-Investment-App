import {useEffect, useState} from 'react';

export default function ProductList({onAddToCart}){
    const[products, setProducts]= useState([]);
    const [loading, setLoading]= useState (true);
    const [searchTerm,setSearchTerm]=useState('');
    const [category, setCategory]= useState('All');

    useEffect(()=>{
        fetchProducts();
    },[searchTerm, category]);

    const fetchProducts = async () => {
        setLoading(true);
        const params = new URLSearchParams();
        if(searchTerm) params.append('search',searchTerm);
        if(category !== 'All')params.append('category', category);
        
        const res = await fetch(`http://localhost:5000/api/products?${params.toString()}`);
        const data = await res.json();
        setProducts(data);
        setLoading(false);
    };
    if(loading) return <div> loading products....</div>;

    return (
        <div className="product-grid">
            {products.length === 0 ?(
                <p> No products found </p>

            ):(
                products.map(product=>(
                    <div 
                    key={product.id}
                    className="product-card"
                    style={{borderLeft : `5p solid ${product.bdColor}`}}
                        >

                        <div className ="emoji">{product.image}</div>
                        <h3>{product.name}</h3>
                        <p className="desc"> {product.description?.substring(0, 60)}...</p>
                        <div className="price">${product.price}</div>
                        <p className ={`stock${product.stock === 0 ?'out':'in'}`}>
                            {product.stock === 0 ? 'Sold out': `${product.stock} in stock`}
                            </p>
                            <button
                            onClick ={()=> onAddToCart(product)}
                            disabled ={product.stock===0 }
                            >
                                {product.stock === 0 ? 'Out of Stock': 'Add to Cart'}
                                </button>
                                </div>

                ))
            )}
            </div>
    );

}