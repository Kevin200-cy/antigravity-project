import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, Map, Bus, Shield, Clock, Star, ChevronDown } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { SectionTitle } from '../components/ui/SectionTitle';
import { Card } from '../components/ui/Card';
import { FAQS } from '../data/static';
import { supabase } from '../lib/supabase';

export const Home = () => {
    const navigate = useNavigate();
    const [testimonials, setTestimonials] = useState([]);

    useEffect(() => {
        const fetchTestimonials = async () => {
            const { data, error } = await supabase.from('testimonials').select('*');
            if (error) console.error('Error fetching testimonials:', error);
            else setTestimonials(data);
        };
        fetchTestimonials();
    }, []);

    return (
        <>
            {/* Banner Principal */}
            <div className="relative h-[600px] flex items-center justify-center text-white">
                <div className="absolute inset-0 bg-slate-900">
                    <img
                        src="https://images.unsplash.com/photo-1570125909232-eb263c188f7e?ixlib=rb-4.0.3&auto=format&fit=crop&w=2071&q=80"
                        alt="Bus travel"
                        className="w-full h-full object-cover opacity-40"
                    />
                </div>
                <div className="relative z-10 container mx-auto px-4 text-center">
                    <h1 className="text-4xl md:text-6xl font-bold mb-6 drop-shadow-lg">
                        Conectamos regiones con <br /><span className="text-emerald-400">seguridad y puntualidad</span>
                    </h1>
                    <p className="text-xl md:text-2xl mb-8 font-light max-w-3xl mx-auto">
                        La mejor experiencia de viaje interprovincial con flota moderna y atención 24/7.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Button onClick={() => navigate('/reserva')} className="text-lg px-8 py-3">
                            <Calendar className="w-5 h-5" /> Comprar Pasaje
                        </Button>
                        <Button onClick={() => navigate('/rutas')} variant="outline" className="text-lg px-8 py-3 bg-white/10 text-white border-white hover:bg-white hover:text-blue-900 backdrop-blur-sm">
                            <Map className="w-5 h-5" /> Ver Rutas
                        </Button>
                    </div>
                </div>
            </div>

            {/* Buscador Rápido (Widget) */}
            <div className="container mx-auto px-4 -mt-24 relative z-20">
                <div className="bg-white rounded-xl shadow-2xl p-6 md:p-8">
                    <h3 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2">
                        <Bus className="text-blue-600" /> Busca tu viaje ahora
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                        <div className="space-y-1">
                            <label className="text-sm font-medium text-gray-500">Origen</label>
                            <select className="w-full p-3 border rounded-lg bg-gray-50 focus:ring-2 focus:ring-blue-500 outline-none">
                                <option>Lima</option>
                                <option>Trujillo</option>
                                <option>Arequipa</option>
                            </select>
                        </div>
                        <div className="space-y-1">
                            <label className="text-sm font-medium text-gray-500">Destino</label>
                            <select className="w-full p-3 border rounded-lg bg-gray-50 focus:ring-2 focus:ring-blue-500 outline-none">
                                <option>Cusco</option>
                                <option>Piura</option>
                                <option>Tacna</option>
                            </select>
                        </div>
                        <div className="space-y-1">
                            <label className="text-sm font-medium text-gray-500">Fecha Salida</label>
                            <input type="date" className="w-full p-3 border rounded-lg bg-gray-50 focus:ring-2 focus:ring-blue-500 outline-none" />
                        </div>
                        <div className="flex items-end">
                            <Button onClick={() => navigate('/reserva')} className="w-full h-[50px]">Buscar Pasajes</Button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Beneficios */}
            <section className="py-20 bg-gray-50">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="text-center p-6">
                            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4 text-blue-600">
                                <Shield className="w-8 h-8" />
                            </div>
                            <h3 className="text-xl font-bold mb-2">Seguridad Garantizada</h3>
                            <p className="text-gray-600">Monitoreo GPS 24/7, control de velocidad y conductores con doble certificación.</p>
                        </div>
                        <div className="text-center p-6">
                            <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4 text-emerald-600">
                                <Clock className="w-8 h-8" />
                            </div>
                            <h3 className="text-xl font-bold mb-2">Puntualidad</h3>
                            <p className="text-gray-600">Respetamos tu tiempo. Salidas exactas y tiempos de viaje optimizados.</p>
                        </div>
                        <div className="text-center p-6">
                            <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4 text-purple-600">
                                <Star className="w-8 h-8" />
                            </div>
                            <h3 className="text-xl font-bold mb-2">Atención Premium</h3>
                            <p className="text-gray-600">Buses modernos con asientos reclinables 160°, WiFi y atención a bordo.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Testimonios */}
            <section className="py-16 container mx-auto px-4">
                <SectionTitle title="Lo que dicen nuestros viajeros" />
                <div className="grid md:grid-cols-3 gap-6">
                    {testimonials.length > 0 ? (
                        testimonials.map((t) => (
                            <Card key={t.id} className="bg-gray-50 border border-gray-100">
                                <div className="flex gap-1 text-yellow-400 mb-2">
                                    {[...Array(t.rating)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                                </div>
                                <p className="text-gray-600 italic mb-4">"{t.text}"</p>
                                <p className="font-bold text-slate-800">- {t.name}</p>
                            </Card>
                        ))
                    ) : (
                        <div className="p-4 text-gray-500 text-center col-span-3">Cargando testimonios...</div>
                    )}
                </div>
            </section>

            {/* FAQ */}
            <section className="py-16 bg-white container mx-auto px-4">
                <SectionTitle title="Preguntas Frecuentes" />
                <div className="max-w-3xl mx-auto space-y-4">
                    {FAQS.map((faq, idx) => (
                        <div key={idx} className="border rounded-lg p-4 hover:border-blue-300 transition-colors">
                            <h4 className="font-bold text-lg mb-2 text-blue-900 flex items-center gap-2">
                                <ChevronDown className="w-5 h-5" /> {faq.p}
                            </h4>
                            <p className="text-gray-600 pl-7">{faq.r}</p>
                        </div>
                    ))}
                </div>
            </section>
        </>
    );
};
