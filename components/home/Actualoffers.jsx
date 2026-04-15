'use client';

import React, { useRef, useState } from 'react';
import Image from 'next/image';
import { Swiper, SwiperSlide } from 'swiper/react';
import { FreeMode } from 'swiper/modules';
import { FiHeart, FiBarChart2, FiArrowLeft, FiArrowRight } from 'react-icons/fi';
import { FaHeart } from "react-icons/fa";

import 'swiper/css';

const PROPERTIES = [
    {
        id: 1,
        tag: 'Акция',
        title: 'Название',
        price: '8 138 000',
        oldPrice: '8 138 000',
        district: 'Домодедовский',
        highway: 'Дмитровское',
        area: '75',
        images: ['/sec2.png', '/sec2.png', '/sec2.png', '/sec2.png'],
    },
    {
        id: 2,
        tag: null,
        title: 'Название',
        price: '8 138 000',
        oldPrice: '8 138 000',
        district: 'Домодедовский',
        highway: 'Дмитровское',
        area: '75',
        images: ['/sec2.png', '/sec2.png', '/sec2.png', '/sec2.png'],
    },
    {
        id: 3,
        tag: null,
        title: 'Название',
        price: '8 138 000',
        oldPrice: '8 138 000',
        district: 'Домодедовский',
        highway: 'Дмитровское',
        area: '75',
        images: ['/sec2.png', '/sec2.png', '/sec2.png', '/sec2.png'],
    },
    {
        id: 4,
        tag: null,
        title: 'Название',
        price: '8 138 000',
        oldPrice: '8 138 000',
        district: 'Домодедовский',
        highway: 'Дмитровское',
        area: '75',
        images: ['/sec2.png', '/sec2.png', '/sec2.png', '/sec2.png'],
    },
    {
        id: 5,
        tag: 'Акция',
        title: 'Название',
        price: '8 138 000',
        oldPrice: '8 138 000',
        district: 'Домодедовский',
        highway: 'Дмитровское',
        area: '75',
        images: ['/sec2.png', '/sec2.png', '/sec2.png', '/sec2.png'],
    },
];

