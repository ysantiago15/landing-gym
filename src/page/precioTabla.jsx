import { useState } from 'react';
import flechita from '../assets/flecha.png'
export default function PrecioTabla() {
    const planes = [
        {
            id: 1,
            nombre: "Plan Black",
            precio: "$120000",
            descripcion: "Entrena en cualquiera de nuestras sedes en América Latina",
            fidelidad: "12 meses de fidelidad",
            beneficio: [
                'Acceso ilimitado a más de 1.700 sedes de la red',
                'Derecho a traer un invitado 5 veces al mes',
                'Smart Spa (Relájate en los sillones de masajes)',
                'Descuentos especiales en marcas aliadas',
                'Acceso a todas las áreas de la sede',
            ],
        },
        {
            id: 2,
            nombre: "Plan Fit",
            precio: "$70000",
            descripcion: "Entrena cuando quieras en tu sede de elección",
            fidelidad: "12 meses de fidelidad",
            beneficio: [
                'Smart Fit App (Tu plan de entrenamiento personalizado)',
                'Smart Fit Go (Entrenamientos en línea)',
                'Clases grupales con profesores',
                'Acceso a todas las áreas de la sede',
            ],
        },
        {
            id: 3,
            nombre: "Plan Smart",
            precio: "$90000",
            descripcion: "Entrena cuando quieras en tu sede de elección",
            fidelidad: "Sin fidelidad",
            beneficio: [
                'Smart Fit App (Tu plan de entrenamiento personalizado)',
                'Smart Fit Go (Entrenamientos en línea)',
                'Clases grupales con profesores',
                'Acceso a todas las áreas de la sede',
            ],
        },
    ];

    const [planActivo, setplanActivo] = useState(null);

    return (
        <section className="max-w-5xl mx-auto py-16 px-4">
            
            <h2 className="text-3xl font-bold text-center mb-8">
                Elige tu plan y <span className="text-[#FFB612]">entrena ya</span>
            </h2>

            <div className="flex flex-wrap gap-4 justify-around items-start">
                {planes.map((plan) => (
                    <div key={plan.id} className='border p-5 w-70 rounded-2xl'>
                        <h3 className="font-bold text-lg mb-2"> {plan.nombre} </h3>
                        <p className='mb-7'> {plan.descripcion} </p>

                        <h2 className="font-black text-2xl"> {plan.precio} </h2>
                        <p>mensuales</p>
                        <p className='mt-2'> {plan.fidelidad} </p>

                        <button className='bg-[#FFB612] p-2 w-full rounded-3xl font-bold mt-2 mb-2 cursor-pointer hover:bg-[#EBA200]'>¡Inscríbete ya!</button>

                        <div className={planActivo === plan.id ? ' transition-all duration-700  max-h-[500px] opacity-100 ' : 'overflow-hidden transition-all duration-700  max-h-0 opacity-0'}>
                            <ul className='pl-5 list-disc marker:text-sky-800 font-semibold'>
                                {plan.beneficio.map((bene, index) => (
                                    <li className='mt-2' key={index}>{bene}</li>
                                ))}
                            </ul>
                        </div>

                        <div className='flex w-full items-center justify-between mt-4 cursor-pointer ' onClick={() => setplanActivo(planActivo === plan.id ? null : plan.id)}>

                            <h2 className='font-bold text-[#0362A0]'>
                                {planActivo === plan.id ? 'OCULTAR BENEFICIOS' : 'MOSTRAR BENEFICIOS'}
                            </h2>
                            <img src={flechita} alt="" className={planActivo === plan.id ? 'w-[15px] h-[12px] transition-transform duration-500 rotate-180' : ' w-[15px] h-[12px] transition-transform duration-500 rotate-0'} />
                        </div>

                    </div>
                ))}
            </div>

        </section >
    );
}

