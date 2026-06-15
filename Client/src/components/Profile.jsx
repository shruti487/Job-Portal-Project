import React, { useState } from 'react'
import Navbar from './shared/Navbar';
import { Avatar, AvatarImage } from './ui/avatar';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Label } from './ui/label';
import AppliedJobTable from './AppliedJobTable';
import UpdateProfileDialog from './UpdateProfileDialog';
import { useSelector } from 'react-redux';
import useGetAppliedJobs from '@/hooks/useGetAppliedJobs';
import useGetAllCompanies from '@/hooks/useGetAllCompanies';
import useGetAllAdminJobs from '@/hooks/useGetAllAdminJobs';
import Footer from './shared/Footer';
import { motion } from "framer-motion"
import { BriefcaseBusiness, Building2, Contact, FileText, Mail, Pen, ShieldCheck, Sparkles, UserRound } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

function ProfileInfoCard({ icon: Icon, label, value }) {
    return (
        <div className='rounded-2xl border border-white/10 bg-white/[0.05] p-4'>
            <div className='flex items-center gap-3 text-slate-400'>
                <Icon className='size-5 text-sky-300' />
                <span className='text-sm'>{label}</span>
            </div>
            <p className='mt-2 break-words text-base font-semibold text-white'>{value || "Not added yet"}</p>
        </div>
    )
}

function ProfileHero({ user, onEdit }) {
    return (
        <div className='glass-panel overflow-hidden rounded-3xl'>
            <div className='h-28 bg-gradient-to-r from-sky-500/40 via-fuchsia-500/35 to-red-500/40 sm:h-36' />
            <div className='relative px-5 pb-6 sm:px-8'>
                <Avatar className="absolute -top-14 size-28 border-4 border-[#111827] bg-[#111827] shadow-2xl shadow-black/40 sm:-top-16 sm:size-32">
                    <AvatarImage src={user?.profile?.profilePhoto || "https://github.com/shadcn.png"} alt="profile" />
                </Avatar>

                <div className='flex flex-col gap-4 pt-20 sm:flex-row sm:items-end sm:justify-between'>
                    <div>
                        <Badge className='mb-3 bg-pink-500/10 text-pink-200 hover:bg-pink-500/15'>
                            {user?.role === "recruiter" ? "Recruiter Profile" : "Student Profile"}
                        </Badge>
                        <h1 className='text-3xl font-black text-white sm:text-4xl'>{user?.fullname || "Your profile"}</h1>
                        <p className='mt-2 max-w-2xl text-sm leading-6 text-slate-400'>
                            {user?.profile?.bio || (user?.role === "recruiter"
                                ? "Build your hiring presence, manage companies, and post opportunities from one profile."
                                : "Complete your profile to make applications stronger and easier to review.")}
                        </p>
                    </div>
                    <Button onClick={onEdit} variant="outline" className="w-full border-white/10 bg-white/5 text-white hover:bg-white/10 sm:w-auto">
                        <Pen className='size-4' /> Edit Profile
                    </Button>
                </div>
            </div>
        </div>
    )
}

function StudentProfile({ user, onEdit }) {
    const skills = user?.profile?.skills || [];

    return (
        <>
            <ProfileHero user={user} onEdit={onEdit} />

            <div className='mt-6 grid gap-5 lg:grid-cols-[0.85fr_1.15fr]'>
                <section className='grid gap-4'>
                    <ProfileInfoCard icon={Mail} label="Email" value={user?.email} />
                    <ProfileInfoCard icon={Contact} label="Phone" value={user?.phoneNumber} />
                    <div className='rounded-2xl border border-white/10 bg-white/[0.05] p-4'>
                        <div className='flex items-center gap-3 text-slate-400'>
                            <Sparkles className='size-5 text-pink-300' />
                            <span className='text-sm'>Skills</span>
                        </div>
                        <div className='mt-3 flex flex-wrap gap-2'>
                            {skills.length ? skills.map((item, index) => (
                                <Badge key={index} className='bg-sky-500/10 text-sky-200 hover:bg-sky-500/15'>{item}</Badge>
                            )) : <span className='text-sm text-slate-500'>No skills added yet</span>}
                        </div>
                    </div>
                    <div className='rounded-2xl border border-white/10 bg-white/[0.05] p-4'>
                        <Label className="flex items-center gap-3 text-sm text-slate-400">
                            <FileText className='size-5 text-red-300' /> Resume
                        </Label>
                        {user?.profile?.resume
                            ? <a target='blank' href={user?.profile?.resume} className='mt-2 block break-words font-semibold text-sky-300 hover:text-pink-300'>{user?.profile?.resumeOriginalName}</a>
                            : <span className='mt-2 block text-sm text-slate-500'>No resume uploaded yet</span>}
                    </div>
                </section>

                <section className='rounded-3xl border border-white/10 bg-white/[0.05] p-5 shadow-2xl shadow-black/20'>
                    <div className='mb-4 flex items-center justify-between gap-3'>
                        <div>
                            <p className='text-sm font-semibold uppercase tracking-[0.25em] text-pink-300'>Applications</p>
                            <h2 className='mt-1 text-2xl font-bold text-white'>Applied Jobs</h2>
                        </div>
                    </div>
                    <div className='overflow-x-auto'>
                        <AppliedJobTable />
                    </div>
                </section>
            </div>
        </>
    )
}

