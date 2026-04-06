import { useState } from "react";
import "../style/login.css"
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom"

export default function Login() {
      const [username, setUsername] = useState('');
      const [password, setPassword] = useState('');
      const [error, setError] = useState({});
      const router = useNavigate();

      const validate = () => {
            let newError = {};

            if (!username) {
                  newError.username = "Enter valid username"
            }
            if (!password) {
                  newError.password = "Enter valid password"
            }

            return newError;
      }

      const handleSubmit = async (e) => {
            e.preventDefault();
            const validateError = validate();
            setError(validateError);
            if (Object.keys(validateError).length > 0) {
                  return;
            }

            const response = await fetch('https://dummyjson.com/auth/login', {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify({
                        username: 'emilys',
                        password: 'emilyspass',

                  }),

            })

            const data = await response.json()
            console.log(data)
            setPassword(data.password)
            setUsername(data.username)
            localStorage.setItem("accessToken", data.accessToken)

            if (data.accessToken) {
                  router("/");
            }
      }
      return (
            <>
                  <div className="login">
                        <div className="logincard">
                              <form className="loginForm" onSubmit={handleSubmit}>
                                    <h2>Log in</h2>
                                    <input type="text" placeholder="Email" value={username} onChange={(e) => setUsername(e.target.value)} />
                                    {error.username && <p className="text-red-500">{error.username}</p>}
                                    <br />
                                    <input type="password" placeholder="password" value={password} onChange={(e) => setPassword(e.target.value)} />
                                    <br />
                                    <button type="submit">Log in now</button>
                                    <br />
                                    <hr></hr>
                                    <Link to='/Account'><a>Create new account</a>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</Link>
                                    <a>Forget password?</a>

                              </form>
                        </div>
                  </div>
            </>
      );
}