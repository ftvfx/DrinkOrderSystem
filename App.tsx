import React, { useState, useEffect, useCallback } from 'react';
import { OrderForm } from './components/OrderForm';
import { OrderList } from './components/OrderList';
import type { Order } from './types';
import { CupIcon } from './components/Icons';
import { AdminLogin } from './components/AdminLogin';
import { AdminDashboard } from './components/AdminDashboard';

type View = 'student' | 'adminLogin' | 'adminDashboard';

const AppHeader: React.FC<{ currentView: View, onSetView: (view: View) => void }> = ({ currentView, onSetView }) => {
  const isAdminView = currentView === 'adminDashboard';
  
  const handleAdminClick = () => {
    // If already in dashboard, stay. Otherwise, show login.
    if (currentView !== 'adminDashboard') {
        onSetView('adminLogin');
    }
  };

  return (
    <header className="bg-purple-600 text-white shadow-md sticky top-0 z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center">
            <CupIcon className="w-8 h-8 mr-3"/>
            <h1 className="text-2xl font-bold">班級飲料訂購系統</h1>
          </div>
          <div className="flex items-center bg-purple-700 rounded-full p-1">
             <button
              onClick={() => onSetView('student')}
              className={`px-6 py-2 text-sm font-semibold rounded-full transition-colors ${!isAdminView ? 'bg-white text-purple-700' : 'text-white hover:bg-purple-500'}`}
            >
              學生訂購
            </button>
            <button
              onClick={handleAdminClick}
              className={`px-6 py-2 text-sm font-semibold rounded-full transition-colors ${isAdminView ? 'bg-white text-purple-700' : 'text-white hover:bg-purple-500'}`}
            >
              管理後台
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

const StudentView: React.FC<{
  orders: Order[];
  onAddOrder: (order: Order) => void;
  isDeadlinePassed: boolean;
  timeLeft: string;
  deadline: string | null;
}> = ({ orders, onAddOrder, isDeadlinePassed, timeLeft, deadline }) => (
  <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8 py-8 px-4 sm:px-6 lg:px-8">
    <div className="lg:col-span-1 space-y-8">
        {deadline && (
            <div className="bg-yellow-100 text-yellow-800 p-4 rounded-lg text-center">
                <p className="font-semibold">
                訂單截止時間: {new Date(deadline).toLocaleString()}
                </p>
                <p className="font-semibold mt-1">
                剩餘時間: {timeLeft}
                </p>
            </div>
        )}
      <OrderForm onAddOrder={onAddOrder} isDeadlinePassed={isDeadlinePassed} />
    </div>
    <div className="lg:col-span-2">
      <OrderList orders={orders} />
    </div>
  </div>
);


const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>('student');
  
  const [orders, setOrders] = useState<Order[]>(() => {
    try {
      const savedOrders = localStorage.getItem('drinkOrders');
      return savedOrders ? JSON.parse(savedOrders) : [];
    } catch (error) {
      console.error('Failed to parse orders from localStorage', error);
      return [];
    }
  });

  const [deadline, setDeadline] = useState<string | null>(() => localStorage.getItem('drinkDeadline'));
  const [isDeadlinePassed, setIsDeadlinePassed] = useState(false);
  const [timeLeft, setTimeLeft] = useState('');

  useEffect(() => {
    localStorage.setItem('drinkOrders', JSON.stringify(orders));
  }, [orders]);

  const handleSetDeadline = useCallback((newDeadline: string) => {
    localStorage.setItem('drinkDeadline', newDeadline);
    setDeadline(newDeadline);
  }, []);

  const handleAddOrder = useCallback((order: Order) => {
    setOrders(prevOrders => [...prevOrders, order]);
  }, []);

  useEffect(() => {
    const checkDeadline = () => {
      if (!deadline) {
        setIsDeadlinePassed(false);
        setTimeLeft('尚未設定');
        return;
      }

      const now = new Date();
      const deadlineDate = new Date(deadline);
      const diff = deadlineDate.getTime() - now.getTime();

      if (diff <= 0) {
        setIsDeadlinePassed(true);
        setTimeLeft('已截止');
        return;
      }
      
      setIsDeadlinePassed(false);
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);
      setTimeLeft(`${days}天 ${hours}時 ${minutes}分 ${seconds}秒`);
    };

    checkDeadline();
    const intervalId = setInterval(checkDeadline, 1000);

    return () => clearInterval(intervalId);
  }, [deadline]);

  const handleLoginSuccess = () => {
    setCurrentView('adminDashboard');
  };

  const handleSetView = (view: View) => {
     if (view === 'student') {
        setCurrentView('student');
     } else if (view === 'adminLogin') {
        if(currentView !== 'adminDashboard') {
            setCurrentView('adminLogin');
        }
     }
  }

  const renderCurrentView = () => {
    if (currentView === 'adminDashboard') {
      return <AdminDashboard deadline={deadline} setDeadline={handleSetDeadline} timeLeft={timeLeft} />;
    }
    // For both 'student' and 'adminLogin', show the student view
    return <StudentView orders={orders} onAddOrder={handleAddOrder} isDeadlinePassed={isDeadlinePassed} timeLeft={timeLeft} deadline={deadline} />;
  };

  return (
    <div className="min-h-screen bg-gray-100 text-gray-800">
      <AppHeader currentView={currentView} onSetView={handleSetView} />
      
      <main>
        {renderCurrentView()}
      </main>

      {currentView === 'adminLogin' && (
        <AdminLogin 
          onLoginSuccess={handleLoginSuccess}
          onClose={() => setCurrentView('student')}
        />
      )}
    </div>
  );
};

export default App;