import { cn } from "@/lib/utils";
import { ArrowRight, CheckIcon } from "lucide-react";
import Link from "next/link";

type PricingType = {
    id: string;
    name: string;
    description: string;
    price: number;
    items: string[];
    paymentLink: string;
    priceId: string;
}
const plans = [
    {
        id:'basic',
        name:'Basic',
        price:9,
        description: 'Perfect for occasional use',
        items:[
            '5 PDF summaries per month',
            'Standard processing speed',
            'Email Support'
        ],
        paymentLink: '',
        priceId: ''
    },
    {
        id: 'pro',
        name: 'Pro',
        price: 19,
        description: 'For professionals and teams',
        items:[
            'Unlimited PDF summaries',
            'Priority processing',
            '24/7 priority support',
            'Markdown Export'
        ],
        paymentLink: '',
        priceId: ''
    }
]
const PricingCard = ({id, name, description, price, items, paymentLink, priceId}:PricingType) => {
    return (
    <div className="relative w-full max-w-lg hover:scale-105 hover:transition-all duration-300">
        <div className={cn(
            'relative flex flex-col justify-between h-full gap-4 lg:gap-8 z-10 p-8 border border-gray-500/20 rounded-2xl', id == 'pro' && 'border-rose-500 gap-5 border-2')}>
            <div>
                <p className="font-bold text-lg lg:text-xl capitalize">{name}</p>
                <p className="mt-2 text-base-content/80">{description}</p>
            </div>
            <div className="flex gap-2">
                <p className="text-5xl tracking-tight font-extrabold">{price}</p>
                <div className="flex flex-col justify-end mb-[2px]">
                    <p className="text-xs font-semibold uppercase">USD</p>
                    <p className="text-xs">/month</p>
                </div>
            </div>
            <div className="space-y-2.5 leading-relaxed text-base">
                {items.map((item,idx)=>{
                    return (<li className="flex items-center gap-2" 
                        key={idx}>
                            <CheckIcon size={18}/>
                            {item}</li>)
                })}
            </div>
            <div className="space-y-2 flex w-full">
                <Link className={cn("flex gap-2 justify-center items-center w-full rounded-full bg-linear-to-r from-rose-800 to-rose-500 hover:from-rose-500 hover:to-rose-800 text-white border-2 py-2",id === 'pro' ? 'border-rose-900' : 'border-rose-100 from-rose-400 to-rose-500')} href={paymentLink}>
                Buy Now <ArrowRight size={18} className="mt-1"/></Link>
            </div>
        </div>
    </div>
    )
}
export default function PricingSection (){
    return(
        <section className="relative overflow-hidden bg-gray-50" id="pricing">
            <div className="py-12 lg:py-24 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 lg:pt-12">
                <div className="flex items-center justify-center w-full pb-12">
                    <h2 className="font-bold uppercase text-xl mb-8 text-rose-500">Pricing</h2>
                </div>
                <div className="flex flex-col justify-center items-center mx-auto lg:flex-row md:items-stretch gap-8">
                    {plans.map((plan,index)=>{
                        return <PricingCard key={index} {...plan}/>
                    })}

                </div>
            </div>
        </section>
    )
}