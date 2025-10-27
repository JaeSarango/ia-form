// import React from 'react'

import HeaderFormCustom from '@/app/components/HeaderFormCustom'
import StepsCustom from '@/app/components/UI/StepsCustom'

export default function MedicMovil() {
  const steps = [
    {
      title: 'First',
      content: 'First-content',
    },
    {
      title: 'Second',
      content: 'Second-content',
    },
    {
      title: 'Last',
      content: 'Last-content',
    },
  ]
  return (
    <div className=" max-w-4xl">
      <HeaderFormCustom
        title="Medimóvil - Asistencia Atlántida"
        description="Solicitud de asistencia médica y traslado en ambulancia."
      />
      <StepsCustom stepsItems={steps} />
    </div>
  )
}
