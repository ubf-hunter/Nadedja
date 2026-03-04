import { PieChart, Pie, Cell, Legend, ResponsiveContainer } from 'recharts';
import { motion } from 'framer-motion';
import { fadeSlideUp } from '../../utils/animations';

export default function AnimatedPieChart({ data, isActive }) {
  return (
    <motion.div
      className="chart-container"
      variants={fadeSlideUp}
      initial="hidden"
      animate={isActive ? 'visible' : 'hidden'}
    >
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius="35%"
            outerRadius="65%"
            paddingAngle={3}
            dataKey="value"
            animationBegin={300}
            animationDuration={1500}
            animationEasing="ease-out"
            label={({ name, value }) => `${value}%`}
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
          <Legend
            verticalAlign="bottom"
            iconType="circle"
            iconSize={10}
            wrapperStyle={{
              fontSize: '0.85rem',
              color: '#a78bfa',
              paddingTop: '1rem',
            }}
          />
        </PieChart>
      </ResponsiveContainer>
    </motion.div>
  );
}
