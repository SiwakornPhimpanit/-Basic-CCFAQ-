import plus from "/src/assets/images/icon-plus.svg";
import minus from "/src/assets/images/icon-minus.svg";
import { useState } from "react";

export default function AccordionItem({ question, children }) {
  const [expandState, expandChange] = useState(false);

  return (
    <div
      className={`accordion-item border-t border-(--purple100) flex flex-col ${expandState ? "h-fit" : "max-h-fit"} transition-all transition-discrete duration-500 text-(--purple950) font-semibold text-[16px]  self-start w-full `}
    >
      <div className="flex justify-between py-2">
        <p className="">{question}</p>
        <img
          className="w-7 h-7"
          onClick={() => expandChange(!expandState)}
          src={expandState ? minus : plus}
          alt=""
        />
      </div>
      <div
        className={`content ${expandState ? "opacity-100 max-h-96" : "opacity-0 max-h-0 overflow-hidden"} transition-all transition-discrete duration-300 font-normal indent-8`}
      >
        {children}
      </div>
    </div>
  );
}
