import svgPaths from "./svg-ma7c7kbf41";

function Container4() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Geist:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#2dcea0] text-[14px] tracking-[-0.6px] uppercase w-full">
        <p className="leading-[24px]">For tenants</p>
      </div>
    </div>
  );
}

function LeftHeader() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-name="Left Header">
      <p className="font-['Geist:Black',sans-serif] font-black leading-[28.8px] relative shrink-0 text-[24px] text-white tracking-[-1px] w-full">Find a place you can trust before you pay anything.</p>
      <p className="font-['Geist:Regular',sans-serif] font-normal leading-[25.2px] relative shrink-0 text-[#dddfe3] text-[16px] tracking-[-0.6px] w-full">{`Browse verified listings, apply for free, and only pay once you've been accepted. Your money stays in escrow until you walk through the door.`}</p>
    </div>
  );
}

function Container5() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <LeftHeader />
    </div>
  );
}

function Container3() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-name="container">
      <Container4 />
      <Container5 />
    </div>
  );
}

function SvgMargin() {
  return (
    <div className="content-stretch flex flex-col h-[19px] items-start min-w-[24px] pt-[2px] relative shrink-0 w-[24px]" data-name="SVG:margin">
      <div className="h-[17px] overflow-clip relative shrink-0 w-[24px]" data-name="Component 1">
        <div className="absolute inset-[19.68%_21.5%]" data-name="Vector">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.6797 10.3096">
            <path d={svgPaths.p381372c0} fill="var(--fill-0, #0A7B67)" id="Vector" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Container8() {
  return (
    <div className="content-stretch flex flex-col items-start pr-[49.19px] relative self-stretch shrink-0" data-name="Container">
      <div className="flex flex-col font-['Geist:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[14px] text-white tracking-[-0.6px] whitespace-nowrap">
        <p className="leading-[24px]">No agent fees</p>
      </div>
    </div>
  );
}

function Container7() {
  return (
    <div className="content-stretch flex gap-[4px] items-start relative shrink-0 w-full" data-name="Container">
      <SvgMargin />
      <Container8 />
    </div>
  );
}

function SvgMargin1() {
  return (
    <div className="content-stretch flex flex-col h-[19px] items-start min-w-[24px] pt-[2px] relative shrink-0 w-[24px]" data-name="SVG:margin">
      <div className="h-[17px] overflow-clip relative shrink-0 w-[24px]" data-name="Component 1">
        <div className="absolute inset-[19.68%_21.5%]" data-name="Vector">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.6797 10.3096">
            <path d={svgPaths.p381372c0} fill="var(--fill-0, #0A7B67)" id="Vector" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Container10() {
  return (
    <div className="content-stretch flex flex-col items-start pr-[62.94px] relative self-stretch shrink-0" data-name="Container">
      <div className="flex flex-col font-['Geist:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[14px] text-white tracking-[-0.6px] whitespace-nowrap">
        <p className="leading-[24px]">Escrow-protected payments</p>
      </div>
    </div>
  );
}

function Container9() {
  return (
    <div className="content-stretch flex gap-[4px] items-start relative shrink-0 w-full" data-name="Container">
      <SvgMargin1 />
      <Container10 />
    </div>
  );
}

function SvgMargin2() {
  return (
    <div className="content-stretch flex flex-col h-[19px] items-start min-w-[24px] pt-[2px] relative shrink-0 w-[24px]" data-name="SVG:margin">
      <div className="h-[17px] overflow-clip relative shrink-0 w-[24px]" data-name="Component 1">
        <div className="absolute inset-[19.68%_21.5%]" data-name="Vector">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.6797 10.3096">
            <path d={svgPaths.p381372c0} fill="var(--fill-0, #0A7B67)" id="Vector" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Container12() {
  return (
    <div className="content-stretch flex flex-col items-start pr-[22.35px] relative self-stretch shrink-0" data-name="Container">
      <div className="flex flex-col font-['Geist:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[14px] text-white tracking-[-0.6px] whitespace-nowrap">
        <p className="leading-[24px]">Verified landlords only</p>
      </div>
    </div>
  );
}

function Container11() {
  return (
    <div className="content-stretch flex gap-[4px] items-start relative shrink-0 w-full" data-name="Container">
      <SvgMargin2 />
      <Container12 />
    </div>
  );
}

function Container6() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full" data-name="Container">
      <Container7 />
      <Container9 />
      <Container11 />
    </div>
  );
}

function Container2() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-name="container">
      <Container3 />
      <Container6 />
    </div>
  );
}

function Button() {
  return (
    <div className="max-h-[40px] min-h-[40px] relative rounded-[100000000px] shrink-0 w-full" data-name="button">
      <div className="flex flex-row items-center justify-center max-h-[inherit] min-h-[inherit] overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center justify-center max-h-[inherit] min-h-[inherit] p-[16px] relative w-full">
          <div className="flex flex-col font-['Geist:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[13px] text-center text-white tracking-[-0.6px] whitespace-nowrap">
            <p className="leading-[20px]">Find a home</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Container1() {
  return (
    <div className="relative shrink-0 w-full" data-name="container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[50px] items-start relative w-full">
        <Container2 />
        <div className="content-stretch flex flex-col items-start relative rounded-[100000000px] shrink-0 w-[100px]" data-name="Rounded default button">
          <div aria-hidden="true" className="absolute border-[#bcc0c8] border-[1.379px] border-solid inset-[-1.379px] pointer-events-none rounded-[100000001.379px]" />
          <Button />
        </div>
      </div>
    </div>
  );
}

function Border() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative rounded-[16px]" data-name="Border">
      <div className="content-stretch flex flex-col items-start p-[32px] relative w-full">
        <Container1 />
      </div>
    </div>
  );
}

function Container16() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Geist:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#2dcea0] text-[14px] tracking-[-0.6px] uppercase w-full">
        <p className="leading-[24px]">For property managers</p>
      </div>
    </div>
  );
}

