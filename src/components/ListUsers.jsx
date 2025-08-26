// src/components/ListUsers.jsx
import { databases } from '../appwrite';
import { useEffect, useState } from 'react';

function ListUsers() {
    const [usuarios, setUsuarios] = useState([]);

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const response = await databases.listDocuments(
                    '64e4a0c771f6bb0a3f9ec3e1', // ✅ Database ID
                    '68acc21b001ad3b53680'      // ✅ Collection ID
                );
                setUsuarios(response.documents);
            } catch (error) {
                console.error('Erro ao listar usuários:', error);
            }
        };

        fetchUsers();
    }, []);

    return (
        <div>
            <h2>Usuários cadastrados</h2>
            {usuarios.length === 0 ? (
                <p>Nenhum usuário cadastrado ainda.</p>
            ) : (
                <ul>
                    {usuarios.map((user) => (
                        <li key={user.$id}>
                            {user.name} — {user.T} anos — {user.phone} — {user.email}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}

export default ListUsers;