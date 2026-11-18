"use client"
export default function DeleteButton() {
    return (
        <button
        type="submit"
        className="text-sm text-brand-dark underline transition-colors hover:text-red-300"
        onClick={(e) => {
            if (!confirm("Are you sure you want to delete this project?")) {
                e.preventDefault()
            }
        }}
        >
        Delete
        </button>   
    )
}