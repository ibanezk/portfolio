import React from "react";
import { useStardustCanvas } from "../hooks/useStardustCanvas";

export const StardustCanvas: React.FC = () => {
  const canvasRef = useStardustCanvas();

  return <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none z-[1]" />;
};
