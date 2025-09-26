import { useState } from "react";
import { Check, MoveRight, Star } from "lucide-react";

const Subscription = () => {
  const [yearly, setYearly] = useState(true);
  return (
    <div className="flex flex-col gap-3 w-full justify-center items-center px-6 max-md:px-3 mb-20">
      <div className="flex gap-1 flex-col w-full pt-7">
        <h1 className="text-3xl font-semibold max-md:text-2xl">Select a plan</h1>
      <span className="text-[#7F7F7F]">Choose a monthly subscription plan for more shop features</span>
      </div>

      <div className="flex  bg-[#E7E7E8] p-1 rounded-xl text-[#181818] w-fit items-center cursor-pointer">
        <span
          onClick={() => setYearly(false)}
          className={`w-20 text-center ${
            yearly ? "" : "bg-white px-2 py-1 rounded-lg"
          }`}
        >
          Monthly
        </span>
        <span
          onClick={() => setYearly(true)}
          className={`w-20 text-center ${
            yearly ? "bg-white px-2 py-1 rounded-md" : ""
          }`}
        >
          Yearly
        </span>
      </div>

      <div className="flex flex-col relative w-full select-none">
        <div className="bg-[#E7E7E8] z-10 absolute px-2 py-1 rounded-xl text-[#181818] w-fit cursor-pointer h-20 ">
          Current
        </div>

        <div className=" mt-8 rounded-xl z-20 border-2 border-[#E7E7E8] bg-white p-6 w-full max-md:p-5 max-sm:p-4">
          <div className="flex justify-between items-center mb-4">
            <div>
              <h3 className="font-bold text-lg">Starter</h3>
              <p className="text-gray-500 text-sm">
                Perfect for getting started
              </p>
            </div>
            <span className="bg-[#E6E6E4] px-3 py-2 rounded-md text-[#2563EB] font-semibold text-sm">
              &#x20B9;0
            </span>
          </div>
          <ul className="text-sm space-y-2">
            <li className="flex items-center gap-2">
              <Check className="w-5" /> Up to 25 products
            </li>
            <li className="flex items-center gap-2">
              <Check className="w-5" /> Basic analytics
            </li>
            <li className="flex items-center gap-2">
              <Check className="w-5" /> Standard support
            </li>
          </ul>
        </div>
      </div>

      <div className="flex flex-col relative w-full select-none">
        <div className="border-[#2563EB] border-2 z-10 absolute px-2 py-1 rounded-xl text-[#181818] w-fit cursor-pointer h-20 ">
          <div className="flex gap-2 text-sm items-center">
            <Star className="w-4 text-[#2563EB]" fill="#2563EB" /> Reccomended
          </div>
        </div>

        <div className="mt-8 rounded-xl z-20 border-2 border-[#2563EB] bg-[#2563EB]  text-white p-6 w-full max-md:p-5 max-sm:p-4">
          <div className="flex justify-between items-center mb-4">
            <div>
              <h3 className="font-bold text-lg">Premium</h3>
              <p className="text-[#92B1F5] text-sm">
                Everything you need to know
              </p>
            </div>
            <span className="bg-[#E6E6E4] px-3 py-2 rounded-md text-[#2563EB] font-semibold">
              &#x20B9;299/mo
            </span>
          </div>
          <ul className="text-sm space-y-2 mb-4">
            <li className="flex items-center gap-2">
              <Check className="w-5" />
              Unlimited products
            </li>
            <li className="flex items-center gap-2">
              <Check className="w-5" />
              Advanced analytics
            </li>
            <li className="flex items-center gap-2">
              <Check className="w-5" /> Priority support
            </li>
            <li className="flex items-center gap-2">
              <Check className="w-5" />
              Marketing tools
            </li>
            <li className="flex items-center gap-2">
              <Check className="w-5" /> Custom branding
            </li>
          </ul>
          <div className="flex items-center gap-2 active:scale-95 cursor-pointer font-semibold text-[#2563EB] bg-white px-3 py-4 rounded-lg justify-center">
            <span>Upgrade to Premium</span>
            <MoveRight />
          </div>
        </div>
      </div>

      <div className="flex flex-col relative w-full select-none">
        <div className="bg-[#E7E7E8] z-10 absolute px-2 py-1 rounded-xl text-[#181818] w-fit cursor-pointer h-20 ">
          Current
        </div>

        <div className=" mt-8 rounded-xl z-20 border-2 border-[#E7E7E8] bg-white p-6 w-full max-md:p-5 max-sm:p-4">
          <div className="flex justify-between items-center mb-4">
            <div>
              <h3 className="font-bold text-lg">Enterprise Plan</h3>
              <p className="text-gray-500 text-sm">
                For large scale operations
              </p>
            </div>
            <span className="bg-[#E6E6E4] px-3 py-2 rounded-md text-[#2563EB] font-semibold text-sm">
              &#x20B9;999/mo
            </span>
          </div>
          <ul className="text-sm space-y-2 mb-4">
            <li className="flex items-center gap-2">
              <Check className="w-5" /> Everything in Premium
            </li>
            <li className="flex items-center gap-2">
              <Check className="w-5" /> Multi-location support
            </li>
            <li className="flex items-center gap-2">
              <Check className="w-5" /> API access
            </li>
            <li className="flex items-center gap-2">
              <Check className="w-5" /> Dedicated support Custom integrations
            </li>
          </ul>

          <div className="flex items-center gap-2 active:scale-95 cursor-pointer font-semibold bg-[#2563EB] text-white px-3 py-4 rounded-lg justify-center">
            <span>Upgrade to Enterprise</span>
            <MoveRight />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Subscription;
