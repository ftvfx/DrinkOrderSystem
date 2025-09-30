import React, { useState, useMemo, useCallback } from 'react';
import { MENU_DATA, TOPPINGS, SWEETNESS_LEVELS, ICE_LEVELS, GOOGLE_SCRIPT_URL } from '../constants';
import type { Drink, Topping, Order } from '../types';
import { CupIcon, UserIcon } from './Icons';

interface OrderFormProps {
  onAddOrder: (order: Order) => void;
  isDeadlinePassed: boolean;
}

const CustomRadio: React.FC<{ id: string, name: string, value: string, checked: boolean, onChange: (e: React.ChangeEvent<HTMLInputElement>) => void, label: string }> = ({ id, name, value, checked, onChange, label }) => (
    <div className="flex items-center">
        <input type="radio" id={id} name={name} value={value} checked={checked} onChange={onChange} className="hidden" />
        <label htmlFor={id} className={`cursor-pointer px-3 py-1.5 text-sm rounded-full border transition-colors ${checked ? 'bg-red-500 text-white border-red-500' : 'bg-white text-gray-700 border-gray-300 hover:bg-red-50'}`}>
            {label}
        </label>
    </div>
);

const CustomCheckbox: React.FC<{ id: string, topping: Topping, checked: boolean, onChange: (e: React.ChangeEvent<HTMLInputElement>) => void }> = ({ id, topping, checked, onChange }) => (
     <div className="flex items-center">
        <input type="checkbox" id={id} value={topping.name} checked={checked} onChange={onChange} className="hidden" />
        <label htmlFor={id} className={`cursor-pointer px-3 py-1.5 text-sm rounded-full border transition-colors ${checked ? 'bg-red-500 text-white border-red-500' : 'bg-white text-gray-700 border-gray-300 hover:bg-red-50'}`}>
            {topping.name} (+${topping.price})
        </label>
    </div>
);


