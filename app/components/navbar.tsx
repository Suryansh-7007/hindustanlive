import { Button } from '@/components/ui/button'
import {MenuIcon, Bell, Video , ImageIcon, User} from 'lucide-react'
import Image from 'next/image'
export const NavBar = () =>{
    return(
        <nav className="w-full  h-16 md:h-24 flex items-center justify-between border-b-2">
            <div className='flex items-center justify-center space-x-4'>
                <div className='w-4 h-4' >
                    <MenuIcon />
                </div>
                <div className='relative w-28 md:w-40 h-7 md:h-12 px-2'>
                   <Image 
                   src={'/lh-logo-desk.png'}
                   alt='logo'
                   fill
                   />
                </div>
            </div>
            <div className='hidden md:block'>
                <div className=' flex items-center space-x-3 text-rose-700'>
                    <div className='flex space-x-2 border-r-2 p-2'>
                        <ImageIcon className='w-6 h-6' />
                        <p>Image</p>
                    </div>
                    <div className='flex space-x-2 border-r-2 p-2'>
                        <Video className='w-6 h-6' />
                        <p>Video</p>
                    </div>
                    <div className='flex space-x-2  p-2'>
                        <User className='w-6 h-6' />
                        <p>Sign In</p>
                    </div>
                </div>
            </div>
            <div className='flex items-center space-x-4'>
                <Button variant={"destructive"} size={"sm"}>Select city</Button>
                <Bell />
            </div>
        </nav>
    )
}