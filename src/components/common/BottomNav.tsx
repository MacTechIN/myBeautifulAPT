import { Home, ClipboardList, ShoppingBag, User } from 'lucide-react';
import { useLocation, Link } from 'react-router-dom';
import { cn } from '../../lib/utils';

export const BottomNav = () => {
    const location = useLocation();

    const navItems = [
        { label: '홈', icon: Home, path: '/' },
        { label: '공지', icon: ClipboardList, path: '/management' },
        { label: '장터', icon: ShoppingBag, path: '/marketplace' },
        { label: '내정보', icon: User, path: '/profile' },
    ];

    return (
        <nav className="absolute bottom-0 w-full h-16 bg-white border-t flex justify-around items-center z-50 pb-2">
            {navItems.map(({ label, icon: Icon, path }) => {
                const isActive = location.pathname === path;
                return (
                    <Link
                        key={path}
                        to={path}
                        className={cn(
                            "flex flex-col items-center justify-center w-full h-full transition-colors",
                            isActive ? "text-primary-600" : "text-muted-foreground hover:text-primary-400"
                        )}
                    >
                        <Icon className="w-6 h-6 mb-1" strokeWidth={isActive ? 2.5 : 2} />
                        <span className="text-[10px] font-medium">{label}</span>
                    </Link>
                );
            })}
        </nav>
    );
};
