import svgPaths from "./svg-ozanl89iyq";

function Header() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-center relative shrink-0 text-center w-full" data-name="header">
      <p className="font-['Geist:Bold',sans-serif] font-bold leading-[28.8px] min-w-full relative shrink-0 text-[#16181d] text-[24px] tracking-[-1px] w-[min-content]">Check your inbox</p>
      <p className="font-['Suisse_Intl:Medium',sans-serif] leading-[0] not-italic relative shrink-0 text-[#6c7689] text-[0px] tracking-[-0.6px] whitespace-nowrap">
        <span className="font-['Geist:Regular',sans-serif] font-normal leading-[24px] text-[14px]">We sent a code to</span>
        <span className="leading-[24px] text-[14px]">{` `}</span>
        <span className="font-['Geist:Bold',sans-serif] font-bold leading-[24px] text-[14px]">janedoe@gmail.com</span>
      </p>
    </div>
  );
}

function Content() {
  return (
    <div className="content-stretch flex flex-col gap-[20px] items-center justify-center relative shrink-0 w-full" data-name="content">
      <div className="relative shrink-0 size-[48px]" data-name="EnvelopeSimple">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
          <g id="Vector" />
        </svg>
        <div className="absolute inset-[21.88%_12.5%_43.75%_12.5%]" data-name="Vector">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 36 16.5">
            <path d="M36 0L18 16.5L0 0H36Z" fill="var(--fill-0, #0A7B67)" id="Vector" opacity="0.2" />
          </svg>
        </div>
        <div className="absolute inset-[21.88%_12.5%]" data-name="Vector">
          <div className="absolute inset-[-2.96%_-2.22%]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 37.6 28.6">
              <path d={svgPaths.p7936d80} id="Vector" stroke="var(--stroke-0, #0A7B67)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" />
            </svg>
          </div>
        </div>
        <div className="absolute inset-[21.88%_12.5%_43.75%_12.5%]" data-name="Vector">
          <div className="absolute inset-[-4.85%_-2.22%]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 37.6 18.1">
              <path d={svgPaths.p9a51d80} id="Vector" stroke="var(--stroke-0, #0A7B67)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" />
            </svg>
          </div>
        </div>
      </div>
      <Header />
    </div>
  );
}

function InputText() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center min-h-px min-w-px relative" data-name="Input Text">
      <div className="flex flex-[1_0_0] flex-col font-['Geist:Regular',sans-serif] font-normal justify-center leading-[0] min-h-px min-w-px overflow-hidden relative text-[#a4aab7] text-[13px] text-center text-ellipsis tracking-[-0.6px] whitespace-nowrap">
        <p className="leading-[20px] overflow-hidden text-ellipsis">0</p>
      </div>
    </div>
  );
}

function InputContainer() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[4px] items-center justify-center min-h-px min-w-px relative" data-name="Input Container">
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
    <div className="content-stretch flex flex-col items-center justify-center relative rounded-[14px] shrink-0 w-full" data-name="Field Container">
      <Field />
    </div>
  );
}

function InputText1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center min-h-px min-w-px relative" data-name="Input Text">
      <div className="flex flex-[1_0_0] flex-col font-['Geist:Regular',sans-serif] font-normal justify-center leading-[0] min-h-px min-w-px overflow-hidden relative text-[#a4aab7] text-[13px] text-center text-ellipsis tracking-[-0.6px] whitespace-nowrap">
        <p className="leading-[20px] overflow-hidden text-ellipsis">0</p>
      </div>
    </div>
  );
}

function InputContainer1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[4px] items-center justify-center min-h-px min-w-px relative" data-name="Input Container">
      <InputText1 />
    </div>
  );
}

function Field1() {
  return (
    <div className="bg-white h-[48px] max-h-[48px] min-h-[48px] relative rounded-[14px] shrink-0 w-full" data-name="Field">
      <div aria-hidden="true" className="absolute border border-[#eeeff1] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <div className="flex flex-row items-center max-h-[inherit] min-h-[inherit] size-full">
        <div className="content-stretch flex items-center max-h-[inherit] min-h-[inherit] px-[16px] py-[12px] relative size-full">
          <InputContainer1 />
        </div>
      </div>
    </div>
  );
}

