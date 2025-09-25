import React, { useState, useEffect } from 'react';
import { ExclamationTriangleIcon } from './icons/ExclamationTriangleIcon';
import { XMarkIcon } from './icons/XMarkIcon';

interface NotificationProps {
  notification: { message: string; severity: 'warning' | 'critical' } | null;
  onClose: () => void;
}

const Notification: React.FC<NotificationProps> = ({ notification, onClose }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (notification) {
      setIsVisible(true);
    } else {
      setIsVisible(false);
    }
  }, [notification]);

  const handleClose = () => {
    setIsVisible(false);
    setTimeout(onClose, 500); 
  };
  
  if (!notification && !isVisible) return null;

  const { message, severity } = notification || { message: '', severity: 'warning' };

  const styles = {
    warning: {
      wrapper: 'bg-amber-50 border-amber-400',
      icon: 'text-amber-500',
      title: 'text-amber-800',
      text: 'text-amber-700',
      button: 'bg-amber-50 text-amber-500 hover:text-amber-600 focus:ring-amber-500',
    },
    critical: {
      wrapper: 'bg-rose-50 border-rose-400',
      icon: 'text-rose-500',
      title: 'text-rose-800',
      text: 'text-rose-700',
      button: 'bg-rose-50 text-rose-500 hover:text-rose-600 focus:ring-rose-500',
    }
  };
  
  const currentStyle = styles[severity];
  const title = severity === 'critical' ? 'Critical Alert' : 'Wellness Alert';

  return (
    <div 
      role="alert"
      aria-live="assertive"
      className={`fixed top-24 right-4 md:right-8 z-50 transform transition-all duration-500 ease-in-out ${isVisible ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'}`}
    >
      <div className={`max-w-sm w-full shadow-lg rounded-lg pointer-events-auto ring-1 ring-black ring-opacity-5 overflow-hidden border-l-4 ${currentStyle.wrapper}`}>
        <div className="p-4">
          <div className="flex items-start">
            <div className="flex-shrink-0">
              <ExclamationTriangleIcon className={`h-6 w-6 ${currentStyle.icon}`} aria-hidden="true" />
            </div>
            <div className="ml-3 w-0 flex-1 pt-0.5">
              <p className={`text-sm font-bold ${currentStyle.title}`}>{title}</p>
              <p className={`mt-1 text-sm ${currentStyle.text}`}>{message}</p>
            </div>
            <div className="ml-4 flex-shrink-0 flex">
              <button
                type="button"
                className={`inline-flex rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 ${currentStyle.button}`}
                onClick={handleClose}
              >
                <span className="sr-only">Close</span>
                <XMarkIcon className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Notification;