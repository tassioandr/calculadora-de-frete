
import React from 'react';

const CalculatorIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 15.75V18m-7.5-6.75h.008v.008H8.25v-.008Zm0 3h.008v.008H8.25v-.008Zm0 3h.008v.008H8.25v-.008Zm3-6h.008v.008H11.25v-.008Zm0 3h.008v.008H11.25v-.008Zm0 3h.008v.008H11.25v-.008Zm3-6h.008v.008H14.25v-.008Zm0 3h.008v.008H14.25v-.008Zm0-15a2.25 2.25 0 0 0-2.25 2.25v15A2.25 2.25 0 0 0 12 21.75h5.25a2.25 2.25 0 0 0 2.25-2.25V4.5A2.25 2.25 0 0 0 17.25 2.25H12Z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 2.25H6a2.25 2.25 0 0 0-2.25 2.25v15A2.25 2.25 0 0 0 6 21.75h2.25m0-19.5V21.75" />
  </svg>
);

export default CalculatorIcon;
