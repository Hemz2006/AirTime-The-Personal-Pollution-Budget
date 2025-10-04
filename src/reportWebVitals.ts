     const reportWebVitals = (onPerfEntry?: any) => {
       if (onPerfEntry && onPerfEntry instanceof Function) {
         import('web-vitals').then(({ getCLS, getFID, getFCP, getLCP, getTTFB }) => {
           getCLS(onPerfEntry);
           getFID(onPerfEntry);
           getFCP(onPerfEntry);
           getLCP(onPerfEntry);
           getTTFB(onPerfEntry);
           // Optional: Report to analytics (e.g., Google Analytics)
           // onPerfEntry({ name: 'CLS', value: CLS });
         }).catch(err => {
           console.error('Error loading web-vitals', err);
         });
       }
     };

     export default reportWebVitals;
     