import React from "react";
import { Link } from "react-router-dom";

const Header = () => {
    return (
        <div className="bg-amber-200 p-4 flex justify-center gap-6 font-semibold">
            <Link to="/">Home</Link>
            <Link to="/addCoffee">Add Coffee</Link>
            
        </div>
    );
};

export default Header;
