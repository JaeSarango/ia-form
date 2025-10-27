// import React from 'react'
interface SelectedCardProps {
  icon: React.ReactNode
  description: string
  selected: boolean
}
export default function SelectedCard({
  icon,
  description,
  selected,
}: SelectedCardProps) {
  return (
    <div
      className={` transform transition-all duration-500 ease-in-out flex justify-start bg-primary  h-40 pl-20 items-center gap-16 rounded-2xl shadow-2xl  ${selected ? 'border-white border-4 w-[850px]' : 'w-[750px]'} `}
    >
      <div>{icon}</div>
      <p className="text-white text-2xl font-bold max-w-[300px]">
        {description}
      </p>
    </div>
  )
}
