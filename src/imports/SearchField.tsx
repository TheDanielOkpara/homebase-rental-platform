import svgPaths from "./svg-pzsqs45k62";
import { imgVector } from "./svg-84uxr";

function InputText() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center min-h-px min-w-px relative" data-name="Input Text">
      <div className="flex flex-[1_0_0] flex-col font-['Geist:Regular',sans-serif] font-normal justify-center leading-[0] min-h-px min-w-px overflow-hidden relative text-[#a4aab7] text-[16px] text-ellipsis tracking-[-0.6px] whitespace-nowrap">
        <p className="leading-[25.2px] overflow-hidden text-ellipsis">Describe your home</p>
      </div>
    </div>
  );
}

function InputContainer() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center justify-center min-h-px min-w-px relative" data-name="Input Container">
      <div className="relative shrink-0 size-[40px]" data-name="search">
        <div className="absolute inset-[22.36%_22.57%_23.47%_23.26%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-5.582px_-5.366px] mask-size-[24px_24px]" data-name="Vector" style={{ maskImage: `url('${imgVector}')` }}>
          <div className="absolute inset-[-5%]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 23.8334 23.8333">
              <path d={svgPaths.p34d3bd00} id="Vector" stroke="var(--stroke-0, #1B1E23)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.16667" />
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
    <div className="bg-white flex-[1_0_0] min-h-px min-w-px relative rounded-[100000000px] w-full" data-name="Field">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[8px] py-[10px] relative size-full">
          <InputContainer />
        </div>
      </div>
    </div>
  );
}

function FieldContainer() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px relative rounded-[12px] w-full" data-name="Field Container">
      <Field />
    </div>
  );
}

export default function SearchField() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center relative size-full" data-name="Search Field">
      <FieldContainer />
    </div>
  );
}