function PropertyCard({ property }) {
    const [activeSlide, setActiveSlide] = useState(0);
    const [liked, setLiked] = useState(false);

    return (
        <div className="flex flex-col gap-3 select-none">
            {/* Image block */}
            <div
                className="relative rounded-2xl overflow-hidden"
                style={{ aspectRatio: '1 / 0.75' }}
            >
                {property.images.map((src, i) => (
                    <Image
                        key={i}
                        src={src}
                        alt={property.title}
                        fill
                        className={`object-cover transition-opacity duration-300 ${i === activeSlide ? 'opacity-100' : 'opacity-0'}`}
                    />
                ))}

                {/* Tag */}
                {property.tag && (
                    <div className="absolute top-3 left-3 z-10">
                        <span className="bg-[linear-gradient(90deg,#F05D22_0%,#DF3505_35.22%,#F13F03_68.86%,#F94A0B_100%)]  text-white font-normal text-[14px] leading-[100%] tracking-[0%] align-middle px-[21px] py-[9px] rounded-full">
                            {property.tag}
                        </span>
                    </div>
                )}

                {/* Action buttons */}
                <div className="absolute top-3 right-3 z-10 flex gap-2">
                    <button
                        onClick={() => setLiked(!liked)}
                        className="w-9 h-9 rounded-full bg-white flex items-center justify-center shadow hover:scale-105 transition-transform"
                    >
                        {liked
                            ? <FaHeart size={15} className="text-red-500" />
                            : <FiHeart size={15} className="text-gray-500" />
                        }
                    </button>
                    <button className="w-9 h-9 rounded-full bg-white flex items-center justify-center shadow hover:scale-105 transition-transform">
                        <FiBarChart2 size={15} className="text-gray-500" />
                    </button>
                </div>

                {/* Hover zones for image switching */}
                <div className="absolute inset-0 flex z-10">
                    {property.images.map((_, i) => (
                        <div
                            key={i}
                            className="flex-1 h-full"
                            onMouseEnter={() => setActiveSlide(i)}
                            onMouseLeave={() => setActiveSlide(0)}
                        />
                    ))}
                </div>

                {/* Dots */}
                <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-1.5 z-20 pointer-events-none">
                    {property.images.map((_, i) => (
                        <span
                            key={i}
                            className="block rounded-full transition-all duration-300"
                            style={{
                                width: i === activeSlide ? 20 : 7,
                                height: 7,
                                background: i === activeSlide ? '#F05D22' : 'rgba(255,255,255,0.85)',
                            }}
                        />
                    ))}
                </div>
            </div>

            {/* Info */}
            <div className="flex items-baseline justify-between gap-2 px-0.5">
                <span className="font-medium text-[20px] leading-[100%] tracking-[0%] align-middle">{property.title}</span>
                <div className="flex items-baseline gap-2 whitespace-nowrap">
                    <span className="font-bold text-[14px] leading-[100%] tracking-[0%] align-middle line-through text-gray-500">от</span>
                    <span className="font-medium text-[20px] leading-[100%] tracking-[0%] align-middle">{property.price} ₽</span>
                    <span className="text-gray-400 font-bold text-[14px] leading-[100%] tracking-[0%] align-middle line-through">от {property.oldPrice} ₽</span>
                </div>
            </div>

            <div className="flex flex-col gap-[10px] px-0.5">
                <div className="flex gap-4">
                    <span className="text-gray-400 text-xs gap-1 flex items-center">
                        Район: <span className="text-black  font-normal text-[14px] leading-[100%] tracking-[0%] align-middle">{property.district}</span>
                    </span>
                    <span className="text-gray-400 text-xs gap-1 flex items-center">
                        Шоссе: <span className="text-black items-center  font-normal text-[14px] leading-[100%] tracking-[0%] align-middle">{property.highway}</span>
                    </span>
                </div>
                <span className="text-gray-400 text-xs gap-1 flex items-center">
                    Площадь, м²: <span className="text-black  font-normal text-[14px] leading-[100%] tracking-[0%] align-middle">{property.area}</span>
                </span>
            </div>
        </div>
    );
}

export default function ActualOffers() {
    const swiperRef = useRef(null);

    return (
        <section className="w-full py-12 px-5 md:px-10  bg-[white] rounded-2xl">
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
                <h2 className="text-3xl font-sembold text-gray-900">Актуальные предложения</h2>

                {/* Nav arrows */}
                <div className="flex gap-2">
                    <button
                        onClick={() => swiperRef.current?.slidePrev()}
                        className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center hover:border-gray-400 hover:bg-gray-50 transition"
                    >
                        <FiArrowLeft size={16} className="text-gray-600" />
                    </button>
                    <button
                        onClick={() => swiperRef.current?.slideNext()}
                        className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center hover:border-gray-400 hover:bg-gray-50 transition"
                    >
                        <FiArrowRight size={16} className="text-gray-600" />
                    </button>
                </div>
            </div>

            {/* Swiper */}
            <Swiper
                modules={[FreeMode]}
                freeMode
                slidesPerView={1.15}
                spaceBetween={16}
                speed={500}
                onSwiper={(swiper) => (swiperRef.current = swiper)}
                breakpoints={{
                    640: { slidesPerView: 2.15, spaceBetween: 20 },
                    1024: { slidesPerView: 3.15, spaceBetween: 24 },
                    1280: { slidesPerView: 3.4, spaceBetween: 24 },
                }}
            >
                {PROPERTIES.map((property) => (
                    <SwiperSlide key={property.id}>
                        <PropertyCard property={property} />
                    </SwiperSlide>
                ))}
            </Swiper>
        </section>
    );
}