import type { ReactNode } from 'react';
import { Header } from './Header'; // Will create next
import { BottomNav } from './BottomNav'; // Will create next

interface LayoutProps {
    children: ReactNode;
    showBottomNav?: boolean;
}

export const Layout = ({ children, showBottomNav = true }: LayoutProps) => {
    return (
        <div className="min-h-screen bg-background text-foreground flex justify-center">
            {/* Mobile container - max width 480px for mobile-first simulation on desktop */}
            <div className="w-full max-w-[480px] bg-card min-h-screen shadow-2xl relative flex flex-col">
                <Header />

                <main className="flex-1 overflow-y-auto pb-20 pt-16 px-4">
                    {children}
                </main>

                {showBottomNav && <BottomNav />}
            </div>
        </div>
    );
};
