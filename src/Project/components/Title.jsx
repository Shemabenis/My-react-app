import React from 'react'

export default function Title({ className,text }) {
  return (
      <h1 className={`title ${className || ""}`}>
         {text || "Title"}
      </h1>
  )
}
