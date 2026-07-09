import { useContext } from 'react'
import { ReviewSection } from "@/data/data.jsx"
import { BuilderContext } from '@/Context/BuilderContext';
import { Minus, Plus } from "lucide-react";
import { Button } from './ui/button';
import { toast } from "sonner"

export default function Review() {
    const { builder, updateQuantity, calculateTotalPrice, saveBuilder } = useContext(BuilderContext);
    const { total, saved, monthlyFee } = calculateTotalPrice();
    return (
        <div className="w-full lg:w-[399px] flex-shrink-0 rounded-[10px] bg-card px-5 py-4">
            <div className="stepsheader">
                {ReviewSection.header}
            </div>
            <div className=" w-full flex flex-col pt-[5px] gap-[10px] pb-[15px]  border-b border-border">
                <div className='flex flex-col gap-[5px]'>
                    <span className="steptitle ">
                        {ReviewSection.title}
                    </span>
                    <p className='cardplain text-[14px] font-[500]'>{ReviewSection.description}</p>
                </div>
            </div>
            <div>
                {Object.entries(builder).map(([sectionName, section]) => {
                    if (!section || Object.keys(section).length === 0) return null;

                    const selectedItems = Object.values(section).flatMap((item) => {
                        return Object.entries(item.quantities)
                            .filter(([, quantity]) => quantity > 0)
                            .map(([variant, quantity]) => ({
                                product: item.product,
                                variant,
                                quantity,
                            }));
                    });
                    if (selectedItems.length === 0) return null;
                    return (
                        <div key={sectionName} className="flex flex-col border-b border-border py-[15px] gap-[10px]">
                            <h3 className='text-[12px] text-[#072635] uppercase tracking-[1.6px] text-[#A8B2BD] font-[500] '>{sectionName}</h3>
                            {selectedItems.map((item, index) => (
                                <div
                                    key={`${index}`}
                                    className="flex items-center justify-between">

                                    <div className='flex flex-2 gap-3 items-center'>
                                        <img src={item.product?.section === "plans" ?
                                            item.product.icon :
                                            item.product.image}
                                            className={`  rounded-sm shrink-0 ${item.product?.section === "plans" ? "w-[25px]" : "w-[40px] bg-white"}`} alt="" />
                                        <div className='flex flex-col'>
                                            <span className={`${item.product?.section === "plans" ? "text-primary font-[700] text-[16px]" : "px-1 font-[600] text-[14px]"}`}>
                                                {item.product?.section === "plans" ?
                                                    <>
                                                        <span className='text-black'>Cam </span>
                                                        <span>{item.product.name}</span>
                                                    </>
                                                    : item.product.name} {item.variant !== "default" && "×" + item.variant} </span>
                                        </div>
                                    </div>
                                    <div className='flex flex-1 gap-5 justify-end'>
                                        {
                                            item.product?.noStepper != true &&
                                            <div className="flex items-center gap-3">
                                                <Button
                                                    size="icon"
                                                    variant="secondary"
                                                    className="h-[25px] w-[25px] rounded-sm bg-white"
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        updateQuantity(item.product.section, item.product.id, -1, item.variant)
                                                    }}
                                                >
                                                    <Minus size={15} />
                                                </Button>

                                                <p>{item.quantity}</p>
                                                <Button
                                                    size="icon"
                                                    variant="secondary"
                                                    className="h-[25px] w-[25px] rounded-sm bg-white"
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        updateQuantity(item.product.section, item.product.id, 1, item.variant)
                                                    }}
                                                >
                                                    <Plus size={15} />
                                                </Button>
                                            </div>
                                        }
                                        <div className='flex flex-col '>
                                            <p className='text-[#6F7882] font-[500] text-[14px] line-through'>{item.product.oldPrice && "$" + item.product.oldPrice}</p>
                                            <p className='text-primary font-[600] text-[14px]'>${item.product.price}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    );
                })}
                <div className="py-5 flex items-center justify-between">
                    {total > 50 &&
                        <>
                            <div className='flex flex-2 gap-3 items-center'>
                                <img src={ReviewSection.shippingimg}
                                    className={` bg-white rounded-sm shrink-0 object-cover w-[40px]`} alt="" />
                                <div className='flex flex-col'>
                                    <span className="px-2 font-[600] text-[14px]">{ReviewSection.shipping} </span>
                                </div>
                            </div>
                            <div className='flex flex-col '>
                                <p className='text-[#6F7882] font-[500] text-[14px] line-through'>{ReviewSection.oldPrice}</p>
                                <p className='text-primary font-[600] text-[14px]'>{ReviewSection.price}</p>
                            </div>
                        </>
                    }
                </div>
                <div className=" flex items-center justify-between">
                    <div className='flex flex-2 gap-3 items-center'>
                        <img src={ReviewSection.badge}
                            className={` rounded-lg shrink-0 object-cover w-[78px]`} alt="" />
                    </div>
                    <div className='flex flex-col gap-2'>
                        <div className='flex justify-end'>
                            <span className="px-2 font-[400] bg-primary text-white rounded-[4px]  text-[12px]">as low as{" $" + monthlyFee + "/mo"} </span>

                        </div>
                        <div className='flex gap-3 justify-end items-center'>
                            <p className='text-[#6F7882] font-[500] text-[18px] line-through'>{(total + saved) > 0 && " $" + (total + saved).toFixed(2)}</p>
                            <p className='text-primary font-bold text-[24px]'>{total > 0 && "$" + total.toFixed(2)}</p>
                        </div>

                    </div>
                </div>
                <div className='py-5 flex flex-col flex-1'>
                    {saved > 0 &&
                        <span className='text-[12px] tracking-[0.6px] text-[#0AA288] font-semibold text-center'>Congrats! You’re saving ${saved.toFixed(2)} on your security bundle!</span>
                    }
                    <Button className="w-full h-[48px] rounded-[4px] text-[17px] font-[600]"
                        onClick={() => toast("Wil be updated soon ", { position: "top-center" })}>Checkout</Button>
                    <button className='mt-2 hover:cursor-pointer hover:underline '
                        onClick={() => {
                            saveBuilder()
                            toast("Your system has been saved", { position: "top-center" })
                        }
                        }>
                        <span className='text-[14px] text-[#484848] font-regular hover:text-primary underline  italic text-center'>Save my system for later</span>
                    </button>
                </div>
            </div>

        </div >
    )
}
