import React from 'react';
import { useLoaderData } from 'react-router-dom';

const CoffeeDetails = () => {
    const coffee = useLoaderData();
    const { name, quantity, supplier, taste, category, details, photo, price } = coffee;

    return (
        <div className="p-10 text-center">
            <img src={photo} alt={name} className="mx-auto w-64 h-64 rounded-lg mb-6" />
            <h1 className="text-3xl font-bold mb-4">{name}</h1>
            <p className="text-lg">Price: ${price}</p>
            <p>Quantity: {quantity}</p>
            <p>Supplier: {supplier}</p>
            <p>Taste: {taste}</p>
            <p>Category: {category}</p>
            <p className="mt-4">{details}</p>
        </div>
    );
};

export default CoffeeDetails;
