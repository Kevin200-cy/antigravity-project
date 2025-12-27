import React from 'react';
import { CheckCircle } from 'lucide-react';
import { SectionTitle } from '../components/ui/SectionTitle';

export const About = () => (
    <section className="py-16 container mx-auto px-4">
        <SectionTitle title="Sobre Nosotros" subtitle="Más de 20 años conectando familias y negocios en todo el país." />
        <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
                <div>
                    <h3 className="text-2xl font-bold text-blue-900 mb-2">Nuestra Misión</h3>
                    <p className="text-gray-600">Brindar un servicio de transporte interprovincial de excelencia, priorizando la seguridad, puntualidad y comodidad de nuestros pasajeros.</p>
                </div>
                <div>
                    <h3 className="text-2xl font-bold text-blue-900 mb-2">Nuestra Visión</h3>
                    <p className="text-gray-600">Ser la empresa líder en transporte terrestre a nivel nacional, reconocida por nuestra innovación tecnológica y calidad humana.</p>
                </div>
                <div className="grid grid-cols-2 gap-4 pt-4">
                    <div className="flex items-center gap-2">
                        <CheckCircle className="text-emerald-500 w-5 h-5" />
                        <span className="font-medium">Certificación ISO 9001</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <CheckCircle className="text-emerald-500 w-5 h-5" />
                        <span className="font-medium">Flota Moderna &lt; 3 años</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <CheckCircle className="text-emerald-500 w-5 h-5" />
                        <span className="font-medium">Seguro SOAT Vigente</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <CheckCircle className="text-emerald-500 w-5 h-5" />
                        <span className="font-medium">Permisos MTC al día</span>
                    </div>
                </div>
            </div>
            <div>
                <img
                    src="https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                    alt="Equipo y Bus"
                    className="rounded-lg shadow-xl w-full h-[400px] object-cover"
                />
            </div>
        </div>
    </section>
);
