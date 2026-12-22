import React, { useState, useEffect } from 'react';
import { 
  Images, 
  MapPin, 
  Calendar, 
  Clock,
  Maximize2, 
  X, 
  ChevronLeft, 
  ChevronRight, 
  Compass
} from 'lucide-react';
import { Language } from '../types';
import { translations } from '../data/translations';
import { galleryItems } from '../data/content';

interface FieldworkGalleryProps {
  language: Language;
}

export const FieldworkGallery: React.FC<FieldworkGalleryProps> = ({ language }) => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [activeLightboxIndex, setActiveLightboxIndex] = useState<number | null>(null);
  const t = translations[language];

  const filteredItems = galleryItems.filter((item) => {
    if (activeCategory === 'all') return true;
    return item.category === activeCategory;
  });

  const openLightbox = (index: number) => {
    setActiveLightboxIndex(index);
  };

  const closeLightbox = () => {
    setActiveLightboxIndex(null);
  };

  const nextImage = () => {
    if (activeLightboxIndex !== null) {
      setActiveLightboxIndex((activeLightboxIndex + 1) % filteredItems.length);
    }
  };

  const prevImage = () => {
    if (activeLightboxIndex !== null) {
      setActiveLightboxIndex((activeLightboxIndex - 1 + filteredItems.length) % filteredItems.length);
    }
  };

  useEffect(() => {
    if (activeLightboxIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setActiveLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setActiveLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeLightboxIndex, filteredItems.length]);

  const activePhoto = activeLightboxIndex !== null ? filteredItems[activeLightboxIndex] : null;

  return (
    <section id="gallery" className="py-20 relative bg-slate-50/60 dark:bg-slate-900/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-teal-100 dark:bg-teal-950/60 text-teal-800 dark:text-teal-300 border border-teal-200 dark:border-teal-800 mb-3">
            <Images className="w-3.5 h-3.5" />
            <span>{t.gallery.badge}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            {t.gallery.title}
          </h2>
          <p className="mt-3 text-slate-600 dark:text-slate-300 text-sm sm:text-base">
            {t.gallery.subtitle}
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          <button
            onClick={() => {
              setActiveCategory('all');
              setActiveLightboxIndex(null);
            }}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
              activeCategory === 'all'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-200/70 dark:border-slate-700/70'
            }`}
          >
            {t.gallery.filterAll}
          </button>
          <button
            onClick={() => {
              setActiveCategory('verification');
              setActiveLightboxIndex(null);
            }}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
              activeCategory === 'verification'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-200/70 dark:border-slate-700/70'
            }`}
          >
            {t.gallery.filterVerification}
          </button>
          <button
            onClick={() => {
              setActiveCategory('guidance');
              setActiveLightboxIndex(null);
            }}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
              activeCategory === 'guidance'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-200/70 dark:border-slate-700/70'
            }`}
          >
            {t.gallery.filterGuidance}
          </button>
          <button
            onClick={() => {
              setActiveCategory('awareness');
              setActiveLightboxIndex(null);
            }}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
              activeCategory === 'awareness'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-200/70 dark:border-slate-700/70'
            }`}
          >
            {language === 'en' ? 'Awareness Programs' : 'అవగాహన సదస్సులు'}
          </button>
          <button
            onClick={() => {
              setActiveCategory('education');
              setActiveLightboxIndex(null);
            }}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
              activeCategory === 'education'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-200/70 dark:border-slate-700/70'
            }`}
          >
            {language === 'en' ? 'School & Digital Literacy' : 'డిజిటల్ & కంప్యూటర్ విద్య'}
          </button>
          <button
            onClick={() => {
              setActiveCategory('skills');
              setActiveLightboxIndex(null);
            }}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
              activeCategory === 'skills'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-200/70 dark:border-slate-700/70'
            }`}
          >
            {language === 'en' ? 'Skill Demonstrations' : 'నైపుణ్య ప్రదర్శనలు'}
          </button>
          <button
            onClick={() => {
              setActiveCategory('survey');
              setActiveLightboxIndex(null);
            }}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
              activeCategory === 'survey'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-200/70 dark:border-slate-700/70'
            }`}
          >
            {language === 'en' ? 'Door-to-Door Surveys' : 'ఇంటింటి సర్వేలు'}
          </button>
          <button
            onClick={() => {
              setActiveCategory('interaction');
              setActiveLightboxIndex(null);
            }}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
              activeCategory === 'interaction'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-200/70 dark:border-slate-700/70'
            }`}
          >
            {language === 'en' ? 'Community Interaction' : 'సమాజ ముఖాముఖి'}
          </button>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((photo, index) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => openLightbox(index)}
              className="group text-left cursor-pointer rounded-2xl overflow-hidden bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700/80 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
            >
              {/* Photo Frame */}
              <div className="relative h-64 w-full overflow-hidden bg-slate-100 dark:bg-slate-900">
                <img
                  src={photo.imageSrc}
                  alt={language === 'en' ? photo.title : photo.titleTe}
                  loading="lazy"
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
                
                {/* Hover overlay with zoom icon */}
                <div className="absolute inset-0 bg-slate-950/35 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <div className="px-3.5 py-2 rounded-full bg-white/95 text-slate-900 flex items-center gap-1.5 shadow-md text-xs font-semibold">
                    <Maximize2 className="w-4 h-4 text-emerald-600" />
                    <span>{t.gallery.viewFull}</span>
                  </div>
                </div>
              </div>

              {/* Card Meta & Caption */}
              <div className="p-4 sm:p-5 space-y-2 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500 dark:text-slate-400">
                    <span className="flex items-center gap-1 truncate">
                      <Calendar className="w-3 h-3 shrink-0" />
                      <span>{photo.date}</span>
                    </span>
                    <span className="text-emerald-700 dark:text-emerald-400 font-semibold uppercase text-[10px] tracking-wider shrink-0">
                      {language === 'en'
                        ? photo.categoryLabel || photo.category
                        : photo.categoryLabelTe || photo.category}
                    </span>
                  </div>

                  <h3 className="text-sm font-bold text-slate-900 dark:text-white leading-snug group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                    {language === 'en' ? photo.title : photo.titleTe}
                  </h3>

                  <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-3 leading-relaxed">
                    {language === 'en' ? photo.description : photo.descriptionTe}
                  </p>
                </div>

                <div className="pt-2.5 mt-2 border-t border-slate-100 dark:border-slate-700/60 flex items-center gap-1.5 text-[11px] text-slate-500 dark:text-slate-400">
                  <MapPin className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  <span className="truncate">{photo.location}</span>
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Interactive Lightbox Modal */}
        {activePhoto && activeLightboxIndex !== null && (
          <div
            className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-3 sm:p-6"
            onClick={closeLightbox}
            role="dialog"
            aria-modal="true"
            aria-label={language === 'en' ? activePhoto.title : activePhoto.titleTe}
          >
            {/* Close Button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                closeLightbox();
              }}
              className="absolute top-4 right-4 sm:top-5 sm:right-5 p-2.5 rounded-full bg-white/15 hover:bg-white/25 text-white transition-colors cursor-pointer z-20"
              aria-label="Close modal"
            >
              <X className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>

            {/* Prev Image Button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                prevImage();
              }}
              className="absolute left-2 sm:left-5 top-1/2 -translate-y-1/2 p-2.5 sm:p-3 rounded-full bg-slate-900/70 hover:bg-emerald-600/80 border border-white/15 text-white transition-colors cursor-pointer z-20"
              aria-label="Previous photo"
            >
              <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>

            {/* Next Image Button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                nextImage();
              }}
              className="absolute right-2 sm:right-5 top-1/2 -translate-y-1/2 p-2.5 sm:p-3 rounded-full bg-slate-900/70 hover:bg-emerald-600/80 border border-white/15 text-white transition-colors cursor-pointer z-20"
              aria-label="Next photo"
            >
              <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>

            {/* Modal Content Container */}
            <div
              className="max-w-4xl w-full bg-slate-900 rounded-3xl overflow-hidden border border-slate-700/80 shadow-2xl flex flex-col max-h-[92vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Photo Display - full original uncropped image */}
              <div className="relative bg-black flex items-center justify-center overflow-hidden min-h-[260px] max-h-[58vh]">
                <img
                  src={activePhoto.imageSrc}
                  alt={language === 'en' ? activePhoto.title : activePhoto.titleTe}
                  className="max-h-[58vh] w-auto max-w-full object-contain"
                />
              </div>

              {/* Photo Details & Verified GPS Metadata Drawer */}
              <div className="p-5 sm:p-7 bg-slate-900 text-white space-y-4 border-t border-slate-800">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-bold uppercase tracking-wider text-emerald-400">
                    {language === 'en'
                      ? activePhoto.categoryLabel || activePhoto.category
                      : activePhoto.categoryLabelTe || activePhoto.category}
                  </span>
                  <span className="text-slate-400 font-medium">
                    {activeLightboxIndex + 1} of {filteredItems.length}
                  </span>
                </div>

                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-white leading-tight">
                    {language === 'en' ? activePhoto.title : activePhoto.titleTe}
                  </h3>
                  <p className="mt-2.5 text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {language === 'en' ? activePhoto.description : activePhoto.descriptionTe}
                  </p>
                </div>

                {/* Structured Location & GPS Details Panel */}
                <div className="rounded-2xl bg-slate-800/70 border border-slate-700/70 p-4 space-y-3 text-xs">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-white">
                        {language === 'en' ? 'Location' : 'స్థలం'}
                      </p>
                      <p className="text-slate-300 mt-0.5">{activePhoto.location}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Compass className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-white">
                        {language === 'en' ? 'GPS Map Camera Coordinates' : 'GPS మ్యాప్ కెమెరా కోఆర్డినేట్లు'}
                      </p>
                      <p className="text-emerald-300 font-mono mt-0.5">{activePhoto.coordinates}</p>
                    </div>
                  </div>

                  <div className="pt-2.5 border-t border-slate-700/70 flex flex-wrap items-center gap-x-6 gap-y-2 text-slate-300">
                    <span className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-emerald-400" />
                      <span>{activePhoto.date}</span>
                    </span>
                    {activePhoto.time && (
                      <span className="flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-purple-400" />
                        <span>{activePhoto.time}</span>
                      </span>
                    )}
                  </div>
                </div>

                {/* Fieldwork Category Tags as clean inline metadata */}
                {activePhoto.tags && activePhoto.tags.length > 0 && (
                  <div className="pt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-400">
                    <span className="font-semibold text-slate-300">
                      {language === 'en' ? 'Fieldwork Tags:' : 'వర్గం:'}
                    </span>
                    {activePhoto.tags.map((tag, idx) => (
                      <React.Fragment key={tag}>
                        <span>#{tag}</span>
                        {idx < activePhoto.tags!.length - 1 && (
                          <span aria-hidden="true" className="text-slate-600">·</span>
                        )}
                      </React.Fragment>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
