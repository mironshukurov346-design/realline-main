'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';

const SERVICES = [
    {
        title: 'Юридическая проверка недвижимости',
        desc: 'Анализ документов и проверка объекта перед покупкой',
        img: '/imgs/herobig.png',
    },
    {
        title: 'Сопровождение сделки',
        desc: 'Полное юридическое сопровождение сделки купли-продажи',
        img: '/imgs/herobig.png',
    },
    {
        title: 'Подбор инвестиционных объектов',
        desc: 'Помогаем подобрать недвижимость с потенциалом роста стоимости',
        img: '/imgs/herobig.png',
    },
    {
        title: 'Консультация по строительству',
        desc: 'Рекомендации по выбору участка и подготовке к строительству',
        img: '/imgs/herobig.png',
    },
];

function ServiceCard({ service, delay }) {
    const [hovered, setHovered] = useState(false);
    const cardRef = useRef(null);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const el = cardRef.current;
        if (!el) return;
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setTimeout(() => setVisible(true), delay);
                    observer.disconnect();
                }
            },
            { threshold: 0.15 }
        );
        observer.observe(el);
        return () => observer.disconnect();
    }, [delay]);

    return (
        <div
            ref={cardRef}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            style={{
                position: 'relative',
                borderRadius: 20,
                overflow: 'hidden',
                height: 450,
                flex: 1,
                minWidth: 0,
                cursor: 'pointer',
                transform: visible ? 'translateY(0)' : 'translateY(60px)',
                opacity: visible ? 1 : 0,
                transition: 'transform 0.6s cubic-bezier(0.22,1,0.36,1), opacity 0.6s ease',
            }}
        >
            {/* BG image — always visible, blurs on hover */}
            <div
                style={{
                    position: 'absolute',
                    inset: 0,
                    zIndex: 0,
                    transition: 'filter 0.4s ease',
                    filter: hovered ? 'blur(6px) brightness(0.6)' : 'brightness(0.75)',
                }}
            >
                <Image
                    src={service.img}
                    alt={service.title}
                    fill
                    className="object-cover"
                />
            </div>

            {/* Dark gradient overlay */}
            <div
                style={{
                    position: 'absolute',
                    inset: 0,
                    zIndex: 1,
                    background: 'linear-gradient(to bottom, rgba(0,0,0,0.15) 0%, rgba(0,0,0,0.0) 40%, rgba(0,0,0,0.55) 100%)',
                    pointerEvents: 'none',
                }}
            />

            {/* Content — always visible, stays at top and bottom */}
            <div
                style={{
                    position: 'absolute',
                    inset: 0,
                    zIndex: 2,
                    padding: '20px 20px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                }}
            >
                {/* Top: title */}
                <h3
                    style={{
                        color: '#fff',
                        fontSize: 18,
                        fontWeight: 600,
                        lineHeight: 1.35,
                        maxWidth: 240,
                    }}
                >
                    {service.title}
                </h3>

                {/* Center: button — only on hover (desktop), always visible on mobile */}
                <div
                    style={{
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center',
                        flex: 1,
                    }}
                >
                    <button
                        style={{
                            background: 'linear-gradient(90deg, #F05D22 0%, #DF3505 35.22%, #F13F03 68.86%, #F94A0B 100%)',
                            color: '#fff',
                            border: 'none',
                            borderRadius: 999,
                            padding: '14px 28px',
                            fontSize: 15,
                            fontWeight: 500,
                            cursor: 'pointer',
                            whiteSpace: 'nowrap',
                            opacity: hovered ? 1 : 0,
                            transform: hovered ? 'scale(1)' : 'scale(0.92)',
                            transition: 'opacity 0.3s ease, transform 0.3s ease',
                            // On mobile always shown
                        }}
                        className="md-hover-btn"
                    >
                        Получить консультацию
                    </button>
                </div>

                {/* Bottom: desc */}
                <p className='font-normal text-[16px] leading-[100%] tracking-[0%] align-bottom w-[258px] text-white'>
                    {service.desc}
                </p>
            </div>
        </div>
    );
}

export default function AdditionalServices() {
    return (
        <>
            <style>{`
        /* Mobile: button always visible */
        @media (max-width: 767px) {
          .md-hover-btn {
            opacity: 1 !important;
            transform: scale(1) !important;
          }
        }
      `}</style>

            <section className="w-full bg-white py-12 px-5 md:px-10">
                {/* Title */}
                <h2 className="text-gray-900 text-3xl font-semibold font-light mb-8">
                    Дополнительные услуги
                </h2>

                {/* Cards grid */}
                <div
                    style={{
                        display: 'flex',
                        gap: 12,
                        alignItems: 'stretch',
                    }}
                    className="flex-col md:flex-row"
                >
                    {/* Desktop: row | Mobile: column */}
                    <style>{`
            @media (max-width: 767px) {
              .services-row {
                flex-direction: column !important;
              }
              .services-row > div {
                height: 340px !important;
              }
            }
          `}</style>

                    <div className="services-row" style={{ display: 'flex', gap: 12, flex: 1 }}>
                        {SERVICES.map((service, i) => (
                            <ServiceCard
                                key={i}
                                service={service}
                                delay={i * 300}
                            />
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}