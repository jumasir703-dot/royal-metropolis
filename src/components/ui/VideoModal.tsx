import React, { useEffect } from 'react';
import { X, Calendar, MessageCircle } from 'lucide-react';
import { SCHOOL_CONFIG, buildWhatsAppUrl } from '@/src/config/schoolConfig';
import { Button } from './Button';
import { SmartImage } from './SmartImage';

interface VideoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

function getYouTubeEmbedUrl(rawUrl: string): string | null {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.hostname.includes('youtube.com')) {
      if (parsed.pathname.startsWith('/embed/')) return rawUrl;
      const vid = parsed.searchParams.get('v');
      if (vid) return `https://www.youtube.com/embed/${vid}?autoplay=1&rel=0`;
    }
    if (parsed.hostname.includes('youtu.be')) {
      const vid = parsed.pathname.replace('/', '');
      if (vid) return `https://www.youtube.com/embed/${vid}?autoplay=1&rel=0`;
    }
  } catch {
    return null;
  }
  return null;
}

export const VideoModal: React.FC<VideoModalProps> = ({ isOpen, onClose }) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const videoUrl = SCHOOL_CONFIG.VIDEO_URL.trim();
  const youtubeEmbed = videoUrl ? getYouTubeEmbedUrl(videoUrl) : null;
  const waTourUrl = buildWhatsAppUrl(
    SCHOOL_CONFIG.contact.whatsappNumber,
    'Hello Royal Metropolis, I would like to book a campus tour in Konate.'
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#071B3A]/85 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="video-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl rounded-xl bg-white overflow-hidden shadow-2xl border border-[#DCE8E2]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#DCE8E2]">
          <h3
            id="video-modal-title"
            className="font-display font-bold text-[#071B3A] text-base sm:text-lg"
          >
            {videoUrl ? 'Royal Metropolis Virtual Campus Tour' : 'Book a Campus Tour'}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-10 h-10 rounded-full flex items-center justify-center text-[#3C4B62] hover:bg-[#F0F7F4] hover:text-[#071B3A] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {youtubeEmbed ? (
          <div className="aspect-video w-full bg-black">
            <iframe
              src={youtubeEmbed}
              title="Royal Metropolis Virtual Tour"
              className="w-full h-full"
              allow="autoplay; encrypted-media; picture-in-picture"
              allowFullScreen
            />
          </div>
        ) : videoUrl ? (
          <div className="aspect-video w-full bg-black">
            <video
              src={videoUrl}
              controls
              autoPlay
              playsInline
              className="w-full h-full object-contain"
            />
          </div>
        ) : (
          <div className="grid md:grid-cols-2">
            <SmartImage
              slot={SCHOOL_CONFIG.images.virtualTourPoster}
              slotName="Royal Metropolis Campus"
              className="aspect-[16/10] md:aspect-auto md:h-full"
            />
            <div className="p-6 sm:p-8 flex flex-col justify-center">
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#0E8A8F]">
                Konate Campus Visits
              </p>
              <h4 className="mt-2 font-display text-2xl font-bold text-[#071B3A]">
                Experience Our Classrooms and Boarding Wings in Person
              </h4>
              <p className="mt-3 text-sm sm:text-[15px] leading-[1.65] text-[#3C4B62]">
                Our campus walkthrough video is being updated for the 2027 intake.
                Parents are welcome to tour Royal Metropolis Monday through Saturday
                with our Leadership team.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button
                  href="#apply"
                  variant="primary-green"
                  onClick={onClose}
                >
                  <Calendar className="w-4 h-4" aria-hidden="true" />
                  Schedule Visit in Application
                </Button>
                <Button
                  href={waTourUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="outline-navy"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  Message on WhatsApp
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
