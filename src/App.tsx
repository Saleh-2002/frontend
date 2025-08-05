import React from 'react';
import { useRoutes } from 'react-router-dom';
import routes from 'virtual:generated-pages-react';

export default function App() {
  
  const element = useRoutes(routes);
  return element;
}

