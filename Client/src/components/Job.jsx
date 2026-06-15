import React from 'react'
import { Button } from './ui/button'
import { Bookmark } from 'lucide-react'
import { Avatar, AvatarImage } from './ui/avatar'
import { Badge } from './ui/badge'
import { useNavigate } from 'react-router-dom'

const Job = ({ job }) => {

    const navigate = useNavigate();
    // const jobId = "e8ut7yt845y95y56";

    const daysAgoFunction = (mongodbTime) => {
        const createdAt = new Date(mongodbTime);
        const currentDate = new Date();
        const differenceInTime = currentDate.getTime() - createdAt.getTime();
        const differenceInDays = differenceInTime / (1000 * 3600 * 24);
        return Math.floor(differenceInDays);
    }


    return (
        <div className='h-full rounded-2xl border border-white/10 bg-white/[0.06] p-5 shadow-2xl shadow-black/20 backdrop-blur transition-all duration-500 hover:-translate-y-1 hover:border-sky-300/40 hover:bg-white/[0.09] flex flex-col'>
            <div className='flex justify-between items-center'>
                <p className='text-sm text-slate-500'>
                    {daysAgoFunction(job?.createdAt) === 0 ? "Today" : `${daysAgoFunction(job?.createdAt)} days ago`}
                </p>
                <Button variant="outline" className="rounded-full border-white/10 bg-white/5 text-slate-200 hover:bg-pink-500/10 hover:text-pink-200" size="icon"><Bookmark /></Button>
            </div>

            <div className='flex gap-2 items-center my-2'>
                <Button variant="outline" size="icon" className="border-white/10 bg-white/5 p-6" >
                    <Avatar>
                        <AvatarImage
                            src={job?.company?.logo || "https://th.bing.com/th/id/OIP.NU9zscMHAn83CpLA9fDjrgHaHa?rs=1&pid=ImgDetMain"}
                        />
                    </Avatar>
                </Button>
                <div>
                    <h1 className='font-medium text-lg text-white md:text-xl'>{job?.company?.companyName}</h1>
                    <p className='text-sm text-slate-500'>India</p>
                </div>
            </div>

            <div className=''>
                <h1 className='font-bold text-lg my-2 text-white'>{job?.title}</h1>
                <p className='line-clamp-3 text-sm text-slate-400'>{job?.description}</p>

            </div>

            <div className='flex items-center gap-2 mt-4'>
                <Badge className="bg-sky-500/10 text-sky-200 font-bold" variant="ghost">
                    {job?.position} positions
                </Badge>
                <Badge className="bg-red-500/10 text-red-200 font-bold" variant="ghost">
                    {job?.jobType}
                </Badge>
                <Badge className="bg-pink-500/10 text-pink-200 font-bold" variant="ghost">
                    {job?.salary} LPA
                </Badge>

            </div>

            <div className='flex items-center gap-4 mt-4'>
                <Button className="cursor-pointer border-white/10 bg-white/5 text-white hover:bg-white/10" onClick={() => navigate(`/description/${job._id}`)} variant="outline">Details</Button>
                <Button className="bg-gradient-to-r from-sky-500 via-fuchsia-500 to-red-500 text-white cursor-pointer hover:opacity-90">Save For Later</Button>
            </div>

        </div>
    )
}

export default Job
