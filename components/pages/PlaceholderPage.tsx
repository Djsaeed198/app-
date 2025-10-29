import React from 'react';

interface PlaceholderPageProps {
  title: string;
}

const PlaceholderPage: React.FC<PlaceholderPageProps> = ({ title }) => {
  return (
    <div className="bg-slate-800/50 border border-slate-700/50 rounded-2xl p-8 text-center">
      <h1 className="text-4xl font-extrabold text-white mb-4">{title}</h1>
      <p className="text-slate-300 text-lg">
        این صفحه در حال ساخت است.
      </p>
       <div className="mt-8">
            <svg className="w-24 h-24 text-slate-600 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"></path></svg>
       </div>
    </div>
  );
};

export default PlaceholderPage;