function RecruiterProfile({ user, onEdit }) {
    useGetAllCompanies();
    useGetAllAdminJobs();

    const navigate = useNavigate();
    const { companies } = useSelector(store => store.company);
    const { allAdminJobs } = useSelector(store => store.job);

    return (
        <>
            <ProfileHero user={user} onEdit={onEdit} />

            <div className='mt-6 grid gap-5 lg:grid-cols-3'>
                <ProfileInfoCard icon={Mail} label="Work Email" value={user?.email} />
                <ProfileInfoCard icon={Contact} label="Phone" value={user?.phoneNumber} />
                <ProfileInfoCard icon={ShieldCheck} label="Account Role" value="Recruiter" />
            </div>

            <div className='mt-6 grid gap-5 lg:grid-cols-[1fr_1fr]'>
                <section className='rounded-3xl border border-white/10 bg-white/[0.05] p-5 shadow-2xl shadow-black/20'>
                    <div className='flex items-center justify-between gap-3'>
                        <div>
                            <p className='text-sm font-semibold uppercase tracking-[0.25em] text-sky-300'>Hiring desk</p>
                            <h2 className='mt-1 text-2xl font-bold text-white'>Recruiter Overview</h2>
                        </div>
                    </div>

                    <div className='mt-5 grid gap-4 sm:grid-cols-2'>
                        <div className='rounded-2xl border border-white/10 bg-black/20 p-5'>
                            <Building2 className='size-6 text-pink-300' />
                            <p className='mt-4 text-3xl font-black text-white'>{companies?.length || 0}</p>
                            <p className='text-sm text-slate-400'>Registered companies</p>
                        </div>
                        <div className='rounded-2xl border border-white/10 bg-black/20 p-5'>
                            <BriefcaseBusiness className='size-6 text-sky-300' />
                            <p className='mt-4 text-3xl font-black text-white'>{allAdminJobs?.length || 0}</p>
                            <p className='text-sm text-slate-400'>Posted jobs</p>
                        </div>
                    </div>

                    <div className='mt-5 grid gap-3 sm:grid-cols-2'>
                        <Button onClick={() => navigate("/admin/companies")} className='h-11 bg-white/10 text-white hover:bg-white/15'>
                            <Building2 className='size-4' /> Manage Companies
                        </Button>
                        <Button onClick={() => navigate("/admin/jobs/create")} className='h-11 bg-gradient-to-r from-sky-500 via-fuchsia-500 to-red-500 text-white hover:opacity-90'>
                            <BriefcaseBusiness className='size-4' /> Post Job
                        </Button>
                    </div>
                </section>

                <section className='rounded-3xl border border-white/10 bg-white/[0.05] p-5 shadow-2xl shadow-black/20'>
                    <p className='text-sm font-semibold uppercase tracking-[0.25em] text-pink-300'>Company list</p>
                    <h2 className='mt-1 text-2xl font-bold text-white'>Your Companies</h2>
                    <div className='mt-5 grid gap-3'>
                        {companies?.length ? companies.slice(0, 4).map((company) => (
                            <div key={company._id} className='flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-black/20 p-4'>
                                <div>
                                    <p className='font-semibold text-white'>{company.companyName}</p>
                                    <p className='text-sm text-slate-500'>{company.location || "Location not added"}</p>
                                </div>
                                <Badge className='bg-pink-500/10 text-pink-200'>Company</Badge>
                            </div>
                        )) : (
                            <div className='rounded-2xl border border-dashed border-white/15 bg-black/20 p-5 text-sm text-slate-400'>
                                No company registered yet. Create one to start posting jobs.
                            </div>
                        )}
                    </div>
                </section>
            </div>
        </>
    )
}

function Profile() {
    useGetAppliedJobs();

    const [open, setOpen] = useState(false)
    const { user } = useSelector(store => store.auth);

    return (
        <div className='app-shell'>
            <Navbar />

            <motion.main
                initial={{ opacity: 0.2, y: 80 }}
                transition={{ duration: 0.8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{}}
                className='w-full px-4 py-8 sm:px-[6%] lg:px-[10%]'>
                {!user ? (
                    <div className='mx-auto max-w-2xl rounded-3xl border border-white/10 bg-white/[0.05] p-8 text-center'>
                        <UserRound className='mx-auto size-12 text-sky-300' />
                        <h1 className='mt-4 text-2xl font-bold text-white'>Profile not available</h1>
                        <p className='mt-2 text-slate-400'>Please login to view your profile details.</p>
                    </div>
                ) : user.role === "recruiter" ? (
                    <RecruiterProfile user={user} onEdit={() => setOpen(true)} />
                ) : (
                    <StudentProfile user={user} onEdit={() => setOpen(true)} />
                )}
            </motion.main>

            <UpdateProfileDialog open={open} setOpen={setOpen} />
            <Footer />
        </div>
    )
}

export default Profile;
