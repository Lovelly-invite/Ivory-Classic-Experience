
import { useState } from 'react';
import { InvitationCard } from './components/InvitationCard';
import { Timeline } from './components/Timeline';
import { Gallery } from './components/Gallery';
import { RSVP } from './components/RSVP';
import { Cover } from './components/Cover';
import { AudioPlayer } from './components/AudioPlayer';
import './App.css';

function App() {
  const [isOpened, setIsOpened] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  const handleOpen = () => {
    setIsOpened(true);
    setIsPlaying(true);
  };

  return (
    <div className="App">
      <Cover isOpened={isOpened} onOpen={handleOpen} />
      
      <div style={{ 
        height: isOpened ? 'auto' : '100vh', 
        overflow: isOpened ? 'visible' : 'hidden' 
      }}>
        <InvitationCard />
        <Timeline />
        <Gallery />
        <RSVP />
      </div>

      <AudioPlayer isPlaying={isPlaying} onToggle={() => setIsPlaying(!isPlaying)} />
    </div>
  );
}

export default App;
