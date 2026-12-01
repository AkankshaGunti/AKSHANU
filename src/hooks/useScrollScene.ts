import { useCallback, useEffect, useRef, useState } from 'react';
import { CHAPTERS, CONCEPTS, SEAM_STATES } from '../content/catalog';
import { ScrollTrigger } from '../lib/gsap';
import { scrollBehavior } from '../lib/motion';
import { sceneState } from '../three/sceneState';

export function useScrollScene() {
  const [chapter, setChapter] = useState(0);
  const [seamIndex, setSeamIndex] = useState(0);
  const [editIndex, setEditIndex] = useState(0);
  const seamBarRef = useRef<HTMLElement>(null);
  const editTrigger = useRef<ScrollTrigger | null>(null);

  useEffect(() => {
    const progress = CHAPTERS.map(() => 0);
    const triggers: ScrollTrigger[] = [];
    let lastChapter = -1;
    let lastSeam = -1;
    let lastEdit = -1;

    const sumChapters = () => {
      sceneState.chapter = progress.reduce((a, b) => a + b, 0);
      const rounded = Math.round(sceneState.chapter);
      if (rounded !== lastChapter) {
        lastChapter = rounded;
        setChapter(rounded);
      }
    };

    CHAPTERS.slice(1).forEach((c, i) => {
      const update = (self: ScrollTrigger) => {
        progress[i + 1] = self.progress;
        sumChapters();
      };
      triggers.push(ScrollTrigger.create({ trigger: `#${c.id}`, start: 'top bottom', end: 'top top', onUpdate: update, onRefresh: update }));
    });

    const seamSteps = SEAM_STATES.length - 1;
    const updateSeam = (self: ScrollTrigger) => {
      sceneState.seam = self.progress;
      if (seamBarRef.current) seamBarRef.current.style.width = `${self.progress * 100}%`;
      const index = Math.min(seamSteps, Math.floor(self.progress * seamSteps + 0.5));
      if (index !== lastSeam) {
        lastSeam = index;
        setSeamIndex(index);
      }
    };
    triggers.push(ScrollTrigger.create({ trigger: '#seam', start: 'top top', end: 'bottom bottom', onUpdate: updateSeam, onRefresh: updateSeam }));

    const editSteps = CONCEPTS.length - 1;
    const updateEdit = (self: ScrollTrigger) => {
      sceneState.edit = self.progress;
      const index = Math.round(self.progress * editSteps);
      if (index !== lastEdit) {
        lastEdit = index;
        setEditIndex(index);
      }
    };
    const edit = ScrollTrigger.create({ trigger: '#edit', start: 'top top', end: 'bottom bottom', onUpdate: updateEdit, onRefresh: updateEdit });
    editTrigger.current = edit;
    triggers.push(edit);

    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    return () => triggers.forEach((t) => t.kill());
  }, []);

  const scrollToConcept = useCallback((index: number) => {
    const trigger = editTrigger.current;
    if (!trigger) return;
    const top = trigger.start + (trigger.end - trigger.start) * (index / (CONCEPTS.length - 1)) + 1;
    window.scrollTo({ top, behavior: scrollBehavior() });
  }, []);

  return { chapter, seamIndex, editIndex, seamBarRef, scrollToConcept };
}
