'use client';

import React, { useRef } from 'react';
import Image from 'next/image';
import { FiArrowLeft, FiArrowRight } from 'react-icons/fi';

const ARTICLES = Array.from({ length: 6 }, (_, i) => ({
    id: i,
    date: '18 марта 2026',
    title: 'Как выбрать земельный участок',
    desc: 'На что обратить внимание перед покупкой',
    img: '/sec5.png',
}));

const CARD_W = 416;
const CARD_GAP = 24;

export default function Articles() {
    const scrollRef = useRef(null);

    const scrollBy = (dir) => {
        scrollRef.current?.scrollBy({ left: dir * (CARD_W + CARD_GAP), behavior: 'smooth' });
    };

    return (
        <section className="w-full bg-white py-12 px-5 md:px-10">
            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
                <h2 style={{ fontSize: 28, fontWeight: 400, color: '#111827', margin: 0 }}>
                    Полезные статьи о недвижимости
                </h2>
                <button style={{
                    background: 'none', border: 'none',
                    fontSize: 14, color: '#9CA3AF',
                    cursor: 'pointer', padding: 0,
                }}>
                    Смотреть все
                </button>
            </div>

            {/* Slider */}
            <div
                ref={scrollRef}
                style={{
                    display: 'flex',
                    gap: CARD_GAP,
                    overflowX: 'auto',
                    scrollbarWidth: 'none',
                    msOverflowStyle: 'none',
                    paddingBottom: 4,
                }}
            >
                {ARTICLES.map((article) => (
                    <div
                        key={article.id}
                        style={{ flexShrink: 0, width: CARD_W, cursor: 'pointer' }}
                    >
                        {/* Image */}
                        <div style={{ position: 'relative', width: '100%', height: 280, borderRadius: 16, overflow: 'hidden', marginBottom: 16 }}>
                            <Image
                                src={article.img}
                                alt={article.title}
                                fill
                                className="object-cover"
                            />
                                <div style={{
                                position: 'absolute', top: 14, left: 14,
                                background: 'rgba(255,255,255,0.18)',
                                backdropFilter: 'blur(8px)',
                                WebkitBackdropFilter: 'blur(8px)',
                                borderRadius: 999,
                                padding: '6px 14px',
                                fontSize: 14,
                                color: '#fff',
                                fontWeight: 400,
                            }}>
                                {article.date}
                            </div>
                        </div>

                        {/* Text */}
                        <h3 style={{ fontSize: 20, fontWeight: 600, color: '#111827', margin: '0 0 6px' }}>
                            {article.title}
                        </h3>
                        <p style={{ fontSize: 14, color: '#9CA3AF', margin: 0 }}>
                            {article.desc}
                        </p>
                    </div>
                ))}
            </div>

            {/* Arrows */}
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8, marginTop: 20 }}>
                {[{ dir: -1, Icon: FiArrowLeft }, { dir: 1, Icon: FiArrowRight }].map(({ dir, Icon }) => (
                    <button
                        key={dir}
                        onClick={() => scrollBy(dir)}
                        style={{
                            width: 40, height: 40, borderRadius: '50%',
                            background: '#F3F4F6', border: 'none',
                            cursor: 'pointer', display: 'flex',
                            alignItems: 'center', justifyContent: 'center',
                        }}
                        onMouseOver={e => e.currentTarget.style.background = '#E5E7EB'}
                        onMouseOut={e => e.currentTarget.style.background = '#F3F4F6'}
                    >
                        <Icon size={16} color="#6B7280" />
                    </button>
                ))}
            </div>
        </section>
    );
}