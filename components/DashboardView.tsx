import React from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Cell, PieChart, Pie, Legend } from 'recharts';
import { POSTS_DATA } from '../constants';
import { Phase } from '../types';

const DashboardView: React.FC = () => {
  // Process Data for Formats
  const formatCounts: Record<string, number> = {};
  POSTS_DATA.forEach(post => {
    // Simplify format names for better chart visualization
    let simplifiedFormat = post.format.split(" ")[0];
    if (simplifiedFormat === 'Múltiplos') simplifiedFormat = 'Outros';
    
    formatCounts[simplifiedFormat] = (formatCounts[simplifiedFormat] || 0) + 1;
  });

  const formatData = Object.keys(formatCounts).map(key => ({
    name: key,
    value: formatCounts[key]
  })).sort((a, b) => b.value - a.value);

  // Process Data for Phases
  const phaseCounts: Record<string, number> = {
    'fase1': 0,
    'fase2': 0,
    'fase3': 0
  };
  
  POSTS_DATA.forEach(post => {
    phaseCounts[post.phase]++;
  });

  const phaseData = [
    { name: 'Fase 1', value: phaseCounts['fase1'] },
    { name: 'Fase 2', value: phaseCounts['fase2'] },
    { name: 'Fase 3', value: phaseCounts['fase3'] }
  ];

  const COLORS = ['#EAB308', '#A855F7', '#22D3EE', '#F472B6', '#10B981'];

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-slate-900 border border-slate-700 p-2 rounded shadow-xl">
          <p className="text-white text-sm font-medium">{`${label || payload[0].name}`}</p>
          <p className="text-gold-500 text-xs font-bold">{`${payload[0].value} Posts`}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 animate-fade-in">
      {/* Format Distribution Chart */}
      <div className="bg-slate-800/40 backdrop-blur-md border border-white/5 p-6 rounded-3xl shadow-xl flex flex-col">
        <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
          <span className="w-1 h-6 bg-gold-500 rounded-full block"></span>
          Distribuição de Formatos
        </h3>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={formatData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
                stroke="none"
              >
                {formatData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
              <Legend 
                 verticalAlign="bottom" 
                 height={36} 
                 iconType="circle"
                 wrapperStyle={{ fontSize: '12px', color: '#94a3b8' }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Phase Volume Chart */}
      <div className="bg-slate-800/40 backdrop-blur-md border border-white/5 p-6 rounded-3xl shadow-xl flex flex-col">
        <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
          <span className="w-1 h-6 bg-neon-blue rounded-full block"></span>
          Volume por Fase
        </h3>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={phaseData} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
              <XAxis 
                dataKey="name" 
                axisLine={false} 
                tickLine={false} 
                tick={{ fill: '#94a3b8', fontSize: 12 }} 
                dy={10}
              />
              <YAxis 
                hide 
              />
              <Tooltip content={<CustomTooltip />} cursor={{fill: 'rgba(255,255,255,0.05)'}} />
              <Bar dataKey="value" radius={[4, 4, 0, 0]} barSize={40}>
                 {phaseData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={index === 0 ? '#64748b' : index === 1 ? '#EAB308' : '#ef4444'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default DashboardView;