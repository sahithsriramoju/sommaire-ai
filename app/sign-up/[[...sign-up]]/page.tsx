import BgGradient from '@/components/common/bg-gradient'
import { SignUp } from '@clerk/nextjs'

export default function Page() {
  return (
    <section className='absolute top-1/2 right-1/2 transform -translate-y-1/2 translate-x-1/2' id="sign-up">
        <BgGradient className='bg-linear-to-r from-rose-500 via-rose-800 to-orange-600'/>
        <SignUp/>
    </section>
  )
}