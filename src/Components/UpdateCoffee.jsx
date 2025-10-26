import React from "react";
import { useLoaderData } from "react-router-dom";
import Swal from "sweetalert2";

const UpdateCoffee = () => {
    const coffee = useLoaderData();
    const { _id, name, quantity, supplier, taste, details, photo, price } = coffee;
    // const {_id, name, price, quantity, supplier, taste, details,photo} = useLoaderData();

    const handelUpdateCoffee = (e) => {
        e.preventDefault();
        const form = e.target;
        const formData = new FormData(form);
        const updatedCoffee = Object.fromEntries(formData.entries());
        console.log(updatedCoffee);

        fetch(`http://localhost:3000/coffees/${_id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(updatedCoffee)
        })
            .then(res => res.json())
            .then(data => {
                if (data.modifiedCount) {
                    Swal.fire({
                        position: "top-mid",
                        icon: "success",
                        title: "Coffee Updated Successfully",
                        showConfirmButton: false,
                        timer: 1500
                    });
                }
            })
    }
    return (
        <div className="p-6 bg-base-200 border-base-300 rounded-box  border px-24">
            <div className="text-center mb-10 px-32">
                <h1 className="text-4xl font-bold mb-6 ">Update Coffee</h1>
                <p>
                    It is a long established fact that a reader will be distraceted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a
                    more-or-less normal distribution of letters, as opposed to using Content here.
                </p>
            </div>
            <form onSubmit={handelUpdateCoffee}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 ">
                    <fieldset className="fieldset    ">
                        <label className="label font-bold text-lg">Name</label>
                        <input type="text" name="name" defaultValue={name} className="input w-full" placeholder="Enter your name" />
                    </fieldset>
                    <fieldset className="fieldset  ">
                        <label className="label font-bold text-lg">Quantity</label>
                        <input type="text" name="quantity" defaultValue={quantity} className="input w-full" placeholder="Enter coffee Chef" />
                    </fieldset>
                    <fieldset className="fieldset   ">
                        <label className="label font-bold text-lg">Supplier</label>
                        <input type="text" name="supplier" defaultValue={supplier} className="input w-full" placeholder="Enter coffee Supplier" />
                    </fieldset>
                    <fieldset className="fieldset   ">
                        <label className="label font-bold text-lg">Taste</label>
                        <input type="text" name="taste" defaultValue={taste} className="input w-full" placeholder="Enter coffee Taste" />
                    </fieldset>
                    <fieldset className="fieldset ">
                        <label className="label font-bold text-lg">Price</label>
                        <input type="text" name="price" defaultValue={price} className="input w-full" placeholder="Enter Coffee price" />
                    </fieldset>
                    <fieldset className="fieldset ">
                        <label className="label font-bold text-lg">Details</label>
                        <input type="text" name="details" defaultValue={details} className="input w-full" placeholder="Enter coffee Details" />
                    </fieldset>
                </div>

                <fieldset className="fieldset ">
                    <label className="label font-bold text-lg">Photo</label>
                    <input type="text" name="photo" defaultValue={photo} className="input w-full" placeholder="Enter photo url" />
                </fieldset>
                <fieldset className="fieldset mt-4 ">

                    <button className="btn btn-primary">Update Coffee</button>
                </fieldset>
            </form>
        </div>
    );
};

export default UpdateCoffee;
