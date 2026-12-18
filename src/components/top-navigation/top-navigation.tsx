import { useEffect, useState } from 'react';
import { NavLink } from 'react-router';
import { cn } from '@/lib/utils.ts';
import Logo from '@/components/logo/logo.tsx';
import { Menu, X } from 'lucide-react';

import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from '@/components/ui/navigation-menu';
import { ModeToggle } from '@/components/mode-toggle/mode-toggle.tsx';

const navLinks = [
  { title: 'Work', path: '/work' },
  { title: 'About', path: '/about' },
];

// Past this scroll offset the header condenses and gains a background.
const SCROLL_THRESHOLD = 16;

function useScrolled() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > SCROLL_THRESHOLD);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return scrolled;
}

const SHELL =
  'border-b transition-[padding,background-color,border-color] duration-300 ease-in-out motion-reduce:transition-none';
const SHELL_SOLID = 'bg-background/80 backdrop-blur-md border-border';
const SHELL_CLEAR = 'bg-transparent border-transparent';

const MobileNav = ({ scrolled }: { scrolled: boolean }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header
      className={cn('md:hidden px-4', SHELL, scrolled ? 'py-3' : 'py-6', scrolled || isOpen ? SHELL_SOLID : SHELL_CLEAR)}
    >
      <div className="flex items-center justify-between">
        <NavLink to="/" aria-label="Home">
          <Logo className="text-foreground" width={32} height={32} />
        </NavLink>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="p-2 hover:bg-muted rounded-md transition-colors"
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {isOpen && (
        <nav className="mt-6 flex flex-col gap-4">
          {navLinks.map(link => (
            <NavLink
              key={link.title}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className={({ isActive }) =>
                cn(
                  'px-4 py-3 rounded-md transition-colors',
                  isActive
                    ? 'font-normal text-foreground dark:text-white bg-muted'
                    : 'font-light text-muted-foreground dark:text-gray-400 hover:text-foreground hover:bg-muted/50'
                )
              }
            >
              {link.title}
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  );
};

const DesktopNav = ({ scrolled }: { scrolled: boolean }) => {
  return (
    <header
      className={cn(
        'hidden md:flex flex-row px-12 md:px-10 lg:px-12 w-full',
        SHELL,
        scrolled ? 'py-4' : 'pt-12 pb-8',
        scrolled ? SHELL_SOLID : SHELL_CLEAR
      )}
    >
      <NavigationMenu className="w-full max-w-full">
        <NavLink to="/" aria-label="Home">
          <Logo className="text-foreground" />
        </NavLink>
        <div className="ml-auto">
          <NavigationMenuList className="flex gap-8">
            {navLinks.map(link => (
              <NavigationMenuItem key={link.title}>
                <NavLink to={link.path}>
                  {({ isActive }) => (
                    <NavigationMenuLink
                      className={cn(
                        'font-light text-muted-foreground dark:text-gray-400 hover:text-foreground relative after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:w-0 after:bg-foreground after:transition-all after:duration-300 hover:after:w-full',
                        isActive && 'font-normal text-foreground dark:text-white'
                      )}
                    >
                      {link.title}
                    </NavigationMenuLink>
                  )}
                </NavLink>
              </NavigationMenuItem>
            ))}
            <ModeToggle />
          </NavigationMenuList>
        </div>
      </NavigationMenu>
    </header>
  );
};

/**
 * Fixed header that condenses on scroll. The spacer reserves the header's full
 * (unscrolled) height in the page flow, so shrinking it never shifts the content.
 */
const TopNavigation = () => {
  const scrolled = useScrolled();
  return (
    <>
      <div aria-hidden className="h-[88px] md:h-[120px]" />
      <div className="fixed top-0 inset-x-0 z-40">
        <MobileNav scrolled={scrolled} />
        <DesktopNav scrolled={scrolled} />
      </div>
    </>
  );
};

export default TopNavigation;
