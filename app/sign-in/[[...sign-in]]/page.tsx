import { SignIn } from '@clerk/nextjs'
import BgGradient from '@/components/common/bg-gradient'

export default function Page() {
    return(
        <section className='absolute top-1/2 right-1/2 transform -translate-y-1/2 translate-x-1/2' id="sign-in">
            <BgGradient className='bg-linear-to-r from-rose-500 via-rose-800 to-orange-600'/>
            <SignIn signUpUrl='/sign-up'/>
        </section>
    )
   
}