function LeftHeader1() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-name="Left Header">
      <p className="font-['Geist:Black',sans-serif] font-black leading-[28.8px] relative shrink-0 text-[24px] text-white tracking-[-1px] w-full">{`Stop chasing tenants who can't or won't pay.`}</p>
      <p className="font-['Geist:Regular',sans-serif] font-normal leading-[25.2px] relative shrink-0 text-[#dddfe3] text-[16px] tracking-[-0.6px] w-full">{`Every tenant on Homebase has passed identity verification. You review their profile before accepting. Payment goes into escrow the moment they're accepted.`}</p>
    </div>
  );
}

function Container17() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <LeftHeader1 />
    </div>
  );
}

function Container15() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-name="container">
      <Container16 />
      <Container17 />
    </div>
  );
}

function SvgMargin3() {
  return (
    <div className="content-stretch flex flex-col h-[19px] items-start min-w-[24px] pt-[2px] relative shrink-0 w-[24px]" data-name="SVG:margin">
      <div className="h-[17px] overflow-clip relative shrink-0 w-[24px]" data-name="Component 1">
        <div className="absolute inset-[19.68%_21.5%]" data-name="Vector">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.6797 10.3096">
            <path d={svgPaths.p381372c0} fill="var(--fill-0, #0A7B67)" id="Vector" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Container20() {
  return (
    <div className="content-stretch flex flex-col items-start pr-[49.19px] relative self-stretch shrink-0" data-name="Container">
      <div className="flex flex-col font-['Geist:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[14px] text-white tracking-[-0.6px] whitespace-nowrap">
        <p className="leading-[24px]">Pre-screened, verified tenants</p>
      </div>
    </div>
  );
}

function Container19() {
  return (
    <div className="content-stretch flex gap-[4px] items-start relative shrink-0 w-full" data-name="Container">
      <SvgMargin3 />
      <Container20 />
    </div>
  );
}

function SvgMargin4() {
  return (
    <div className="content-stretch flex flex-col h-[19px] items-start min-w-[24px] pt-[2px] relative shrink-0 w-[24px]" data-name="SVG:margin">
      <div className="h-[17px] overflow-clip relative shrink-0 w-[24px]" data-name="Component 1">
        <div className="absolute inset-[19.68%_21.5%]" data-name="Vector">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.6797 10.3096">
            <path d={svgPaths.p381372c0} fill="var(--fill-0, #0A7B67)" id="Vector" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Container22() {
  return (
    <div className="content-stretch flex flex-col items-start pr-[62.94px] relative self-stretch shrink-0" data-name="Container">
      <div className="flex flex-col font-['Geist:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[14px] text-white tracking-[-0.6px] whitespace-nowrap">
        <p className="leading-[24px]">Guaranteed payment via escrow</p>
      </div>
    </div>
  );
}

function Container21() {
  return (
    <div className="content-stretch flex gap-[4px] items-start relative shrink-0 w-full" data-name="Container">
      <SvgMargin4 />
      <Container22 />
    </div>
  );
}

function SvgMargin5() {
  return (
    <div className="content-stretch flex flex-col h-[19px] items-start min-w-[24px] pt-[2px] relative shrink-0 w-[24px]" data-name="SVG:margin">
      <div className="h-[17px] overflow-clip relative shrink-0 w-[24px]" data-name="Component 1">
        <div className="absolute inset-[19.68%_21.5%]" data-name="Vector">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.6797 10.3096">
            <path d={svgPaths.p381372c0} fill="var(--fill-0, #0A7B67)" id="Vector" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Container24() {
  return (
    <div className="content-stretch flex flex-col items-start pr-[22.35px] relative self-stretch shrink-0" data-name="Container">
      <div className="flex flex-col font-['Geist:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[14px] text-white tracking-[-0.6px] whitespace-nowrap">
        <p className="leading-[24px]">Digital lease, zero paperwork</p>
      </div>
    </div>
  );
}

function Container23() {
  return (
    <div className="content-stretch flex gap-[4px] items-start relative shrink-0 w-full" data-name="Container">
      <SvgMargin5 />
      <Container24 />
    </div>
  );
}

function Container18() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full" data-name="Container">
      <Container19 />
      <Container21 />
      <Container23 />
    </div>
  );
}

function Container14() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-name="container">
      <Container15 />
      <Container18 />
    </div>
  );
}

function Button1() {
  return (
    <div className="max-h-[40px] min-h-[40px] relative rounded-[100000000px] shrink-0 w-full" data-name="button">
      <div className="flex flex-row items-center justify-center max-h-[inherit] min-h-[inherit] overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center justify-center max-h-[inherit] min-h-[inherit] p-[16px] relative w-full">
          <div className="flex flex-col font-['Geist:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[13px] text-center text-white tracking-[-0.6px] whitespace-nowrap">
            <p className="leading-[20px]">List a property</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Container13() {
  return (
    <div className="relative shrink-0 w-full" data-name="container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[50px] items-start relative w-full">
        <Container14 />
        <div className="content-stretch flex flex-col items-start relative rounded-[100000000px] shrink-0 w-[112px]" data-name="Rounded default button">
          <div aria-hidden="true" className="absolute border-[#bcc0c8] border-[1.379px] border-solid inset-[-1.379px] pointer-events-none rounded-[100000001.379px]" />
          <Button1 />
        </div>
      </div>
    </div>
  );
}

function Border1() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Border">
      <div aria-hidden="true" className="absolute border-[rgba(45,206,160,0.2)] border-l border-solid inset-0 pointer-events-none" />
      <div className="content-stretch flex flex-col items-start pl-[33px] pr-[32px] py-[32px] relative w-full">
        <Container13 />
      </div>
    </div>
  );
}

export default function Container() {
  return (
    <div className="bg-[#025042] content-stretch flex items-center relative rounded-[24px] size-full" data-name="container">
      <Border />
      <Border1 />
    </div>
  );
}