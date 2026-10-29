"use client"

import  Link from "next/link"
import { useState } from "react"

const links = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/projects", label: "Projects" },
    { href: "/contact", label: "Contact" },
]

export default function SiteHeader() {
    const [isMenuOpen, setIsMenuOpen] = useState(false)

    return (
        <header className="border-b border-line bg-cream">
            <div classsName="mx-auto flex max-w-3xl items-center justify-between px-4 py-3">
                
    )