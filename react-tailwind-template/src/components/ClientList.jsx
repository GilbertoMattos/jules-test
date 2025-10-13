import { useContext, useState } from 'react';
import { ClientContext } from '../contexts/ClientContext.jsx';

const ClientList = ({ setClientToEdit }) => {
  const { clients, deleteClient } = useContext(ClientContext);
  const [currentPage, setCurrentPage] = useState(1);
  const clientsPerPage = 5;

  const indexOfLastClient = currentPage * clientsPerPage;
  const indexOfFirstClient = indexOfLastClient - clientsPerPage;
  const currentClients = clients.slice(indexOfFirstClient, indexOfLastClient);

  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  return (
    <div className="container mx-auto p-4">
      <h2 className="text-2xl font-bold mb-4">Client List</h2>
      <ul className="bg-white shadow-md rounded-lg">
        {currentClients.map((client) => (
          <li key={client.id} className="flex justify-between items-center p-4 border-b">
            <div>
              <p className="font-semibold">{client.name}</p>
              <p className="text-gray-600">{client.email}</p>
            </div>
            <div>
              <button onClick={() => setClientToEdit(client)} className="bg-yellow-500 text-white py-1 px-3 rounded-md mr-2 hover:bg-yellow-600">Edit</button>
              <button onClick={() => deleteClient(client.id)} className="bg-red-500 text-white py-1 px-3 rounded-md hover:bg-red-600">Delete</button>
            </div>
          </li>
        ))}
      </ul>
      <div className="mt-4 flex justify-center">
        {Array.from({ length: Math.ceil(clients.length / clientsPerPage) }, (_, i) => (
          <button key={i + 1} onClick={() => paginate(i + 1)} className={`py-1 px-3 rounded-md mr-2 ${currentPage === i + 1 ? 'bg-blue-500 text-white' : 'bg-gray-300'}`}>
            {i + 1}
          </button>
        ))}
      </div>
    </div>
  );
};

export default ClientList;
