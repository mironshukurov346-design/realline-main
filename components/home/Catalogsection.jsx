'use client';

import React, { useState } from 'react';
import PropertyCard from './Propertycard';

const TAGS = [
    'Акция', 'Старт продаж', 'С выходом в Лес', 'Ж/д станция рядом',
    'Акция', 'Старт продаж', 'С выходом в Лес', 'Ж/д станция рядом',
    'Акция', 'Старт продаж', 'Ж/д станция рядом', 'С выходом в Лес',
    'Ж/д станция рядом', 'Акция',
];

const MOCK_PROPERTIES = Array.from({ length: 9 }, (_, i) => ({
    id: i,
    title: 'Название',
    price: '8 138 000',
    district: 'Домодедовский',
    direction: 'Дмитровское',
    area: '10 соток',
    images: ['/sec2.png', '/sec2.png', '/sec2.png'],
}));

const SelectIcon = () => (
    <svg width="12" height="7" viewBox="0 0 12 7" fill="none">
        <path d="M1 1L6 6L11 1" stroke="#999" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

export default function CatalogSection() {
    const [activeTag, setActiveTag] = useState(null);
    const [visibleCount, setVisibleCount] = useState(9);

    return (
        <section className="w-full px-4 sm:px-6 md:px-10 py-10 md:py-12">

            {/* TITLE */}
            <h2 className="text-[24px] md:text-[30px] mb-6 md:mb-8">
                Каталог недвижимости
            </h2>

            {/* FILTERS */}
            <div className="flex flex-col md:flex-row flex-wrap gap-4 md:gap-6 mb-6">

                {[
                    { placeholder: 'Земельные участки' },
                    { placeholder: 'Домодедовский' },
                    { placeholder: 'Дмитровское' },
                    { placeholder: 'До 60' },
                ].map((f, i) => (
                    <div
                        key={i}
                        className={`
            relative w-full sm:w-[48%] md:w-[240px]
            ${i > 1 ? 'hidden md:block' : ''}
        `}
                    >
                        <p className="text-[13px] md:text-[14px] mb-2">
                            Тип недвижимости:
                        </p>

                        <select className="w-full h-[48px] md:h-[56px] bg-[#F4F5F5] px-4 md:px-6 rounded-[10px] text-[14px] md:text-[16px] outline-none appearance-none">
                            <option>{f.placeholder}</option>
                        </select>

                        <div className="absolute right-4 md:right-6 top-[42px] md:top-[52px] -translate-y-1/2 pointer-events-none">
                            <SelectIcon />
                        </div>
                    </div>
                ))}
                <div className="flex gap-4 w-full sm:w-[48%] hidden lg:flex md:w-auto mt-2 md:mt-[29px]">
                    <input
                        type="number"
                        placeholder="От"
                        className="w-full md:w-[115px] h-[48px] md:h-[56px] bg-[#F4F5F5] px-4 md:px-6 rounded-[10px] text-sm outline-none"
                    />
                    <input
                        type="number"
                        placeholder="До"
                        className="w-full md:w-[115px] h-[48px] md:h-[56px] bg-[#F4F5F5] px-4 md:px-6 rounded-[10px] text-sm outline-none"
                    />
                </div>
            </div>

            <div className="flex flex-wrap hidden lg:flex gap-3 md:gap-6 mb-6 md:mb-8">
                {TAGS.map((tag, i) => (
                    <button
                        key={i}
                        onClick={() => setActiveTag(activeTag === i ? null : i)}
                        className={`px-3 py-2 md:px-4 md:py-3 rounded-full text-[14px] md:text-[16px] transition ${activeTag === i
                            ? 'bg-gray-900 text-white'
                            : 'bg-[#F4F5F5]'
                            }`}
                    >
                        {tag}
                    </button>
                ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 mt-8 md:mt-[64px]">
                {MOCK_PROPERTIES.slice(0, visibleCount).map((property) => (
                    <PropertyCard key={property.id} property={property} />
                ))}
            </div>

            <div className="flex flex-col items-center gap-3 mt-6">
                <button className="text-[13px] md:text-[14px] text-[#14111180]">
                    Показать ещё
                </button>

                <button className="border-2 rounded-full px-4 md:px-5 py-2 text-[13px] md:text-[14px]">
                    Смотреть весь каталог
                </button>
            </div>

        </section>
    );
}