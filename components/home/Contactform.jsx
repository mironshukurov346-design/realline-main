'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

export default function ContactForm() {
    const [agreed, setAgreed] = useState(false);
    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');

    return (
<div className="
    herobg rounded-[20px]
    w-[calc(100%-10px)]
    min-h-[600px] md:h-[calc(100vh-10px)]
    overflow-hidden
    relative
    flex flex-col lg:flex-row
    mx-auto
">

    {/* LEFT */}
    <div
        className="
            flex-1 flex flex-col justify-center
            px-5 py-10
            md:px-[52px] md:py-[48px]
            relative z-10
        "
    >
        <h2 className="text-[22px] md:text-[30px] text-white mb-5 md:mb-7">
            Подберём недвижимость<br />под вашу задачу
        </h2>

        <p className="text-[14px] md:text-[16px] text-gray-400 mb-5 md:mb-7">
            Оставьте заявку — мы предложим подходящие варианты<br className="hidden md:block" />
            и проконсультируем по всем вопросам
        </p>

        {/* INPUTS */}
        <div className="flex flex-col gap-3 max-w-[500px] w-full">
            <input
                type="text"
                placeholder="Ваше Имя"
                value={name}
                onChange={e => setName(e.target.value)}
                className="
                    w-full h-[48px] md:h-[60px]
                    bg-white px-4 md:px-6
                    rounded-[10px] outline-none
                    text-[14px] md:text-[16px]
                "
            />
            <input
                type="tel"
                placeholder="Ваш телефон"
                value={phone}
                onChange={e => setPhone(e.target.value)}
                className="
                    w-full h-[48px] md:h-[60px]
                    bg-white px-4 md:px-6
                    rounded-[10px] outline-none
                    text-[14px] md:text-[16px]
                "
            />
        </div>

        {/* CHECKBOX */}
        <label className="flex items-start gap-2 mt-4 cursor-pointer max-w-[500px]">
            <div
                onClick={() => setAgreed(!agreed)}
                className={`
                    w-[18px] h-[18px] rounded-[4px]
                    border border-white/50
                    flex items-center justify-center
                    mt-[2px] shrink-0
                    ${agreed ? 'bg-orange-500' : ''}
                `}
            >
                {agreed && (
                    <svg width="10" height="8" viewBox="0 0 10 8">
                        <path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="1.5" />
                    </svg>
                )}
            </div>

            <span className="text-white/60 text-[12px] md:text-[14px] leading-[1.4]">
                Я даю согласию на обработку моих персональных данных в соответствии с{' '}
                <Link href="/privacy" className="underline">
                    Политикой
                </Link>
            </span>
        </label>

        {/* BUTTON */}
        <button
            className="
                mt-5 md:mt-6
                w-[180px]
                h-[68px]
                rounded-full
                text-white text-[13px] md:text-[14px]
                transition active:scale-95
            "
            style={{
                background: 'linear-gradient(90deg, #F05D22 0%, #DF3505 35.22%, #F13F03 68.86%, #F94A0B 100%)',
            }}
        >
            Подобрать участок
        </button>
    </div>

    <div
        className="
            relative
            w-[] lg:w-[762px]
            h-[355px] sm:h-[300px] md:h-[400px] lg:h-auto
            shrink-0
            m-[4px]
            rounded-[20px]
            overflow-hidden
        "
    >
        <Image
            src="/sec6.png"
            alt="house"
            fill
            className="object-cover"
            priority
        />
    </div>
</div>
    );
}