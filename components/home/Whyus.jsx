'use client';

import React, { useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';

const CARDS = [
    {
        num: '01',
        title: 'Проверенные объекты',
        desc: 'Каждый объект проходит юридическую и техническую проверку перед тем, как попасть в нашу базу.',
    },
    {
        num: '02',
        title: 'Индивидуальный подбор',
        desc: 'Подбираем недвижимость под задачи клиента: строительство, инвестиции, бизнес или проживание.',
    },
    {
        num: '03',
        title: 'Юридическое сопровождение',
        desc: 'Сопровождаем сделку от первого показа до регистрации права собственности.',
    },
    {
        num: '04',
        title: 'Прозрачные условия',
        desc: 'Никаких скрытых комиссий и дополнительных платежей — только честные условия работы.',
    },
    {
        num: '05',
        title: 'Опыт и репутация',
        desc: 'Более 10 лет на рынке недвижимости Москвы и Московской области.',
    },
];

const CARD_GRADIENT =
    'linear-gradient(90deg, #F05D22 0%, #DF3505 35.22%, #F13F03 68.86%, #F94A0B 100%)';

// Approximate card height (px) — used to calculate inner scroll height
// Title area: ~40px text + 30px gap below = 70px
// Each card: ~160px + 24px gap
const CARD_H = 160;
const CARD_GAP = 24;
const TITLE_H = 70; // title text height + 30px gap
const INNER_SCROLL_H =
    TITLE_H + CARDS.length * (CARD_H + CARD_GAP) + 120; // extra bottom space

export default function WhyUs() {
    const scrollRef = useRef(null);

    return (
        <div className='mr-1 ml-1'>
            <style>{`
        /* Outer box — exactly 100vh-10px, clips everything */
        .whyus-outer {
          width: 100%;
          height: calc(100vh - 10px);
          position: relative;
          overflow: hidden;
          border-radius: 20px;
        }

        /* BG image fills the outer box — never moves */
        .whyus-bg-img {
          position: absolute;
          inset: 0;
          z-index: 0;
        }

        /* Dark overlay */
        .whyus-overlay {
          position: absolute;
          inset: 0;
          background: rgba(0,0,0,0.35);
          z-index: 1;
        }

        /* Inner scroll container — sits on top of bg */
        .whyus-scroll {
          position: absolute;
          inset: 0;
          z-index: 2;
          overflow-y: auto;
          scrollbar-width: none;
        }
        .whyus-scroll::-webkit-scrollbar {
          display: none;
        }

        /* Sticky title inside the scroll container */
        .whyus-title-sticky {
          position: sticky;
          top: 0;
          z-index: 10;
          display: flex;
          justify-content: center;
          /* vertically: center of viewport minus half title height minus 60px */
          padding-top: calc(50vh - 10px - 60px - 24px);
          pointer-events: none;
        }

        /* Cards wrapper */
        .whyus-cards-inner {
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 0 16px;
          margin-top: 30px;
          position: relative;
        }

        /* Each card is sticky inside the scroll area */
        .whyus-card-sticky {
          position: sticky;
          /* top = title area bottom + 30px gap */
          top: calc(50vh - 10px - 60px - 24px + 30px + 44px);
          width: 100%;
          max-width: 636px;
          margin-bottom: ${CARD_GAP}px;
        }

        ${CARDS.map((_, i) => `.whyus-card-sticky:nth-child(${i + 1}) { z-index: ${10 + i}; }`).join('\n')}

        /* Extra scroll space so cards have room to stack */
        .whyus-bottom-space {
          height: 40vh;
        }
      `}</style>

            <div className="whyus-outer">
                <div className="whyus-bg-img">
                    <Image
                        src="/sec3.png"
                        alt="background"
                        fill
                        className="object-cover"
                        priority
                    />
                </div>
                <div  />

                {/* Scrollable inner area */}
                <div className="whyus-scroll" ref={scrollRef}>

                    {/* Sticky title — centered vertically at 50vh - 60px */}
                    <div className="whyus-title-sticky">
                        <h2 className="font-normal text-[30px] leading-[100%] tracking-[0%] text-center align-middle text-white">
                            Почему клиенты выбирают Реаллайн
                        </h2>
                    </div>

                    {/* Cards */}
                    <div className="whyus-cards-inner">
                        {CARDS.map((card, i) => (
                            <div key={i} className="whyus-card-sticky">
                                <div
                                    style={{
                                        background: CARD_GRADIENT,
                                        borderRadius: '20px',
                                        boxShadow: '0 8px 40px rgba(0,0,0,0.22)',
                                        padding: '32px 40px',
                                    }}
                                >
                                    <span
                                        style={{
                                            color: 'rgba(255,255,255,0.6)',
                                            fontSize: 14,
                                            fontWeight: 500,
                                            display: 'block',
                                            marginBottom: 10,
                                        }}
                                    >
                                        {card.num}
                                    </span>
                                    <h3
                                        style={{
                                            color: '#fff',
                                            fontSize: 20,
                                            fontWeight: 500,
                                            marginBottom: 12,
                                            lineHeight: 1.3,
                                            borderBottom:'1px',
                                        }}
                                    >
                                        {card.title}
                                    </h3>
                                    <p
                                        style={{
                                            color: 'rgba(255,255,255,0.85)',
                                            fontSize: 16,
                                            lineHeight: '100%',
                                        }}
                                    >
                                        {card.desc}
                                    </p>

                                    {i === CARDS.length - 1 && (
                                        <Link
                                            href="/about"
                                            style={{
                                                display: 'inline-block',
                                                marginTop: 28,
                                                background: '#fff',
                                                color: '#E84208',
                                                fontWeight: 600,
                                                borderRadius: 999,
                                                padding: '12px 28px',
                                                fontSize: 14,
                                                textDecoration: 'none',
                                            }}
                                        >
                                            Подробнее о компании
                                        </Link>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Bottom padding so last card can scroll up */}
                    <div className="whyus-bottom-space" />
                </div>
            </div>
        </div>
    );
}