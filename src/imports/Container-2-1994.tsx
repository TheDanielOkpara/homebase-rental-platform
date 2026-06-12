import svgPaths from "./svg-eapj3lktb7";
import { imgVector } from "./svg-trxiw";

function Contatiner() {
  return (
    <div className="content-stretch flex flex-col gap-[9px] items-start leading-[0] relative shrink-0 w-[516px]" data-name="contatiner">
      <div className="flex flex-col font-['Geist:Regular',sans-serif] font-normal justify-center relative shrink-0 text-[#0a7b67] text-[14px] tracking-[-0.6px] uppercase w-full">
        <p className="leading-[24px]">Frequently Asked Questions (FAQ)</p>
      </div>
      <div className="flex flex-col font-['Geist:Bold',sans-serif] font-bold justify-center relative shrink-0 text-[#1b1e23] text-[40px] tracking-[-2px] w-full">
        <p>
          <span className="leading-[48px]">{`Questions we `}</span>
          <span className="font-['Instrument_Serif:Regular',sans-serif] leading-[48px] not-italic text-[#0a7b67]">know</span>
          <span className="leading-[48px]">{` you're already asking`}</span>
        </p>
      </div>
    </div>
  );
}

function LeftHeader() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 tracking-[-0.6px] w-[1135px]" data-name="Left Header">
      <p className="font-['Geist:Semibold',sans-serif] leading-[28px] not-italic relative shrink-0 text-[#eeeff1] text-[18px] whitespace-nowrap">What is escrow and why does my rent go there instead of the landlord?</p>
      <div className="font-['Geist:Medium',sans-serif] font-medium leading-[0] min-w-full relative shrink-0 text-[#a4aab7] text-[16px] w-[min-content]">
        <p className="leading-[25.2px] mb-0">Escrow is a secure holding account managed by Homebase, not the landlord. When you pay your rent, the money sits there, fully protected, until you physically move into the property and confirm it on the platform.</p>
        <p className="leading-[25.2px]">{`Only after your confirmation does the landlord receive the funds. This means you can never be in a situation where you've paid and the landlord disappears or refuses to give you access.`}</p>
      </div>
    </div>
  );
}

function Container1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <LeftHeader />
    </div>
  );
}

function Button() {
  return (
    <div className="bg-[#363b45] overflow-clip relative rounded-[2000px] shrink-0 size-[32px]" data-name="Button">
      <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 size-[24px] top-1/2" data-name="remove">
        <div className="absolute inset-[46.88%_22.92%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-5.5px_-11.25px] mask-size-[24px_24px]" data-name="vector" style={{ maskImage: `url('${imgVector}')` }}>
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13 1.5">
            <path d={svgPaths.p25e7bc00} fill="var(--fill-0, white)" id="vector" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function LeftSection() {
  return (
    <div className="bg-[#1b1e23] relative rounded-[16px] shrink-0 w-full" data-name="Left Section">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-start justify-between p-[24px] relative w-full">
          <Container1 />
          <Button />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#363b45] border-solid inset-0 pointer-events-none rounded-[16px]" />
    </div>
  );
}

function LeftHeader1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[508px]" data-name="Left Header">
      <p className="font-['Geist:Semibold',sans-serif] leading-[28px] not-italic relative shrink-0 text-[#eeeff1] text-[18px] tracking-[-0.6px] whitespace-nowrap">What happens if I pay but the landlord refuses to give me the keys?</p>
    </div>
  );
}

function Container2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <LeftHeader1 />
    </div>
  );
}

function Button1() {
  return (
    <div className="bg-[#363b45] overflow-clip relative rounded-[2000px] shrink-0 size-[32px]" data-name="Button">
      <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 size-[24px] top-1/2" data-name="add">
        <div className="absolute inset-[22.92%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-5.5px_-5.5px] mask-size-[24px_24px]" data-name="vector" style={{ maskImage: `url('${imgVector}')` }}>
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13 13">
            <path d={svgPaths.p293d1e70} fill="var(--fill-0, white)" id="vector" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function LeftSection1() {
  return (
    <div className="bg-[#1b1e23] relative rounded-[16px] shrink-0 w-full" data-name="Left Section">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-start justify-between p-[24px] relative w-full">
          <Container2 />
          <Button1 />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#363b45] border-solid inset-0 pointer-events-none rounded-[16px]" />
    </div>
  );
}

function LeftHeader2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[508px]" data-name="Left Header">
      <p className="font-['Geist:Semibold',sans-serif] leading-[28px] not-italic relative shrink-0 text-[#eeeff1] text-[18px] tracking-[-0.6px] whitespace-nowrap">Is my BVN or NIN safe? What do you do with my documents?</p>
    </div>
  );
}

function Container3() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <LeftHeader2 />
    </div>
  );
}

