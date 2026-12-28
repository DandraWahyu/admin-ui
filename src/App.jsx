import "./App.css";
import SignInPage from "./pages/signIn";
import SignUpPage from "./pages/signUp";

function App() {
  const path = window.location.pathname;

  return (
    <>
      {path === "/signup" ? <SignUpPage /> : <SignInPage />}
    </>
  );
}

export default App;
