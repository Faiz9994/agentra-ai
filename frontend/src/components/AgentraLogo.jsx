import React from 'react'

export function AgentraLogo({ className = 'size-8' }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <rect width="64" height="64" rx="16" fill="#18181B" />
      <rect
        x="1.5"
        y="1.5"
        width="61"
        height="61"
        rx="14.5"
        stroke="#3F3F46"
        strokeWidth="2"
      />
      <path
        d="M32 15L47 47H39.8L36.6 39.8H27.4L24.2 47H17L32 15ZM29.8 34H34.2L32 28.6L29.8 34Z"
        fill="#FAFAFA"
      />
      <circle cx="32" cy="15" r="3" fill="#10B981" />
    </svg>
  )
}

export default AgentraLogo
