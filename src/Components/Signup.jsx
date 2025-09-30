import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
function Signup() {
    const [username, setUserName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();
    async function handleSignup(e) {
        e.preventDefault();
        // Handle signup logic here
        const userData = {
            username,
            email,
            password
        };
        await fetch('http://localhost:5000/api/users',{
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(userData)
        })
        .then((response) => response.json())
        .then((data) => {
          console.log('response from server:', data)
          if (data.success) {
            // Redirect to login page or show success message
            navigate("/Login");
            console.log("User registered successfully");
            alert("User registered successfully");
          } else {
            // Handle signup error
           // window.alert('User Exists');
            // navigate("/Signup");
            alert(data.message || "Signup failed");
            setUserName("");
            setEmail("");
            setPassword("");
          }
        })
        .catch((error) => {
          console.error("Error:", error);
        });
    }

  return (
    <div className="container d-flex justify-content-center align-items-center py-5">
      <div className="card shadow p-5 w-100" style={{ maxWidth: "400px", minHeight:"500px" }}>
        <h3 className="text-center mb-4">Sign Up</h3>
        <form onSubmit={handleSignup}>
          {/* Username */}
          <div className="form-floating mb-3">
            <input
              type="text"
              className="form-control"
              id="username"
              placeholder="Enter username"
              required value={username} onChange={(e) => setUserName(e.target.value)}
            />
            <label htmlFor="username">Username</label>
          </div>

          {/* Email */}
          <div className="form-floating mb-3">
            <input
              type="email"
              className="form-control"
              id="email"
              placeholder="Enter email"
              required value={email} onChange={(e) => setEmail(e.target.value)}
            />
            <label htmlFor="email">Email</label>
          </div>

          {/* Password */}
          <div className="form-floating mb-3">
            <input
              type="password"
              className="form-control"
              id="password"
              placeholder="Enter password"
              required value={password} onChange={(e) => setPassword(e.target.value)}
            />
            <label htmlFor="password">Password</label>
          </div>

          {/* Submit button */}
          <div className="d-grid mb-2">
            <button type="submit" className="btn btn-success">
              Sign Up
            </button>
          </div>
        </form>

        {/* Login link */}
        <p className="text-center mt-3">
          Already have an account? <Link to="/Login">Login</Link>
        </p>
      </div>
    </div>
  );
}

export default Signup;
