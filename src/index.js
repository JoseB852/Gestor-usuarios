import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { UsersProvider } from './context/UsersContext';

const root = ReactDOM.createRoot(
 document.getElementById('root')
);

root.render(
 <React.StrictMode>
   <UsersProvider>
      <App/>
   </UsersProvider>
 </React.StrictMode>
);