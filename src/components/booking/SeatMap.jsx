import React from 'react';
import { User } from 'lucide-react';

export const SeatMap = ({ vehicleType, onSeatSelect, selectedSeats, price, occupiedSeats = [] }) => {

    // Función helper para renderizar un asiento individual
    const renderSeat = (id) => {
        const isOccupied = occupiedSeats.includes(id);
        const isSelected = selectedSeats.includes(id);

        return (
            <button
                key={id}
                onClick={() => !isOccupied && onSeatSelect(id)}
                disabled={isOccupied}
                className={`
          w-10 h-10 rounded-t-lg rounded-b-md flex items-center justify-center text-xs font-bold transition-all
          ${isOccupied
                        ? 'bg-red-200 text-red-700 cursor-not-allowed border border-red-300'
                        : isSelected
                            ? 'bg-emerald-500 text-white shadow-lg scale-110'
                            : 'bg-white border border-gray-300 text-gray-600 hover:border-emerald-400 hover:bg-emerald-50'}
        `}
                title={isOccupied ? 'Ocupado' : `Asiento ${id}`}
            >
                {isOccupied ? 'X' : id.substring(0, 2)}
            </button>
        );
    };

    const renderBusSeats = () => {
        const rows = 10;

        let seats = [];

        for (let i = 1; i <= rows; i++) {
            seats.push(
                <div key={i} className="flex justify-between items-center mb-2 gap-4">
                    <div className="flex gap-2">
                        {['A', 'B'].map(col => renderSeat(`${col}${i}`))}
                    </div>
                    <span className="text-xs text-gray-300">{i}</span>
                    <div className="flex gap-2">
                        {['C', 'D'].map(col => renderSeat(`${col}${i}`))}
                    </div>
                </div>
            );
        }
        return <div className="border-l-4 border-r-4 border-gray-300 p-4 rounded-xl bg-gray-50">{seats}</div>;
    };

    const renderMinivanSeats = () => {
        const rows = 5;
        let seats = [];
        for (let i = 1; i <= rows; i++) {
            seats.push(
                <div key={i} className="flex justify-between items-center mb-3 gap-6">
                    <div className="flex gap-2">
                        {/* Asiento individual izquierda */}
                        {renderSeat(`A${i}`)}
                    </div>
                    <div className="flex gap-2">
                        {/* Doble derecha */}
                        {['B', 'C'].map(col => renderSeat(`${col}${i}`))}
                    </div>
                </div>
            );
        }
        return <div className="border-2 border-gray-300 p-4 rounded-3xl bg-gray-50 max-w-xs mx-auto">{seats}</div>;
    };

    const renderAutoSeats = () => {
        return (
            <div className="border-2 border-gray-300 p-6 rounded-3xl bg-gray-50 max-w-[200px] mx-auto relative">
                {/* Parte delantera */}
                <div className="flex justify-between mb-8">
                    <div className="w-10 h-10 border-2 border-gray-300 rounded flex items-center justify-center bg-gray-200">
                        <User className="w-5 h-5 text-gray-400" />
                    </div>
                    {renderSeat('Copiloto')}
                </div>
                {/* Parte trasera */}
                <div className="flex justify-between gap-1">
                    {['Izquierda', 'Centro', 'Derecha'].map(pos => renderSeat(pos))}
                </div>

                {/* Decoración llantas */}
                <div className="absolute -left-2 top-8 w-1 h-8 bg-black rounded"></div>
                <div className="absolute -right-2 top-8 w-1 h-8 bg-black rounded"></div>
                <div className="absolute -left-2 bottom-8 w-1 h-8 bg-black rounded"></div>
                <div className="absolute -right-2 bottom-8 w-1 h-8 bg-black rounded"></div>
            </div>
        );
    };

    return (
        <div className="flex flex-col md:flex-row gap-8 items-start justify-center">
            <div className="bg-white p-6 rounded-xl shadow-inner w-full md:w-auto">
                <div className="flex justify-center mb-4 gap-4 text-xs font-medium">
                    <div className="flex items-center gap-1"><div className="w-4 h-4 bg-white border border-gray-300 rounded"></div> Libre</div>
                    <div className="flex items-center gap-1"><div className="w-4 h-4 bg-emerald-500 rounded"></div> Tuyo</div>
                    <div className="flex items-center gap-1"><div className="w-4 h-4 bg-red-200 border border-red-300 rounded"></div> Ocupado</div>
                </div>

                {/* Parte delantera del vehículo */}
                <div className="w-full text-center text-gray-300 mb-2 uppercase text-xs tracking-widest">Frente / Conductor</div>

                {vehicleType === 'Bus' && renderBusSeats()}
                {vehicleType === 'Minivan' && renderMinivanSeats()}
                {vehicleType === 'Auto' && renderAutoSeats()}

            </div>

            <div className="bg-white p-6 rounded-xl shadow-lg flex-1 w-full">
                <h4 className="font-bold text-lg mb-4 text-blue-900">Resumen de Selección</h4>
                <div className="space-y-3 mb-6">
                    <div className="flex justify-between border-b pb-2">
                        <span className="text-gray-600">Vehículo:</span>
                        <span className="font-medium">{vehicleType}</span>
                    </div>
                    <div className="flex justify-between border-b pb-2">
                        <span className="text-gray-600">Precio x Asiento:</span>
                        <span className="font-medium">S/ {price}.00</span>
                    </div>
                    <div className="flex justify-between border-b pb-2">
                        <span className="text-gray-600">Asientos:</span>
                        <span className="font-medium text-emerald-600">
                            {selectedSeats.length > 0 ? selectedSeats.join(', ') : 'Ninguno'}
                        </span>
                    </div>
                </div>
                <div className="flex justify-between items-center mb-6 text-xl font-bold">
                    <span>Total:</span>
                    <span>S/ {selectedSeats.length * price}.00</span>
                </div>
                <div className="bg-blue-50 p-3 rounded-lg text-sm text-blue-800 mb-4">
                    <p>Has seleccionado {selectedSeats.length} asientos.</p>
                </div>
            </div>
        </div>
    );
};
