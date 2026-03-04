import { useRef, useCallback } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Keyboard, Mousewheel } from 'swiper/modules';
import { useApp } from '../../context/AppContext';
import { useSound } from '../../context/SoundContext';
import { slidesConfig } from '../../data/slides';

// Slides
import IntroSlide from '../slides/IntroSlide';
import StatSlide from '../slides/StatSlide';
import PhotoSlide from '../slides/PhotoSlide';
import ChartSlide from '../slides/ChartSlide';
import TransitionSlide from '../slides/TransitionSlide';
import QuizSlide from '../slides/QuizSlide';
import MemorySlide from '../slides/MemorySlide';
import TrueFalseSlide from '../slides/TrueFalseSlide';
import FinalSlide from '../slides/FinalSlide';

import 'swiper/css';

const slideComponents = {
  intro: IntroSlide,
  stat: StatSlide,
  photo: PhotoSlide,
  chart: ChartSlide,
  transition: TransitionSlide,
  quiz: QuizSlide,
  memory: MemorySlide,
  trueFalse: TrueFalseSlide,
  final: FinalSlide,
};

export default function SlideContainer() {
  const { setSlide, isSlideBlocked, currentSlide } = useApp();
  const { sfx } = useSound();
  const swiperRef = useRef(null);

  const handleSlideChange = useCallback(
    (swiper) => {
      setSlide(swiper.activeIndex);
      sfx.playSwipe();
    },
    [setSlide, sfx]
  );

  // Permettre la navigation vers la slide suivante depuis les slides de jeu
  const goToNext = useCallback(() => {
    if (swiperRef.current) {
      swiperRef.current.slideNext();
    }
  }, []);

  return (
    <Swiper
      onSwiper={(swiper) => {
        swiperRef.current = swiper;
      }}
      onSlideChange={handleSlideChange}
      direction="vertical"
      modules={[Keyboard, Mousewheel]}
      keyboard={{ enabled: true }}
      mousewheel={{ sensitivity: 1 }}
      allowTouchMove={!isSlideBlocked}
      speed={600}
      style={{ width: '100%', height: '100%' }}
    >
      {slidesConfig.map((slide, index) => {
        const SlideComponent = slideComponents[slide.type];
        if (!SlideComponent) return null;

        return (
          <SwiperSlide key={slide.id}>
            <SlideComponent
              {...slide.props}
              isActive={currentSlide === index}
              goToNext={goToNext}
            />
          </SwiperSlide>
        );
      })}
    </Swiper>
  );
}
