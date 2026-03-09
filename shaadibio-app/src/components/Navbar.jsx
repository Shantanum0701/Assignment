import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

const Navbar = () => {
    const location = useLocation();
    const navigate = useNavigate();

    const isAuthPage = location.pathname === '/login' || location.pathname === '/register';

    return (
        <nav className="bg-white shadow-md w-full sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16">
                    <div className="flex items-center">
                        <span className="text-2xl font-bold text-primary cursor-pointer" onClick={() => navigate('/dashboard')}>
                            Shaadi<span className="text-secondary">Bio</span>
                        </span>
                    </div>
                    <div className="flex items-center space-x-4">
                        {!isAuthPage ? (
                            <button
                                onClick={() => navigate('/login')}
                                className="text-gray-600 hover:text-primary transition font-medium"
                            >
                                Logout
                            </button>
                        ) : (
                            <Link to="/register" className="text-primary font-medium hover:underline">
                                Create Account
                            </Link>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
