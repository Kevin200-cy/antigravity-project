import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Bus, Menu, X } from 'lucide-react';
import { Button } from '../ui/Button';
import { useAuth } from '../../context/AuthContext';

export const Navbar = () => {
    const { user, signOut } = useAuth();
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const location = useLocation();
    const isHome = location.pathname === '/';

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { path: '/', label: 'Inicio' },
        { path: '/nosotros', label: 'Nosotros' },
        { path: '/servicios', label: 'Servicios' },
        { path: '/rutas', label: 'Rutas' },
        { path: '/flota', label: 'Flota' },
        { path: '/contacto', label: 'Contacto' },
    ];

    return (
        <header className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-md py-2' : 'bg-transparent py-4'}`}>
            <div className="container mx-auto px-4 flex justify-between items-center">

                {/* Logo */}
                <Link
                    to="/"
                    className={`flex items-center gap-2 text-2xl font-bold cursor-pointer ${scrolled || !isHome ? 'text-blue-900' : 'text-white'}`}
                >
                    <Bus className={scrolled || !isHome ? 'text-blue-900' : 'text-emerald-400'} />
                    <span>INTER<span className={scrolled || !isHome ? 'text-emerald-600' : 'text-emerald-400'}>BUS</span></span>
                </Link>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <Link
                            key={link.path}
                            to={link.path}
                            className={`font-medium text-sm hover:text-emerald-500 transition-colors ${isHome && !scrolled ? 'text-white/90' : 'text-slate-600'
                                } ${location.pathname === link.path ? 'text-emerald-500 font-bold' : ''}`}
                        >
                            {link.label}
                        </Link>
                    ))}
                    {user ? (
                        <div className="flex items-center gap-4">
                            <span className={scrolled || !isHome ? 'text-slate-800' : 'text-white'}>
                                Hola, {user.email.split('@')[0]}
                            </span>
                            <Button
                                onClick={signOut}
                                variant="outline"
                                className="px-4 py-2 text-sm text-red-500 border-red-500 hover:bg-red-50"
                            >
                                Salir
                            </Button>
                        </div>
                    ) : (
                        <div className="flex gap-4">
                            <Link to="/login">
                                <Button variant="ghost" className={scrolled || !isHome ? 'text-slate-600' : 'text-white'}>
                                    Ingresar
                                </Button>
                            </Link>
                            <Link to="/register">
                                <Button
                                    variant={scrolled || !isHome ? 'primary' : 'secondary'}
                                    className="px-4 py-2 text-sm"
                                >
                                    Registrarse
                                </Button>
                            </Link>
                        </div>
                    )}
                </nav>

                {/* Mobile Menu Button */}
                <button
                    className={`md:hidden p-2 rounded ${scrolled || !isHome ? 'text-slate-800' : 'text-white'}`}
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                >
                    {isMenuOpen ? <X /> : <Menu />}
                </button>
            </div>

            {/* Mobile Nav Overlay */}
            {isMenuOpen && (
                <div className="absolute top-full left-0 w-full bg-white shadow-xl border-t md:hidden flex flex-col p-4 animate-in slide-in-from-top-5">
                    {navLinks.map((link) => (
                        <Link
                            key={link.path}
                            to={link.path}
                            onClick={() => setIsMenuOpen(false)}
                            className="py-3 text-left text-slate-600 border-b border-gray-100 last:border-0 font-medium"
                        >
                            {link.label}
                        </Link>
                    ))}
                    {user ? (
                        <button onClick={signOut} className="mt-4 w-full py-2 bg-red-100 text-red-600 rounded">
                            Cerrar Sesión
                        </button>
                    ) : (
                        <div className="flex flex-col gap-2 mt-4">
                            <Link to="/login" onClick={() => setIsMenuOpen(false)}>
                                <Button className="w-full" variant="outline">Ingresar</Button>
                            </Link>
                            <Link to="/register" onClick={() => setIsMenuOpen(false)}>
                                <Button className="w-full">Registrarse</Button>
                            </Link>
                        </div>
                    )}
                </div>
            )}
        </header>
    );
};
