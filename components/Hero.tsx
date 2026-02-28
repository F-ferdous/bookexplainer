import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

const Hero = () => {
    return (
        <section className="wrapper pt-[20px] pb-10 mb-10 md:mb-14">
            <div className="bg-(--bg-secondary) rounded-[32px] p-8 md:p-12 flex flex-col lg:flex-row items-center justify-between gap-10">
                {/* Left Part */}
                <div className="flex-1 space-y-6 max-w-md">
                    <h1 className="text-4xl md:text-5xl text-(--text-primary) font-bold">
                        Your Library
                    </h1>
                    <p className="text-lg text-(--text-secondary) leading-relaxed">
                        Convert your books into interactive AI conversations.
                        Listen, learn, and discuss your favorite reads.
                    </p>
                    <button className="flex items-center gap-2 bg-white px-6 py-4 rounded-xl shadow-(--shadow-soft) hover:shadow-(--shadow-soft-md) transition-all group">
                        <span className="text-2xl font-light text-(--text-primary) group-hover:scale-110 transition-transform">+</span>
                        <span className="font-semibold text-(--text-primary)">Add new book</span>
                    </button>
                </div>

                {/* Center Part - Illustration */}
                <div className="flex-1 flex justify-center items-center relative">
                    <Image
                        src="/assets/hero-illustration.png"
                        alt="Hero Illustration"
                        width={400}
                        height={400}
                        className="object-contain"
                        priority
                    />
                </div>

                {/* Right Part - Steps Card */}
                <div className="bg-white rounded-2xl p-6 shadow-(--shadow-soft) w-full max-w-[280px] space-y-6">
                    <div className="flex items-start gap-4">
                        <div className="w-8 h-8 rounded-full border border-(--border-medium) flex items-center justify-center text-sm font-medium shrink-0">
                            1
                        </div>
                        <div className="space-y-1">
                            <h3 className="font-bold text-(--text-primary)">Upload PDF</h3>
                            <p className="text-xs text-(--text-secondary)">Add your book file</p>
                        </div>
                    </div>

                    <div className="flex items-start gap-4">
                        <div className="w-8 h-8 rounded-full border border-(--border-medium) flex items-center justify-center text-sm font-medium shrink-0">
                            2
                        </div>
                        <div className="space-y-1">
                            <h3 className="font-bold text-(--text-primary)">AI Processing</h3>
                            <p className="text-xs text-(--text-secondary)">We analyze the content</p>
                        </div>
                    </div>

                    <div className="flex items-start gap-4">
                        <div className="w-8 h-8 rounded-full border border-(--border-medium) flex items-center justify-center text-sm font-medium shrink-0">
                            3
                        </div>
                        <div className="space-y-1">
                            <h3 className="font-bold text-(--text-primary)">Voice Chat</h3>
                            <p className="text-xs text-(--text-secondary)">Discuss with AI</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Hero
