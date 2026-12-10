import React, { createContext, useState, useContext } from 'react';

export const UserContext = createContext();

export default function UserProvider({ children }) {

    const [isLoggedIn, setIsLoggedIn] = React.useState(false);
    const [name, setName] = React.useState('');

    return (

        <UserContext.Provider 
            value={{
                isLoggedIn,
                setIsLoggedIn,
                name,
                setName
            }}
        >
            {children}
        </UserContext.Provider>
    )
}

export function useUser() {
    const context = useContext(UserContext);

    const {
        isLoggedIn,
        setIsLoggedIn,
        name,
        setName
    } = context;

    return {
        isLoggedIn,
        setIsLoggedIn,
        name,
        setName
    }
}