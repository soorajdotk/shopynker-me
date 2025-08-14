import { Skeleton } from '../ui/skeleton'

const TimingSettingSkeleton = () => {
  return (
    <div className='flex flex-col gap-2'>
        <Skeleton className="w-full h-10 rounded-lg bg-[#cbcaca]" />
        <Skeleton className="w-full h-10 rounded-lg bg-[#cbcaca]" />
        <Skeleton className="w-full h-10 rounded-lg bg-[#cbcaca]" />
        <Skeleton className="w-full h-10 rounded-lg bg-[#cbcaca]" />
        <Skeleton className="w-full h-10 rounded-lg bg-[#cbcaca]" />
    </div>
  )
}

export default TimingSettingSkeleton