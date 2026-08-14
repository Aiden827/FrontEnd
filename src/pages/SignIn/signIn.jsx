import React, { useState } from 'react';
import './signIn.css';
import { useNavigate } from 'react-router-dom';
import { signup, login } from '../../../api';



function SignIn() {
    const [returning, setReturning] = useState(true);
    const [inputName, setInputName] = useState('');
    const [inputPassword, setInputPassword] = useState('');
    const [email, setEmail] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async () => {
        setError('');
        
        try {
            let data;
            if (returning) {
                data = await login({ inputName, inputPassword });
            } else {
                data = await signup({ inputName, inputPassword, email });
            }

            if (data.error) {
                setError(data.error);
                return;
            }

            // Store token and user data
            localStorage.setItem('token', data.token);
            localStorage.setItem('user', JSON.stringify(data.user));
            navigate('/');
        } catch(error) {
            setError('Could not connect to server');
        }
    };

    return (
        <div className="sign-in-page">
            <h1 className="sign-in-title"> MARGINAL</h1>


                <h1>Welcome Back! Sign in here</h1>
                <span onClick={() => setReturning(i => !i)}>{returning === true ? 'First time?' : 'Already have an account?'}</span>
                <div className="auth-toggle">
                    <button className={`auth-toggle-btn${returning ? ' auth-toggle-btn--active' : ''}`} onClick={() => setReturning(true)}>
                        { returning===true ? 'Log In' : 'Sign Up' }
                    </button>
                </div>
                <h4 className="form-label">Username</h4>
                <input className="input" type="text" placeholder="Username" value={inputName} onChange={e => setInputName(e.target.value)} />
                <h4 className="form-label">Password</h4>
                <input className="input" type="password" placeholder="Password" value={inputPassword} onChange={e => setInputPassword(e.target.value)} />

                {!returning && (
                    <div>
                        <h4 className="form-label">Email:</h4>
                        <input className="input" type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
                    </div>
                )}
                
                {error && <p className="form-error">{error}</p>}

                <button onClick={handleSubmit} className="start-btn-login">Go!</button>
        </div>
    );
}

export default SignIn;
