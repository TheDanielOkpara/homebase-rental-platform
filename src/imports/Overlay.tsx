import svgPaths from "./svg-1mqi2tl484";
import { imgVector } from "./svg-9wpiw";

function Bg() {
  return <div className="-translate-x-1/2 -translate-y-1/2 absolute bg-[rgba(26,26,26,0.2)] h-[900px] left-1/2 top-1/2 w-[1440px]" data-name="BG" />;
}

function Container1() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-name="container">
      <p className="font-['Geist:Bold',sans-serif] font-bold leading-[28.8px] relative shrink-0 text-[#0a7b67] text-[24px] text-center tracking-[-1px] w-[388px]">Welome to Homebase</p>
    </div>
  );
}

function Group() {
  return (
    <div className="absolute inset-[28.4%_22.11%_27.92%_19.66%]">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.9761 10.4847">
        <g id="Group 81">
          <path d={svgPaths.p2afd9e00} fill="var(--fill-0, #4285F4)" id="Vector" />
          <path d={svgPaths.p3ac6f600} fill="var(--fill-0, #34A853)" id="Vector_2" />
          <path d={svgPaths.p18464f00} fill="var(--fill-0, #FBBC04)" id="Vector_3" />
          <path d={svgPaths.p33558800} fill="var(--fill-0, #EA4335)" id="Vector_4" />
          <path d={svgPaths.p19f5b180} fill="var(--fill-0, #C5221F)" id="Vector_5" />
        </g>
      </svg>
    </div>
  );
}

function Button() {
  return (
    <div className="bg-white max-h-[48px] min-h-[48px] relative rounded-[100000000px] shrink-0 w-full" data-name="button">
      <div className="flex flex-row items-center justify-center max-h-[inherit] min-h-[inherit] overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[8px] items-center justify-center max-h-[inherit] min-h-[inherit] pl-[16px] pr-[24px] py-[12px] relative w-full">
          <div className="relative shrink-0 size-[91.562px]" data-name="Social Media / Gmail">
            <div className="absolute inset-[0_1.09%_0_-1.09%]" data-name="Logo Container" />
            <Group />
          </div>
          <div className="flex flex-[1_0_0] flex-col font-['Geist:Medium',sans-serif] font-medium justify-center leading-[0] min-h-px min-w-px relative text-[#16181d] text-[13px] text-center tracking-[-0.6px]">
            <p className="leading-[20px]">Continue with Google</p>
          </div>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#eeeff1] border-solid inset-0 pointer-events-none rounded-[100000000px]" />
    </div>
  );
}

function Container2() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full" data-name="container">
      <div className="flex-[1_0_0] h-0 min-h-px min-w-px relative">
        <div className="absolute inset-[-1px_0_0_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 175 1">
            <line id="Line 3" stroke="var(--stroke-0, #F4F4F6)" x2="175" y1="0.5" y2="0.5" />
          </svg>
        </div>
      </div>
      <p className="font-['Geist:Medium',sans-serif] font-medium leading-[24px] relative shrink-0 text-[#828282] text-[14px] text-center tracking-[-0.6px] whitespace-nowrap">or</p>
      <div className="flex-[1_0_0] h-0 min-h-px min-w-px relative">
        <div className="absolute inset-[-1px_0_0_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 175 1">
            <line id="Line 3" stroke="var(--stroke-0, #F4F4F6)" x2="175" y1="0.5" y2="0.5" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function InputText() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center min-h-px min-w-px relative" data-name="Input Text">
      <div className="flex flex-[1_0_0] flex-col font-['Geist:Regular',sans-serif] font-normal justify-center leading-[0] min-h-px min-w-px overflow-hidden relative text-[#1b1e23] text-[13px] text-ellipsis tracking-[-0.6px] whitespace-nowrap">
        <p className="leading-[20px] overflow-hidden text-ellipsis">janedone@gmail.com</p>
      </div>
    </div>
  );
}

function InputContainer() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[4px] items-center justify-center min-h-px min-w-px relative" data-name="Input Container">
      <div className="relative shrink-0 size-[20px]" data-name="leading icon">
        <div className="absolute inset-0" data-name="Fill=No">
          <div className="absolute inset-[18.75%_10.42%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-2.5px_-4.5px] mask-size-[24px_24px]" data-name="vector" style={{ maskImage: `url('${imgVector}')` }}>
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15.8333 12.5">
              <path d={svgPaths.p317ae600} fill="var(--fill-0, #16181D)" id="vector" />
            </svg>
          </div>
        </div>
      </div>
      <InputText />
    </div>
  );
}

