import { useState } from 'react';

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className='min-h-screen bg-gray-50 flex items-center justify-center'>
      <div className='max-w-md mx-auto bg-white rounded-xl shadow-md overflow-hidden'>
        <div className='p-8'>
          <div className='text-center'>
            <h1 className='text-3xl font-bold text-gray-900 mb-4'>
              Personal Website
            </h1>
            <p className='text-gray-600 mb-6'>
              Welcome to your professional website built with React, TypeScript,
              and TailwindCSS
            </p>
            <div className='bg-gray-100 rounded-lg p-4 mb-6'>
              <button
                onClick={() => setCount(count + 1)}
                className='bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded transition-colors'
              >
                Count is {count}
              </button>
            </div>
            <p className='text-sm text-gray-500'>
              Edit{' '}
              <code className='bg-gray-100 px-2 py-1 rounded'>src/App.tsx</code>{' '}
              and save to test HMR
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
