import React from "react";
import Swal from "sweetalert2";

const AddCoffee = () => {

    const handelAddCoffee = (e) => {
        e.preventDefault();
        const form = e.target;
        const formData = new FormData(form);
        const newCoffee = Object.fromEntries(formData.entries());
        console.log(newCoffee)

        //post data 
        fetch('http://localhost:3000/coffees', {
            method: 'POST',
            headers: {
                'content-type': 'application/json'
            },
            body: JSON.stringify(newCoffee)
        })
            .then(res => res.json())
            .then(data => {
                console.log('after adding coffee db', data)
                Swal.fire({
                    position: "top-end",
                    icon: "success",
                    title: "Your work has been saved",
                    showConfirmButton: false,
                    timer: 1500
                });
            })
    }
    return (
        <div className="p-6 bg-base-200 border-base-300 rounded-box  border px-24">
            <div className="text-center mb-10 px-32">
                <h1 className="text-4xl font-bold mb-6 ">Add New Coffee</h1>
                <p>
                    It is a long established fact that a reader will be distraceted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a
                    more-or-less normal distribution of letters, as opposed to using Content here.
                </p>
            </div>
            <form onSubmit={handelAddCoffee}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 ">
                    <fieldset className="fieldset    ">
                        <label className="label font-bold text-lg">Name</label>
                        <input type="text" name="name" className="input w-full" placeholder="Enter your name" />
                    </fieldset>
                    <fieldset className="fieldset  ">
                        <label className="label font-bold text-lg">Quantity</label>
                        <input type="text" name="quantity" className="input w-full" placeholder="Enter coffee Chef" />
                    </fieldset>
                    <fieldset className="fieldset   ">
                        <label className="label font-bold text-lg">Supplier</label>
                        <input type="text" name="supplier" className="input w-full" placeholder="Enter coffee Supplier" />
                    </fieldset>
                    <fieldset className="fieldset   ">
                        <label className="label font-bold text-lg">Taste</label>
                        <input type="text" name="taste" className="input w-full" placeholder="Enter coffee Taste" />
                    </fieldset>
                    <fieldset className="fieldset ">
                        <label className="label font-bold text-lg">Price</label>
                        <input type="text" name="price" className="input w-full" placeholder="Enter Coffee price" />
                    </fieldset>
                    <fieldset className="fieldset ">
                        <label className="label font-bold text-lg">Details</label>
                        <input type="text" name="details" className="input w-full" placeholder="Enter coffee Details" />
                    </fieldset>
                </div>

                <fieldset className="fieldset ">
                    <label className="label font-bold text-lg">Photo</label>
                    <input type="text" name="photo" className="input w-full" placeholder="Enter photo url" />
                </fieldset>
                <fieldset className="fieldset mt-4 ">

                    <button className="btn btn-primary">Submit</button>
                </fieldset>
            </form>
        </div>
    );
};

export default AddCoffee;
