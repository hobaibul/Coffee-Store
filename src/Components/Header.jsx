import React from "react";
import { Link } from "react-router-dom";

const Header = () => {
    return (
        <div className="bg-amber-200 p-4 flex justify-center gap-10 font-semibold">
            <Link to="/">Home</Link>
            <Link to="/addCoffee">Add Coffee</Link>
            <Link to="/users">Users</Link>
            <Link to="/login">Login</Link>
            <Link to="/registration">Registration</Link>
        </div>
    );
};

export default Header;
