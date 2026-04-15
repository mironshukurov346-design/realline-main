'use client';

import React, { useState } from 'react';
import Image from 'next/image';

export default function PropertyCard({ property }) {
    const [activeSlide, setActiveSlide] = useState(0);
    const [isLiked, setIsLiked] = useState(false);

    const images = property.images || ['/imgs/house1.jpg'];

    return (
        <div className="flex flex-col gap-2 cursor-pointer group">
            {/* Image container */}
            <div
                className="relative w-full rounded-2xl overflow-hidden"
                style={{ aspectRatio: '4/3' }}
                onMouseLeave={() => setActiveSlide(0)}
            >
                {/* Images */}
                {images.map((src, i) => (
                    <Image
                        key={i}
                        src={src}
                        alt={property.title || 'property'}
                        fill
                        className={`object-cover transition-opacity duration-400 ${i === activeSlide ? 'opacity-100' : 'opacity-0'
                            }`}
                    />
                ))}

                {/* Top right actions */}
                <div className="absolute top-3 right-3 flex gap-2 z-10">
                    <button
                        onClick={(e) => { e.stopPropagation(); setIsLiked(!isLiked); }}
                        className="w-8 h-8 rounded-full bg-white/80 backdrop-blur flex items-center justify-center hover:bg-white transition"
                    >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill={isLiked ? '#ef4444' : 'none'}>
                            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
                                stroke={isLiked ? '#ef4444' : '#666'} strokeWidth="1.5" />
                        </svg>
                    </button>
                    <button className="w-8 h-8 rounded-full bg-white/80 backdrop-blur flex items-center justify-center hover:bg-white transition">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                            <path d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                                stroke="#666" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </button>
                </div>

                {/* Hover zones for sliding (invisible strips) */}
                {images.length > 1 && (
                    <div className="absolute inset-0 flex z-10">
                        {images.map((_, i) => (
                            <div
                                key={i}
                                className="flex-1 h-full"
                                onMouseEnter={() => setActiveSlide(i)}
                            />
                        ))}
                    </div>
                )}

                {/* Dots */}
                {images.length > 1 && (
                    <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-1.5 z-20 pointer-events-none">
                        {images.map((_, i) => (
                            <span
                                key={i}
                                className={`rounded-full transition-all duration-300 ${i === activeSlide
                                        ? 'w-4 h-1.5 bg-orange-500'
                                        : 'w-1.5 h-1.5 bg-white/70'
                                    }`}
                            />
                        ))}
                    </div>
                )}
            </div>

            {/* Info */}
            <div className="flex justify-between items-start mb-[30px] mt-6">
                <span className="text-gray-900 font-medium text-[20px] leading-[100%] tracking-[0%] align-middle">{property.title || 'Название'}</span>
                <span className="text-gray-900 font-medium text-[20px] leading-[100%] tracking-[0%] align-middle ml-2">
                    {property.price || '8 138 000'} ₽
                </span>
            </div>

            <div className="flex gap-4 px-0.5">
                <span className="text-gray-400 font-normal text-[14px] leading-[100%] tracking-[0%] align-middle">{property.district || 'Домодедовский'}</span>
                <span className="text-gray-400 font-normal text-[14px] leading-[100%] tracking-[0%] align-middle">{property.direction || 'Дмитровское'}</span>
                <span className="text-gray-400 font-normal text-[14px] leading-[100%] tracking-[0%] align-middle">{property.area || '10 соток'}</span>
            </div>
        </div>
    );
}