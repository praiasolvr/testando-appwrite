// src/App.jsx
import CreateUser from './components/CreateUser';
import ListUsers from './components/ListUsers';

function App() {
  return (
    <div style={{ padding: '2rem', fontFamily: 'sans-serif' }}>
      <h1>Testando Appwrite com React</h1>
      <CreateUser />
      <hr style={{ margin: '2rem 0' }} />
      <ListUsers />
    </div>
  );
}

export default App;