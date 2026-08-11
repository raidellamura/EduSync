import { useState, useEffect } from "react";

/**
 * Retorna true quando a largura da viewport é menor que o breakpoint informado.
 * Uso: const isMobile = useIsMobile(); // breakpoint padrão: 768px
 */
export default function useIsMobile(breakpoint = 768) {
  const [isMobile, setIsMobile] = useState(
    typeof window !== "undefined" ? window.innerWidth < breakpoint : false,
  );

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < breakpoint);
    window.addEventListener("resize", handleResize);
    handleResize();
    return () => window.removeEventListener("resize", handleResize);
  }, [breakpoint]);

  return isMobile;
}
