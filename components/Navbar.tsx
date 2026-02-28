'use client';
import { cn } from '@/lib/utils';
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { SignedIn, SignedOut, SignInButton, UserButton, useUser } from "@clerk/nextjs";
import React from 'react'

const navItems = [
    { label: "Library", href: "/" },
    { label: "Add New", href: "/books/new" },
    { label: "Pricing", href: "/subscriptions" }
]

const Navbar = () => {
    const { user } = useUser();
    const pathName = usePathname();
    return (
        <header className="w-full fixed z-50 bg-(--bg-primary)">
            <div className='wrapper navbar-height py-4 flex justify-between items-center'>
                <Link href='/' className='flex gap-0.5 items-center'>
                    <Image src="/assets/logo.png" alt="logo" width={42} height={42} />
                    <span className='logo-text'>Bookified</span>

                </Link>

                <nav className='w-fit flex gap-7.5 items-center'>
                    {navItems.map(({ label, href }) => {
                        const isActive = pathName === href || (href !== '/' && pathName.startsWith(href));
                        return (
                            <Link href={href} key={label} className={cn('nav-link-base', isActive ? 'nav-link-active' : 'text-black hover:opacity-70')}>
                                {label}
                            </Link>
                        )
                    })}

                    <div className="flex gap-7.5 items-center cursor-pointer">
                        <SignedOut>
                            <SignInButton mode="modal" />
                        </SignedOut>
                        <SignedIn>
                            <div className="nav-user-link">
                                <UserButton />
                                {user?.firstName && (
                                    <Link href="/subscriptions" className="nav-user-name py-4 px-2 opacity-70 text-xs">
                                        {user.firstName}
                                    </Link>
                                )}
                            </div>
                        </SignedIn>
                    </div>
                </nav>
            </div>
        </header>
    )
}

export default Navbar