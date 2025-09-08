import React, {useRef, useEffect} from 'react';
import gsap from 'gsap';

import Home from './pages/Home';

const App = () => {
  const boxRef = useRef(null);

  useEffect(() => {
    gsap.to(boxRef.current, { x: 100, duration: 1 });
  }, []);

  return (
    <Home></Home>
  )
}

export default App