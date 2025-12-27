import React from 'react';
import { Link } from 'react-router-dom';
import { Bus, Facebook, Instagram, Twitter } from 'lucide-react';

export const Footer = () => (
    <footer className="bg-slate-900 text-white pt-16 pb-8">
        <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-4 gap-8 mb-12">
                <div>
                    <div className="flex items-center gap-2 text-2xl font-bold mb-4">
                        <Bus className="text-emerald-400" />
                        <span>INTER<span className="text-emerald-400">BUS</span></span>
                    </div>
                    <p className="text-slate-400 text-sm mb-4">
                        Conectando el país con seguridad, puntualidad y el mejor servicio a bordo. Tu viaje comienza aquí.
                    </p>
                    <div className="flex gap-4">
                        <div className="bg-slate-800 p-2 rounded hover:bg-emerald-600 transition-colors cursor-pointer"><Facebook className="w-5 h-5" /></div>
                        <div className="bg-slate-800 p-2 rounded hover:bg-emerald-600 transition-colors cursor-pointer"><Instagram className="w-5 h-5" /></div>
                        <div className="bg-slate-800 p-2 rounded hover:bg-emerald-600 transition-colors cursor-pointer"><Twitter className="w-5 h-5" /></div>
                    </div>
                </div>

                <div>
                    <h4 className="font-bold text-lg mb-4">Enlaces Rápidos</h4>
                    <ul className="space-y-2 text-slate-400 text-sm">
                        <li><Link to="/nosotros" className="hover:text-emerald-400">Nosotros</Link></li>
                        <li><Link to="/rutas" className="hover:text-emerald-400">Rutas y Destinos</Link></li>
                        <li><Link to="/flota" className="hover:text-emerald-400">Nuestra Flota</Link></li>
                        <li><Link to="/blog" className="hover:text-emerald-400">Blog de Viajes</Link></li>
                    </ul>
                </div>

                <div>
                    <h4 className="font-bold text-lg mb-4">Servicios</h4>
                    <ul className="space-y-2 text-slate-400 text-sm">
                        <li><Link to="/reserva" className="hover:text-emerald-400">Compra de Pasajes</Link></li>
                        <li><Link to="/servicios" className="hover:text-emerald-400">Encomiendas</Link></li>
                        <li><Link to="/servicios" className="hover:text-emerald-400">Transporte Corporativo</Link></li>
                        <li><Link to="/servicios" className="hover:text-emerald-400">Alquiler de Buses</Link></li>
                    </ul>
                </div>

                <div>
                    <h4 className="font-bold text-lg mb-4">Legal</h4>
                    <ul className="space-y-2 text-slate-400 text-sm">
                        <li><a href="#" className="hover:text-emerald-400">Términos y Condiciones</a></li>
                        <li><a href="#" className="hover:text-emerald-400">Política de Privacidad</a></li>
                        <li><a href="#" className="hover:text-emerald-400">Libro de Reclamaciones</a></li>
                        <li><a href="#" className="hover:text-emerald-400">Reglamento de Equipaje</a></li>
                    </ul>
                </div>
            </div>

            <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                <p className="text-slate-500 text-sm">© 2024 Agencia Interregional de Transporte S.A.C. Todos los derechos reservados.</p>
                <div className="flex gap-4 text-xs text-slate-500">
                    <span>Desarrollado con React</span>
                    <span>•</span>
                    <span>Acceso Intranet</span>
                </div>
            </div>
        </div>
    </footer>
);
