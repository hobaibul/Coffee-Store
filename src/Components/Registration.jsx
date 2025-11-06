import React, { useContext } from 'react';
import { AuthContext } from '../Contexts/AuthContext';
import Swal from 'sweetalert2';

const Registration = () => {

    const { createUser } = useContext(AuthContext);
    console.log(createUser);

    const handleRegistration = (e) => {
        e.preventDefault();
        const form = e.target;

        const formData = new FormData(form);

        const { email, password, ...restFormData } = Object.fromEntries(formData.entries());




        //create user in the firebase
        createUser(email, password)
            .then(result => {
                console.log(result.user);

                const userProfile = {
                    email,
                    ...restFormData,
                    creationTime: result.user?.metadata?.creationTime,
                    lastSignInTime: result.user?.metadata?.lastSignInTime
                }

                //save user profile info in db
                fetch('http://localhost:3000/users', {
                    method: 'POST',
                    headers: {
                        'content-type': 'application/json'
                    },
                    body: JSON.stringify(userProfile)
                })
                    .then(res => res.json())
                    .then(data => {
                        if (data.insertedId) {
                            Swal.fire({
                                position: "top-end",
                                icon: "success",
                                title: "Your work has been saved",
                                showConfirmButton: false,
                                timer: 1500
                            });
                        }
                    })
            })
            .catch(error => {
                console.log(error);
            })
    }
    return (
        <div>
            <form onSubmit={handleRegistration} className="fieldset bg-base-200 border-base-300 mx-auto mt-10 rounded-box w-lg border p-4 text-lg">
                <legend className="font-semi-bold mb-5 text-5xl text-center">Registration</legend>

                <label className="label">Email</label>
                <input type="email" name='email' className="input w-full" placeholder="Email" />


                <label className="label">Name</label>
                <input type="text" name='name' className="input w-full" placeholder="Enter Your Name" />

                <label className="label">Address</label>
                <input type="text" name='address' className="input w-full" placeholder="Enter Your Address" />

                <label className="label">Phone</label>
                <input type="text" name='phone' className="input w-full" placeholder="Enter Phone Number" />

                <label className="label">Photo Url</label>
                <input type="text" name='photo' className="input w-full" placeholder="Enter Photo Url" />

                <label className="label">Password</label>
                <input type="password" name='password' className="input w-full" placeholder="Password" />

                <button className="btn btn-primary mt-4">Login</button>
            </form>
        </div>
    );
};

export default Registration;
