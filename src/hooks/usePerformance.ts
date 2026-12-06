import { useState, useEffect, useCallback } from 'react';

interface PerformanceMetrics {
  loadTime: number;
  renderTime: number;
  memoryUsage: number;
  networkLatency: number;
}

export function usePerformance() {
  const [metrics, setMetrics] = useState<PerformanceMetrics>({
    loadTime: 0,
    renderTime: 0,
    memoryUsage: 0,
    networkLatency: 0
  });

  const [isOptimized, setIsOptimized] = useState(false);

  useEffect(() => {
    measurePerformance();
    optimizePerformance();
  }, []);

  const measurePerformance = useCallback(() => {
    // Measure page load time
    const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
    const loadTime = navigation.loadEventEnd - navigation.fetchStart;

    // Measure memory usage (if available)
    const memoryInfo = (performance as any).memory;
    const memoryUsage = memoryInfo ? memoryInfo.usedJSHeapSize / 1024 / 1024 : 0;

    setMetrics(prev => ({
      ...prev,
      loadTime,
      memoryUsage
    }));
  }, []);

  const optimizePerformance = useCallback(() => {
    // Enable performance optimizations
    
    // 1. Preload critical resources
    const criticalResources = [
      '/src/pages/Dashboard.tsx',
      '/src/pages/Bills.tsx',
      '/src/pages/Transfer.tsx'
    ];

    criticalResources.forEach(resource => {
      const link = document.createElement('link');
      link.rel = 'modulepreload';
      link.href = resource;
      document.head.appendChild(link);
    });

    // 2. Enable service worker for caching
    if ('serviceWorker' in navigator && !isStackBlitzEnvironment()) {
      navigator.serviceWorker.register('/sw.js').catch(console.error);
    }

    // 3. Optimize images with lazy loading
    const images = document.querySelectorAll('img');
    images.forEach(img => {
      if (!img.loading) {
        img.loading = 'lazy';
      }
    });

    setIsOptimized(true);
  }, []);

  const isStackBlitzEnvironment = useCallback(() => {
    // Check if running in StackBlitz/Webcontainer environment
    return (
      window.location.hostname === 'localhost' ||
      window.location.hostname.includes('stackblitz') ||
      window.location.hostname.includes('webcontainer') ||
      typeof window !== 'undefined' && window.navigator.userAgent.includes('StackBlitz')
    );
  }, []);

  const measureRenderTime = useCallback((componentName: string) => {
    const startTime = performance.now();
    
    return () => {
      const endTime = performance.now();
      const renderTime = endTime - startTime;
      
      setMetrics(prev => ({
        ...prev,
        renderTime: Math.max(prev.renderTime, renderTime)
      }));

      // Log slow renders in development
      if (process.env.NODE_ENV === 'development' && renderTime > 16) {
        console.warn(`Slow render detected in ${componentName}: ${renderTime.toFixed(2)}ms`);
      }
    };
  }, []);

  const preloadRoute = useCallback((route: string) => {
    // Preload route components
    import(`../pages/${route}.tsx`).catch(console.error);
  }, []);

  const optimizeImages = useCallback(() => {
    // Convert images to WebP format if supported
    const supportsWebP = () => {
      const canvas = document.createElement('canvas');
      return canvas.toDataURL('image/webp').indexOf('data:image/webp') === 0;
    };

    if (supportsWebP()) {
      const images = document.querySelectorAll('img[src$=".jpg"], img[src$=".png"]');
      images.forEach(img => {
        const src = img.getAttribute('src');
        if (src) {
          img.setAttribute('src', src.replace(/\.(jpg|png)$/, '.webp'));
        }
      });
    }
  }, []);

  return {
    metrics,
    isOptimized,
    measureRenderTime,
    preloadRoute,
    optimizeImages
  };
}