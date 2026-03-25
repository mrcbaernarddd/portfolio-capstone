import React from 'react';
interface StatusCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  color?: string;
}
const StatusCard: React.FC<StatusCardProps> = ({
  title,
  value,
  icon,
  color = 'blue'
}) => {
  const colorClasses = {
    blue: 'bg-blue-50 border-blue-200 text-blue-700',
    yellow: 'bg-yellow-50 border-yellow-200 text-yellow-700',
    green: 'bg-green-50 border-green-200 text-green-700',
    red: 'bg-red-50 border-red-200 text-red-700'
  };
  return (
    <div
      className={`rounded-lg border p-4 shadow-sm ${colorClasses[color as keyof typeof colorClasses]}`}>
      
      <div className="flex items-center">
        <div className="mr-4">{icon}</div>
        <div>
          <h3 className="text-sm font-medium">{title}</h3>
          <p className="text-2xl font-bold">{value}</p>
        </div>
      </div>
    </div>);

};
export default StatusCard;