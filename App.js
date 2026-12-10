import { ThemeProvider } from './src/theme/ThemeProvider';

import UserProvider from './src/contexts/UserContext';
import Route from './src/navigation/Route';

export default function App() {
  return (
    <ThemeProvider>
      <UserProvider>
        <Route />
      </UserProvider>
    </ThemeProvider>
  );
}
