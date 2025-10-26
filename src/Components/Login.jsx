import React from 'react';

const Login = () => {
    return (
        <div>
            <form className="fieldset bg-base-200 border-base-300 mx-auto mt-10 rounded-box w-lg border p-4 text-lg">
                <legend className="font-semi-bold mb-5 text-5xl text-center">Login</legend>

                <label className="label">Email</label>
                <input type="email" className="input w-full" placeholder="Email" />

                <label className="label">Password</label>
                <input type="password" className="input w-full" placeholder="Password" />

                <button className="btn btn-primary mt-4">Login</button>
            </form>
        </div>
    );
};

export default Login;