import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import { Card } from '@/components/ui/card';

interface EducationCardProps {
  degree: string;
  institution: string;
  period: string;
  location?: string;
  percentage: string;
  delay?: number;
}

export function EducationCard({ degree, institution, period, location, percentage, delay = 0 }: EducationCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.5, delay }}
      data-testid={`education-card-${degree.toLowerCase().replace(/\s+/g, '-')}`}
    >
      <Card className="backdrop-blur-md bg-white/5 dark:bg-white/5 border-white/10 p-8 hover-elevate active-elevate-2 h-full">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
            <GraduationCap className="w-6 h-6 text-primary" />
          </div>
          <div className="flex-1">
            <h3 className="text-xl font-semibold mb-2">{degree}</h3>
            <p className="text-base text-foreground/80 mb-1">{institution}</p>
            {location && <p className="text-sm text-muted-foreground mb-2">{location}</p>}
            <div className="flex items-center justify-between mt-4 pt-4 border-t border-white/10">
              <p className="text-sm text-muted-foreground">{period}</p>
              <p className="text-lg font-semibold text-primary">{percentage}</p>
            </div>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}
