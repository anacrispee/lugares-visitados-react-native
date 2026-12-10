import React from 'react';

import { useUser } from '../contexts/UserContext';
import AppNavigator from './AppNavigator';
import AuthNavigator from './AuthNavigator';

const Route = () => {
    const { isLoggedIn } = useUser();

    return (
        <>
            {
                isLoggedIn
                    ? <AppNavigator />
                    : <AuthNavigator />
            }
        </>
    )


}

export default Route;