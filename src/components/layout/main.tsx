import React from "react"

interface MainProps {
  children?: React.ReactNode
}

const Main = ({ children }: MainProps) => {
  return (
    <div className="w-full flex flex-col justify-center items-center">
      <h1 className="text-white text-5xl font-bold">Main Component</h1>
      {children}
    </div>
  )
}

export default Main
