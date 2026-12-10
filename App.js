import AuthNavigator from './src/navigation/AuthNavigator';

import { ThemeProvider } from './src/theme/ThemeProvider';

export default function App() {
  return (
    <ThemeProvider>
      <AuthNavigator />
    </ThemeProvider>
  );
}
