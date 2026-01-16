import {createBrowserRouter, Route, createRoutesFromElements, RouterProvider} from 'react-router-dom'
import Home from './Pages/Home';
import About from './Pages/About';
import RootLayout from './layouts/RootLayout';
import HelpLayout from './layouts/HelpLayout';
import Contact, { contactAction } from './Pages/help/Contact';
import Faq from './Pages/help/Faq';
import NotFound from './Pages/NotFound';
import Careers, { careersLoader } from './Pages/Careers';
import CareersLayout from './layouts/CareersLayout';
import CareerDetails, { careerDetailsLoader } from './Pages/careers/CareerDetails';
import CareersError from './Pages/careers/CareersError';

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path='/' element={<RootLayout />}>
      <Route index element={<Home />} />
      <Route path='about' element={<About />} />

      <Route path='help' element={<HelpLayout />}>
        <Route path='faq' element={<Faq />}/>
        <Route path='contact' element={<Contact />} action={contactAction} />
      </Route>

      <Route path='careers' element={<CareersLayout />} errorElement={<CareersError />}>
        <Route index element={<Careers />} loader={careersLoader} />
        <Route path=":id" element={<CareerDetails />} loader={careerDetailsLoader} />
      </Route>

      <Route path='*' element={<NotFound />} />
    </Route>
  ),
  {
    basename: process.env.PUBLIC_URL
  }
)

function App() {
  return (
      <RouterProvider router={router} />
  );
}

export default App;
