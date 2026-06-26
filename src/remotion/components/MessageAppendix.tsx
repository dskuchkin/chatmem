import React from "react";
import { Side } from "../../lib/types";

// Exact bubble tail ("appendix") paths from Telegram Web A (Ajaxy/telegram-tt).
const OWN_D =
  "M6 17H0V0c.193 2.84.876 5.767 2.05 8.782.904 2.325 2.446 4.485 4.625 6.48A1 1 0 016 17z";
const NOT_OWN_D =
  "M3 17h6V0c-.193 2.84-.876 5.767-2.05 8.782-.904 2.325-2.446 4.485-4.625 6.48A1 1 0 013 17z";

interface Props {
  side: Side;
  color: string;
}

export const MessageAppendix: React.FC<Props> = ({ side, color }) => {
  const isLeft = side === "left";
  return (
    <svg
      width={11}
      height={24}
      viewBox="0 0 9 20"
      style={{
        position: "absolute",
        bottom: 0,
        [isLeft ? "left" : "right"]: -9,
        filter: "drop-shadow(0 1px 0.5px rgba(0,0,0,0.13))",
      }}
    >
      <path d={isLeft ? NOT_OWN_D : OWN_D} fill={color} />
    </svg>
  );
};
