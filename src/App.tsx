import React, { useState } from 'react';

interface CounterProps {
  initialCount?: number;
}

const Counter: React.FC<CounterProps> = ({ initialCount = 0 }) => {
  const [count, setCount] = useState(initialCount);
  
  return (
    <div>
      <h2>Count: {count}</h2>
      <button onClick={() => setCount(count + 1)}>Increment</button>
      <button onClick={() => setCount(count - 1)}>Decrement</button>
    </div>
  );
};

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Rspack Preprocessor Demo</h1>
        <p>
          This is a simple React app to demonstrate the need for a Cypress rspack preprocessor.
        </p>
        <Counter initialCount={5} />
      </header>
    </div>
  );
}

export default App;
