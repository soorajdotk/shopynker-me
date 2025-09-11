import { ChevronLeft } from 'lucide-react'
import QRScanner from '../../../public/QR Scan.png'
import { useNavigate } from 'react-router-dom'

function ScannerPage() {
  const Navigate = useNavigate()
  return (
    <section className="px-3 pt-5 overflow-hidden flex flex-col gap-5 w-full pb-20">
      <div className="flex items-center py-5 justify-center w-full">
        <ChevronLeft onClick={ ()=> Navigate('/') } className="absolute left-5 p-2 size-8 rounded-full bg-[#F9F9F9]" />
        <h2 className="text-xl font-semibold">Scan</h2>
      </div>

      <div>
        <img src={QRScanner} alt="QR Scanner" />
      </div>
      
    </section>
  )
}

export default ScannerPage