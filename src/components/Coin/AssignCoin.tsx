import { Search } from 'lucide-react'

const AssignCoin = () => {
  return (
    <div className="flex flex-col gap-2 w-full px-2 pb-2">
        <div className="flex border-2 items-center border-[#000] rounded-md  px-2 gap-2">
            <Search className='w-5' />
            <input type="text" placeholder='Search or select users' className='text-sm w-full outline-none py-2' />
        </div>

    </div>
  )
}

export default AssignCoin