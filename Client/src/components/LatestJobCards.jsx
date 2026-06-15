import React from 'react'
import { Badge } from './ui/badge'
import { useNavigate } from 'react-router-dom'

function LatestJobCards({ job }) {

  const navigate = useNavigate();


  return (
    <div onClick={() => navigate(`/description/${job._id}`)} className='group h-full cursor-pointer rounded-2xl border border-white/10 bg-white/[0.06] p-5 shadow-2xl shadow-black/20 backdrop-blur transition-all duration-500 hover:-translate-y-1 hover:border-pink-300/40 hover:bg-white/[0.09]'>
      <div>
        <h1 className='font-medium text-lg text-white group-hover:text-sky-200'>{job?.company?.companyName}</h1>
        <p className='text-sm text-slate-500'>India</p>
      </div>
      <div>
        <h1 className='font-bold text-lg my-2 text-white'>{job?.title}</h1>
        <p className='line-clamp-3 text-sm text-slate-400'>{job?.description}</p>
      </div>
      <div className='flex items-center gap-2 mt-4'>
        <Badge className="bg-sky-500/10 text-sky-200 font-bold" variant="ghost">
          {job?.position} Positions
        </Badge>
        <Badge className="bg-red-500/10 text-red-200 font-bold" variant="ghost">
          {job?.jobType}
        </Badge>
        <Badge className="bg-pink-500/10 text-pink-200 font-bold" variant="ghost">
          {job?.salary} LPA
        </Badge>

      </div>



    </div>

  )
}

export default LatestJobCards
