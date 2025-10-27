import { useNavigate } from '@tanstack/react-router'
import { useState } from 'react'
import SelectedCard from './components/SelectedCard'
import CarIcon from '@/assets/svg/CarIcon'
import HomeIcon from '@/assets/svg/HomeIcon'
import MovilIcon from '@/assets/svg/MovilIcon'

export default function Home() {
  const [selectedItem, setSelectedItem] = useState<number | null>(1)
  const navigate = useNavigate()

  const handleSelected = (item: number) => {
    setSelectedItem(item)
    setTimeout(() => {
      switch (item) {
        case 1:
          navigate({ to: '/claim-home' })
          break
        case 2:
          navigate({ to: '/claim-assistence' })
          break
        case 3:
          navigate({ to: '/medic-movil' })
          break
        default:
          break
      }
    }, 500)
  }

  const selectedData = [
    {
      id: 1,
      name: 'Home',
      icon: <HomeIcon width={100} height={100} />,
      description: 'Hogar Atlántida - Reporte Siniestro de Hogar',
      image: 'hogar_claim.png',
    },
    {
      id: 2,
      name: 'Card',
      icon: <CarIcon width={100} height={100} />,
      description: 'Autoasistencia Atlántida 24/07',
      image: 'autoasistencia_claim.png',
    },
    {
      id: 3,
      name: 'Movil',
      icon: <MovilIcon width={100} height={100} />,
      description: 'Medimóvil Asistencia',
      image: 'medimovil_claim.png',
    },
  ]
  return (
    <div className="flex justify-center py-10 px-10 gap-10 h-[calc(100vh-40px)] ">
      <div className="">
        {' '}
        <img
          className="w-full h-full object-contain"
          src={
            selectedItem === 1
              ? selectedData[0].image
              : selectedItem === 2
                ? selectedData[1].image
                : selectedData[2].image
          }
          alt="logo"
        />
      </div>
      <div className="bg-[#606060] w-1/3 h-full flex flex-col items-center justify-center gap-20">
        {selectedData.map((data) => (
          <div
            onClick={() => handleSelected(data.id)}
            key={data.id}
            className={`w-full transform transition-all duration-500 ease-in-out cursor-pointer ${selectedItem === data.id ? '-translate-x-[315px]' : '-translate-x-[230px]'} `}
          >
            <SelectedCard
              icon={data.icon}
              description={data.description}
              selected={selectedItem === data.id}
            />
          </div>
        ))}
      </div>
    </div>
  )
}
