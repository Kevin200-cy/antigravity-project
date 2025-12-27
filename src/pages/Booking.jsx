import React, { useState } from 'react';
import { MapPin, Calendar, Car, Bus, CreditCard } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { SectionTitle } from '../components/ui/SectionTitle';
import { SeatMap } from '../components/booking/SeatMap';
import { useAuth } from '../context/AuthContext';
import { supabase } from '../lib/supabase';

export const Booking = () => {
    const [step, setStep] = useState(1);
    const [vehicleTypeFilter, setVehicleTypeFilter] = useState('Bus');
    const [selectedTrip, setSelectedTrip] = useState(null);
    const [selectedSeats, setSelectedSeats] = useState([]);

    // Auth & Navigation
    const { user } = useAuth();
    const navigate = useNavigate();

    // Occupied Seats State
    const [occupiedSeats, setOccupiedSeats] = useState([]);

    // Search States
    const [origin, setOrigin] = useState('Lima');
    const [destination, setDestination] = useState('Cusco');
    const [date, setDate] = useState('');
    const [searchResults, setSearchResults] = useState([]);
    const [loading, setLoading] = useState(false);

    const handleSearch = async () => {
        setLoading(true);
        // Query Supabase routes
        let query = supabase.from('routes').select('*');
        if (origin) query = query.ilike('origin', `%${origin}%`);
        if (destination) query = query.ilike('destination', `%${destination}%`);

        const { data, error } = await query;
        if (error) {
            console.error(error);
            alert('Error buscando rutas');
        } else {
            setSearchResults(data || []);
            setStep(2);
        }
        setLoading(false);
    };

    const handleConfirmBooking = async () => {
        if (!user) {
            alert('Debes iniciar sesión para confirmar tu compra');
            navigate('/login');
            return;
        }

        const { error } = await supabase.from('bookings').insert({
            route_id: selectedTrip.id,
            seat_numbers: selectedSeats,
            total_price: selectedSeats.length * selectedTrip.price,
            user_id: user.id,
            user_email: user.email,
            travel_date: date,
            status: 'confirmed'
        });

        if (error) {
            alert('Error al procesar la reserva: ' + error.message);
        } else {
            alert('¡Reserva registrada con éxito en la base de datos!');
            setStep(1);
            setSelectedSeats([]);
            setSelectedTrip(null);
        }
    };


    const handleSeatSelect = (seatId) => {
        if (selectedSeats.includes(seatId)) {
            setSelectedSeats(selectedSeats.filter(id => id !== seatId));
        } else {
            setSelectedSeats([...selectedSeats, seatId]);
        }
    };

    const handleTripSelect = async (trip, type) => {
        if (!date) {
            alert('Por favor selecciona una fecha de viaje');
            return;
        }

        // Fetch occupied seats
        const { data, error } = await supabase
            .from('bookings')
            .select('seat_numbers')
            .eq('route_id', trip.id)
            .eq('travel_date', date);

        if (error) {
            console.error(error);
            // On error, we proceed but maybe assuming no occupied seats or alerting
            setOccupiedSeats([]);
        } else {
            const occupied = data.flatMap(b => b.seat_numbers);
            setOccupiedSeats(occupied);
        }

        setSelectedTrip({ ...trip, vehicleType: type });
        setStep(3);
    };

    return (
        <section className="py-16 bg-slate-50 min-h-screen">
            <div className="container mx-auto px-4 max-w-5xl">
                <SectionTitle title="Compra tu Pasaje" />

                <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
                    {/* Progress Bar */}
                    <div className="flex border-b text-xs md:text-base">
                        <div className={`flex-1 p-3 md:p-4 text-center font-medium ${step >= 1 ? 'text-blue-900 bg-blue-50 border-b-2 border-blue-900' : 'text-gray-400'}`}>1. Buscar</div>
                        <div className={`flex-1 p-3 md:p-4 text-center font-medium ${step >= 2 ? 'text-blue-900 bg-blue-50 border-b-2 border-blue-900' : 'text-gray-400'}`}>2. Seleccionar</div>
                        <div className={`flex-1 p-3 md:p-4 text-center font-medium ${step >= 3 ? 'text-blue-900 bg-blue-50 border-b-2 border-blue-900' : 'text-gray-400'}`}>3. Asientos</div>
                        <div className={`flex-1 p-3 md:p-4 text-center font-medium ${step >= 4 ? 'text-blue-900 bg-blue-50 border-b-2 border-blue-900' : 'text-gray-400'}`}>4. Pagar</div>
                    </div>

                    <div className="p-4 md:p-8">
                        {/* PASO 1: BUSCADOR */}
                        {step === 1 && (
                            <div className="space-y-6">
                                <div className="grid md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">Origen</label>
                                        <div className="relative">
                                            <MapPin className="absolute left-3 top-3 text-gray-400 w-5 h-5" />
                                            <input
                                                type="text"
                                                value={origin}
                                                onChange={(e) => setOrigin(e.target.value)}
                                                placeholder="Ciudad de origen"
                                                className="w-full pl-10 p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                                            />
                                        </div>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">Destino</label>
                                        <div className="relative">
                                            <MapPin className="absolute left-3 top-3 text-gray-400 w-5 h-5" />
                                            <input
                                                type="text"
                                                value={destination}
                                                onChange={(e) => setDestination(e.target.value)}
                                                placeholder="Ciudad de destino"
                                                className="w-full pl-10 p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                                            />
                                        </div>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">Fecha de Ida</label>
                                        <div className="relative">
                                            <Calendar className="absolute left-3 top-3 text-gray-400 w-5 h-5" />
                                            <input
                                                type="date"
                                                value={date}
                                                onChange={(e) => setDate(e.target.value)}
                                                className="w-full pl-10 p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">Tipo de Vehículo</label>
                                        <div className="relative">
                                            <Car className="absolute left-3 top-3 text-gray-400 w-5 h-5" />
                                            <select
                                                className="w-full pl-10 p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none bg-white"
                                                value={vehicleTypeFilter}
                                                onChange={(e) => setVehicleTypeFilter(e.target.value)}
                                            >
                                                <option value="Bus">Bus Interprovincial</option>
                                                <option value="Minivan">Minivan Express</option>
                                                <option value="Auto">Auto (Colectivo)</option>
                                                <option value="Combi">Combi</option>
                                            </select>
                                        </div>
                                    </div>
                                </div>
                                <Button onClick={handleSearch} disabled={loading} className="w-full py-4 text-lg">
                                    {loading ? 'Buscando...' : 'Buscar Disponibilidad'}
                                </Button>
                            </div>
                        )}

                        {/* PASO 2: RESULTADOS DE BÚSQUEDA */}
                        {step === 2 && (
                            <div className="space-y-4">
                                <div className="flex justify-between items-center mb-4">
                                    <h3 className="font-bold text-lg">Resultados: {origin} - {destination}</h3>
                                    <span className="bg-blue-100 text-blue-800 text-sm px-3 py-1 rounded-full font-medium">Filtro: {vehicleTypeFilter}</span>
                                </div>

                                {searchResults.length === 0 ? (
                                    <div className="text-center py-8 text-gray-500">No se encontraron rutas para tu búsqueda.</div>
                                ) : (
                                    searchResults.map((route) => (
                                        <div key={route.id} className="border rounded-lg p-4 flex flex-col md:flex-row justify-between items-center hover:shadow-md transition-shadow gap-4">
                                            <div className="flex-1">
                                                <div className="flex items-center gap-4 mb-2">
                                                    <span className="text-2xl font-bold text-slate-800">18:00</span>
                                                    <span className="text-gray-400">--- {route.duration} ---</span>
                                                    <span className="text-2xl font-bold text-slate-800">...</span>
                                                </div>
                                                <div className="flex items-center gap-2 text-sm text-gray-600">
                                                    <Bus className="w-4 h-4" />
                                                    {vehicleTypeFilter === 'Bus' && 'Bus Premium 2 Pisos'}
                                                    {vehicleTypeFilter === 'Minivan' && 'Minivan H1 - Rápido'}
                                                    {vehicleTypeFilter === 'Auto' && 'Auto Sedán - 4 Pasajeros'}
                                                    {vehicleTypeFilter === 'Combi' && 'Combi Ruta Directa'}
                                                </div>
                                            </div>
                                            <div className="text-right flex flex-col items-end w-full md:w-auto">
                                                <span className="text-sm text-gray-500">Precio x Asiento</span>
                                                <span className="text-2xl font-bold text-emerald-600">
                                                    S/ {route.price}.00
                                                </span>
                                                <Button
                                                    onClick={() => handleTripSelect({
                                                        id: route.id,
                                                        price: route.price
                                                    }, vehicleTypeFilter)}
                                                    variant="secondary"
                                                    className="mt-2 text-sm w-full md:w-auto"
                                                >
                                                    Seleccionar Asientos
                                                </Button>
                                            </div>
                                        </div>
                                    )))}
                                <button onClick={() => setStep(1)} className="text-blue-600 underline text-sm mt-4">Volver a búsqueda</button>
                            </div>
                        )}

                        {/* PASO 3: SELECCIÓN DE ASIENTOS */}
                        {step === 3 && selectedTrip && (
                            <div className="animate-in fade-in slide-in-from-bottom-4">
                                <div className="flex items-center justify-between mb-6">
                                    <h3 className="font-bold text-xl">Selecciona tus asientos</h3>
                                    <button onClick={() => setStep(2)} className="text-sm text-gray-500 hover:text-blue-600">Cambiar horario</button>
                                </div>

                                <SeatMap
                                    vehicleType={selectedTrip.vehicleType}
                                    price={selectedTrip.price}
                                    selectedSeats={selectedSeats}
                                    occupiedSeats={occupiedSeats}
                                    onSeatSelect={handleSeatSelect}
                                />

                                <div className="mt-8 flex justify-end gap-4">
                                    <Button variant="ghost" onClick={() => setStep(2)}>Atrás</Button>
                                    <Button
                                        onClick={() => setStep(4)}
                                        disabled={selectedSeats.length === 0}
                                        className={selectedSeats.length === 0 ? 'opacity-50 cursor-not-allowed' : ''}
                                    >
                                        Continuar a Pago
                                    </Button>
                                </div>
                            </div>
                        )}

                        {/* PASO 4: PAGO */}
                        {step === 4 && (
                            <div className="text-center py-8">
                                <div className="bg-emerald-50 border border-emerald-100 p-4 rounded-xl mb-8 max-w-md mx-auto">
                                    <h4 className="font-bold text-emerald-800 mb-2">Resumen de Reserva</h4>
                                    <p className="text-sm text-emerald-700">Vehículo: {selectedTrip.vehicleType}</p>
                                    <p className="text-sm text-emerald-700">Asientos: {selectedSeats.join(', ')}</p>
                                    <p className="text-sm text-emerald-700">Fecha: {date}</p>
                                    <p className="font-bold text-lg text-emerald-900 mt-2">Total a Pagar: S/ {selectedSeats.length * selectedTrip.price}.00</p>
                                </div>

                                <CreditCard className="w-16 h-16 text-blue-900 mx-auto mb-4" />
                                <h3 className="text-2xl font-bold mb-4">Pasarela de Pago Segura</h3>
                                <p className="text-gray-600 mb-8">Selecciona tu método de pago preferido.</p>
                                <div className="flex justify-center gap-4 mb-8 flex-wrap">
                                    <div className="bg-purple-600 text-white px-4 py-2 rounded font-bold cursor-pointer hover:bg-purple-700">Yape</div>
                                    <div className="bg-blue-400 text-white px-4 py-2 rounded font-bold cursor-pointer hover:bg-blue-500">Plin</div>
                                    <div className="bg-gray-800 text-white px-4 py-2 rounded font-bold cursor-pointer hover:bg-gray-900">Visa/Mastercard</div>
                                </div>
                                <Button onClick={handleConfirmBooking}>Confirmar Compra</Button>
                                <br />
                                <button onClick={() => setStep(3)} className="text-blue-600 underline text-sm mt-6">Volver a asientos</button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
};
