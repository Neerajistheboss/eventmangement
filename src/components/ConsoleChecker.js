import React, { useEffect, useState } from 'react';

const ConsoleChecker = () => {
  const [errors, setErrors] = useState([]);
  const [warnings, setWarnings] = useState([]);
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    // Store original console methods
    const originalError = console.error;
    const originalWarn = console.warn;
    const originalLog = console.log;

    // Override console methods to capture messages
    console.error = (...args) => {
      setErrors(prev => [...prev, { message: args.join(' '), timestamp: new Date().toISOString() }]);
      originalError.apply(console, args);
    };

    console.warn = (...args) => {
      setWarnings(prev => [...prev, { message: args.join(' '), timestamp: new Date().toISOString() }]);
      originalWarn.apply(console, args);
    };

    console.log = (...args) => {
      setLogs(prev => [...prev, { message: args.join(' '), timestamp: new Date().toISOString() }]);
      originalLog.apply(console, args);
    };

    // Test EmailJS import
    try {
      const emailjs = require('@emailjs/browser');
      console.log('✅ EmailJS imported successfully');
    } catch (error) {
      console.error('❌ EmailJS import failed:', error);
    }

    // Test EmailJS config
    try {
      const { EMAILJS_CONFIG } = require('../config/emailjs');
      console.log('✅ EmailJS config loaded:', EMAILJS_CONFIG);
    } catch (error) {
      console.error('❌ EmailJS config failed:', error);
    }

    // Cleanup function
    return () => {
      console.error = originalError;
      console.warn = originalWarn;
      console.log = originalLog;
    };
  }, []);

  const clearLogs = () => {
    setErrors([]);
    setWarnings([]);
    setLogs([]);
  };

  // Only show in development
  if (process.env.NODE_ENV !== 'development') {
    return null;
  }

  return (
    <div className="fixed bottom-4 right-4 bg-luxury-black/90 backdrop-blur-sm border border-luxury-gold/20 rounded-lg p-4 max-w-sm max-h-96 overflow-auto z-50">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-luxury-gold font-semibold text-sm">Console Checker</h3>
        <button
          onClick={clearLogs}
          className="text-luxury-cream/60 hover:text-luxury-cream text-xs"
        >
          Clear
        </button>
      </div>
      
      {errors.length > 0 && (
        <div className="mb-3">
          <h4 className="text-red-400 font-medium text-xs mb-1">Errors ({errors.length})</h4>
          <div className="space-y-1">
            {errors.slice(-3).map((error, index) => (
              <div key={index} className="text-red-300 text-xs bg-red-900/20 p-2 rounded">
                {error.message}
              </div>
            ))}
          </div>
        </div>
      )}
      
      {warnings.length > 0 && (
        <div className="mb-3">
          <h4 className="text-yellow-400 font-medium text-xs mb-1">Warnings ({warnings.length})</h4>
          <div className="space-y-1">
            {warnings.slice(-3).map((warning, index) => (
              <div key={index} className="text-yellow-300 text-xs bg-yellow-900/20 p-2 rounded">
                {warning.message}
              </div>
            ))}
          </div>
        </div>
      )}
      
      {logs.length > 0 && (
        <div>
          <h4 className="text-green-400 font-medium text-xs mb-1">Logs ({logs.length})</h4>
          <div className="space-y-1">
            {logs.slice(-3).map((log, index) => (
              <div key={index} className="text-green-300 text-xs bg-green-900/20 p-2 rounded">
                {log.message}
              </div>
            ))}
          </div>
        </div>
      )}
      
      {errors.length === 0 && warnings.length === 0 && logs.length === 0 && (
        <p className="text-luxury-cream/60 text-xs">No console messages yet</p>
      )}
    </div>
  );
};

export default ConsoleChecker; 