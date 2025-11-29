import React from 'react';
import NavigationBar from './components/NavigationBar';
import ChartOfAccounts from './components/ChartOfAccounts';
import './App.css';

function App() {
  return (
    <div>
      <NavigationBar />
      <div className="container">
        <ChartOfAccounts />
      </div>
    </div>
  );
}

export default App;
