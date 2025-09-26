
type ProsType = {
    name: string;
    review: string;
}

function ReviewItemCard({ name, review }: ProsType) {
  return (
    <div className='bg-[#F4F4F5] p-3 flex gap-3 rounded-xl'>
        <div className='h-10 rounded-full w-10 bg-blue-600'/>
        <div className='flex flex-col'>
            <span className='font-semibold text-md'>{ name }</span>
            <span className='text-[12px]'>{ review }</span>
        </div>
    </div>
  )
}

export default ReviewItemCard