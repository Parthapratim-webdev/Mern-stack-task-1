import React from 'react';

const StatCard = ({ title, value, helper, icon: Icon, tone = 'indigo' }) => {
  return (
    <div className="stat-card">
      <div>
        <div className="stat-label">{title}</div>
        <div className="stat-value">{value}</div>
        {helper && <div className="stat-helper">{helper}</div>}
      </div>
      <div className={`stat-icon-box ${tone}`}>
        {Icon && <Icon size={22} />}
      </div>
    </div>
  );
};

export default StatCard;
