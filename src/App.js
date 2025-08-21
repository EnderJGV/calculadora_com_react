import Input from "./Components/Input";
import Button from "./Components/Button";

import { Container, Content, Row } from "./styles";
import { useState } from "react";



const App = () => {
  const [currentNumber, setCurrentNumber] = useState('0');
  const [firtsNumber, setFirtsNumber] = useState('0');
  const [operation, setOperation] = useState('');

  const handleOnClear = () => {
    setCurrentNumber('0');
    setFirtsNumber('0');
    setOperation('');
  }

  const handleAddNumber = (number) => {
    setCurrentNumber(prev => `${prev === '0' ? '' : prev}${number}`)
  }

  const handleSumNumbers = () => {
    if (firtsNumber === '0'){
      setFirtsNumber(String(currentNumber));
      setCurrentNumber('0');
      setOperation('+');
    }else{
      const sum = Number(firtsNumber) + Number(currentNumber);
      setCurrentNumber(String(sum));
      setOperation('');
    }
  }
  const handleMinusNumbers = () => {
    if (firtsNumber === '0'){
      setFirtsNumber(String(currentNumber));
      setCurrentNumber('0');
      setOperation('-');
    }else{
      const minus = Number(firtsNumber) - Number(currentNumber);
      setCurrentNumber(String(minus));
      setOperation('');
    }
  }
  const handleMultiplyNumbers = () => {
    if (firtsNumber === '0'){
      setFirtsNumber(String(currentNumber));
      setCurrentNumber('0');
      setOperation('*');
    }else{
      const multiply = Number(firtsNumber) * Number(currentNumber);
      setCurrentNumber(String(multiply));
      setOperation('');
    }
  }
  const handleDivideNumbers = () => {
    if (firtsNumber === '0'){
      setFirtsNumber(String(currentNumber));
      setCurrentNumber('0');
      setOperation('/');
    }else{
      const divide = Number(firtsNumber) / Number(currentNumber);
      setCurrentNumber(String(divide));
      setOperation('');
    }
  }

  const handleEquals = () => {
    if (firtsNumber !== '0' && operation !== '' && currentNumber !== '0'){
      switch(operation){
        case '+':
          handleSumNumbers();
          break;
        case '-':
          handleMinusNumbers();
          break;
        case '*':
          handleMultiplyNumbers();
          break;
        case '/':
          handleDivideNumbers();
          break;
          default:
            console.log('Operação inválida');
          break;
      }
    }
  }

  return (
    <Container>
      <Content>
        <Input value={currentNumber} />
        <Row>
          <Button label="X" onClick={handleMultiplyNumbers}/>
          <Button label="/" onClick={handleDivideNumbers}/>
          <Button label="C" onClick={handleOnClear}/>
          <Button label="." onClick={() => handleAddNumber('.')} />
        </Row>
        <Row>
          <Button label="7" onClick={() => handleAddNumber('7')}/>
          <Button label="8" onClick={() => handleAddNumber('8')}/>
          <Button label="9" onClick={() => handleAddNumber('9')}/>
          <Button label="-" onClick={handleMinusNumbers}/>
        </Row>
        <Row>
          <Button label="4" onClick={() => handleAddNumber('4')}/>
          <Button label="5" onClick={() => handleAddNumber('5')}/>
          <Button label="6" onClick={() => handleAddNumber('6')}/>
          <Button label="+" onClick={handleSumNumbers}/>
        </Row>
        <Row>
          <Button label="1" onClick={() => handleAddNumber('1')}/>
          <Button label="2" onClick={() => handleAddNumber('2')}/>
          <Button label="3" onClick={() => handleAddNumber('3')}/>
          <Button label="=" onClick={handleEquals}/>
        </Row>
      </Content>
    </Container>
  );
}

export default App;
