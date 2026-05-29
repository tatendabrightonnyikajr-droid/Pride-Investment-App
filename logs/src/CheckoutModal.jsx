import React, {useState} from 'react';

function CheckoutModal({branches, onConfirm, onClose}){
    const[branchId, setBranchId] = useState('');
    const [collectionDate, setCollectionDate]= useState('');

    const handleSubmit =()=>{
        if(!branchId || !collectionDate){
            alert('Please select branch and date');
            return;

        }
        onConfirm({branchId, collectionData});

    };
    return
    (
        <div className="modal-overlay">
            <div className="modal">
                <h2> Complete Order</h2>
                <select value = {branchId} onChange={e => setBranchId(e.target.value)}>
                    <option value = "" > Select branch </option>
                    {branches.map(b=> <option key={b.id}value={b.id}>{b.name}-{b.address}</option>)}
                </select>
                <input type="date" value={collectionDate} onChange={e=>setCollectioDate(e.target.value)}min={new Date().toISOString().split('T')[0]}/>
                <div className="modal-buttons">
                    <button onClick={handleSubmit}>Confirm order</button>
                    <button onClick={onClose}>Cancel</button>
                    </div>
                    </div>
                    </div>

    );
}
export default CheckoutModal;