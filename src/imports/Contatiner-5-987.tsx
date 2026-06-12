export default function Contatiner() {
  return (
    <div className="content-stretch flex flex-col gap-[9px] items-start leading-[0] relative size-full" data-name="contatiner">
      <div className="flex flex-col font-['Geist:Regular',sans-serif] font-normal justify-center relative shrink-0 text-[#0a7b67] text-[14px] tracking-[-0.6px] uppercase w-full">
        <p className="leading-[24px]">How it works</p>
      </div>
      <div className="flex flex-col font-['Geist:Bold',sans-serif] font-bold justify-center relative shrink-0 text-[#1b1e23] text-[0px] tracking-[-2px] w-full">
        <p className="mb-0 text-[40px]">
          <span className="font-['Geist:Bold',sans-serif] font-bold leading-[48px] tracking-[-2px]">Renting the</span>
          <span className="leading-[48px]">{` `}</span>
          <span className="font-['Instrument_Serif:Regular',sans-serif] leading-[48px] not-italic text-[#0a7b67] tracking-[-2px]">safe way,</span>
        </p>
        <p className="leading-[48px] text-[40px]">from start to finish</p>
      </div>
    </div>
  );
}