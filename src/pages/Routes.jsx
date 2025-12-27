import React, { useEffect, useState } from 'react';
import { Clock } from 'lucide-react';
import { SectionTitle } from '../components/ui/SectionTitle';
import { supabase } from '../lib/supabase';

export const Routes = () => {
    const [routes, setRoutes] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchRoutes = async () => {
            const { data, error } = await supabase.from('routes').select('*');
            if (error) console.error('Error fetching routes:', error);
            else setRoutes(data);
            setLoading(false);
        };
        fetchRoutes();
    }, []);

    return (
        <section className="py-16 container mx-auto px-4">
            <SectionTitle title="Rutas y Destinos" subtitle="Llegamos a las principales ciudades del norte, centro y sur." />

            <div className="bg-white rounded-xl shadow overflow-hidden max-w-4xl mx-auto border border-gray-100">
                <div className="grid grid-cols-4 bg-slate-100 p-4 font-bold text-slate-700 border-b">
                    <div>Origen</div>
                    <div>Destino</div>
                    <div>Duración Aprox.</div>
                    <div>Precio desde</div>
                </div>
                {loading ? (
                    <div className="p-8 text-center text-gray-500">Cargando rutas...</div>
                ) : (
                    routes.map((ruta) => (
                        <div key={ruta.id} className="grid grid-cols-4 p-4 border-b last:border-0 hover:bg-blue-50 transition-colors items-center">
                            <div className="font-medium text-slate-800">{ruta.origin}</div>
                            <div className="font-medium text-slate-800">{ruta.destination}</div>
                            <div className="text-gray-500 flex items-center gap-1"><Clock className="w-4 h-4" /> {ruta.duration}</div>
                            <div className="text-emerald-600 font-bold">S/ {ruta.price}.00</div>
                        </div>
                    ))
                )}
            </div>

            <div className="mt-8 text-center">
                <p className="text-gray-500 text-sm">* Los precios y horarios pueden variar según temporada.</p>
            </div>
        </section>
    );
};
