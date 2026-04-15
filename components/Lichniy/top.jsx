'use client'
import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import AllAbyekt from './all-abyekt';
import Moderatsi from './moderatsi';
import Ads from './ads';
import Error from './error';

export default function Top() {
    const [activeTab, setActiveTab] = useState("AllAbyekt");

    const renderContent = () => {
        switch (activeTab) {
            case 'AllAbyekt':
                return <AllAbyekt />;
            case 'Moderatsi':
                return <Moderatsi />;
            case 'Ads':
                return <Ads />;
            case 'Error':
                return <Error />;
            default:
                return <AllAbyekt />;
        }
    }

    return (
        <div className="mt-10 max-w-7xl m-auto max-sm:px-4 px-4 lg:px-0">
            <div className="flex flex-col sm:flex-row gap-4">
                {[
                    { id: 'AllAbyekt', label: 'Показать все объекты' },
                    { id: 'Moderatsi', label: 'На модерации' },
                    { id: 'Ads', label: 'Опубликованы' },
                    { id: 'Error', label: 'Отклонены' },
                ].map((tab) => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`font-normal text-[16px] flex justify-center items-center gap-2 leading-[100%] h-[50px] rounded-full border-2 transition-all
                            w-full 
                            sm:w-[calc(50%-8px)] 
                            lg:w-[306.5px]
                            ${activeTab === tab.id
                                ? "bg-white text-[#141111] border-[#141111]"
                                : "bg-[#F4F5F5] text-gray-600 border-transparent"
                            }`}
                    >
                        {tab.label}
                    </button>
                ))}
            </div>
            <div className="mt-8 relative min-h-[200px]">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={activeTab}  
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.4 }}
                    >
                        {renderContent()}
                    </motion.div>
                </AnimatePresence>
            </div>
        </div>
    )
}