'use client'

export function CopyGuard({ children }: { children: React.ReactNode }) {
  return (
    <main
      className="flex-auto min-w-0 mt-6 flex flex-col px-2 md:px-0"
      onCopy={(event) => event.preventDefault()}
    >
      {children}
    </main>
  )
}
