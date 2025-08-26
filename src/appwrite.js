// src/appwrite.js
import { Client, Databases } from 'appwrite';

const client = new Client()
    .setEndpoint('https://cloud.appwrite.io/v1') // ou seu endpoint
    .setProject('68acc21b001ad3b53680'); // substitua pelo ID do seu projeto

const databases = new Databases(client);

export { client, databases };