function FieldContainer1() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative rounded-[14px] shrink-0 w-full" data-name="Field Container">
      <Field1 />
    </div>
  );
}

function InputText2() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center min-h-px min-w-px relative" data-name="Input Text">
      <div className="flex flex-[1_0_0] flex-col font-['Geist:Regular',sans-serif] font-normal justify-center leading-[0] min-h-px min-w-px overflow-hidden relative text-[#a4aab7] text-[13px] text-center text-ellipsis tracking-[-0.6px] whitespace-nowrap">
        <p className="leading-[20px] overflow-hidden text-ellipsis">0</p>
      </div>
    </div>
  );
}

function InputContainer2() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[4px] items-center justify-center min-h-px min-w-px relative" data-name="Input Container">
      <InputText2 />
    </div>
  );
}

function Field2() {
  return (
    <div className="bg-white h-[48px] max-h-[48px] min-h-[48px] relative rounded-[14px] shrink-0 w-full" data-name="Field">
      <div aria-hidden="true" className="absolute border border-[#eeeff1] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <div className="flex flex-row items-center max-h-[inherit] min-h-[inherit] size-full">
        <div className="content-stretch flex items-center max-h-[inherit] min-h-[inherit] px-[16px] py-[12px] relative size-full">
          <InputContainer2 />
        </div>
      </div>
    </div>
  );
}

function FieldContainer2() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative rounded-[14px] shrink-0 w-full" data-name="Field Container">
      <Field2 />
    </div>
  );
}

function InputText3() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center min-h-px min-w-px relative" data-name="Input Text">
      <div className="flex flex-[1_0_0] flex-col font-['Geist:Regular',sans-serif] font-normal justify-center leading-[0] min-h-px min-w-px overflow-hidden relative text-[#a4aab7] text-[13px] text-center text-ellipsis tracking-[-0.6px] whitespace-nowrap">
        <p className="leading-[20px] overflow-hidden text-ellipsis">0</p>
      </div>
    </div>
  );
}

function InputContainer3() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[4px] items-center justify-center min-h-px min-w-px relative" data-name="Input Container">
      <InputText3 />
    </div>
  );
}

function Field3() {
  return (
    <div className="bg-white h-[48px] max-h-[48px] min-h-[48px] relative rounded-[14px] shrink-0 w-full" data-name="Field">
      <div aria-hidden="true" className="absolute border border-[#eeeff1] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <div className="flex flex-row items-center max-h-[inherit] min-h-[inherit] size-full">
        <div className="content-stretch flex items-center max-h-[inherit] min-h-[inherit] px-[16px] py-[12px] relative size-full">
          <InputContainer3 />
        </div>
      </div>
    </div>
  );
}

function FieldContainer3() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative rounded-[14px] shrink-0 w-full" data-name="Field Container">
      <Field3 />
    </div>
  );
}

function InputText4() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center min-h-px min-w-px relative" data-name="Input Text">
      <div className="flex flex-[1_0_0] flex-col font-['Geist:Regular',sans-serif] font-normal justify-center leading-[0] min-h-px min-w-px overflow-hidden relative text-[#a4aab7] text-[13px] text-center text-ellipsis tracking-[-0.6px] whitespace-nowrap">
        <p className="leading-[20px] overflow-hidden text-ellipsis">0</p>
      </div>
    </div>
  );
}

function InputContainer4() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[4px] items-center justify-center min-h-px min-w-px relative" data-name="Input Container">
      <InputText4 />
    </div>
  );
}

