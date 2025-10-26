import React, { useState } from "react";
import { useLoaderData } from "react-router-dom";
import CoffeeCard from "./CoffeeCard";

const Home = () => {
    const initialCoffees = useLoaderData();
    const [coffees, setCoffees] = useState(initialCoffees);
    console.log(coffees);

    return (
        <div className="p-6 text-center">
            <h1 className="text-3xl font-bold text-amber-700 mb-4">
                Welcome to Coffee Shop ☕
            </h1>
            <p className="text-gray-600">
                Explore and manage your favorite coffee collection.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {
                    coffees.map(coffee => <CoffeeCard key={coffee._id}
                        coffees={coffees}
                        setCoffees={setCoffees}
                        coffee={coffee}></CoffeeCard>)
                }
            </div>
        </div>
    );
};

export default Home;
