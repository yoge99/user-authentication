
import './App.css';
import SignInUser from './components/SignInUser';
import SignUpUser from './components/SignUpUser';
import { useState } from 'react';
function App() {
  const [isSignup, setIsSignup] = useState(true);

  return (
    <>
    <div className='app'>
      {isSignup ? <SignUpUser /> : <SignInUser />}

      <p style={{ marginTop: "10px" }}>
        {isSignup ? "Already have an account?" : "Don't have an account?"}
        <button
          style={{ marginLeft: "5px" }}
          onClick={() => setIsSignup(!isSignup)}
        >
          {isSignup ? "Sign In" : "Sign Up"}
        </button>
      </p>
    </div>
    </>
  );
}

export default App;




