'use client'

import { useState } from 'react'

type Operation = 'add' | 'subtract' | 'multiply' | 'divide'

interface HistoryItem {
  expression: string
  result: number
}

export default function Calculator() {
  const [display, setDisplay] = useState('0')
  const [firstNumber, setFirstNumber] = useState<string | null>(null)
  const [operation, setOperation] = useState<Operation | null>(null)
  const [waitingForSecondNumber, setWaitingForSecondNumber] = useState(false)
  const [expression, setExpression] = useState('')
  const [error, setError] = useState('')
  const [history, setHistory] = useState<HistoryItem[]>([])

  const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'

  const handleNumber = (num: string) => {
    setError('')
    if (waitingForSecondNumber) {
      setDisplay(num)
      setWaitingForSecondNumber(false)
    } else {
      setDisplay(display === '0' ? num : display + num)
    }
  }

  const handleDecimal = () => {
    setError('')
    if (waitingForSecondNumber) {
      setDisplay('0.')
      setWaitingForSecondNumber(false)
    } else if (!display.includes('.')) {
      setDisplay(display + '.')
    }
  }

  const handleOperator = (op: Operation) => {
    setError('')
    setFirstNumber(display)
    setOperation(op)
    setWaitingForSecondNumber(true)
    
    const opSymbol = op === 'add' ? '+' : op === 'subtract' ? '-' : op === 'multiply' ? '×' : '÷'
    setExpression(`${display} ${opSymbol}`)
  }

  const handleEquals = async () => {
    if (firstNumber === null || operation === null) return

    setError('')
    
    try {
      const response = await fetch(`${API_URL}/calculate`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          num1: parseFloat(firstNumber),
          num2: parseFloat(display),
          operation: operation,
        }),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.detail || 'Calculation failed')
      }

      const data = await response.json()
      setDisplay(String(data.result))
      setExpression(data.expression)
      setHistory([{ expression: data.expression, result: data.result }, ...history.slice(0, 9)])
      setFirstNumber(null)
      setOperation(null)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred')
    }
  }

  const handleClear = () => {
    setDisplay('0')
    setFirstNumber(null)
    setOperation(null)
    setWaitingForSecondNumber(false)
    setExpression('')
    setError('')
  }

  const handlePlusMinus = () => {
    setDisplay(String(parseFloat(display) * -1))
  }

  const handlePercent = () => {
    setDisplay(String(parseFloat(display) / 100))
  }

  return (
    <div className="calculator">
      <div className="display">
        <div className="expression">{expression}</div>
        <div className="result">{display}</div>
        {error && <div className="error">{error}</div>}
      </div>
      
      <div className="buttons">
        <button className="btn btn-function" onClick={handleClear}>AC</button>
        <button className="btn btn-function" onClick={handlePlusMinus}>±</button>
        <button className="btn btn-function" onClick={handlePercent}>%</button>
        <button 
          className={`btn btn-operator ${operation === 'divide' ? 'active' : ''}`} 
          onClick={() => handleOperator('divide')}
        >
          ÷
        </button>
        
        <button className="btn btn-number" onClick={() => handleNumber('7')}>7</button>
        <button className="btn btn-number" onClick={() => handleNumber('8')}>8</button>
        <button className="btn btn-number" onClick={() => handleNumber('9')}>9</button>
        <button 
          className={`btn btn-operator ${operation === 'multiply' ? 'active' : ''}`} 
          onClick={() => handleOperator('multiply')}
        >
          ×
        </button>
        
        <button className="btn btn-number" onClick={() => handleNumber('4')}>4</button>
        <button className="btn btn-number" onClick={() => handleNumber('5')}>5</button>
        <button className="btn btn-number" onClick={() => handleNumber('6')}>6</button>
        <button 
          className={`btn btn-operator ${operation === 'subtract' ? 'active' : ''}`} 
          onClick={() => handleOperator('subtract')}
        >
          −
        </button>
        
        <button className="btn btn-number" onClick={() => handleNumber('1')}>1</button>
        <button className="btn btn-number" onClick={() => handleNumber('2')}>2</button>
        <button className="btn btn-number" onClick={() => handleNumber('3')}>3</button>
        <button 
          className={`btn btn-operator ${operation === 'add' ? 'active' : ''}`} 
          onClick={() => handleOperator('add')}
        >
          +
        </button>
        
        <button className="btn btn-number btn-zero" onClick={() => handleNumber('0')}>0</button>
        <button className="btn btn-number" onClick={handleDecimal}>.</button>
        <button className="btn btn-equals" onClick={handleEquals}>=</button>
      </div>

      {history.length > 0 && (
        <div className="history">
          <div className="history-title">History</div>
          {history.map((item, index) => (
            <div key={index} className="history-item">{item.expression}</div>
          ))}
        </div>
      )}
    </div>
  )
}
