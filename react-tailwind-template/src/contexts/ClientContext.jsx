import { createContext, useState } from 'react';

export const ClientContext = createContext();

export const ClientProvider = ({ children }) => {
  const [clients, setClients] = useState([
    { id: 1, name: 'John Doe', email: 'john.doe@example.com' },
    { id: 2, name: 'Jane Smith', email: 'jane.smith@example.com' },
    { id: 3, name: 'Peter Jones', email: 'peter.jones@example.com' },
    { id: 4, name: 'Mary Johnson', email: 'mary.johnson@example.com' },
    { id: 5, name: 'Chris Lee', email: 'chris.lee@example.com' },
    { id: 6, name: 'Ann Taylor', email: 'ann.taylor@example.com' },
  ]);

  const addClient = (client) => {
    setClients([...clients, { ...client, id: Date.now() }]);
  };

  const updateClient = (updatedClient) => {
    setClients(
      clients.map((client) =>
        client.id === updatedClient.id ? updatedClient : client
      )
    );
  };

  const deleteClient = (id) => {
    setClients(clients.filter((client) => client.id !== id));
  };

  return (
    <ClientContext.Provider
      value={{ clients, addClient, updateClient, deleteClient }}
    >
      {children}
    </ClientContext.Provider>
  );
};
