import NavBar from '@/components/NavBar';

export default function MainLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="min-h-screen flex flex-col bg-background text-foreground light-theme-page">
            <NavBar />
            <main className="flex-1">
                {children}
            </main>
        </div>
    );
}