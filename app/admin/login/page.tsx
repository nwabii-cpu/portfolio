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
            <div className = "mx-auto flex min-h-[70vh] max-w-3xl items-center justify-center px-4 py-10">
                <div className = "w-full max-w-sm space-y-4 rounded-2xl bg-cream p-6">
                    <span className = "block h-3 w-3 rounded-full bg-brand" aria-hidden="true" /> // this is circle and color top left
                    <div className = "space-y-1">
                        <h1 className = "font-display text-2xl" >Welcome back !</h1>
                        <p className = "text-sm text-muted">Owner access only.</p>
                    </div>
                    <form onSubmit = {handleSubmit} className= "space-y-4">
                        <div>
                            <label htmlFor = "email" className = "mb-1 block text-sm">Email</label>
                            <input
                                type = "email"
                                id = "email"
                                required
                                autoComplete = "email"
                                value = {email}
                                onChange = {(e) => setEmail(e.target.value)}
                                className = {field}
                            />
                        </div>
                        <div>
                            <label htmlFor = "password" className = "mb-1 block text-sm">Password</label>
                            <input
                                type = "password"
                                id = "password"
                                required
                                autoComplete = "password"
                                value = {password}
                                onChange = {(e) => setPassword(e.target.value)}
                                className = {field}
                            />
                        </div>
                        {error && (<p role="alert" className = "text-sm text-red-700">{error}</p>
                        )}
                        <button
                            type = "submit"
                            disabled = {loading}
                            className = "w-full rounded-lg bg-brand px-4 py-2.5 font-medium text-ink disabled:opacity-60"
                            >
                                {loading ? "Signing you in ..." : "Sign in"}
                            </button>
                    </form>
                </div>
            </div>  
        </div>
    )
}