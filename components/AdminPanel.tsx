
import React, { useState, useEffect } from 'react';
import { ClockIcon } from './Icons';

interface AdminPanelProps {
  deadline: string | null;
  setDeadline: (deadline: string) => void;
  timeLeft: string;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({ deadline, setDeadline, timeLeft }) => {
  const [newDeadline, setNewDeadline] = useState('');

  useEffect(() => {
    if (deadline) {
      const date = new Date(deadline);
      // Format to YYYY-MM-DDTHH:mm
      const localISOString = new Date(date.getTime() - (date.getTimezoneOffset() * 60000)).toISOString().slice(0, 16);
      setNewDeadline(localISOString);
    }
  }, [deadline]);

  const handleSetDeadline = () => {
    if (newDeadline) {
      setDeadline(new Date(newDeadline).toISOString());
    }
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-200">
      <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
        <ClockIcon className="w-6 h-6 mr-3 text-red-500" />
        管理員面板 (老師)
      </h2>
      <div className="space-y-4">
        <div>
          <label htmlFor="deadline-input" className="block text-sm font-medium text-gray-700 mb-1">
            設定訂單截止時間
          </label>
          <div className="flex flex-col sm:flex-row gap-2">
            <input
              type="datetime-local"
              id="deadline-input"
              value={newDeadline}
              onChange={(e) => setNewDeadline(e.target.value)}
              className="flex-grow p-2 border border-gray-300 rounded-md shadow-sm focus:ring-red-500 focus:border-red-500"
            />
            <button
              onClick={handleSetDeadline}
              className="bg-red-500 text-white font-bold py-2 px-4 rounded-md hover:bg-red-600 transition-all duration-200 shadow-sm disabled:bg-gray-400"
            >
              確認設定
            </button>
          </div>
        </div>
        {deadline && (
          <div className="bg-red-50 text-red-700 p-4 rounded-lg">
            <p className="font-semibold">
              目前截止時間: <span className="font-mono">{new Date(deadline).toLocaleString()}</span>
            </p>
            <p className="font-semibold">
              剩餘時間: <span className="font-mono">{timeLeft}</span>
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
