
import React from 'react';
import type { Order } from '../types';
import { UserIcon } from './Icons';

interface OrderListProps {
  orders: Order[];
}

const OrderCard: React.FC<{ order: Order }> = ({ order }) => (
    <div className="bg-white p-4 rounded-lg shadow border border-gray-200 transition-shadow hover:shadow-md">
        <div className="flex justify-between items-start">
            <div>
                <p className="font-bold text-lg text-red-600">{order.drink.name}</p>
                <p className="text-sm text-gray-500 flex items-center mt-1">
                    <UserIcon className="w-4 h-4 mr-1.5" />
                    {order.studentName}
                </p>
            </div>
            <p className="font-bold text-xl text-gray-800">${order.totalPrice}</p>
        </div>
        <div className="mt-3 text-sm text-gray-600">
            <p>{order.sweetness}, {order.iceLevel}</p>
            {order.toppings.length > 0 && (
                <p>加料: {order.toppings.map(t => t.name).join(', ')}</p>
            )}
        </div>
         <p className="text-xs text-gray-400 text-right mt-2">
            {new Date(order.timestamp).toLocaleTimeString()}
        </p>
    </div>
);


export const OrderList: React.FC<OrderListProps> = ({ orders }) => {
  return (
    <div className="space-y-4">
        <h2 className="text-2xl font-bold text-gray-800 text-center">
            目前訂單 ({orders.length})
        </h2>
        {orders.length === 0 ? (
            <p className="text-center text-gray-500 bg-white p-6 rounded-lg shadow">還沒有人訂購喔！</p>
        ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {orders.slice().sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()).map(order => (
                    <OrderCard key={order.id} order={order} />
                ))}
            </div>
        )}
    </div>
  );
};
