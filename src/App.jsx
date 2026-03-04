import { AppProvider } from './context/AppContext';
import { SoundProvider } from './context/SoundContext';
import SlideContainer from './components/layout/SlideContainer';
import ProgressBar from './components/layout/ProgressBar';
import AudioToggle from './components/layout/AudioToggle';

function App() {
  return (
    <AppProvider>
      <SoundProvider>
        <div className="app">
          <ProgressBar />
          <AudioToggle />
          <SlideContainer />
        </div>
      </SoundProvider>
    </AppProvider>
  );
}

export default App;
