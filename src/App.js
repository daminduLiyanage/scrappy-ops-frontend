import React from 'react';
import { HelloDisplay } from './components/HelloDisplay';
import { useScraper } from './hooks/useScraper';

function App() {
  const { data, loading, triggerHello } = useScraper();

  return (
    <div className="App">
      <HelloDisplay
        message={data}
        loading={loading}
        onAction={triggerHello}
      />
    </div>
  );
}

export default App;
