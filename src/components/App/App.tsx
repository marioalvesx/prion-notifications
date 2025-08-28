import React from 'react';
import { Route, Routes } from 'react-router-dom';
import { AppRootProps } from '@grafana/data';
import { ROUTES } from '../../constants';
import PageOne from '../../pages/PageOne';
import PageTwo from '../../pages/PageTwo';

function App(props: AppRootProps) {
  return (
    <Routes>
      <Route path={ROUTES.Two} element={<PageTwo />} />
      <Route path={ROUTES.One} element={<PageOne />} />
      <Route path="*" element={<PageOne />} />
    </Routes>
  );
}

export default App;
