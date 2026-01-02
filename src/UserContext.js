import React, { createContext, useState } from 'react';

// 1. Create the Context
export const UserContext = createContext(null);

// 2. Create the Provider Component
export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null); // Stores the username

  return (
    <UserContext.Provider value={{ user, setUser }}>
      {children}
    </UserContext.Provider>
  );
};