'use client'
import Image from 'next/image'
import React, { useState, useRef } from 'react'
import { FaPlus, FaTimes } from 'react-icons/fa'

export default function NewObyam() {
    const [tags, setTags] = useState(['С выходом в Лес'])
    const [input, setInput] = useState('')

    const fileInputRef = useRef(null)
    const addTag = () => {
        console.log("INPUT:", input)

        if (input.trim() === '') return

        setTags(prev => [...prev, input.trim()])
        setInput('')
    }
    const removeTag = (index) => {
        setTags(prev => prev.filter((_, i) => i !== index))
    }

    const handleClick = () => {
        fileInputRef.current.click()
    }

    const handleChange = (e) => {
        const file = e.target.files[0]
        console.log(file)
    }

    return (
        <div className='max-w-7xl m-auto'>
            <div className="flex gap-6">
                <span className='flex flex-col gap-2 cursor-pointer'>
                    <p className='text-[14px] text-[#141111]'>Тип недвижимости:</p>
                    <div className='relative w-[416px]'>
                        <input className='outline-none w-[416px] h-[56px] bg-[#F4F5F5] rounded-[10px] px-[24px]' placeholder='Земельные участки' type="text" />
                    </div>
                </span>
                <span className='flex flex-col gap-2 cursor-pointer'>
                    <p className='text-[14px] text-[#141111]'>Название объекта:</p>
                    <div className='relative w-[416px]'>
                        <input className='outline-none w-[416px] h-[56px] bg-[#F4F5F5] rounded-[10px] px-[24px]' placeholder='Название объекта' type="text" />
                    </div>
                </span>
                <span className='flex flex-col gap-2 cursor-pointer'>
                    <p className='text-[14px] text-[#141111]'>Стоимость:</p>
                    <div className='relative w-[416px]'>
                        <input className='outline-none w-[416px] h-[56px] bg-[#F4F5F5] rounded-[10px] px-[24px]' placeholder='1234567890 ₽' type="text" />
                    </div>
                </span>
            </div>
            <div className="flex gap-6 mt-6">
                <span className='flex flex-col gap-2 cursor-pointer'>
                    <p className='text-[14px] text-[#141111]'>Населенный пункт:</p>
                    <div className='relative w-[416px]'>
                        <input className='outline-none w-[416px] h-[56px] bg-[#F4F5F5] rounded-[10px] px-[24px]' placeholder='Населенный пункт' type="text" />
                    </div>
                </span>
                <span className='flex flex-col gap-2 cursor-pointer'>
                    <p className='text-[14px] text-[#141111]'>Район / адрес:</p>
                    <div className='relative w-[416px]'>
                        <input className='outline-none w-[416px] h-[56px] bg-[#F4F5F5] rounded-[10px] px-[24px]' placeholder='Район / адрес' type="text" />
                    </div>
                </span>
                <span className='flex flex-col gap-2 cursor-pointer'>
                    <p className='text-[14px] text-[#141111]'>Площадь:</p>
                    <div className='relative w-[416px]'>
                        <input className='outline-none w-[416px] h-[56px] bg-[#F4F5F5] rounded-[10px] px-[24px]' placeholder='1' type="number" />
                    </div>
                </span>
            </div>
            <div className='flex gap-6 mt-6'>
                <span className='flex flex-col gap-2 cursor-pointer'>
                    <p className='text-[14px] text-[#141111]'>Этажность:</p>
                    <div className='relative w-[306px]'>
                        <input className='outline-none w-[306px] h-[56px] bg-[#F4F5F5] rounded-[10px] px-[24px]' placeholder='1' type="number" />
                    </div>
                </span>
                <span className='flex flex-col gap-2 cursor-pointer'>
                    <p className='text-[14px] text-[#141111]'>Количество комнат:</p>
                    <div className='relative w-[306px]'>
                        <input className='outline-none w-[306px] h-[56px] bg-[#F4F5F5] rounded-[10px] px-[24px]' placeholder='1' type="number" />
                    </div>
                </span>
                <span className='flex flex-col gap-2 cursor-pointer'>
                    <p className='text-[14px] text-[#141111]'>Спальни</p>
                    <div className='relative w-[306px]'>
                        <input className='outline-none w-[306px] h-[56px] bg-[#F4F5F5] rounded-[10px] px-[24px]' placeholder='1' type="number" />
                    </div>
                </span>
                <span className='flex flex-col gap-2 cursor-pointer'>
                    <p className='text-[14px] text-[#141111]'>Санузлы:</p>
                    <div className='relative w-[306px]'>
                        <input className='outline-none w-[306px] h-[56px] bg-[#F4F5F5] rounded-[10px] px-[24px]' placeholder='1' type="number" />
                    </div>
                </span>
            </div>
            <div className='flex gap-6 mt-6'>
                <span className='flex flex-col gap-2 cursor-pointer'>
                    <p className='text-[14px] text-[#141111]'>Год постройки:</p>
                    <div className='relative w-[306px]'>
                        <input className='outline-none w-[306px] h-[56px] bg-[#F4F5F5] rounded-[10px] px-[24px]' placeholder='1' type="number" />
                    </div>
                </span>
                <span className='flex flex-col gap-2 cursor-pointer'>
                    <p className='text-[14px] text-[#141111]'>Материал стен:</p>
                    <div className='relative w-[306px]'>
                        <input className='outline-none w-[306px] h-[56px] bg-[#F4F5F5] rounded-[10px] px-[24px]' placeholder='Материал' type="text" />
                    </div>
                </span>
                <span className='flex flex-col gap-2 cursor-pointer'>
                    <p className='text-[14px] text-[#141111]'>Отделка:</p>
                    <div className='relative w-[306px]'>
                        <input className='outline-none w-[306px] h-[56px] bg-[#F4F5F5] rounded-[10px] px-[24px]' placeholder='Отделка' type="text" />
                    </div>
                </span>
                <span className='flex flex-col gap-2 cursor-pointer'>
                    <p className='text-[14px] text-[#141111]'>Коммуникации:</p>
                    <div className='relative w-[306px]'>
                        <input className='outline-none w-[306px] h-[56px] bg-[#F4F5F5] rounded-[10px] px-[24px]' placeholder='Электричество, вода, канал...' type="text" />
                    </div>
                </span>
            </div>
            <span className='flex flex-col mt-6 gap-2 cursor-pointer'>
                <p className='text-[14px] text-[#141111]'>Текстовое описание:</p>

                <div className='relative w-[1296px]'>
                    <textarea
                        className='outline-none w-[1296px] h-[100px] bg-[#F4F5F5] rounded-[10px] px-[24px] pt-[18px] resize-none'
                        placeholder='Текстовое описание объекта'
                    />
                </div>
            </span>
            <div className='mt-6'>
                <p className='text-[14px] text-[#141111] mb-2'>Теги:</p>

                <div className='flex flex-wrap gap-3 items-center'>

                    {/* Existing tags */}
                    {tags.map((tag, index) => (
                        <div
                            key={index}
                            className='relative flex items-center bg-[#F4F5F5] rounded-full w-[170px] h-[50px] px-5 text-[14px]'
                        >
                            {tag}

                            <button
                                onClick={() => removeTag(index)}
                                className='absolute top-0 right-0 cursor-pointer bg-black text-white rounded-full w-5 h-5 flex items-center justify-center text-[10px]'
                            >
                                <FaTimes size={10} />
                            </button>
                        </div>
                    ))}
                    <div className='relative flex items-center bg-[#F4F5F5] rounded-full px-5 w-[144px] h-[50px] gap-2'>
                        <input
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && addTag()}
                            className='bg-transparent outline-none text-[14px] w-[120px]'
                            placeholder='Добавить'
                        />

                        <button
                            onClick={addTag}
                            className=' absolute cursor-pointer  right-5 flex items-center justify-center w-5 h-5 bg-[#E0E0E0] text-[#FFFFFF] rounded-full'
                        >
                            <FaPlus size={12} />
                        </button>
                    </div>

                </div>
            </div>
            <div className='mt-6'>

                <p className='text-[14px] text-[#141111] mb-2'>Загрузка изображений:</p>
                <div
                    onClick={handleClick}
                    className='w-[1296px] h-[129px] border-2 border-dashed border-red-400 bg-[#F4F5F5] rounded-[10px] flex flex-col items-center justify-center cursor-pointer'
                >
                    <div className='bg-black text-white w-8 h-8 rounded-full flex items-center justify-center mb-2'>
                        <FaPlus size={14} />
                    </div>

                    <p className='text-[14px] text-[#141111]'>
                        Добавить изображения
                    </p>

                    <input
                        ref={fileInputRef}
                        type='file'
                        multiple
                        className='hidden'
                        onChange={handleChange}
                    />
                </div>
                <div className='flex flex-col items-center mt-6 mb-[100px] gap-3'>

                    <button className='text-[14px] text-[#FF5A5A]'>
                        Добавить еще объект
                    </button>

                    <button className='border border-[#141111] rounded-full px-6 py-2 text-[14px]'>
                        Отправить на модерацию
                    </button>

                </div>

            </div>
        </div>
    )
}
