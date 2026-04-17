import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';

const ChatBot = ({ usuario }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { sender: 'bot', text: `¡Hola ${usuario?.nombre || 'invitado'}! Bienvenido a CasaFusion. ¿En qué puedo ayudarte?` }
  ]);
  
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleAction = async (tipo, label) => {
    setMessages(prev => [...prev, { sender: 'user', text: label }]);

    try {
      if (tipo === 'menu') {
        // Asegúrate de que tu backend en el puerto 4000 tenga esta ruta
        const { data } = await axios.get('http://localhost:4000/api/platos'); 
        const destacados = data.slice(0, 3).map(p => p.nombre).join(', ');
        setMessages(prev => [...prev, { sender: 'bot', text: `Hoy te recomendamos: ${destacados}. ¡Están exquisitos!` }]);
      } else if (tipo === 'ubicacion') {
        setMessages(prev => [...prev, { sender: 'bot', text: '📍 Nos encontramos en Primera escalera al Costado de la iglesia, Lima. ¡Te esperamos!' }]);
      } else {
        setMessages(prev => [...prev, { sender: 'bot', text: '📞 Puedes llamarnos al +51 997 338 638 para reservas directas.' }]);
      }w
    } catch (err) {
      setMessages(prev => [...prev, { sender: 'bot', text: 'Lo siento, mi conexión con la cocina se interrumpió. 🔌' }]);
    }
  };

  return (
    <div className="fixed bottom-8 right-8 z-50 flex flex-col items-end">
      {isOpen && (
        <div className="mb-4 flex h-[480px] w-85 flex-col overflow-hidden rounded-2xl bg-white shadow-2xl ring-1 ring-black/10 animate-in fade-in zoom-in duration-300">
          {/* Header con el rojo de tu marca */}
          <div className="bg-red-700 p-4 text-center">
            <h3 className="font-bold text-white">Asistente CasaFusion</h3>
            <p className="text-xs text-red-100">En línea ahora</p>
          </div>

          {/* Chat Body */}
          <div ref={scrollRef} className="flex-1 overflow-y-auto bg-amber-50/50 p-4 flex flex-col gap-3">
            {messages.map((m, i) => (
              <div 
                key={i} 
                className={`max-w-[85%] rounded-2xl px-4 py-2 text-sm shadow-sm ${
                  m.sender === 'bot' 
                    ? 'self-start bg-white text-gray-800 rounded-bl-none border border-amber-100' 
                    : 'self-end bg-red-600 text-white rounded-br-none'
                }`}
              >
                {m.text}
              </div>
            ))}
          </div>

          {/* Footer de opciones fijas */}
          <div className="border-t border-amber-100 bg-white p-3 flex flex-col gap-2">
            <button 
              onClick={() => handleAction('menu', '¿Cuál es el menú del día?')}
              className="w-full rounded-xl border border-red-100 bg-red-50 py-2.5 text-xs font-semibold text-red-700 hover:bg-red-100 transition-all"
            >
              🍴 Ver Especialidades
            </button>
            <div className="flex gap-2">
              <button 
                onClick={() => handleAction('ubicacion', '¿Dónde están?')}
                className="flex-1 rounded-xl bg-slate-100 py-2 text-xs font-medium text-slate-600 hover:bg-slate-200 transition-all"
              >
                📍 Ubicación
              </button>
              <button 
                onClick={() => handleAction('contacto', 'Contacto')}
                className="flex-1 rounded-xl bg-slate-100 py-2 text-xs font-medium text-slate-600 hover:bg-slate-200 transition-all"
              >
                📞 Contacto
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Botón Flotante Principal */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="group flex h-16 w-16 items-center justify-center rounded-full bg-red-700 text-3xl text-white shadow-xl transition-all hover:scale-110 active:scale-95 border-4 border-white"
      >
        {isOpen ? '✕' : '💬'}
        {/* Notificación visual si está cerrado */}
        {!isOpen && (
          <span className="absolute -top-1 -right-1 flex h-5 w-5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-5 w-5 bg-amber-500 border-2 border-white"></span>
          </span>
        )}
      </button>
    </div>
  );
};

export default ChatBot;