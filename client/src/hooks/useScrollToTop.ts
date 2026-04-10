import { useEffect } from 'react';
import { useLocation } from 'wouter';

/**
 * Hook que rola automaticamente para o topo da página quando a rota muda
 * Útil para melhorar a experiência do usuário ao navegar entre páginas
 */
export function useScrollToTop() {
  const [location] = useLocation();

  useEffect(() => {
    // Rolar para o topo com comportamento suave
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'smooth',
    });
  }, [location]);
}

/**
 * Função utilitária para rolar para o topo em qualquer momento
 * Pode ser chamada diretamente em event handlers
 */
export function scrollToTop() {
  window.scrollTo({
    top: 0,
    left: 0,
    behavior: 'smooth',
  });
}
