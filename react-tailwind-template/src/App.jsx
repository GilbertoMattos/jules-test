import { ClientProvider } from './contexts/ClientContext.jsx';
import Clients from './pages/Clients.jsx';

function App() {
  return (
    <ClientProvider>
      <Clients />
    </ClientProvider>
  );
}

export default App;
