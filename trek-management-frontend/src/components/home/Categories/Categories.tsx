import { motion, useReducedMotion } from 'framer-motion';
import { CategoryCard } from './CategoryCard';
import { CATEGORIES_SECTION, CATEGORIES } from '@/constants/home';
import { getFadeInUp, getStaggerContainer } from '@/constants/motion';

export function Categories() {
  const shouldReduceMotion = useReducedMotion();
  const staggerContainer = getStaggerContainer(shouldReduceMotion ?? false);
  const fadeInUp = getFadeInUp(shouldReduceMotion ?? false);

  return (
    <section
      className="bg-muted"
      style={{ padding: 'clamp(56px, 10vw, 96px) 24px' }}
      aria-labelledby="categories-title"
    >
      <div className="container mx-auto">

        {/* Header */}
        <motion.div
          style={{ textAlign: 'center', marginBottom: '52px' }}
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          <motion.div
            variants={fadeInUp}
            style={{
              color: '#F59E0B',
              fontSize: '0.7rem',
              fontWeight: 700,
              letterSpacing: '0.22em',
              textTransform: 'uppercase',
              fontFamily: 'var(--font-sans-custom)',
              marginBottom: '14px',
            }}
          >
            {CATEGORIES_SECTION.label}
          </motion.div>
          <motion.h2
            variants={fadeInUp}
            id="categories-title"
            style={{
              fontFamily: 'var(--font-display-custom)',
              fontSize: 'clamp(2.4rem, 4vw, 3.6rem)',
              fontWeight: 700,
              lineHeight: 1.1,
              letterSpacing: '-0.02em',
            }}
            className="text-foreground"
          >
            {CATEGORIES_SECTION.title}
          </motion.h2>
        </motion.div>

        {/* 2 columns on phones, 3 on tablets, 5 on laptops */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 md:gap-4"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
        >
          {CATEGORIES.map((cat) => (
            <motion.div key={cat.href} variants={fadeInUp} className="max-md:last:odd:col-span-2">
              <CategoryCard category={cat} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
