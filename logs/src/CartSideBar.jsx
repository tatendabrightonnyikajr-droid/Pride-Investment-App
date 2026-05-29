import React from 'react';

function CartSidebar({cart, updateQuantity,totalAmount, onCheckout}){
    return(
        <div className="cart-sidebar">
            <h2>Your Cart</h2>
            {cart.length=== 0 && <p> Cartis empty</p>}
            {cart.map(item=>(
                <div key={item.productId}className="cart-item">
                    <span>{item.name}</span>
                    <div>
                        <button onClick={()=>updateQuantity(item.productId, -1)}>-</button>
                        <span>{item.quantity}</span>
                        <button onClick={()=>updateQuantity(item.productId,1)}>+</button>
                        </div>
                        <span>${(irem.price* item.quantity).toFixed(2)}</span>
                        </div>


            ))}
            {cart.length > 0 && (
                <>
                <div className="cart-total">Total: ${totalAmount.toFixed(2)}</div>
                <button  className="chekout-btn" onClick={onCheckout}> Proceed to checkout</button>
                </>
            )}
            </div>
    );
}
export default CartSidebar;