import { motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { Briefcase, CheckCircle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

interface Experience {
  title: string;
  company: string;
  duration: string;
  period: string;
  description: string;
  responsibilities?: string[];
  current?: boolean;
}

interface ExperienceTimelineProps {
  experiences: Experience[];
}

export function ExperienceTimeline({ experiences }: ExperienceTimelineProps) {
  const [visibleItems, setVisibleItems] = useState<Set<number>>(new Set());
  const refs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observers = refs.current.map((ref, index) => {
      if (!ref) return null;
      
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setVisibleItems(prev => new Set([...prev, index]));
          }
        },
        { threshold: 0.2 }
      );

      observer.observe(ref);
      return observer;
    });

    return () => {
      observers.forEach(observer => observer?.disconnect());
    };
  }, []);

  return (
    <div className="relative">
      {/* Timeline line */}
      <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-purple-500 to-primary opacity-30" />

      <div className="space-y-12">
        {experiences.map((exp, index) => (
          <motion.div
            key={index}
            ref={el => refs.current[index] = el}
            initial={{ opacity: 0, x: -30 }}
            animate={visibleItems.has(index) ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="relative pl-20"
            data-testid={`experience-card-${index}`}
          >
            {/* Timeline dot */}
            <div className="absolute left-6 top-2 w-5 h-5 rounded-full bg-primary border-4 border-background z-10 animate-pulse-glow" />

            {/* Experience card */}
            <div className="backdrop-blur-lg bg-white/10 dark:bg-white/10 border border-white/20 rounded-2xl p-8 hover-elevate">
              <div className="flex items-start justify-between gap-4 mb-4 flex-wrap">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <Briefcase className="w-5 h-5 text-primary" />
                    <h3 className="text-2xl font-semibold">{exp.title}</h3>
                    {exp.current && (
                      <Badge variant="default" className="animate-pulse" data-testid="badge-current">
                        Current
                      </Badge>
                    )}
                  </div>
                  <p className="text-lg text-foreground/80">{exp.company}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-muted-foreground">{exp.period}</p>
                  <p className="text-sm font-medium text-primary">{exp.duration}</p>
                </div>
              </div>

              <p className="text-base text-foreground/70 mb-4 max-w-2xl">
                {exp.description}
              </p>

              {exp.responsibilities && exp.responsibilities.length > 0 && (
                <ul className="space-y-2">
                  {exp.responsibilities.map((resp, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-foreground/70">
                      <CheckCircle className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                      <span>{resp}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
