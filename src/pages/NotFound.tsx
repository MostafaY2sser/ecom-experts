import React from 'react';
import { Link } from 'react-router-dom';

export const NotFound: React.FC = () => {
  return (
    <div className="min-h-screen bg-bg/30 flex flex-col items-center justify-center p-6 text-center">
      <div className="space-y-4 max-w-md">
        <h1 className="text-8xl font-black text-primary tracking-tighter">
          404
        </h1>
        <h2 className="text-2xl font-bold text-primary">
          Page Not Found
        </h2>
        <p className="text-sm text-muted-foreground">
          The page you are looking for does not exist or has been moved.
        </p>
        <Link to="/" className="inline-block mt-4 bg-primary text-white px-4 py-2 rounded-md">
            Back to Home
        </Link>
      </div>
    </div>
  );
};
export default NotFound;
