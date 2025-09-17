import ShopTimeSettings from '../Timing/ShopTimeSettings'

const ShopSchedule = () => {
  return (
       <div className="px-10 max-md:px-2 bg-[#F9FAFB] min-h-screen">
      <h2 className="text-xl font-semibold py-4 px-3"> Settings</h2>
      <ShopTimeSettings />
    </div>
  )
}

export default ShopSchedule