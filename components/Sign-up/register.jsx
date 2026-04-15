'use client'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'
import { motion } from 'framer-motion'

export default function Register() {
    return (
        <div className="mt-6 lg:mt-10">
            <div className="max-w-7xl mx-auto px-4">
                <Link href={'/'}>
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    className="font-normal text-[14px] lg:text-[16px] leading-[100%] cursor-pointer"
                    >
                        Главная / Агентам
                    </motion.div>
                </Link>

                <div className="mt-6 lg:mt-10">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="font-normal mb-6 lg:mb-[30px] text-[24px] lg:text-[36px] leading-[100%]"
                    >
                        Регистрация в личный кабинет агента
                    </motion.h1>

                    <div className="flex flex-col lg:flex-row justify-between gap-6">
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className="w-full lg:w-[636px] bg-[#141111] text-white p-6 lg:p-10 rounded-[15px]"
                        >
                            <motion.h2
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: 0.3 }}
                                className="font-normal text-[22px] lg:text-[30px] leading-[110%]"
                            >
                                Создайте аккаунт агента и получите возможность размещать объекты
                            </motion.h2>

                            <motion.p
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: 0.4 }}
                                className="font-normal text-[14px] lg:text-[16px] leading-[140%] mt-4 lg:mt-6"
                            >
                                Добавляйте свои объекты недвижимости на сайт и получайте обращения от заинтересованных покупателей
                            </motion.p>

                            <motion.input
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: 0.5 }}
                                className="w-full h-[55px] lg:h-[60px] rounded-[10px] outline-none bg-white text-[#141111] px-4 lg:px-6 mt-4 lg:mt-6"
                                type="text"
                                placeholder="Ваше имя"
                            />

                            <motion.input
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: 0.6 }}
                                className="w-full h-[55px] lg:h-[60px] rounded-[10px] outline-none bg-white text-[#141111] px-4 lg:px-6 mt-4 lg:mt-6"
                                type="tel"
                                placeholder="Ваш телефон"
                            />

                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ duration: 0.5, delay: 0.7 }}
                                className="flex items-start gap-3 mt-4 lg:mt-6"
                            >
                                <input
                                    type="checkbox"
                                    className="w-[17px] h-[17px] mt-1"
                                />
                                <p className="text-[13px] lg:text-[14px] leading-[140%] text-white">
                                    Я даю согласие на обработку моих персональных данных в соответствии с Политикой обработки персональных данных
                                </p>
                            </motion.div>

                            <motion.button
                                initial={{ scale: 0.8, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                transition={{ duration: 0.5, delay: 0.8 }}
                                type="submit"
                                className="w-[180px] lg:w-[180px] h-[60px] lg:h-[68px] bg-[#F05D22] text-[14px] text-center rounded-full mt-6 font-medium hover:opacity-90 transition"
                            >
                                Отправить заявку
                            </motion.button>

                            <Link href={'/lichniy'}>
                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.5, delay: 0.9 }}
                                    className='font-normal text-[14px] lg:text-[16px] mt-6 cursor-pointer hover:text-[#F05D22] transition'
                                >
                                    Войти в личный кабинет
                                </motion.div>
                            </Link>
                        </motion.div>

                        {/* Image */}
                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className="w-full lg:w-[636px] h-[300px] lg:h-[590px] rounded-[15px] overflow-hidden"
                        >
                            <Image
                                width={636}
                                height={590}
                                alt="register"
                                src="/imgs/register.png"
                                className="w-full h-full object-cover"
                            />
                        </motion.div>
                    </div>
                </div>
            </div>
        </div>
    )
}