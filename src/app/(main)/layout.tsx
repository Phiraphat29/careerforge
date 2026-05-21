import NavBar from '@/components/NavBar';

export default function MainLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="min-h-screen flex flex-col bg-background">
            <NavBar />
            <main className="flex-1 container mx-auto pt-8 px-6">
                {children}
            </main>
        </div>
    );
}