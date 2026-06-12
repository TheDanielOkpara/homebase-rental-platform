import imgContainer from "figma:asset/e93d12ea148e6f48ba8f907abe438324818d15c3.png";

function Container2() {
  return (
    <div className="bg-[#dffad1] content-stretch flex gap-[2px] items-center justify-center px-[6px] relative rounded-[100000000px] shrink-0" data-name="container">
      <div className="relative shrink-0 size-[4px]" data-name="indicator">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4 4">
          <circle cx="2" cy="2" fill="var(--fill-0, #255C0A)" id="indicator" r="2" />
        </svg>
      </div>
      <div className="flex flex-col font-['Geist:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#255c0a] text-[12px] tracking-[-0.4px] whitespace-nowrap">
        <p className="leading-[18px]">Available for lease</p>
      </div>
    </div>
  );
}

function Container1() {
  return (
    <div className="h-[176px] relative rounded-[12px] shrink-0 w-full" data-name="container">
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[12px]">
        <div className="absolute bg-[#d9d9d9] inset-0 rounded-[12px]" />
        <img alt="" className="absolute max-w-none object-cover rounded-[12px] size-full" src={imgContainer} />
      </div>
      <div className="flex flex-col items-end justify-end size-full">
        <div className="content-stretch flex flex-col items-end justify-end p-[6px] relative size-full">
          <div className="content-stretch flex items-start relative rounded-[100000000px] shrink-0" data-name="Tag">
            <Container2 />
          </div>
        </div>
      </div>
    </div>
  );
}

function Container5() {
  return (
    <div className="content-stretch flex gap-[5px] items-center relative shrink-0" data-name="container">
      <div className="relative shrink-0 size-[4px]">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4 4">
          <circle cx="2" cy="2" fill="var(--fill-0, #AFB5C0)" id="Ellipse 891" r="2" />
        </svg>
      </div>
      <p className="font-['Geist:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#6d7179] text-[13px] text-center tracking-[-0.6px] whitespace-nowrap">3 Bathroom</p>
    </div>
  );
}

function Container4() {
  return (
    <div className="content-stretch flex gap-[5px] items-center relative shrink-0 w-full" data-name="container">
      <p className="font-['Geist:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#6d7179] text-[13px] text-center tracking-[-0.6px] whitespace-nowrap">3 Bedroom</p>
      <Container5 />
    </div>
  );
}

function Details1() {
  return (
    <div className="content-stretch flex flex-col gap-[2px] items-start relative shrink-0 w-full" data-name="Details">
      <p className="font-['Geist:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#6d7179] text-[13px] text-center tracking-[-0.6px] whitespace-nowrap">Bodija, Ibadan</p>
      <Container4 />
    </div>
  );
}

function Container3() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="container">
      <p className="font-['Geist:Semibold',sans-serif] leading-[25.2px] not-italic overflow-hidden relative shrink-0 text-[#1b1e23] text-[16px] text-ellipsis tracking-[-0.6px] w-full whitespace-nowrap">3 Bedroom Duplex - Bodija</p>
      <Details1 />
    </div>
  );
}

function Details() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="Details">
      <Container3 />
      <p className="font-['Geist:Bold',sans-serif] font-bold leading-[24px] relative shrink-0 text-[#363b45] text-[14px] tracking-[-0.6px] w-full">NGN 1,800,000/year</p>
    </div>
  );
}

export default function Container() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative size-full" data-name="container">
      <Container1 />
      <Details />
    </div>
  );
}