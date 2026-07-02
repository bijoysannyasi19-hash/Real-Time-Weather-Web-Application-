import React from 'react';
import { ComposedChart, Area, Bar, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import styles from './RainChart.module.css';

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className={`${styles.tooltipContainer} glass-panel`}>
        <p className={styles.tooltipLabel}>{label}</p>
        <p className={styles.tooltipTemp}>{`Temp: ${payload[2]?.value || payload.find(p => p.dataKey === 'temp')?.value || 0}°C`}</p>
        <p className={styles.tooltipRain}>{`Rain: ${payload.find(p => p.dataKey === 'rain')?.value || 0} mm`}</p>
        <p className={styles.tooltipPop}>{`Possibility: ${payload.find(p => p.dataKey === 'pop')?.value || 0}%`}</p>
      </div>
    );
  }
  return null;
};

const RainChart = ({ rainTimeline }) => {
  if (!rainTimeline || rainTimeline.length === 0) return null;

  return (
    <div className={`${styles.container} glass-panel animate-fade-in`}>
      <h3 className={styles.title}>24-Hour Forecast (Rain & Temp)</h3>
      <div className={styles.chartWrapper}>
        <ResponsiveContainer width="100%" height={250}>
          <ComposedChart data={rainTimeline} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="popGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#818cf8" stopOpacity={0.4} />
                <stop offset="95%" stopColor="#818cf8" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" vertical={false} />
            <XAxis 
              dataKey="time" 
              stroke="rgba(255,255,255,0.5)" 
              tick={{ fill: 'rgba(255,255,255,0.7)', fontSize: 12 }} 
              axisLine={false} 
              tickLine={false} 
              dy={10}
            />
            <YAxis 
              yAxisId="left"
              stroke="rgba(255,255,255,0.5)" 
              tick={{ fill: 'rgba(255,255,255,0.7)', fontSize: 12 }} 
              axisLine={false} 
              tickLine={false} 
              dx={-10}
              domain={[0, 'auto']}
              label={{ value: 'mm', angle: -90, position: 'insideLeft', fill: 'rgba(255,255,255,0.5)', fontSize: 10, dy: 15 }}
            />
            <YAxis 
              yAxisId="right"
              orientation="right"
              stroke="rgba(255,255,255,0.5)" 
              tick={{ fill: 'rgba(255,255,255,0.7)', fontSize: 12 }} 
              axisLine={false} 
              tickLine={false} 
              dx={10}
              domain={[0, 100]}
              label={{ value: '%', angle: 90, position: 'insideRight', fill: 'rgba(255,255,255,0.5)', fontSize: 10, dy: -15 }}
            />
            <YAxis yAxisId="temp" orientation="right" hide={true} domain={['auto', 'auto']} />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255,255,255,0.05)' }} />
            <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
            <Bar yAxisId="left" dataKey="rain" name="Rain Volume (mm)" barSize={20} fill="#60a5fa" radius={[4, 4, 0, 0]} />
            <Area 
              yAxisId="right"
              type="monotone" 
              dataKey="pop" 
              name="Probability (%)"
              stroke="#818cf8" 
              strokeWidth={2} 
              fillOpacity={1} 
              fill="url(#popGradient)" 
            />
            <Line 
              yAxisId="temp" 
              type="monotone" 
              dataKey="temp" 
              name="Temperature (°C)" 
              stroke="#fcd34d" 
              strokeWidth={3} 
              dot={{ r: 4, fill: '#fcd34d' }}
              activeDot={{ r: 6 }}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default RainChart;
