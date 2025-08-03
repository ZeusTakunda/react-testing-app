import './App.css';
import Counter from './Counter/Counter';

function App() {
  return (
    <div className="App">
      <h1>My App</h1>
     <Counter initialCount={0} />
    </div>
  );
}

export default App;
