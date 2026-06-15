import React, { useState } from 'react'
import { Input } from './ui/input'
import { Search } from 'lucide-react'
import { Button } from './ui/button'
import { useDispatch } from 'react-redux';
import { setSearchedQuery } from '@/redux/jobSlice';
import { useNavigate } from 'react-router-dom';
import { motion } from "framer-motion"

function HeroSection() {

    const [query, setQuery] = useState("");
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const searchJobHandler = () => {
        dispatch(setSearchedQuery(query));
        navigate("/browse");
    }

    return (
        <motion.section
            initial={{ opacity: 0.2, y: 80 }}
            transition={{ duration: 1 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{}}
            className='relative px-[5%] pt-12 pb-8 text-center lg:px-[10%]'
        >
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.8 }}
                className='glass-panel relative mx-auto flex max-w-6xl flex-col items-center gap-6 overflow-hidden rounded-3xl px-5 py-12 sm:px-8 lg:py-16'>
                <div className='absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-sky-300/70 to-transparent' />
                <span className='rounded-full border border-pink-400/30 bg-pink-500/10 px-4 py-2 text-sm font-medium text-pink-200 shadow-lg shadow-pink-950/20'>Discover Jobs. Unlock Potential</span>

                <motion.h1
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4, duration: 2 }}
                    className='max-w-4xl text-4xl font-black leading-tight text-white sm:text-5xl lg:text-7xl'>Search, Apply & <br /> Get Your <span className='accent-text cursor-pointer' onClick={() => navigate("/browse")} >Dream Jobs</span></motion.h1>
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6, duration: 0.8 }}
                    className='max-w-2xl px-3 text-base text-slate-300 sm:text-lg'>Explore roles from fast-moving teams, save the best matches, and move from search to application with less noise.</motion.p>

                <div className='flex w-full max-w-2xl items-center gap-3 rounded-2xl border border-white/10 bg-black/35 p-2 shadow-2xl shadow-sky-950/30 sm:rounded-full'>
                    <input type="text"
                        placeholder='Find your dream jobs'
                        className='h-12 w-full border-none bg-transparent px-4 text-white outline-none placeholder:text-slate-500'
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                    />
                    <Button onClick={searchJobHandler} className='h-12 rounded-xl bg-gradient-to-r from-sky-500 via-fuchsia-500 to-red-500 px-5 text-white shadow-lg shadow-fuchsia-950/30 hover:opacity-90 sm:rounded-full cursor-pointer'>
                        <Search
                            className='h-5 w-5'
                        />
                    </Button>
                </div>

                <div className='grid w-full max-w-3xl grid-cols-3 gap-3 pt-3 text-left'>
                    {[
                        ["500+", "Open roles"],
                        ["120+", "Hiring teams"],
                        ["24h", "Fast updates"],
                    ].map(([value, label]) => (
                        <div key={label} className='rounded-2xl border border-white/10 bg-white/[0.04] p-4'>
                            <p className='text-2xl font-bold text-white'>{value}</p>
                            <p className='text-xs uppercase tracking-[0.2em] text-slate-500'>{label}</p>
                        </div>
                    ))}
                </div>
            </motion.div>


        </motion.section>
    )
}

export default HeroSection
