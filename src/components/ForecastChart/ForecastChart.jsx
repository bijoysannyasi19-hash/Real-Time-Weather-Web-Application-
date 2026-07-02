import React, { useMemo } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import styles from './ForecastChart.module.css';

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className={`${styles.tooltipContainer} glass-panel`}>
        <p className={styles.tooltipLabel}>{label}</p>
        <p className={styles.tooltipTemp}>{`Max: ${Math.round(payload[0].value)}°C`}</p>
      </div>
    );
  }
  return null;
};

const ForecastChart = ({ forecast }) => {
  if (!forecast || forecast.length === 0) return null;

  const data = useMemo(() => {
    return forecast.map(day => {
      const dateObj = new Date(day.date);
      return {
        name: dateObj.toLocaleDateString('en-US', { weekday: 'short' }),
        temp: Math.round(day.maxTemp),
      };
    });
  }, [forecast]);

  return (
    <div className={`${styles.container} glass-panel animate-fade-in`}>
      <h3 className={styles.title}>Temperature Trend</h3>
      <div className={styles.chartWrapper}>
        <ResponsiveContainer width="100%" height={250}>
          <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="tempGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#ffffff" stopOpacity={0.4} />
                <stop offset="95%" stopColor="#ffffff" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" vertical={false} />
            <XAxis 
              dataKey="name" 
              stroke="rgba(255,255,255,0.5)" 
              tick={{ fill: 'rgba(255,255,255,0.7)', fontSize: 12 }} 
              axisLine={false} 
              tickLine={false} 
              dy={10}
            />
            <YAxis 
              stroke="rgba(255,255,255,0.5)" 
              tick={{ fill: 'rgba(255,255,255,0.7)', fontSize: 12 }} 
              axisLine={false} 
              tickLine={false} 
              dx={-10}
              domain={['auto', 'auto']}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ stroke: 'rgba(255,255,255,0.2)', strokeWidth: 1, strokeDasharray: '5 5' }} />
            <Area 
              type="monotone" 
              dataKey="temp" 
              stroke="#ffffff" 
              strokeWidth={3} 
              fillOpacity={1} 
              fill="url(#tempGradient)" 
              activeDot={{ r: 6, fill: 'var(--bg-gradient-start)', stroke: '#fff', strokeWidth: 2 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default ForecastChart;
