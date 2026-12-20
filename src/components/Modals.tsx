import React, { useEffect } from 'react';
import { CalendarCheck, Check, Utensils, X } from 'lucide-react';
import { CONCEPT_PROJECTS, DemoProjectId, ServiceOption } from '../data/mavgrowData';
import { WhatsAppIcon } from './Icons';

interface DemoModalProps {
  projectId: DemoProjectId | null;
  onClose: () => void;
  onEnquireWebsite: (service: ServiceOption) => void;
}

export function DemoModal({ projectId, onClose, onEnquireWebsite }: DemoModalProps) {
  useEffect(() => {
    if (!projectId) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [projectId, onClose]);

  if (!projectId) return null;

  const project = CONCEPT_PROJECTS.find((p) => p.id === projectId);
  if (!project) return null;

  const bannerTheme =
    project.theme === 'rose'
      ? 'from-rose-950 to-fuchsia-950 border-rose-500/30'
      : project.theme === 'amber'
        ? 'from-amber-950 to-orange-950 border-amber-500/30'
        : 'from-sky-950 to-teal-950 border-sky-500/30';

  const metaColor =
    project.theme === 'rose'
      ? 'text-rose-200'
      : project.theme === 'amber'
        ? 'text-amber-200'
        : 'text-sky-200';

  const subColor =
    project.theme === 'rose'
      ? 'text-amber-300'
      : project.theme === 'amber'
        ? 'text-emerald-300'
        : 'text-slate-200';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/55 dark:bg-navy-950/85 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="demo-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="glass-card-static rounded-3xl max-w-lg w-full overflow-hidden border border-slate-200 dark:border-white/15 shadow-2xl">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-navy-900/90">
          <div>
            <span className="text-[11px] font-bold tracking-wide text-emerald-600 dark:text-neon-green">
              In-House Live Demo · Built by Us
            </span>
            <h3 id="demo-modal-title" className="text-lg font-bold text-slate-900 dark:text-white">
              {project.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-xl bg-slate-200/70 hover:bg-slate-200 dark:bg-white/5 dark:hover:bg-white/15 text-slate-600 dark:text-slate-300 flex items-center justify-center cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 max-h-[75vh] overflow-y-auto space-y-4">
          <div className={`rounded-2xl p-4 bg-gradient-to-r border ${bannerTheme}`}>
            <div className={`text-xs font-semibold ${metaColor}`}>{project.modalHeaderMeta}</div>
            <div className="text-lg font-extrabold text-white mt-1">
              {project.modalHeaderTitle}
            </div>
            <div className={`text-xs mt-1 ${subColor}`}>{project.modalHeaderSub}</div>
          </div>

          <div className="space-y-2.5">
            <div className="text-xs font-bold tracking-wide text-sky-600 dark:text-neon-cyan">
              {project.modalSectionTitle}
            </div>

            {project.modalItems && (
              <div className="space-y-2.5">
                {project.modalItems.map((item) => (
                  <div
                    key={item.name}
                    className="flex justify-between items-center p-3 rounded-xl bg-slate-50 dark:bg-navy-950/70 border border-slate-200 dark:border-white/10 text-sm"
                  >
                    <span className="text-slate-900 dark:text-white font-medium">{item.name}</span>
                    <span className="font-bold text-emerald-600 dark:text-neon-green tabular-nums">
                      {item.price}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {project.modalTreatments && (
              <div className="grid grid-cols-2 gap-2 text-xs">
                {project.modalTreatments.map((treatment) => (
                  <div
                    key={treatment}
                    className="p-3 rounded-xl bg-slate-50 dark:bg-navy-950/70 border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white font-medium flex items-center gap-2"
                  >
                    <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-neon-green shrink-0" />
                    <span>{treatment}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => {
              onClose();
              onEnquireWebsite('Website');
            }}
            className="w-full py-3.5 rounded-full font-bold text-sm btn-neon-shimmer flex items-center justify-center gap-2 cursor-pointer"
          >
            {project.id === 'salon' && <WhatsAppIcon className="w-4 h-4" />}
            {project.id === 'restaurant' && <Utensils className="w-4 h-4" />}
            {project.id === 'clinic' && <CalendarCheck className="w-4 h-4" />}
            <span>{project.modalCtaLabel}</span>
          </button>
        </div>
      </div>
    </div>
  );
}

interface PrivacyModalProps {
  open: boolean;
  onClose: () => void;
}

export function PrivacyModal({ open, onClose }: PrivacyModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/55 dark:bg-navy-950/85 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="privacy-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="glass-card-static rounded-3xl max-w-lg w-full overflow-hidden border border-slate-200 dark:border-white/15 shadow-2xl">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-navy-900/90">
          <h3 id="privacy-modal-title" className="text-lg font-bold text-slate-900 dark:text-white">
            Privacy Policy
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-xl bg-slate-200/70 hover:bg-slate-200 dark:bg-white/5 dark:hover:bg-white/15 text-slate-600 dark:text-slate-300 flex items-center justify-center cursor-pointer"
            aria-label="Close Privacy Policy"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="p-6 text-sm text-slate-600 dark:text-slate-300 space-y-3 max-h-[70vh] overflow-y-auto leading-relaxed">
          <p>
            <strong className="text-slate-900 dark:text-white">Information We Collect:</strong> When
            you submit an enquiry on MavGrow, we collect your name, phone/WhatsApp number, business
            type, and message solely to respond to your consultation request.
          </p>
          <p>
            <strong className="text-slate-900 dark:text-white">How We Use It:</strong> We use your
            details only to contact you with a quote or consultation. We never sell, rent, or spam
            your contact information.
          </p>
          <p>
            <strong className="text-slate-900 dark:text-white">Contact:</strong> For any privacy
            questions or data removal requests, email us at{' '}
            <span className="text-emerald-600 dark:text-neon-green font-medium">
              hello@mavgrow.in
            </span>
            .
          </p>
        </div>
      </div>
    </div>
  );
}
