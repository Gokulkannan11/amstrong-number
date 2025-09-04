import React, { useState } from 'react';
import './ArmstrongChecker.css';

function isArmstrong(number) {
  const digits = number.toString().split('');
  const order = digits.length;
  const sum = digits.reduce(
    (acc, digit) => acc + Math.pow(parseInt(digit), order), 0
  );
  return sum === Number(number);
}

const ArmstrongChecker = () => {
  const [input, setInput] = useState('');
  const [result, setResult] = useState(null);

  const handleChange = (e) => setInput(e.target.value);

  const handleCheck = () => {
    if (input === '') {
      setResult('Please enter a number.');
      return;
    }
    if (!/^\d+$/.test(input)) {
      setResult('Invalid input: Enter a positive integer.');
      return;
    }
    setResult(
      isArmstrong(Number(input))
        ? `${input} is an Armstrong number.`
        : `${input} is not an Armstrong number.`
    );
  };

  return (
    <div className="armstrong-container">
      <h2>Armstrong Number Checker</h2>
      <input
        type="text"
        value={input}
        onChange={handleChange}
        placeholder="Enter a number"
      />
      <button onClick={handleCheck}>Check</button>
      {result && <p className="result">{result}</p>}
    </div>
  );
};

export default ArmstrongChecker;