export const OrderForm: React.FC<OrderFormProps> = ({ onAddOrder, isDeadlinePassed }) => {
  const [studentName, setStudentName] = useState('');
  const [selectedDrink, setSelectedDrink] = useState<Drink | null>(null);
  const [sweetness, setSweetness] = useState<string>(SWEETNESS_LEVELS[0]);
  const [iceLevel, setIceLevel] = useState<string>(ICE_LEVELS[0]);
  const [selectedToppings, setSelectedToppings] = useState<Topping[]>([]);
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const totalPrice = useMemo(() => {
    if (!selectedDrink) return 0;
    const toppingsPrice = selectedToppings.reduce((sum, topping) => sum + topping.price, 0);
    return selectedDrink.price + toppingsPrice;
  }, [selectedDrink, selectedToppings]);
  
  const handleToppingChange = (topping: Topping) => {
    setSelectedToppings(prev =>
      prev.some(t => t.name === topping.name)
        ? prev.filter(t => t.name !== topping.name)
        : [...prev, topping]
    );
  };

  const resetForm = useCallback(() => {
    setStudentName('');
    setSelectedDrink(null);
    setSweetness(SWEETNESS_LEVELS[0]);
    setIceLevel(ICE_LEVELS[0]);
    setSelectedToppings([]);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!studentName.trim()) {
      setError('請輸入你的姓名！');
      return;
    }
    if (!selectedDrink) {
      setError('請選擇您要喝的飲料！');
      return;
    }
    
    setError('');
    setIsSubmitting(true);
    setSubmitStatus('idle');

    const newOrder: Order = {
      id: crypto.randomUUID(),
      studentName: studentName.trim(),
      drink: selectedDrink,
      sweetness,
      iceLevel,
      toppings: selectedToppings,
      totalPrice,
      timestamp: new Date().toISOString(),
    };
    
    try {
      const response = await fetch(GOOGLE_SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors', // Important for simple Google Scripts deployment
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...newOrder,
          drinkName: newOrder.drink.name, // Flatten for easier sheet handling
          toppings: newOrder.toppings.map(t => t.name).join(', '),
        }),
      });

      // Note: with 'no-cors', we can't read the response. We optimistically assume success.
      setSubmitStatus('success');
      onAddOrder(newOrder); // Add to local list for immediate feedback
      resetForm();

      setTimeout(() => setSubmitStatus('idle'), 3000); // Reset status after 3s

    } catch (err) {
      console.error('Submission error:', err);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isDeadlinePassed) {
    return (
      <div className="bg-white p-6 rounded-xl shadow-lg border border-red-200 text-center">
        <h2 className="text-2xl font-bold text-red-600 mb-2">訂購已截止</h2>
        <p className="text-gray-600">感謝您的參與，請等候下次訂購！</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl shadow-lg border border-gray-200 space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-2 flex items-center justify-center">
          <CupIcon className="w-6 h-6 mr-3 text-red-500" />
          飲料訂購單
        </h2>
        <p className="text-gray-500">請填寫您的訂購資訊</p>
      </div>

      <div>
        <label htmlFor="studentName" className="block text-md font-bold text-gray-700 mb-2">1. 你的姓名</label>
        <div className="relative">
            <UserIcon className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
            type="text"
            id="studentName"
            value={studentName}
            onChange={(e) => setStudentName(e.target.value)}
            placeholder="請輸入姓名"
            className="w-full p-2 pl-10 border border-gray-300 rounded-md shadow-sm focus:ring-red-500 focus:border-red-500"
            />
        </div>
      </div>

      <div>
        <p className="block text-md font-bold text-gray-700 mb-2">2. 選擇飲料</p>
        <div className="space-y-4 max-h-96 overflow-y-auto pr-2">
            {MENU_DATA.map((category) => (
                <div key={category.category}>
                    <h3 className="text-lg font-semibold text-red-600 border-b-2 border-red-200 pb-1 mb-3">{category.category}</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                        {category.items.map(drink => (
                            <div key={drink.name} onClick={() => setSelectedDrink(drink)} className={`p-3 border rounded-lg cursor-pointer transition-all duration-200 text-sm ${selectedDrink?.name === drink.name ? 'bg-red-500 text-white shadow-md' : 'bg-gray-50 hover:bg-red-100 hover:shadow-sm'}`}>
                                <div className="flex justify-between items-center">
                                  <span className="font-semibold">{drink.name} {drink.notes && `(${drink.notes})`}</span>
                                  <span className="font-bold text-base">${drink.price}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            ))}
        </div>
      </div>

      <div>
          <p className="block text-md font-bold text-gray-700 mb-2">3. 客製化選項</p>
          <div className="space-y-3">
              <div>
                  <h4 className="font-semibold text-gray-600 mb-2">甜度</h4>
                  <div className="flex flex-wrap gap-2">
                      {SWEETNESS_LEVELS.map(level => <CustomRadio key={level} id={`sweetness-${level}`} name="sweetness" value={level} checked={sweetness === level} onChange={(e) => setSweetness(e.target.value)} label={level} />)}
                  </div>
              </div>
              <div>
                  <h4 className="font-semibold text-gray-600 mb-2">冰量</h4>
                  <div className="flex flex-wrap gap-2">
                      {ICE_LEVELS.map(level => <CustomRadio key={level} id={`ice-${level}`} name="ice" value={level} checked={iceLevel === level} onChange={(e) => setIceLevel(e.target.value)} label={level} />)}
                  </div>
              </div>
              <div>
                  <h4 className="font-semibold text-gray-600 mb-2">加料</h4>
                  <div className="flex flex-wrap gap-2">
                      {TOPPINGS.map(topping => <CustomCheckbox key={topping.name} id={`topping-${topping.name}`} topping={topping} checked={selectedToppings.some(t => t.name === topping.name)} onChange={() => handleToppingChange(topping)} />)}
                  </div>
              </div>
          </div>
      </div>
      
      <div className="bg-gray-100 p-4 rounded-lg mt-4">
        <div className="text-right">
            <p className="text-lg font-bold text-gray-800">
                總計: <span className="text-red-600 text-2xl ml-2">${totalPrice}</span>
            </p>
        </div>
        {error && <p className="text-red-500 mt-2 text-sm text-right">{error}</p>}
        {submitStatus === 'success' && <p className="text-green-600 mt-2 text-sm text-right font-bold">訂單已成功送出！</p>}
        {submitStatus === 'error' && <p className="text-red-500 mt-2 text-sm text-right font-bold">送出失敗，請檢查網路連線或稍後再試。</p>}
      </div>

      <button 
        type="submit" 
        className="w-full bg-red-500 text-white font-bold py-3 px-4 rounded-lg hover:bg-red-600 transition-all duration-200 shadow-md text-lg disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center"
        disabled={isSubmitting}
      >
        {isSubmitting ? (
          <>
            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            傳送中...
          </>
        ) : '送出訂單'}
      </button>
    </form>
  );
};