function Field() {
  return (
    <div className="bg-white h-[48px] max-h-[48px] min-h-[48px] relative rounded-[14px] shrink-0 w-full" data-name="Field">
      <div aria-hidden="true" className="absolute border border-[#eeeff1] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <div className="flex flex-row items-center max-h-[inherit] min-h-[inherit] size-full">
        <div className="content-stretch flex items-center max-h-[inherit] min-h-[inherit] px-[16px] py-[12px] relative size-full">
          <InputContainer />
        </div>
      </div>
    </div>
  );
}

function FieldContainer() {
  return (
    <div className="content-stretch flex flex-col items-start relative rounded-[14px] shrink-0 w-full" data-name="Field Container">
      <Field />
    </div>
  );
}

function Email() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="email">
      <div className="content-stretch flex flex-col gap-[8px] items-start justify-center relative shrink-0 w-full" data-name="Input Field">
        <div className="content-stretch flex gap-[8px] items-center justify-center relative shrink-0 w-full" data-name="Label">
          <div className="flex flex-[1_0_0] flex-col font-['Geist:Medium',sans-serif] font-medium justify-center leading-[0] min-h-px min-w-px overflow-hidden relative text-[#1b1e23] text-[14px] text-ellipsis tracking-[-0.6px] whitespace-nowrap">
            <p className="leading-[24px] overflow-hidden text-ellipsis">Email address</p>
          </div>
        </div>
        <FieldContainer />
      </div>
    </div>
  );
}

function Buttons() {
  return (
    <div className="content-stretch flex flex-col gap-[20px] items-center justify-center relative shrink-0 w-full" data-name="buttons">
      <div className="content-stretch flex flex-col items-start relative rounded-[100000000px] shrink-0 w-full" data-name="Rounded default button">
        <Button />
      </div>
      <Container2 />
      <Email />
    </div>
  );
}

function Button1() {
  return (
    <div className="bg-[#0a7b67] max-h-[48px] min-h-[48px] relative rounded-[100000000px] shrink-0 w-full" data-name="button">
      <div className="flex flex-row items-center justify-center max-h-[inherit] min-h-[inherit] overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center justify-center max-h-[inherit] min-h-[inherit] px-[16px] py-[12px] relative w-full">
          <div className="flex flex-col font-['Geist:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[13px] text-center text-white tracking-[-0.6px] whitespace-nowrap">
            <p className="leading-[20px]">Continue</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Container() {
  return (
    <div className="-translate-x-1/2 -translate-y-1/2 absolute bg-white content-stretch flex flex-col gap-[24px] items-center justify-center left-1/2 p-[56px] rounded-[20px] top-[calc(50%+0.5px)] w-[500px]" data-name="container">
      <div aria-hidden="true" className="absolute border border-[#eaf4ff] border-solid inset-0 pointer-events-none rounded-[20px] shadow-[0px_4px_8px_0px_rgba(0,0,0,0.15),0px_1px_3px_0px_rgba(0,0,0,0.3)]" />
      <Container1 />
      <Buttons />
      <div className="content-stretch flex flex-col items-start relative rounded-[100000000px] shrink-0 w-full" data-name="Rounded default button">
        <Button1 />
      </div>
      <div className="flex flex-col font-['Suisse_Intl:Book',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#6c7689] text-[0px] text-center tracking-[-0.6px] w-[338px]">
        <p className="text-[13px]">
          <span className="font-['Suisse_Intl:Book',sans-serif] leading-[20px] text-[#828282]">{`By continuing, you agree to `}</span>
          <a className="cursor-pointer font-['Suisse_Intl:Medium',sans-serif] leading-[20px] text-[#2dcea0]" href="https://www.mainstack.co/company/privacy" target="_blank">
            <span href="https://www.mainstack.co/company/privacy" target="_blank">{`Homebase's Terms of Service & Privacy Policy`}</span>
          </a>
          <span className="font-['Suisse_Intl:Medium',sans-serif] leading-[20px] text-[#2dcea0]">{`. `}</span>
        </p>
      </div>
    </div>
  );
}

export default function Overlay() {
  return (
    <div className="relative size-full" data-name="Overlay">
      <Bg />
      <Container />
    </div>
  );
}