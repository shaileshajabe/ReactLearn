
import { useState } from 'react';


function CustomerForm({ onAddCustomer }) {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
  

    const handleSubmit = () => {
        const newCustomer = {
            name,
            email
        };

        onAddCustomer(newCustomer);
        setName('');
        setEmail('');
    };
    return (
        <div>
            <h2>Customer Form</h2>
            <input
                type="text"
                placeholder="Enter Name here"
                value={name}
                onChange={(e) => setName(e.target.value)} />
            <input
                type="email"
                placeholder="Enter Email here"
                value={email}
                onChange={(e) => setEmail(e.target.value)} />
            <button onClick={handleSubmit}>Add Customer</button>
            <button>Delete Customer</button>
        </div>
    )

}
export default CustomerForm;