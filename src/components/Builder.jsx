import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion"
import { Steps } from "@/data/data.jsx"
import ChevronDown from "@/assets/icons/chevdown.svg"
import ChevronUp from "@/assets/icons/chevup.svg"
import ProductGrid from "./ProductGrid"
import { Button } from './ui/button'
import { useState } from "react"
import { BuilderContext } from '@/Context/BuilderContext';
import { useContext } from 'react'


export default function Builder() {
    const { builder } = useContext(BuilderContext);

    const [active, setActive] = useState((Steps[0].id))
    const handleNext = (currentId) => {
        const currentIndex = Steps.findIndex(
            (step) => step.id === currentId
        );

        if (currentIndex < Steps.length - 1) {
            setActive(String(Steps[currentIndex + 1].id));
        }
    };
    return (
        <div>
            <Accordion value={String(active)} type="single" onValueChange={setActive} className="flex-1 w-full md:max-w-[1213px] lg:max-w-[768px]">
                {Steps?.map((step) => (
                    <AccordionItem key={step.id}
                        value={step.id} className={`overflow-hidden border-b-1 ${step.id == active && "bg-card border-0 rounded-xl"}`}>
                        <AccordionTrigger className="hover:no-underline " >

                            <div className=" w-full flex-col">

                                <div className="stepsheader py-[6px] px-[15px]">
                                    STEP {step.id} OF {Steps.length}
                                </div>

                                <div className="flex items-center justify-between border-t py-[20px] px-[15px]">

                                    <div className="flex items-center gap-2">
                                        {step.img}
                                        <h2 className="steptitle">
                                            {step.title}
                                        </h2>
                                    </div>
                                    <div className="flex gap-2 text-primary">
                                        {builder?.[step?.section] && Object.keys(builder?.[step?.section]).length > 0 && <span className="font-semibold">{Object.keys(builder?.[step?.section]).length} selected</span>}
                                        <img src={ChevronDown} className="pointer-events-none shrink-0 group-aria-expanded/accordion-trigger:hidden" />
                                        <img src={ChevronUp} className="pointer-events-none hidden shrink-0 group-aria-expanded/accordion-trigger:inline" />

                                    </div>
                                </div>
                            </div>

                        </AccordionTrigger>
                        <AccordionContent className="px-[15px] pb-[20px] flex flex-col items-center justify-center gap-4 ">
                            <ProductGrid
                                products={step.data} />
                            {
                                step.id != Steps.length &&
                                < Button variant='outline' onClick={() => handleNext(step.id)} className="bg-transparent hover:bg-primary border-primary text-primary hover:text-primary-foreground text-[18px] rounded-sm px-5 py-4">
                                    Next {step.title}
                                </Button>

                            }
                        </AccordionContent>
                    </AccordionItem>
                ))}
            </Accordion>
        </div >
    )
}

