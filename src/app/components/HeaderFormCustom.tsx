interface HeaderFormProps {
  title: string
  description: string
}

export default function HeaderFormCustom({
  title,
  description,
}: HeaderFormProps) {
  return (
    <div className="flex justify-evenly items-center p-5">
      <img src="/atlantida-seguros-logo.png" alt="" />
      <div>
        <h3 className=" font-bold ">{title} </h3>
        <p className=" text-gray-500">{description}</p>
      </div>
    </div>
  )
}
