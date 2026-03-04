import { BarChart, Bar, XAxis, YAxis, Cell, ResponsiveContainer } from 'recharts';
import { motion } from 'framer-motion';
import { fadeSlideUp } from '../../utils/animations';

export default function AnimatedBarChart({ data, isActive }) {
  return (
    <motion.div
      className="chart-container"
      variants={fadeSlideUp}
      initial="hidden"
      animate={isActive ? 'visible' : 'hidden'}
    >
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={data}
          layout="vertical"
          margin={{ top: 20, right: 30, left: 20, bottom: 20 }}
        >
          <XAxis
            type="number"
            domain={[0, 100]}
            hide
          />
          <YAxis
            type="category"
            dataKey="name"
            tick={{ fill: '#a78bfa', fontSize: '1rem' }}
            width={60}
          />
          <Bar
            dataKey="value"
            radius={[0, 10, 10, 0]}
            barSize={40}
            animationBegin={300}
            animationDuration={1500}
            animationEasing="ease-out"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </motion.div>
  );
}