function Field4() {
  return (
    <div className="bg-white h-[48px] max-h-[48px] min-h-[48px] relative rounded-[14px] shrink-0 w-full" data-name="Field">
      <div aria-hidden="true" className="absolute border border-[#eeeff1] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <div className="flex flex-row items-center max-h-[inherit] min-h-[inherit] size-full">
        <div className="content-stretch flex items-center max-h-[inherit] min-h-[inherit] px-[16px] py-[12px] relative size-full">
          <InputContainer4 />
        </div>
      </div>
    </div>
  );
}

function FieldContainer4() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative rounded-[14px] shrink-0 w-full" data-name="Field Container">
      <Field4 />
    </div>
  );
}

function InputText5() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center min-h-px min-w-px relative" data-name="Input Text">
      <div className="flex flex-[1_0_0] flex-col font-['Geist:Regular',sans-serif] font-normal justify-center leading-[0] min-h-px min-w-px overflow-hidden relative text-[#a4aab7] text-[13px] text-center text-ellipsis tracking-[-0.6px] whitespace-nowrap">
        <p className="leading-[20px] overflow-hidden text-ellipsis">0</p>
      </div>
    </div>
  );
}

function InputContainer5() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[4px] items-center justify-center min-h-px min-w-px relative" data-name="Input Container">
      <InputText5 />
    </div>
  );
}

function Field5() {
  return (
    <div className="bg-white h-[48px] max-h-[48px] min-h-[48px] relative rounded-[14px] shrink-0 w-full" data-name="Field">
      <div aria-hidden="true" className="absolute border border-[#eeeff1] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <div className="flex flex-row items-center max-h-[inherit] min-h-[inherit] size-full">
        <div className="content-stretch flex items-center max-h-[inherit] min-h-[inherit] px-[16px] py-[12px] relative size-full">
          <InputContainer5 />
        </div>
      </div>
    </div>
  );
}

function FieldContainer5() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative rounded-[14px] shrink-0 w-full" data-name="Field Container">
      <Field5 />
    </div>
  );
}

