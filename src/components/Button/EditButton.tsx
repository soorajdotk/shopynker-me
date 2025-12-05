import { Edit } from 'lucide-react'

const EditButton = () => {
  return (
    <div className="flex gap-2 items-center w-full justify-center bg-gray-200 rounded-md py-1 hover:bg-gray-300 active:bg-gray-400  px-4 text-gray-700 cursor-pointer">
      <Edit className="w-4" />
      <span>Edit</span>
    </div>
  )
}

export default EditButton