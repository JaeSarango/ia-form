import React, { useState } from 'react'
import { Button, Steps, message, theme } from 'antd'

type ItemType = {
  title: string
  content: string
}

interface StepProps {
  stepsItems: Array<ItemType>
}

const StepsCustom = ({ stepsItems }: StepProps) => {
  const { token } = theme.useToken()
  const [current, setCurrent] = useState(0)

  const next = () => {
    setCurrent(current + 1)
  }

  const prev = () => {
    setCurrent(current - 1)
  }

  const items = stepsItems.map((item) => ({
    key: item.title,
    title: item.title,
  }))

  const contentStyle: React.CSSProperties = {
    lineHeight: '260px',
    textAlign: 'center',
    color: token.colorTextTertiary,
    backgroundColor: token.colorFillAlter,
    borderRadius: token.borderRadiusLG,
    border: `1px dashed ${token.colorBorder}`,
    marginTop: 16,
  }

  return (
    <>
      <Steps current={current} items={items} />
      <div style={contentStyle}>{stepsItems[current].content}</div>
      <div style={{ marginTop: 24 }}>
        {current < stepsItems.length - 1 && (
          <Button type="primary" onClick={() => next()}>
            Next
          </Button>
        )}
        {current === stepsItems.length - 1 && (
          <Button
            type="primary"
            onClick={() => message.success('Processing complete!')}
          >
            Done
          </Button>
        )}
        {current > 0 && (
          <Button style={{ margin: '0 8px' }} onClick={() => prev()}>
            Previous
          </Button>
        )}
      </div>
    </>
  )
}

export default StepsCustom
