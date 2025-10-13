import { useContext, useState, useEffect } from 'react';
import { ClientContext } from '../contexts/ClientContext.jsx';

const ClientForm = ({ clientToEdit, setClientToEdit }) => {
  const { addClient, updateClient } = useContext(ClientContext);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  useEffect(() => {
    if (clientToEdit) {
      setName(clientToEdit.name);
      setEmail(clientToEdit.email);
    }
  }, [clientToEdit]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (clientToEdit) {
      updateClient({ ...clientToEdit, name, email });
    } else {
      addClient({ name, email });
    }
    setName('');
    setEmail('');
    setClientToEdit(null);
  };

  return (
    <div className="container mx-auto p-4">
      <h2 className="text-2xl font-bold mb-4">{clientToEdit ? 'Edit Client' : 'Add Client'}</h2>
      <form onSubmit={handleSubmit} className="bg-white shadow-md rounded-lg p-4">
        <div className="mb-4">
          <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="name">
            Name
          </label>
          <input
            type="text"
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            required
          />
        </div>
        <div className="mb-4">
          <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="email">
            Email
          </label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            required
          />
        </div>
        <div className="flex items-center justify-between">
          <button type="submit" className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline">
            {clientToEdit ? 'Update Client' : 'Add Client'}
          </button>
          {clientToEdit && (
            <button
              type="button"
              onClick={() => {
                setClientToEdit(null);
                setName('');
                setEmail('');
              }}
              className="bg-gray-500 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default ClientForm;
