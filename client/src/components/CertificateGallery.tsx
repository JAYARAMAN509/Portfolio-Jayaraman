import { motion } from 'framer-motion';
import { Award, X } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';

interface Certificate {
  title: string;
  institution: string;
  imageUrl: string;
  description?: string;
}

interface CertificateGalleryProps {
  certificates: Certificate[];
}

export function CertificateGallery({ certificates }: CertificateGalleryProps) {
  const [selectedCert, setSelectedCert] = useState<Certificate | null>(null);

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {certificates.map((cert, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            data-testid={`certificate-card-${index}`}
          >
            <Card
              className="backdrop-blur-md bg-white/5 dark:bg-white/5 border-white/10 p-6 hover-elevate active-elevate-2 cursor-pointer overflow-hidden"
              onClick={() => setSelectedCert(cert)}
              data-testid={`button-view-certificate-${index}`}
            >
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Award className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-1">{cert.title}</h3>
                  <p className="text-sm text-muted-foreground">{cert.institution}</p>
                </div>
              </div>
              <div className="relative rounded-lg overflow-hidden aspect-video bg-muted/20">
                <img
                  src={cert.imageUrl}
                  alt={cert.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  loading="lazy"
                />
              </div>
              {cert.description && (
                <p className="mt-4 text-sm text-foreground/70">{cert.description}</p>
              )}
            </Card>
          </motion.div>
        ))}
      </div>

      <Dialog open={!!selectedCert} onOpenChange={() => setSelectedCert(null)}>
        <DialogContent className="max-w-4xl backdrop-blur-xl bg-background/95 border-white/20" data-testid="dialog-certificate">
          <DialogHeader>
            <DialogTitle className="text-2xl">{selectedCert?.title}</DialogTitle>
            <p className="text-muted-foreground">{selectedCert?.institution}</p>
          </DialogHeader>
          {selectedCert && (
            <div className="mt-4">
              <img
                src={selectedCert.imageUrl}
                alt={selectedCert.title}
                className="w-full rounded-lg"
              />
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
