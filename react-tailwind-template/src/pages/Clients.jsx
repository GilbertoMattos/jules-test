import { useState } from 'react';
import ClientList from '../components/ClientList.jsx';
import ClientForm from '../components/ClientForm.jsx';

const Clients = () => {
  const [clientToEdit, setClientToEdit] = useState(null);

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-white shadow">
        <div className="container mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold text-gray-900">Client Management</h1>
        </div>
      </header>
      <main>
        <div className="container mx-auto p-4">
          <ClientForm clientToEdit={clientToEdit} setClientToEdit={setClientToEdit} />
          <ClientList setClientToEdit={setClientToEdit} />
        </div>
      </main>
    </div>
  );
};

export default Clients;
