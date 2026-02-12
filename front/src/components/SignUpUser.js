import { useState } from 'react'
import { signup } from '../api/authApi';

const SignUpUser = () => {
    const [form ,setForm]=useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    })

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
    
  const handleChange = (e) =>
        setForm({ ...form, [e.target.name]: e.target.value });
  
    const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

   
    if (!form.name || !form.email || !form.password || !form.confirmPassword) {
      return setError("All fields are required");
    }
    if (form.password.length < 8) {
      return setError("Password must be at least 8 characters");
    }
    if (form.password !== form.confirmPassword) {
      return setError("Passwords do not match");
    }

     try {
      const res = await signup(form);
      setSuccess(res.data.message);
      setForm({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
      });
    } catch (err) {
      setError(err.response?.data?.message || "Signup failed");
    }
  };

  return (
    <>
    <div className='auth'>
    <h2> signup</h2> 
      {error && <p className="error">{error}</p>}
      {success && <p className="success">{success}</p>}
    
      <form onSubmit={handleSubmit}>
        <input name="name" 
         placeholder="Name" 
         onChange={handleChange} 
         />
         <br></br>
        <input name="email" 
        placeholder="Email" 
        onChange={handleChange} 
        /> <br></br>
        <input
          name="password"
          type="password"
          placeholder="Password"
          onChange={handleChange}
        /> <br></br>
        <input
          name="confirmPassword"
          type="password"
          placeholder="Confirm Password"
          onChange={handleChange}
        />
        <br></br>

        <button type="submit">Signup</button>
      </form>
    </div>
    </>
    
  )
}

export default SignUpUser