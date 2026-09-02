'use client'

import Link from 'next/link'
import { Button } from '@heroui/react'
import { useRouter } from 'next/navigation'
import { ArrowRight } from 'lucide-react'

export default function NavBar() {
    const router = useRouter()
    return (
        <nav className='flex justify-between items-center py-4 px-16 border-b border-gray-200'>
            <div className='flex items-center gap-12'>
                <Link href='/' className='text-2xl font-bold bg-linear-to-r from-blue-700 via-blue-600 to-blue-500 bg-clip-text text-transparent transition-all duration-300 cursor-pointer'>CareerForge</Link>
                <Link href='/guide' className='text-zinc-600 hover:text-zinc-900 transition-all duration-300 cursor-pointer'>ทำงานอย่างไร?</Link>
            </div>
            <Button onClick={() => router.push('/sign-in')} className='bg-linear-to-r from-blue-700 via-blue-600 to-blue-500 hover:opacity-80 transition-all duration-300 cursor-pointer text-white rounded-lg'>เริ่มต้นใช้งาน <ArrowRight className="w-4 h-4" /> </Button>
        </nav>
    )
}
