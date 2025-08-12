import { Biohazard, Menu } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Plus } from 'lucide-react';
import ImageSlider from './ImageSlider';
import { IoRestaurant } from 'react-icons/io5';
import { FaPlug } from 'react-icons/fa';
import { HiShoppingBag } from 'react-icons/hi2';
import { SiHomeassistantcommunitystore } from 'react-icons/si';
import { handleHorizontalScroll } from '@/utils/handleHorizonatalScroll';
import ProductList from '@/components/UserProducts/ProductList';
import GalaryImage from '../../../public/img.png'

function ShopPage() {
    const recentRef = useRef<HTMLDivElement | null>(null);

    const [tabItemSelected, setTabItemSelected] = useState<String>("Products");

    const [categories, setCategories] = useState<
      { name: string; icon: JSX.Element }[]
    >([
      { name: "Restaurant", icon: <IoRestaurant className="w-6 h-6" /> },
      { name: "Electronics", icon: <FaPlug className="w-6 h-6" /> },
      { name: "Supermarket", icon: <HiShoppingBag className="w-6 h-6" /> },
      {
        name: "Bakery",
        icon: <SiHomeassistantcommunitystore className="w-7 h-7" />,
      },
      {
        name: "Bakery",
        icon: <SiHomeassistantcommunitystore className="w-7 h-7" />,
      },
    ]);
  
    useEffect(() => {
    const scrollHandler = handleHorizontalScroll(recentRef);
    scrollHandler.attach();

    return () => {
        scrollHandler.detach();
    };
    }, []);

  const [isFollow, setFollow] = useState<boolean>(false);
  return (
    <div>
        <header className="flex flex-col gap-5 p-5 sticky top-0 bg-white z-10">
        <div className="flex justify-between">
            <div className='flex justify-center items-center gap-3'>
                <div className="flex justify-center items-center text-[var(--color-text-primary)] rounded-full w-13 h-13 bg-blue-800">
                    <Biohazard/>
                </div>
                <div className='font-semibold text-xl'>MIG Store</div>
            </div>

            <div className="flex items-center justify-center gap-5">
            <button onClick={()=>setFollow(!isFollow)} className="bg-[#3064E8] flex gap-2 text-white px-5 py-2 rounded-full h-fit text-sm"> <Plus className='size-5'/> {isFollow ? "Following" : "Follow"}</button>
            <Menu />
            </div>
        </div>
        
        </header>

        <div className='px-5 mt-5'>

            <ImageSlider rounded={true}/>

            <div ref={recentRef} className="flex overflow-x-scroll cursor-pointer mt-5" style={{ scrollbarWidth: "none" }}>
                {categories.map((item, index)=>(
                    <div key={index} className="flex flex-col px-3 py-5">
                    <div className="flex flex-col items-center gap-3 text-[#4B4B4B]">
                        <div className="bg-[#014075] rounded-full h-15 w-15 flex justify-center items-center text-white">
                            {item.icon}
                        </div>
                        {/* <span>{item.name}</span> */}
                    </div>
                    </div>
                ))}
            </div>

            <div className="flex overflow-x-scroll cursor-pointer justify-start font-medium text-[#00000080]" style={{ scrollbarWidth: "none" }}>
                <span className={`${ tabItemSelected === "Products"? "text-black": ""} p-3`} onClick={()=> setTabItemSelected("Products")}>
                Products 
                <div className={`${ tabItemSelected === "Products"? "h-1 bg-black rounded-2xl transition-all duration-400": ""}`} > </div>
                </span>

                <span className={`${ tabItemSelected === "Todays Special"? "text-black": ""} p-3`}  onClick={()=> setTabItemSelected("Todays Special")}>
                Todays&nbsp;Special
                <div className={`${ tabItemSelected === "Todays Special"? "h-1 bg-black rounded-2xl  transition-all duration-400": ""}`} > </div>
                </span>

                <span className={`${ tabItemSelected === "Reviews"? "text-black": ""} p-3`}  onClick={()=> setTabItemSelected("Reviews")}>
                Reviews
                <div className={`${ tabItemSelected === "Reviews"? "h-1 bg-black rounded-2xl  transition-all duration-400": ""}`} > </div>
                </span>

                <span className={`${ tabItemSelected === "Galley"? "text-black": ""} p-3`}  onClick={()=> setTabItemSelected("Galley")}>
                Galley
                <div className={`${ tabItemSelected === "Galley"? "h-1 bg-black rounded-2xl  transition-all duration-400": ""}`} > </div>
                </span>

                <span className={`${ tabItemSelected === "About"? "text-black": ""} p-3`}  onClick={()=> setTabItemSelected("About")}>
                About
                <div className={`${ tabItemSelected === "About"? "h-1 bg-black rounded-2xl  transition-all duration-400": ""}`} > </div>
                </span>

            </div>

            { tabItemSelected === "Products" && 
                <div className="flex flex-col gap-3 ">
                    <ProductList name="Product"/>
                </div>
            }

            { tabItemSelected === "Todays Special" && 
                <div className="flex flex-col gap-3">
                    <ProductList name="Product"/>
                </div>
            }

            { tabItemSelected === "Reviews" && 
                <div className="flex flex-col gap-3 px-3">
                    <span>Reviews</span>
                    <div className='bg-[#F4F4F5] p-5 flex gap-3'>
                        <div className='h-10 rounded-full w-10 bg-blue-600'/>
                        <div className='flex flex-col'>
                            <span className='font-semibold text-md'>Ankur kumar</span>
                            <span className='text-[12px]'>The product is good and durable</span>
                        </div>
                    </div>
                </div>
            }

            { tabItemSelected === "Galley" && 
                <div className="flex flex-col gap-3 px-3">
                    <div className='grid grid-cols-2 gap-3'>
                        <img src={GalaryImage} alt="GalaryImage" className='h-60 rounded-3xl w-full'/>                        
                        <div className='h-60 w-full bg-amber-300 rounded-3xl'></div>
                        <div className='h-60 w-full bg-amber-300 rounded-3xl'></div>
                        <div className='h-60 w-full bg-amber-300 rounded-3xl'></div>
                    </div>
                </div>
            }

            { tabItemSelected === "About" && 
                <div className="flex flex-col gap-3 px-3">
                    <span>Simple Keralan joint started in 1961, popular for dishes including biryani & milk sarbath. Read More...</span>
                </div>
            }

        </div>

    </div>
  )
}

export default ShopPage