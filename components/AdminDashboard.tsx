import React from 'react';
import { ExternalLinkIcon, ListIcon } from './Icons';
import { AdminPanel } from './AdminPanel';
import { GOOGLE_SHEET_URL } from '../constants';

interface AdminDashboardProps {
  deadline: string | null;
  setDeadline: (deadline: string) => void;
  timeLeft: string;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ deadline, setDeadline, timeLeft }) => {
  return (
    <div className="max-w-4xl mx-auto py-8 px-4 sm:px-6 lg:px-8 space-y-8">
      <h1 className="text-3xl font-bold text-gray-800 text-center">管理後台</h1>
      
      <AdminPanel deadline={deadline} setDeadline={setDeadline} timeLeft={timeLeft} />

      <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-200">
        <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
            <ListIcon className="w-6 h-6 mr-3 text-red-500" />
            訂單資料
        </h2>
        <p className="text-gray-600 mb-4">
            所有學生的訂單都會即時同步到您的 Google Sheet。請點擊下方按鈕前往查看、管理與統計所有訂單。
        </p>
        <a 
            href={GOOGLE_SHEET_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center bg-green-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-green-700 transition-all duration-200 shadow-md text-lg"
        >
            <ExternalLinkIcon className="w-5 h-5 mr-2" />
            前往 Google Sheet 查看訂單
        </a>
         <p className="text-xs text-gray-400 mt-4">
            提示：您可以在 `constants.ts` 檔案中修改 `GOOGLE_SHEET_URL` 來更新此按鈕的連結。
        </p>
      </div>
    </div>
  );
};