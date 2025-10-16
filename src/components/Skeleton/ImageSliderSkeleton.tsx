import { Skeleton } from '../ui/skeleton'

function ImageSliderSkeleton() {
  return (
        <>
          <Skeleton className='w-full h-50 bg-[#cbcaca] rounded-2xl'/>
    
          {/* Dot Navigation */}
          <div className="flex justify-center mt-6 space-x-2">
            <Skeleton className="h-3 w-15 bg-[#cbcaca]"/>
          </div>
        </>
  )
}

export default ImageSliderSkeleton