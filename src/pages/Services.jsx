import React from 'react';
import { Bus, Package, Users, CheckCircle } from 'lucide-react';
import { SectionTitle } from '../components/ui/SectionTitle';
import { Card } from '../components/ui/Card';

export const Services = () => (
    <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
            <SectionTitle title="Nuestros Servicios" subtitle="Soluciones integrales de transporte para personas y empresas." />
            <div className="grid md:grid-cols-3 gap-8">
                <Card className="text-center hover:-translate-y-2">
                    <Bus className="w-12 h-12 text-blue-600 mx-auto mb-4" />
                    <h3 className="text-xl font-bold mb-3">Transporte de Pasajeros</h3>
                    <p className="text-gray-600 mb-4">Viajes interprovinciales con el máximo confort. Servicios Económico, Ejecutivo y Premium.</p>
                    <ul className="text-left text-sm text-gray-500 space-y-2">
                        <li className="flex gap-2"><CheckCircle className="w-4 h-4 text-green-500" /> Asientos ergonómicos</li>
                        <li className="flex gap-2"><CheckCircle className="w-4 h-4 text-green-500" /> Entretenimiento a bordo</li>
                    </ul>
                </Card>
                <Card className="text-center hover:-translate-y-2">
                    <Package className="w-12 h-12 text-blue-600 mx-auto mb-4" />
                    <h3 className="text-xl font-bold mb-3">Carga y Encomiendas</h3>
                    <p className="text-gray-600 mb-4">Envío de paquetes y carga ligera a nivel nacional con seguimiento en tiempo real.</p>
                    <ul className="text-left text-sm text-gray-500 space-y-2">
                        <li className="flex gap-2"><CheckCircle className="w-4 h-4 text-green-500" /> Entrega en 24/48 hrs</li>
                        <li className="flex gap-2"><CheckCircle className="w-4 h-4 text-green-500" /> Rastreo online</li>
                    </ul>
                </Card>
                <Card className="text-center hover:-translate-y-2">
                    <Users className="w-12 h-12 text-blue-600 mx-auto mb-4" />
                    <h3 className="text-xl font-bold mb-3">Servicios Corporativos</h3>
                    <p className="text-gray-600 mb-4">Transporte de personal para mineras, empresas y turismo privado.</p>
                    <ul className="text-left text-sm text-gray-500 space-y-2">
                        <li className="flex gap-2"><CheckCircle className="w-4 h-4 text-green-500" /> Contratos flexibles</li>
                        <li className="flex gap-2"><CheckCircle className="w-4 h-4 text-green-500" /> Facturación mensual</li>
                    </ul>
                </Card>
            </div>
        </div>
    </section>
);
