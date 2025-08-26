// src/components/CreateUser.jsx
import { databases } from '../appwrite';

function CreateUser() {
  const handleCreate = async () => {
    try {
      const response = await databases.createDocument(
        '64e4a0c771f6bb0a3f9ec3e1', // ✅ Database ID
        '68acc21b001ad3b53680',     // ✅ Collection ID
        'unique()',                 // Gera um ID automático
        {
          name: 'Yuri',
          phone: '27999999999',
          T: 30,
          email: 'yuri@email.com'
        }
      );
      console.log('Usuário criado:', response);
      alert('Usuário criado com sucesso!');
    } catch (error) {
      console.error('Erro ao criar usuário:', error);
      alert('Erro ao criar usuário.');
    }
  };

  return (
    <div>
      <h2>Criar Usuário</h2>
      <button onClick={handleCreate}>Criar</button>
    </div>
  );
}

export default CreateUser