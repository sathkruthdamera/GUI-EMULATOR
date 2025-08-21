import React, { useState } from 'react';

const CalculatorButton: React.FC<{
  onClick: (value: string) => void;
  value: string;
  className?: string;
  label: string;
}> = ({ onClick, value, className = '', label }) => (
  <button
    onClick={() => onClick(value)}
    className={`flex items-center justify-center text-xl bg-slate-800/80 border border-[var(--glow-color-accent)]/20 text-[var(--glow-color)] hover:bg-[var(--glow-color)]/20 text-glow transition-colors duration-200 rounded-md ${className}`}
    aria-label={label}
  >
    {value}
  </button>
);

export const Calculator: React.FC = () => {
  const [displayValue, setDisplayValue] = useState('0');
  const [firstOperand, setFirstOperand] = useState<number | null>(null);
  const [operator, setOperator] = useState<string | null>(null);
  const [waitingForSecondOperand, setWaitingForSecondOperand] = useState(false);

  const handleDigit = (digit: string) => {
    if (waitingForSecondOperand) {
      setDisplayValue(digit);
      setWaitingForSecondOperand(false);
    } else {
      setDisplayValue(displayValue === '0' ? digit : displayValue + digit);
    }
  };

  const handleDecimal = () => {
    if (!displayValue.includes('.')) {
      setDisplayValue(displayValue + '.');
    }
  };

  const handleOperator = (nextOperator: string) => {
    const inputValue = parseFloat(displayValue);

    if (operator && !waitingForSecondOperand) {
        const result = performCalculation();
        setDisplayValue(String(result));
        setFirstOperand(result);
    } else {
        setFirstOperand(inputValue);
    }

    setWaitingForSecondOperand(true);
    setOperator(nextOperator);
  };
  
  const performCalculation = () => {
    const inputValue = parseFloat(displayValue);
    if (firstOperand === null || operator === null) return inputValue;
    
    const calculations: { [key: string]: (a: number, b: number) => number } = {
      '/': (a, b) => a / b,
      '*': (a, b) => a * b,
      '-': (a, b) => a - b,
      '+': (a, b) => a + b,
    };

    const result = calculations[operator](firstOperand, inputValue);
    return result;
  };

  const handleEquals = () => {
      if (operator && firstOperand !== null) {
          const result = performCalculation();
          setDisplayValue(String(result));
          setFirstOperand(null);
          setOperator(null);
          setWaitingForSecondOperand(false);
      }
  };

  const handleClear = () => {
    setDisplayValue('0');
    setFirstOperand(null);
    setOperator(null);
    setWaitingForSecondOperand(false);
  };

  const handleButtonClick = (value: string) => {
    if (/\d/.test(value)) {
        handleDigit(value);
    } else if (value === '.') {
        handleDecimal();
    } else if (value === 'C') {
        handleClear();
    } else if (value === '=') {
        handleEquals();
    } else {
        handleOperator(value);
    }
  };

  return (
    <div className="p-4 h-full w-full flex flex-col bg-slate-900/50 text-green-400">
      <div className="bg-black/50 border border-green-400/30 p-4 rounded-lg text-right text-4xl mb-4 text-glow break-all">
        {displayValue}
      </div>
      <div className="grid grid-cols-4 grid-rows-5 gap-2 flex-grow">
        <CalculatorButton onClick={handleButtonClick} value="C" label="Clear" className="col-span-2 bg-red-500/30 text-red-400 border-red-400/30" />
        <CalculatorButton onClick={handleButtonClick} value="/" label="Divide" />
        <CalculatorButton onClick={handleButtonClick} value="*" label="Multiply" />

        <CalculatorButton onClick={handleButtonClick} value="7" label="7" />
        <CalculatorButton onClick={handleButtonClick} value="8" label="8" />
        <CalculatorButton onClick={handleButtonClick} value="9" label="9" />
        <CalculatorButton onClick={handleButtonClick} value="-" label="Subtract" />

        <CalculatorButton onClick={handleButtonClick} value="4" label="4" />
        <CalculatorButton onClick={handleButtonClick} value="5" label="5" />
        <CalculatorButton onClick={handleButtonClick} value="6" label="6" />
        <CalculatorButton onClick={handleButtonClick} value="+" label="Add" />

        <CalculatorButton onClick={handleButtonClick} value="1" label="1" />
        <CalculatorButton onClick={handleButtonClick} value="2" label="2" />
        <CalculatorButton onClick={handleButtonClick} value="3" label="3" />
        <CalculatorButton onClick={handleButtonClick} value="=" label="Equals" className="row-span-2 bg-green-500/30 border-green-400/30" />
        
        <CalculatorButton onClick={handleButtonClick} value="0" label="0" className="col-span-2" />
        <CalculatorButton onClick={handleButtonClick} value="." label="Decimal" />
      </div>
    </div>
  );
};
