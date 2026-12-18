import React, { useState } from 'react';
import SelectFareScreen from './components/screens/SelectFareScreen';
import PaymentScreen from './components/screens/PaymentScreen';
import ProcessingScreen from './components/screens/ProcessingScreen';
import SuccessScreen from './components/screens/SuccessScreen';

export default function App() {
  // ステップ管理: 'SELECT' | 'PAYMENT' | 'PROCESSING' | 'SUCCESS'
  const [step, setStep] = useState('SELECT');
  const [selectedTicket, setSelectedTicket] = useState(null);
  const handleSelectTicket = (ticket) => {
    setSelectedTicket(ticket);
    setStep('PAYMENT');
  };
  const handlePay = (amount) => {
    if (amount >= selectedTicket.fare) {
      setStep('PROCESSING');
    } else {
      alert('金額が不足しています');
    }
  };

  return (
    <div>
      <div>
        <div>
          <span>TICKET MACHINE SIMULATOR</span>
          <span></span>
        </div>

        <div>
          {step === 'SELECT' && (
            <SelectFareScreen onSelectTicket={handleSelectTicket} />
          )}

          {step === 'PAYMENT' && (
            <PaymentScreen 
              selectedTicket={selectedTicket} 
              onPay={handlePay}
              onCancel={() => setStep('SELECT')}
            />
          )}

          {step === 'PROCESSING' && (
            <ProcessingScreen onFinish={() => setStep('SUCCESS')} />
          )}

          {step === 'SUCCESS' && (
            <SuccessScreen onReset={() => setStep('SELECT')} />
          )}
        </div>
      </div>
    </div>
  );
}