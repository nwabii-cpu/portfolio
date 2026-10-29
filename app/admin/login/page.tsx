"use client" //this will component client 
import {useState } from "react"
import { useRouter } from "next/navigation" //this will help to navigate to another page after login
import { createClient } from "@/lib/supabase/server" //this will help to create supabase client

const field = ["w-full rounded-lg border border-line bg-white px-3 py-2 outline-none focus:border-brand focus:ring-2 focus:ring-brand/30"] // this is the style for the input fields in the login form

export default function LoginPage() {
    const router = useRouter()
    const [email, setEmail] = useState ("")
    const [password, setPassword] = useState ("")
    const [error, setError] = useState<string | null>(null) //this will help to show error message if login fails
    const [loading, setLoading] = useState(false) //show loading state when login is in progress

    async function handleSubmit( e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault()
        setLoading(true)
        setError(null)

        //create suppabase client
        const supabase = createClient()
        const { error } = (await supabase).auth.signInWithPassword({ email, password})

        if (error) {
            setError(error.message)
            setLoading(false)
            return 
        }
        router.push("/admin") //goes to admin page if login is sucessful
        router.refresh()
    }

    return (
        <div className = "bg-ink">
            <div className = 
    )