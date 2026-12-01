import { useCallback, useEffect, useRef, useState } from 'react';
import { Cursor } from '../components/Cursor';
import { Footer } from '../components/Footer';
import { MobileMenu } from '../components/MobileMenu';
import { Nav } from '../components/Nav';
import { SceneLayers } from '../components/SceneLayers';
import { ShapeSymbols } from '../components/ShapeIcon';
import type { Concept, EnquiryDraft } from '../content/types';
import { DEFAULT_DRAFT } from '../features/enquiry/options';
import { useReveal } from '../hooks/useReveal';
import { useScrollScene } from '../hooks/useScrollScene';
import { useTheme } from '../hooks/useTheme';
import { useWorld } from '../hooks/useWorld';
import { scrollToSection } from '../lib/motion';
import { readSceneTokens } from '../lib/theme';
import { Build } from '../sections/Build';
import { Craft } from '../sections/Craft';
import { Edit } from '../sections/Edit';
import { Enquire } from '../sections/Enquire';
import { Hero } from '../sections/Hero';
import { Seam } from '../sections/Seam';
import { Story } from '../sections/Story';

export function App() {
  const { dark, toggle } = useTheme();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const world = useWorld(canvasRef);
  const { chapter, seamIndex, editIndex, seamBarRef, scrollToConcept } = useScrollScene();
  const [menuOpen, setMenuOpen] = useState(false);
  const [draft, setDraft] = useState<EnquiryDraft>(DEFAULT_DRAFT);
  const firstBox = useRef(true);
  useReveal();

  useEffect(() => {
    world.current?.applyTheme(readSceneTokens());
  }, [dark, world]);

  const { shape, chocolate, topping } = draft;
  useEffect(() => {
    world.current?.setBox({ shape, chocolate, topping }, firstBox.current);
    firstBox.current = false;
  }, [shape, chocolate, topping, world]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const enquireAbout = useCallback((concept: Concept) => {
    setDraft((current) => ({ ...current, ...concept.enquiryPreset }));
    scrollToSection('build');
  }, []);

  return (
    <>
      <ShapeSymbols />
      <SceneLayers canvasRef={canvasRef} />
      <Nav chapter={chapter} dark={dark} menuOpen={menuOpen} onToggleTheme={toggle} onToggleMenu={() => setMenuOpen((open) => !open)} />
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
      <main>
        <Hero />
        <Craft />
        <Seam activeIndex={seamIndex} barRef={seamBarRef} />
        <Edit activeIndex={editIndex} onSelect={scrollToConcept} onEnquire={enquireAbout} />
        <Build draft={draft} onChange={setDraft} />
        <Story />
        <Enquire />
      </main>
      <Footer />
      <Cursor />
    </>
  );
}
