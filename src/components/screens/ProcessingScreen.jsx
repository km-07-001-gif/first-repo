import React, { useEffect } from 'react';

export default function ProcessingScreen({ onFinish }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onFinish();
    }, 1500);
    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <div>
      <h2>発券中……</h2>
      <p>しばらくお待ちください</p>
    </div>
  );
}