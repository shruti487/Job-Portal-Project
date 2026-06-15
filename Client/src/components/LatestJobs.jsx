import React from 'react'
import LatestJobCards from './LatestJobCards';
import { useSelector } from 'react-redux';
import { motion } from "framer-motion"


function LatestJobs() {

    const { allJobs } = useSelector(state => state.job);


    return (
        <motion.div
            initial={{ opacity: 0.2, y: 100 }}
            transition={{ duration: 1 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{}}
            className='px-[5%] w-full my-20 lg:px-[10%]'>
            <div className='mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between'>
                <div>
                    <p className='text-sm font-semibold uppercase tracking-[0.25em] text-pink-300'>Fresh picks</p>
                    <h1 className='text-2xl sm:text-4xl lg:text-5xl font-bold'><span className='accent-text'>Latest & Top</span> Job Openings</h1>
                </div>
                <p className='max-w-md text-sm text-slate-400'>Handpicked roles with clear details, quick scans, and a cleaner application path.</p>
            </div>
            {/* cards for job openings */}
            <div className='grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5 my-5'>
                {
                    allJobs?.slice(0, 7).map((job, index) => (
                        <LatestJobCards key={job._id} job={job} />
                    ))
                }
            </div>



        </motion.div>
    )
}

export default LatestJobs
