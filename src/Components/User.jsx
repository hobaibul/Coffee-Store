import React from 'react';
import Swal from 'sweetalert2';

const User = ({ user, index, setUsers, users }) => {
    const { _id, name, phone, photo, address, email } = user;

    const handleDelete = (id) => {

        Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, delete it!"
        }).then((result) => {
            if (result.isConfirmed) {

                fetch(`http://localhost:3000/users/${id}`, {
                    method: 'DELETE'
                })
                    .then(res => res.json())
                    .then(data => {
                        if (data.deletedCount > 0) {
                            const remainingUsers = users.filter(user => user._id !== id);
                            setUsers(remainingUsers);

                            Swal.fire({
                                title: "Deleted!",
                                text: "Your file has been deleted.",
                                icon: "success"
                            });
                        }
                    })


            }
        });

    }

    return (
        <tr>
            <td>{index}</td>
            <td>
                <div className="flex items-center gap-3">
                    <div className="avatar">
                        <div className="mask mask-squircle h-12 w-12">
                            <img
                                src={photo}
                                alt="Avatar"
                            />
                        </div>
                    </div>
                    <div>
                        <div className="font-bold">{name}</div>
                        <div className="text-sm opacity-50">{address}</div>
                    </div>
                </div>
            </td>
            <td>
                {phone}
            </td>
            <td>{email}</td>
            <th className='flex gap-3 text-white'>
                <button className="btn btn-success btn-xs text-white">View</button>
                <button className="btn btn-primary btn-xs">Edit</button>
                <button onClick={() => handleDelete(_id)} className="btn btn-secondary btn-xs">Delete</button>
            </th>
        </tr>
    );
};

export default User;
