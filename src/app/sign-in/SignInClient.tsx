import { Card } from '@heroui/react'
import SignInButton from '@/components/SignInButton'

export default function SignInClient() {
    return (
        <div className='flex flex-col items-center justify-center h-screen'>
            <Card className='flex flex-col items-center justify-center border-2 border-gray-200 rounded-lg p-4'>
                <h1 className='text-2xl font-bold'>ยินดีต้อนรับสู่ CareerForge</h1>
                <p className='text-sm text-gray-500'>กรุณาลงชื่อเข้าใช้เพื่อเริ่มต้นการใช้งาน</p>
                <SignInButton />
            </Card>
        </div>
    )
}
