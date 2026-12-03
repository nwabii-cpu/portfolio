"use client";

import { useState } from "react";

const MAX_MB = 4;

// Block very large screenshots before they are sent, big images can make the server crash 
export default function ImageInput({ className }: { className?: string }) {
  const [message, setMessage] = useState<string | null>(null);

  return (
    <>
      <input
        id="image"
        name="image"
        type="file"
        accept="image/*"
        className={className}
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file && file.size > MAX_MB * 1024 * 1024) {
            setMessage(
              `That image is ${(file.size / 1024 / 1024).toFixed(1)} MB. Please use one under ${MAX_MB} MB.`
            );
            e.target.value = "";
          } else {
            setMessage(null);
          }
        }}
      />
      {message && (
        <p role="alert" className="text-sm text-red-300">
          {message}
        </p>
      )}
    </>
  );
}
