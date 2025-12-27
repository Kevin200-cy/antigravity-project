import React, { useEffect, useState } from 'react';
import { Shield, CheckCircle } from 'lucide-react';
import { SectionTitle } from '../components/ui/SectionTitle';
import { Card } from '../components/ui/Card';
import { supabase } from '../lib/supabase';

export const Fleet = () => {
    const [fleet, setFleet] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchFleet = async () => {
            const { data, error } = await supabase.from('fleet').select('*');
            if (error) console.error('Error fetching fleet:', error);
            else setFleet(data);
            setLoading(false);
        };
        fetchFleet();
    }, []);

    return (
        <section className="py-16 container mx-auto px-4">
            <SectionTitle title="Nuestra Flota" subtitle="Unidades modernas para tu confort y seguridad." />
            <div className="grid md:grid-cols-2 gap-8">
                {loading ? (
                    <div className="p-8 text-gray-500 w-full text-center col-span-2">Cargando flota...</div>
                ) : (
                    fleet.map((bus) => (
                        <Card key={bus.id} className="overflow-hidden p-0">
                            <div className="h-64 overflow-hidden">
                                <img src={bus.image_url} alt={bus.name} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                            </div>
                            <div className="p-6">
                                <h3 className="text-2xl font-bold text-slate-800 mb-2">{bus.name}</h3>
                                <div className="flex items-center gap-2 mb-4">
                                    <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full font-bold">Reclinación {bus.seats_type}</span>
                                </div>
                                <div className="grid grid-cols-2 gap-2 mb-6">
                                    {bus.services && bus.services.map((s, idx) => (
                                        <div key={idx} className="flex items-center gap-2 text-sm text-gray-600">
                                            <CheckCircle className="w-4 h-4 text-emerald-500" /> {s}
                                        </div>
                                    ))}
                                </div>
                                <div className="flex items-center gap-2 text-sm text-gray-500 border-t pt-4">
                                    <Shield className="w-4 h-4" /> Mantenimiento certificado cada 5,000 km
                                </div>
                            </div>
                        </Card>
                    ))
                )}
            </div>
        </section>
    );
};
