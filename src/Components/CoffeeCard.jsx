import React from 'react';
import { Link } from 'react-router-dom';
import Swal from 'sweetalert2';

const CoffeeCard = ({ coffee, coffees, setCoffees }) => {
    const { _id, name, quantity, price, photo } = coffee;

    const handleDelete = (_id) => {
        console.log(_id);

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

                fetch(`http://localhost:3000/coffees/${_id}`, {
                    method: 'DELETE'
                })
                    .then(res => res.json())
                    .then(data => {
                        console.log(data);
                        if (data.deletedCount) {
                            Swal.fire({
                                title: "Deleted!",
                                text: "Your Coffee has been deleted.",
                                icon: "success"

                            });
                            //remove coffee from the state
                            const remainingCoffee = coffees.filter(cof => cof._id !== _id);
                            setCoffees(remainingCoffee);
                        }
                    })
            }
        });
    }
    return (
        <div>
            <div className=" bg-base-100 shadow-sm flex justify-between items-center">

                <img
                    src={photo}
                    alt="Movie" />

                <div className='flex flex-col justify-start text-left'>
                    <h1>{name}</h1>
                    <p>Price: {price}</p>
                    <p>Quantity: {quantity}</p>
                </div>
                <div className='flex flex-col mr-10 space-y-4'>
                    <Link to={`/coffeeDetails/${_id}`}>
                        <button className="btn btn-primary">Views</button>
                    </Link>

                    <Link to={`/updateCoffee/${_id}`}>
                        <button className='btn btn-primary'>Edit</button>
                    </Link>
                    <button onClick={() => handleDelete(_id)} className='btn btn-primary'>Delete</button>
                </div>
            </div>
        </div>
    );
};

export default CoffeeCard;