function Button2() {
  return (
    <div className="bg-[#363b45] overflow-clip relative rounded-[2000px] shrink-0 size-[32px]" data-name="Button">
      <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 size-[24px] top-1/2" data-name="add">
        <div className="absolute inset-[22.92%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-5.5px_-5.5px] mask-size-[24px_24px]" data-name="vector" style={{ maskImage: `url('${imgVector}')` }}>
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13 13">
            <path d={svgPaths.p293d1e70} fill="var(--fill-0, white)" id="vector" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function LeftSection2() {
  return (
    <div className="bg-[#1b1e23] relative rounded-[16px] shrink-0 w-full" data-name="Left Section">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-start justify-between p-[24px] relative w-full">
          <Container3 />
          <Button2 />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#363b45] border-solid inset-0 pointer-events-none rounded-[16px]" />
    </div>
  );
}

function LeftHeader3() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[508px]" data-name="Left Header">
      <p className="font-['Geist:Semibold',sans-serif] leading-[28px] not-italic relative shrink-0 text-[#eeeff1] text-[18px] tracking-[-0.6px] whitespace-nowrap">Does Homebase charge tenants any fees?</p>
    </div>
  );
}

function Container4() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <LeftHeader3 />
    </div>
  );
}

function Button3() {
  return (
    <div className="bg-[#363b45] overflow-clip relative rounded-[2000px] shrink-0 size-[32px]" data-name="Button">
      <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 size-[24px] top-1/2" data-name="add">
        <div className="absolute inset-[22.92%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-5.5px_-5.5px] mask-size-[24px_24px]" data-name="vector" style={{ maskImage: `url('${imgVector}')` }}>
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13 13">
            <path d={svgPaths.p293d1e70} fill="var(--fill-0, white)" id="vector" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function LeftSection3() {
  return (
    <div className="bg-[#1b1e23] relative rounded-[16px] shrink-0 w-full" data-name="Left Section">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-start justify-between p-[24px] relative w-full">
          <Container4 />
          <Button3 />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#363b45] border-solid inset-0 pointer-events-none rounded-[16px]" />
    </div>
  );
}

function LeftHeader4() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[508px]" data-name="Left Header">
      <p className="font-['Geist:Semibold',sans-serif] leading-[28px] not-italic relative shrink-0 text-[#eeeff1] text-[18px] tracking-[-0.6px] whitespace-nowrap">How long does verification take?</p>
    </div>
  );
}

function Container5() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <LeftHeader4 />
    </div>
  );
}

function Button4() {
  return (
    <div className="bg-[#363b45] overflow-clip relative rounded-[2000px] shrink-0 size-[32px]" data-name="Button">
      <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 size-[24px] top-1/2" data-name="add">
        <div className="absolute inset-[22.92%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-5.5px_-5.5px] mask-size-[24px_24px]" data-name="vector" style={{ maskImage: `url('${imgVector}')` }}>
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13 13">
            <path d={svgPaths.p293d1e70} fill="var(--fill-0, white)" id="vector" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function LeftSection4() {
  return (
    <div className="bg-[#1b1e23] relative rounded-[16px] shrink-0 w-full" data-name="Left Section">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-start justify-between p-[24px] relative w-full">
          <Container5 />
          <Button4 />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#363b45] border-solid inset-0 pointer-events-none rounded-[16px]" />
    </div>
  );
}

function LeftHeader5() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[508px]" data-name="Left Header">
      <p className="font-['Geist:Semibold',sans-serif] leading-[28px] not-italic relative shrink-0 text-[#eeeff1] text-[18px] tracking-[-0.6px] whitespace-nowrap">What happens if I pay and then change my mind?</p>
    </div>
  );
}

function Container6() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <LeftHeader5 />
    </div>
  );
}

function Button5() {
  return (
    <div className="bg-[#363b45] overflow-clip relative rounded-[2000px] shrink-0 size-[32px]" data-name="Button">
      <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 size-[24px] top-1/2" data-name="add">
        <div className="absolute inset-[22.92%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-5.5px_-5.5px] mask-size-[24px_24px]" data-name="vector" style={{ maskImage: `url('${imgVector}')` }}>
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13 13">
            <path d={svgPaths.p293d1e70} fill="var(--fill-0, white)" id="vector" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function LeftSection5() {
  return (
    <div className="bg-[#1b1e23] relative rounded-[16px] shrink-0 w-full" data-name="Left Section">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-start justify-between p-[24px] relative w-full">
          <Container6 />
          <Button5 />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#363b45] border-solid inset-0 pointer-events-none rounded-[16px]" />
    </div>
  );
}

function Frame() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full">
      <LeftSection />
      <LeftSection1 />
      <LeftSection2 />
      <LeftSection3 />
      <LeftSection4 />
      <LeftSection5 />
    </div>
  );
}

function Frame1() {
  return (
    <div className="bg-[#1a1a1a] relative rounded-[24px] shadow-[0px_8px_16px_0px_rgba(0,0,0,0.16)] shrink-0 w-full">
      <div className="content-stretch flex flex-col items-start p-[8px] relative w-full">
        <Frame />
      </div>
    </div>
  );
}

export default function Container() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative size-full" data-name="Container">
      <Contatiner />
      <Frame1 />
    </div>
  );
}