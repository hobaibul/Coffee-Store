import React, { useContext } from 'react';
import { AuthContext } from '../Contexts/AuthContext';

const Login = () => {
    const { signInUser } = useContext(AuthContext)

    const handleLogin = (e) => {
        e.preventDefault();

        const form = e.target;
        const email = form.email.value;
        const password = form.password.value;

        console.log(email, password);

        signInUser(email, password)
        .then(result=>{
            console.log(result.user);

            const signInfo = {
                email,
                lastSignInTime: result.user?.metadata?.lastSignInTime
            }

            //update last signIn to the  database
            fetch('http://localhost:3000/users',{
                method: 'PATCH',
                headers: {
                    'content-type': 'application/json'
                },
                body: JSON.stringify(signInfo)
            })
            .then(res=>res.json())
            .then(data=>{
                console.log('after update data ', data);
            })

        })
        .catch(error=>{
            console.log(error)
        })


    }
    return (
        <div>
            <form onSubmit={handleLogin} className="fieldset bg-base-200 border-base-300 mx-auto mt-10 rounded-box w-lg border p-4 text-lg">
                <legend className="font-semi-bold mb-5 text-5xl text-center">Login</legend>

                <label className="label">Email</label>
                <input type="email" name='email' className="input w-full" placeholder="Email" />

                <label className="label">Password</label>
                <input type="password" name='password' className="input w-full" placeholder="Password" />

                <button className="btn btn-primary mt-4">Login</button>
            </form>
        </div>
    );
};

export default Login;