
import './App.css'
import { useState } from 'react';
import Header from './components/Header';
import Featuredcard from './components/Featuredcard';
import CustomerForm from './components/CustomerForm';
import Customers from './components/Customer';

function App() {


  const [customers, setCustomers] = useState([
    { name: 'John Doe', email: 'john.doe@example.com' },
    { name: 'Jane Smith', email: 'jane.smith@example.com' }
  ]);
  const addCustomer = (customer) => {
    setCustomers([...customers, customer]);
  };
  const features = [
    {
      id: 1,
      title: "Customers",
      description: "Manage your customers efficiently."
    },

    {
      id: 2,
      title: "Policies",
      description: "Manage your insurance policies."
    },

    {
      id: 3,
      title: "Claims",
      description: "Handle insurance claims."
    }
  ];
  return (
    <div>
      <Header name="rahul" />
      <main>
       
        <CustomerForm onAddCustomer={addCustomer} />
        <h2>Customer List</h2>
        {customers.map((customer) => (
          <Customers key={customer.id} name={customer.name} email={customer.email} onDeleteCustomer={() => {
            setCustomers(customers.filter((c) => c.id !== customer.id));
          }} onEditCustomer={(updatedCustomer) => {
            const updatedCustomers = customers.map((c) => c.id === customer.id ? { ...c, ...updatedCustomer } : c);
            setCustomers(updatedCustomers);
          }}
           />
        ))}

        {features.map((feature) => (
          <Featuredcard key={feature.id} title={feature.title} description={feature.description} />
        ))}
      </main>
    </div>
  );
}

export default App;




