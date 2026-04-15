'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { FiArrowLeft, FiArrowRight } from 'react-icons/fi';

const REVIEWS = Array.from({ length: 10 }, (_, i) => ({
    name: 'Александр, Москва',
    text1: 'Мы искали участок рядом с Москвой для строительства дома.',
    text2: 'Команда Реаллайн помогла подобрать несколько хороших вариантов и полностью сопроводила сделку.',
}));

export default function Reviews() {
    const sectionRef = useRef(null);
    const scrollRef = useRef(null);
    const [animated, setAnimated] = useState(false);

    useEffect(() => {
        const section = sectionRef.current;
        if (!section) return;
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setAnimated(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.2 }
        );
        observer.observe(section);
        return () => observer.disconnect();
    }, []);

    const scrollBy = (dir) => {
        scrollRef.current?.scrollBy({ left: dir * (306 + 24), behavior: 'smooth' });
    };

    return (
        <>
            <style>{`
        .reviews-outer {
          width: calc(100% - 10px);
          height: 750px;
          position: relative;
          border-radius: 20px;
          overflow: hidden;
          margin: 0 auto;
        }

        .reviews-scroll-row {
          display: flex;
          gap: 24px;
          overflow-x: auto;
          scrollbar-width: none;
          -ms-overflow-style: none;
          padding: 0 28px;
          /* center vertically via align-items */
          align-items: center;
          height: 100%;
          box-sizing: border-box;
        }
        .reviews-scroll-row::-webkit-scrollbar { display: none; }

        .review-card {
          flex-shrink: 0;
          width: 306px;
          opacity: 0;
          transform: translateX(60px);
          transition: opacity 0.55s ease, transform 0.55s cubic-bezier(0.22,1,0.36,1);
        }
        .review-card.visible { opacity: 1; transform: translateX(0); }
        ${REVIEWS.map((_, i) => `.review-card:nth-child(${i + 1}).visible { transition-delay: ${i * 0.07}s; }`).join('\n')}
      `}</style>

            <section ref={sectionRef} style={{ padding: '5px 0' }}>
                <div className="reviews-outer">
                    {/* BG image */}
                    <div style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
                        <Image src="/sec4.png" alt="bg" fill className="object-cover" priority />
                        <div/>
                    </div>
                    <div>
                        <h2 className='z-20 top-[100px] left-[67px] font-normal text-[30px] leading-[100%] tracking-[0%] align-middle text-white absolute'>
                            Отзывы наших клиентов
                        </h2>
                        <button className=' z-20 absolute top-[100px] right-[67px] text-14px text-white w-[132px] h-[38px] rounded-full backdrop-blur-[10px]'>
                            Смотреть все
                        </button>
                    </div>

                    {/* Cards — centered vertically */}
                    <div ref={scrollRef} className="reviews-scroll-row" style={{ position: 'relative', zIndex: 5 }}>
                        {REVIEWS.map((review, i) => (
                            <div key={i} className={`review-card ${animated ? 'visible' : ''}`}>
                                <div style={{
                                    background: 'rgba(255,255,255,0.08)',
                                    backdropFilter: 'blur(6px)',
                                    WebkitBackdropFilter: 'blur(1px)',
                                    borderRadius: 16,
                                    border: '1px solid rgba(255,255,255,0.12)',
                                    padding: '24px 24px 28px',
                                }}>
                                    <p className='font-normal text-[14px] leading-[100%] tracking-[0%] text-[#FFFFFF] text'>
                                        {review.name}
                                    </p>
                                    <p className='font-normal text-[16px] leading-[100%] tracking-[0%] align-middle mt-[15px] text-white'>
                                        {review.text1}
                                    </p>
                                    <p className='text-white font-normal text-[16px] leading-[100%] tracking-[0%] align-middle mt-[10px]'>
                                        {review.text2}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Bottom arrows */}
                    <div style={{
                        position: 'absolute', bottom: 100, right: 67    , zIndex: 10,
                        display: 'flex', gap: 8,
                    }}>
                        {[{ dir: -1, Icon: FiArrowLeft }, { dir: 1, Icon: FiArrowRight }].map(({ dir, Icon }) => (
                            <button
                                key={dir}
                                onClick={() => scrollBy(dir)}
                                style={{
                                    width: 40, height: 40, borderRadius: '50%',
                                    background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(8px)',
                                    border: 'none', cursor: 'pointer',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                }}
                            >
                                <Icon size={16} color="#fff" />
                            </button>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}