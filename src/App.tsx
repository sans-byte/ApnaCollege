import React from "react";
import { AuthProvider } from "./context/AuthContext";
import DSASheetPage from "./components/DSASheetPage";

const App: React.FC = () => {
  return (
    <AuthProvider>
      <DSASheetPage />
    </AuthProvider>
  );
};

export default App;
