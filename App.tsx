import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Layout from '@/components/Layout';
import Home from '@/pages/Home';
import About from '@/pages/About';
import PianoLessons from '@/pages/PianoLessons';
import ChildrensLessons from '@/pages/ChildrensLessons';
import AdultsLessons from '@/pages/AdultsLessons';
import Contact from '@/pages/Contact';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/piano-lessons" element={<PianoLessons />} />
          <Route path="/children-piano-lessons" element={<ChildrensLessons />} />
          <Route path="/adult-piano-lessons" element={<AdultsLessons />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Home />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
