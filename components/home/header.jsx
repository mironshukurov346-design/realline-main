'use client';

import Image from 'next/image';
import Link from 'next/link';
import React, { useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectFade } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/effect-fade';

const slides = [
    {
        img: '/imgs/herobig.png',
        label: 'Рублёво-Успенское шоссе',
    },
    {
        img: '/imgs/hero2.png',
        label: 'Новорижское шоссе',
    },
    {
        img: '/imgs/hero3.png',
        label: 'Калужское шоссе',
    },
];

const navLinks = [
    { label: 'Недвижимость', href: '/', hasDropdown: true },
    { label: 'Услуги', href: '/services' },
    { label: 'О компании', href: '/about' },
    { label: 'Отзывы', href: '/reviews' },
    { label: 'Блог', href: '/blog' },
    { label: 'Контакты', href: '/contacts' },
];

export default function Header() {
    const swiperRef = useRef(null);

    return (
        <div className="herobg rounded-[20px] w-[calc(100%-10px)] h-[995px] lg:h-[750px] overflow-hidden relative flex justify-between">
            <div className="  p-4 lg:p-6 z-10">
                <div className="flex items-center gap-x-10">
                    <Image
                        src="/icons/logo.svg"
                        alt="logo"
                        width={196}
                        height={32}
                        className="w-[196px] h-8 shrink-0"
                    />
                    <nav className="flex items-center gap-x-5 flex-wrap hidden lg:flex">
                        {navLinks.map((link) => (
                            <Link
                                key={link.label}
                                href={link.href}
                                className="text-white/80 hover:text-white flex items-center  font-normal text-[14px] leading-[100%] tracking-[0%] align-middle"
                            >
                                {link.label}
                                {link.hasDropdown && (
                                    <svg width="10" height="6" viewBox="0 0 10 6" fill="none">
                                        <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                )}
                            </Link>
                        ))}
                    </nav>
                </div>
                <div className="flex gap-3 mt-[50px] lg:mt-[130px] ml-0 lg:ml-[36px] ">
                    {slides.map((slide, i) => (
                        <button
                            key={i}
                            onClick={() => swiperRef.current?.slideTo(i)}
                            className="w-[76px] h-[76px] lg:h-[112px] lg:w-[112px] rounded-xl overflow-hidden border-2 border-transparent hover:border-orange-500 transition-all duration-300 shrink-0"
                        >
                            <Image
                                src={slide.img}
                                alt={slide.label}
                                width={120}
                                height={80}
                                className="w-full h-full object-cover"
                            />
                        </button>
                    ))}
                </div>
                <div className=" ml-0 lg:ml-[38px]">
                    <h1 className="font-normal text-[26px] lg:text-[36px] mt-[31px] leading-[100%] tracking-[0%] align-middle text-white">
                        Земельные участки и недвижимость<br />в Москве и Московской области
                    </h1>
                    <p className="font-normal text-[14px] lg:text-[16px] leading-[100%] tracking-[0%] align-middle text-[gray] mt-[26px]">
                        Подбор, проверка и сопровождение сделок с недвижимостью —<br />
                        от участка под строительство до инвестиционных объектов.
                    </p>
                    <Link href={'/sign-in'}>
                        <button className="mt-[23px] lg:mt-[40px] bg-[#F05D22] transition-all duration-200 text-white font-medium w-[180px] h-[68px] rounded-full text-sm">
                            Подобрать участок
                        </button>
                    </Link>
                </div>
            </div>

            <div className="absolute right-0 top-0 w-[375px] lg:w-[620px] h-full rounded-[20px] overflow-hidden flex justify-end">
                <div className="absolute hidden lg:flex top-0 left-0 right-0 z-20 flex items-center justify-end gap-2 p-4">
                    <div className="flex items-center gap-1  text-white text-sm">
                        Москва
                        <svg width="10" height="6" viewBox="0 0 10 6" fill="none">
                            <path d="M1 1L5 5L9 1" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </div>
                    <button className="bg-white backdrop-blur-md rounded-full p-[10px] font-normal text-[14px] leading-[100%] tracking-[0%] align-middle     transition">
                        Tg
                    </button>
                    <button className="bg-white text-black font-normal text-[14px] px-5 py-[10px] leading-[100%] tracking-[0%] align-middle rounded-full px-4 py-1.5  hover:bg-white/90 transition">
                        Получить консультацию
                    </button>
                    <button className="bg-white backdrop-blur-md  rounded-full px-5 py-[10px] font-normal text-[14px] leading-[100%] tracking-[0%] align-middle  transition">
                        Агентам
                    </button>
                    <button className='flex justify-center items-center w-[38px] h-[38px] rounded-full bg-white'>
                        <Image
                            src={'/icons/1.svg'}
                            width={20}
                            height={17.79359245300293}
                            alt='as'
                        />
                    </button>
                    <button className='flex justify-center items-center w-[38px] h-[38px] rounded-full bg-white'>
                        <Image
                            src={'/icons/2.svg'}
                            width={20}
                            height={17.79359245300293}
                            alt='as'
                        />
                    </button>
                </div>

                {/* SWIPER */}
                <Swiper
                    modules={[Autoplay, EffectFade]}
                    effect="fade"
                    autoplay={{ delay: 4000, disableOnInteraction: false }}
                    loop
                    speed={800}
                    onSwiper={(swiper) => { swiperRef.current = swiper; }}
                    className="w-[375px] lg:w-[620px] h-[448px] lg:h-[calc(100%_-_10px)] ml-auto my-135 lg:my-1 absolute right-1  flex justify-end rounded-[20px]">
                    {slides.map((slide, i) => (
                        <SwiperSlide key={i} className="relative">
                            <Image
                                src={slide.img}
                                alt={slide.label}
                                fill
                                className="object-cover"
                                priority={i === 0}
                            />
                            {/* Bottom label + arrows */}
                            <div className="absolute bottom-0 left-0 right-0 z-10 flex items-center justify-between px-5 py-4 bg-gradient-to-t from-black/50 to-transparent">
                                <span className="text-white text-sm">{slide.label}</span>
                                <div className="flex gap-2">
                                    <button
                                        onClick={() => swiperRef.current?.slidePrev()}
                                        className="w-8 h-8 rounded-full bg-white/20 hover:bg-white/40 backdrop-blur flex items-center justify-center transition"
                                    >
                                        <svg width="14" height="14" fill="none" viewBox="0 0 24 24">
                                            <path d="M15 18l-6-6 6-6" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>
                                    </button>
                                    <button
                                        onClick={() => swiperRef.current?.slideNext()}
                                        className="w-8 h-8 rounded-full bg-white/20 hover:bg-white/40 backdrop-blur flex items-center justify-center transition"
                                    >
                                        <svg width="14" height="14" fill="none" viewBox="0 0 24 24">
                                            <path d="M9 18l6-6-6-6" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>
                                    </button>
                                </div>
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>
        </div>
    );
}