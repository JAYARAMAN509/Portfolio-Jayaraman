import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

interface SkillCardProps {
  name: string;
  percentage: number;
  icon?: string;
  delay?: number;
}

export function SkillCard({ name, percentage, icon, delay = 0 }: SkillCardProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [animatedPercentage, setAnimatedPercentage] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (isVisible) {
      let start = 0;
      const duration = 1500;
      const startTime = Date.now();

      const animate = () => {
        const now = Date.now();
        const progress = Math.min((now - startTime) / duration, 1);
        const easeOutQuart = 1 - Math.pow(1 - progress, 4);
        
        setAnimatedPercentage(Math.floor(easeOutQuart * percentage));

        if (progress < 1) {
          requestAnimationFrame(animate);
        }
      };

      const timer = setTimeout(animate, delay);
      return () => clearTimeout(timer);
    }
  }, [isVisible, percentage, delay]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isVisible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: delay / 1000 }}
      className="backdrop-blur-md bg-white/5 dark:bg-white/5 border border-white/10 rounded-xl p-6 hover-elevate"
      data-testid={`skill-card-${name.toLowerCase().replace(/\s+/g, '-')}`}
    >
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-3">
          {icon && (
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary font-mono font-bold">
              {icon}
            </div>
          )}
          <h3 className="text-lg font-semibold">{name}</h3>
        </div>
        <span className="text-2xl font-bold text-primary">{animatedPercentage}%</span>
      </div>
      <div className="w-full bg-muted/30 rounded-full h-2 overflow-hidden">
        <motion.div
          className="h-full bg-gradient-to-r from-primary via-purple-500 to-primary rounded-full"
          initial={{ width: 0 }}
          animate={isVisible ? { width: `${animatedPercentage}%` } : {}}
          transition={{ duration: 1.5, delay: delay / 1000, ease: "easeOut" }}
        />
      </div>
    </motion.div>
  );
}
