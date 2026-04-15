'use client'

import Image from 'next/image'
import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { FaEye, FaEyeSlash } from 'react-icons/fa'

export default function ProfilAgent() {
    const [showPassword1, setShowPassword1] = useState(false)
    const [showPassword2, setShowPassword2] = useState(false)

    const inputVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: (i = 1) => ({
            opacity: 1,
            y: 0,
            transition: { delay: i * 0.1, duration: 0.4 }
        })
    }

    return (
        <motion.div
            initial="hidden"
            animate="visible"
            className='max-w-7xl m-auto mt-[30px] max-sm:px-4 space-y-6'
        >
            <motion.div
                variants={inputVariants}
                custom={0}
                className='flex flex-col lg:flex-row gap-6'
            >
                <span className='flex flex-col gap-2 cursor-pointer w-full lg:w-auto'>
                    <p className='text-[14px] text-[#141111]'>Ваше имя, фамилия:</p>
                    <div className='relative w-full lg:w-[416px]'>
                        <input 
                            className='outline-none w-full h-[56px] bg-[#F4F5F5] rounded-[10px] px-[24px]' 
                            placeholder='Имя Фамилия' 
                            type="text" 
                        />
                        <Image 
                            className='absolute right-6 top-[18px]' 
                            width={20} 
                            height={20} 
                            alt='edit' 
                            src={'/icons/edit.svg'} 
                        />
                    </div>
                </span>
                <span className='flex flex-col gap-2 cursor-pointer w-full lg:w-auto'>
                    <p className='text-[14px] text-[#141111]'>Номер телефона:</p>
                    <div className='relative w-full lg:w-[416px]'>
                        <input 
                            className='outline-none w-full h-[56px] bg-[#F4F5F5] rounded-[10px] px-[24px]' 
                            placeholder='+7 (---) --- -- --' 
                            type="number" 
                        />
                        <Image 
                            className='absolute right-6 top-[18px]' 
                            width={20} 
                            height={20} 
                            alt='edit' 
                            src={'/icons/edit.svg'} 
                        />
                    </div>
                </span>
                <span className='flex flex-col gap-2 cursor-pointer w-full lg:w-auto'>
                    <p className='text-[14px] text-[#141111]'>Электронная почта:</p>
                    <div className='relative w-full lg:w-[416px]'>
                        <input 
                            className='outline-none w-full h-[56px] bg-[#F4F5F5] rounded-[10px] px-[24px]' 
                            placeholder='1234@info.ru' 
                            type="email" 
                        />
                        <Image 
                            className='absolute right-6 top-[18px]' 
                            width={20} 
                            height={20} 
                            alt='edit' 
                            src={'/icons/edit.svg'} 
                        />
                    </div>
                </span>
            </motion.div>
            <motion.span variants={inputVariants} custom={1} className='flex flex-col gap-2 cursor-pointer'>
                <p className='text-[14px] text-[#141111]'>Ваше описание:</p>
                <div className='relative w-[358px] lg:w-[1296px]'>
                    <input 
                        className='outline-none w-full h-[56px] bg-[#F4F5F5] rounded-[10px] px-[24px]' 
                        placeholder='Описание агента недвижимости' 
                        type="text" 
                    />
                    <Image 
                        className='absolute right-6 top-[18px]' 
                        width={20} 
                        height={20} 
                        alt='edit' 
                        src={'/icons/edit.svg'} 
                    />
                </div>
            </motion.span>
            <motion.div variants={inputVariants} custom={2} className='flex flex-col lg:flex-row gap-6 mt-6'>
                <span className='flex flex-col gap-2 cursor-pointer w-full lg:w-auto'>
                    <p className='text-[14px] text-[#141111]'>Пароль:</p>
                    <div className='relative w-full lg:w-[636px]'>
                        <input
                            className='outline-none w-full h-[56px] bg-[#F4F5F5] rounded-[10px] px-[24px]'
                            placeholder='********************'
                            type={showPassword1 ? 'text' : 'password'}
                        />
                        <div
                            className='absolute right-6 top-[18px] cursor-pointer'
                            onClick={() => setShowPassword1(prev => !prev)}
                        >
                            {showPassword1 ? <FaEyeSlash size={20} /> : <FaEye size={20} />}
                        </div>
                    </div>
                </span>

                <span className='flex flex-col gap-2 cursor-pointer w-full lg:w-auto'>
                    <p className='text-[14px] text-[#141111]'>Повторите пароль:</p>
                    <div className='relative w-full lg:w-[636px]'>
                        <input
                            className='outline-none w-full h-[56px] bg-[#F4F5F5] rounded-[10px] px-[24px]'
                            placeholder='********************'
                            type={showPassword2 ? 'text' : 'password'}
                        />
                        <div
                            className='absolute right-6 top-[18px] cursor-pointer'
                            onClick={() => setShowPassword2(prev => !prev)}
                        >
                            {showPassword2 ? <FaEyeSlash size={20} /> : <FaEye size={20} />}
                        </div>
                    </div>
                </span>
            </motion.div>
        </motion.div>
    )
}