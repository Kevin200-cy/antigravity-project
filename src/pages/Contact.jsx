import React from 'react';
import { MapPin, Phone, Mail } from 'lucide-react';
import { SectionTitle } from '../components/ui/SectionTitle';
import { Button } from '../components/ui/Button';

export const Contact = () => (
    <section className="py-16 bg-white container mx-auto px-4">
        <SectionTitle title="Contáctanos" subtitle="Estamos aquí para ayudarte las 24 horas." />
        <div className="grid md:grid-cols-2 gap-12">
            <div className="bg-slate-50 p-8 rounded-xl">
                <h3 className="text-xl font-bold mb-6">Información de Contacto</h3>
                <div className="space-y-6">
                    <div className="flex items-start gap-4">
                        <div className="bg-blue-100 p-3 rounded-full text-blue-900"><MapPin className="w-6 h-6" /></div>
                        <div>
                            <p className="font-bold">Oficina Principal</p>
                            <p className="text-gray-600">Av. Paseo de la República 1234, La Victoria, Lima</p>
                        </div>
                    </div>
                    <div className="flex items-start gap-4">
                        <div className="bg-blue-100 p-3 rounded-full text-blue-900"><Phone className="w-6 h-6" /></div>
                        <div>
                            <p className="font-bold">Central Telefónica</p>
                            <p className="text-gray-600">(01) 555-0199 / 999-888-777</p>
                        </div>
                    </div>
                    <div className="flex items-start gap-4">
                        <div className="bg-blue-100 p-3 rounded-full text-blue-900"><Mail className="w-6 h-6" /></div>
                        <div>
                            <p className="font-bold">Correo Electrónico</p>
                            <p className="text-gray-600">atencion@agenciaejemplo.com</p>
                        </div>
                    </div>
                </div>

                <div className="mt-8">
                    <h4 className="font-bold mb-4">Horario de Atención</h4>
                    <p className="text-gray-600 flex justify-between border-b py-2"><span>Lunes a Sábado:</span> <span>07:00 AM - 10:00 PM</span></p>
                    <p className="text-gray-600 flex justify-between border-b py-2"><span>Domingos:</span> <span>08:00 AM - 06:00 PM</span></p>
                </div>
            </div>

            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                <h3 className="text-xl font-bold mb-2">Envíanos un mensaje</h3>
                <div className="grid md:grid-cols-2 gap-4">
                    <input type="text" placeholder="Nombres" className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
                    <input type="text" placeholder="Apellidos" className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
                </div>
                <input type="email" placeholder="Correo Electrónico" className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
                <input type="text" placeholder="Teléfono" className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
                <textarea placeholder="¿En qué podemos ayudarte?" rows="4" className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"></textarea>
                <Button className="w-full">Enviar Mensaje</Button>
            </form>
        </div>
    </section>
);
