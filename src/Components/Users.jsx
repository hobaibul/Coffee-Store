import React, { useState } from 'react';
import { useLoaderData } from 'react-router-dom';
import User from './User';

const Users = () => {
    const initialUsers = useLoaderData();
    const [users, setUsers] = useState(initialUsers);
    console.log(users);

    return (
        <div className="overflow-x-auto p-6">
            <table className="table w-full">
                <thead>
                    <tr>
                        <th>#</th>
                        <th>Name</th>
                        <th>Phone</th>
                        <th>Email</th>
                        <th>Action</th>
                    </tr>
                </thead>


                <tbody>
                    {users.map((user, index) => (
                        <User
                            key={user._id}
                            user={user}
                            users={users}
                            setUsers={setUsers}
                            index={index + 1}
                        />
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default Users;