function InputFieldCode() {
  return (
    <div className="content-stretch flex gap-[16px] items-center justify-center relative shrink-0 w-full" data-name="input field - code">
      <div className="content-stretch flex flex-col gap-[8px] items-center justify-center relative shrink-0 w-[51px]" data-name="Input Field">
        <div className="content-stretch flex gap-[8px] items-center justify-center relative shrink-0 w-full" data-name="Label">
          <div className="flex flex-[1_0_0] flex-col font-['Geist:Medium',sans-serif] font-medium justify-center leading-[0] min-h-px min-w-px overflow-hidden relative text-[#1b1e23] text-[14px] text-ellipsis tracking-[-0.6px] whitespace-nowrap">
            <p className="leading-[24px] overflow-hidden text-ellipsis">Label</p>
          </div>
        </div>
        <FieldContainer />
      </div>
      <div className="content-stretch flex flex-col gap-[8px] items-center justify-center relative shrink-0 w-[51px]" data-name="Input Field">
        <div className="content-stretch flex gap-[8px] items-center justify-center relative shrink-0 w-full" data-name="Label">
          <div className="flex flex-[1_0_0] flex-col font-['Geist:Medium',sans-serif] font-medium justify-center leading-[0] min-h-px min-w-px overflow-hidden relative text-[#1b1e23] text-[14px] text-ellipsis tracking-[-0.6px] whitespace-nowrap">
            <p className="leading-[24px] overflow-hidden text-ellipsis">Label</p>
          </div>
        </div>
        <FieldContainer1 />
      </div>
      <div className="content-stretch flex flex-col gap-[8px] items-center justify-center relative shrink-0 w-[51px]" data-name="Input Field">
        <div className="content-stretch flex gap-[8px] items-center justify-center relative shrink-0 w-full" data-name="Label">
          <div className="flex flex-[1_0_0] flex-col font-['Geist:Medium',sans-serif] font-medium justify-center leading-[0] min-h-px min-w-px overflow-hidden relative text-[#1b1e23] text-[14px] text-ellipsis tracking-[-0.6px] whitespace-nowrap">
            <p className="leading-[24px] overflow-hidden text-ellipsis">Label</p>
          </div>
        </div>
        <FieldContainer2 />
      </div>
      <div className="content-stretch flex flex-col gap-[8px] items-center justify-center relative shrink-0 w-[51px]" data-name="Input Field">
        <div className="content-stretch flex gap-[8px] items-center justify-center relative shrink-0 w-full" data-name="Label">
          <div className="flex flex-[1_0_0] flex-col font-['Geist:Medium',sans-serif] font-medium justify-center leading-[0] min-h-px min-w-px overflow-hidden relative text-[#1b1e23] text-[14px] text-ellipsis tracking-[-0.6px] whitespace-nowrap">
            <p className="leading-[24px] overflow-hidden text-ellipsis">Label</p>
          </div>
        </div>
        <FieldContainer3 />
      </div>
      <div className="content-stretch flex flex-col gap-[8px] items-center justify-center relative shrink-0 w-[51px]" data-name="Input Field">
        <div className="content-stretch flex gap-[8px] items-center justify-center relative shrink-0 w-full" data-name="Label">
          <div className="flex flex-[1_0_0] flex-col font-['Geist:Medium',sans-serif] font-medium justify-center leading-[0] min-h-px min-w-px overflow-hidden relative text-[#1b1e23] text-[14px] text-ellipsis tracking-[-0.6px] whitespace-nowrap">
            <p className="leading-[24px] overflow-hidden text-ellipsis">Label</p>
          </div>
        </div>
        <FieldContainer4 />
      </div>
      <div className="content-stretch flex flex-col gap-[8px] items-center justify-center relative shrink-0 w-[51px]" data-name="Input Field">
        <div className="content-stretch flex gap-[8px] items-center justify-center relative shrink-0 w-full" data-name="Label">
          <div className="flex flex-[1_0_0] flex-col font-['Geist:Medium',sans-serif] font-medium justify-center leading-[0] min-h-px min-w-px overflow-hidden relative text-[#1b1e23] text-[14px] text-ellipsis tracking-[-0.6px] whitespace-nowrap">
            <p className="leading-[24px] overflow-hidden text-ellipsis">Label</p>
          </div>
        </div>
        <FieldContainer5 />
      </div>
    </div>
  );
}

function Button() {
  return (
    <div className="bg-[#0a7b67] max-h-[48px] min-h-[48px] relative rounded-[100000000px] shrink-0 w-full" data-name="button">
      <div className="flex flex-row items-center justify-center max-h-[inherit] min-h-[inherit] overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center justify-center max-h-[inherit] min-h-[inherit] px-[16px] py-[12px] relative w-full">
          <div className="flex flex-[1_0_0] flex-col font-['Geist:Medium',sans-serif] font-medium justify-center leading-[0] min-h-px min-w-px relative text-[13px] text-center text-white tracking-[-0.6px]">
            <p className="leading-[20px]">Verify</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Container1() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-center justify-center relative shrink-0 w-full" data-name="container">
      <InputFieldCode />
      <div className="content-stretch flex flex-col items-start relative rounded-[100000000px] shrink-0 w-full" data-name="Rounded default button">
        <Button />
      </div>
    </div>
  );
}

function Container() {
  return (
    <div className="-translate-x-1/2 -translate-y-1/2 absolute bg-white content-stretch flex flex-col gap-[24px] items-center justify-center left-1/2 p-[56px] rounded-[20px] top-[calc(50%+0.5px)] w-[500px]" data-name="container">
      <div aria-hidden="true" className="absolute border border-[#eaf4ff] border-solid inset-0 pointer-events-none rounded-[20px] shadow-[0px_4px_8px_0px_rgba(0,0,0,0.15),0px_1px_3px_0px_rgba(0,0,0,0.3)]" />
      <Content />
      <Container1 />
    </div>
  );
}

export default function Overlay() {
  return (
    <div className="bg-[rgba(26,26,26,0.2)] relative size-full" data-name="Overlay">
      <Container />
    </div>
  );
}