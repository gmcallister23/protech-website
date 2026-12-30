import { NavLink } from "react-router-dom";
import logo from "../assets/ProTechLogo1.jpg";

function Navbar () {
    const navLinks = [
        { name: "Home", path: "/"},
        { name: "Services", path: "/services"},
        { name: "Projects", path: "/projects"},
        { name: "About", path: "/about"}
    ]

    return (
        <header className="bg-gray-900 text-white">
            <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
                {/*Business Name/Logo */}
                <NavLink to="/" className="text-2xl font-bold tracking-wide">
                    <img
                        src={logo}
                        alt="ProTech Home"
                        className="h-12 w-auto object-contain"
                    />
                </NavLink>
                {/* Navigation Links */}

                <div className="flex items-center gap-8">
                    {navLinks.map((link)=> (
                        <NavLink
                        key={link.path}
                        to={link.path}
                        className={({ isActive }) => 
                            isActive
                                ? "text-amber-400 font-semibold"
                                : "text-grey-200 hover:text-amber-400 transition-colors"}
                        >
                            {link.name}
                        </NavLink>
                    ))}
                </div>
                {/* Quote Button */}
                <NavLink
                to="/request"
                className={"bg-amber-500 hober:bg-amber-600 text-grey-950 font-bold px-5 py-2 rounded transition-colors"}
                >
                    Request a Quote
                </NavLink>
            </nav>
        </header>
    )
}

export default Navbar;