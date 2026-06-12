import svgPaths from "./svg-z8pvdj8ow7";
import imgRectangle40143 from "figma:asset/10de3624b0474c03c1d8b06495542be364b70104.png";
import { imgVector, imgRectangle } from "./svg-46mz2";

function InputText() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center min-h-px min-w-px relative" data-name="Input Text">
      <div className="flex flex-[1_0_0] flex-col font-['Suisse_Intl:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[#a4aab7] text-[13px] text-ellipsis tracking-[-0.6px] whitespace-nowrap">
        <p className="leading-[20px] overflow-hidden text-ellipsis">Search homes</p>
      </div>
    </div>
  );
}

function InputContainer() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-center justify-center min-h-px min-w-px relative" data-name="Input Container">
      <div className="relative shrink-0 size-[20px]" data-name="search">
        <div className="absolute inset-[22.36%_22.57%_23.47%_23.26%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-5.582px_-5.366px] mask-size-[24px_24px]" data-name="Vector" style={{ maskImage: `url('${imgVector}')` }}>
          <div className="absolute inset-[-5%]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.9167 11.9167">
              <path d={svgPaths.p3e0c4840} id="Vector" stroke="var(--stroke-0, #16181D)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.08333" />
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
    <div className="bg-[#eeeff1] flex-[1_0_0] min-h-px min-w-px relative rounded-[100000000px] w-full" data-name="Field">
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

function SearchField() {
  return (
    <div className="-translate-x-1/2 absolute content-stretch flex flex-col h-[48px] items-start justify-center left-[calc(50%-0.5px)] top-[40px] w-[343px]" data-name="Search Field">
      <FieldContainer />
    </div>
  );
}

function Group() {
  return (
    <div className="absolute inset-[21.43%_28.57%_35.71%_28.57%]" data-name="group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.5715 8.57143">
        <g id="group">
          <mask height="9" id="mask0_16_5499" maskUnits="userSpaceOnUse" style={{ maskType: "alpha" }} width="9" x="0" y="0">
            <circle cx="4.28571" cy="4.28571" fill="var(--fill-0, #5925F4)" id="Ellipse" r="4.28571" />
          </mask>
          <g mask="url(#mask0_16_5499)">
            <circle cx="4.28571" cy="4.28571" fill="var(--fill-0, #DDDFE3)" id="Ellipse_2" r="4.28571" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function Group1() {
  return (
    <div className="absolute contents inset-[67.86%_14.29%_-17.86%_14.29%]" data-name="group">
      <div className="absolute bg-[#dddfe3] inset-[67.86%_14.29%_-17.86%_14.29%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0px_0px] mask-size-[40px_28px] rounded-[200px]" data-name="Rectangle" style={{ maskImage: `url('${imgRectangle}')` }} />
    </div>
  );
}

function Icon() {
  return (
    <div className="absolute contents inset-[21.43%_14.29%_-17.86%_14.29%]" data-name="icon">
      <Group />
      <Group1 />
    </div>
  );
}

function Button() {
  return (
    <div className="bg-[#eeeff1] max-h-[36px] min-h-[36px] relative rounded-[100000000px] shrink-0 w-full" data-name="button">
      <div className="flex flex-row items-center justify-center max-h-[inherit] min-h-[inherit] overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[6px] items-center justify-center max-h-[inherit] min-h-[inherit] p-[8px] relative w-full">
          <div className="bg-[#111318] overflow-clip relative rounded-[1135.135px] shrink-0 size-[56px]" data-name="color=neutral invert, purpose=personal profile">
            <Icon />
          </div>
          <div className="relative shrink-0 size-[20px]" data-name="dehaze">
            <div className="absolute inset-[22.92%_14.58%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-3.5px_-5.5px] mask-size-[24px_24px]" data-name="vector" style={{ maskImage: `url('${imgVector}')` }}>
              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.1667 10.8333">
                <path d={svgPaths.pdaf63f0} fill="var(--fill-0, #16181D)" id="vector" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Container() {
  return (
    <div className="absolute content-stretch flex gap-[16px] items-center right-[32px] top-[40px]" data-name="container">
      <div className="overflow-clip relative shrink-0 size-[20px]" data-name="favorite_border">
        <div className="absolute inset-[11.77%_8.33%]" data-name="Vector">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6667 15.2917">
            <path d={svgPaths.p1de7b800} fill="var(--fill-0, black)" id="Vector" />
          </svg>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start relative rounded-[100000000px] shrink-0 w-[62px]" data-name="Rounded default button">
        <Button />
      </div>
    </div>
  );
}

function Button1() {
  return (
    <div className="bg-white max-h-[36px] min-h-[36px] relative rounded-[100000000px] shrink-0 w-full" data-name="button">
      <div className="flex flex-row items-center justify-center max-h-[inherit] min-h-[inherit] overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[4px] items-center justify-center max-h-[inherit] min-h-[inherit] pl-[10px] pr-[24px] py-[8px] relative w-full">
          <div className="overflow-clip relative shrink-0 size-[20px]" data-name="Style=Outlined">
            <div className="absolute inset-[12.5%]" data-name="Vector">
              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15 15">
                <path d={svgPaths.p2ad2c400} fill="var(--fill-0, #1B1E23)" id="Vector" />
              </svg>
            </div>
          </div>
          <div className="flex flex-col font-['Geist:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#1b1e23] text-[13px] text-center tracking-[-0.6px] whitespace-nowrap">
            <p className="leading-[20px]">View more photos</p>
          </div>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#eeeff1] border-solid inset-0 pointer-events-none rounded-[100000000px]" />
    </div>
  );
}

function Button2() {
  return (
    <div className="bg-white max-h-[36px] min-h-[36px] relative rounded-[100000000px] shrink-0 w-full" data-name="button">
      <div className="flex flex-row items-center justify-center max-h-[inherit] min-h-[inherit] overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center justify-center max-h-[inherit] min-h-[inherit] p-[8px] relative w-full">
          <div className="overflow-clip relative shrink-0 size-[20px]" data-name="Style=Outlined">
            <div className="absolute bottom-1/4 left-[34.56%] right-[34.56%] top-1/4" data-name="Vector">
              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6.175 10">
                <path d={svgPaths.p26359200} fill="var(--fill-0, black)" id="Vector" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#eeeff1] border-solid inset-0 pointer-events-none rounded-[100000000px]" />
    </div>
  );
}

function Button3() {
  return (
    <div className="bg-white max-h-[36px] min-h-[36px] relative rounded-[100000000px] shrink-0 w-full" data-name="button">
      <div className="flex flex-row items-center justify-center max-h-[inherit] min-h-[inherit] overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center justify-center max-h-[inherit] min-h-[inherit] p-[8px] relative w-full">
          <div className="overflow-clip relative shrink-0 size-[20px]" data-name="Style=Outlined">
            <div className="absolute bottom-1/4 left-[34.56%] right-[34.56%] top-1/4" data-name="Vector">
              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6.175 10">
                <path d={svgPaths.p26359200} fill="var(--fill-0, black)" id="Vector" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#eeeff1] border-solid inset-0 pointer-events-none rounded-[100000000px]" />
    </div>
  );
}

function Container2() {
  return (
    <div className="content-stretch flex flex-col gap-[10px] items-start relative shrink-0 w-[772px]" data-name="container">
      <div className="h-[468px] relative rounded-[16px] shrink-0 w-full">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[16px] size-full" src={imgRectangle40143} />
      </div>
      <div className="absolute content-stretch flex flex-col items-start left-[600px] rounded-[100000000px] top-[420px] w-[159px]" data-name="Rounded default button">
        <Button1 />
      </div>
      <div className="absolute content-stretch flex flex-col items-start left-[724px] rounded-[100000000px] top-[203px] w-[36px]" data-name="Rounded default button">
        <Button2 />
      </div>
      <div className="absolute flex items-center justify-center left-[12px] top-[203px] w-[36px]">
        <div className="-scale-y-100 flex-none rotate-180">
          <div className="content-stretch flex flex-col items-start relative rounded-[100000000px] w-[36px]" data-name="Rounded default button">
            <Button3 />
          </div>
        </div>
      </div>
    </div>
  );
}

function Container7() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="container">
      <p className="font-['Geist:Regular',sans-serif] font-normal leading-[24px] relative shrink-0 text-[#6d7179] text-[14px] text-center tracking-[-0.6px] whitespace-nowrap">Bodija, Ibadan</p>
    </div>
  );
}

function Container9() {
  return (
    <div className="content-stretch flex gap-[5px] items-center relative shrink-0" data-name="container">
      <div className="relative shrink-0 size-[4px]">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4 4">
          <circle cx="2" cy="2" fill="var(--fill-0, #AFB5C0)" id="Ellipse 891" r="2" />
        </svg>
      </div>
      <p className="font-['Geist:Regular',sans-serif] font-normal leading-[24px] relative shrink-0 text-[#6d7179] text-[14px] text-center tracking-[-0.6px] whitespace-nowrap">1 Bathroom</p>
    </div>
  );
}

function Container8() {
  return (
    <div className="content-stretch flex gap-[5px] items-center relative shrink-0 w-[208px]" data-name="container">
      <p className="font-['Geist:Regular',sans-serif] font-normal leading-[24px] relative shrink-0 text-[#6d7179] text-[14px] text-center tracking-[-0.6px] whitespace-nowrap">1 Bedroom</p>
      <Container9 />
    </div>
  );
}

function Details() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Details">
      <Container8 />
    </div>
  );
}

function Container6() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="container">
      <Container7 />
      <Details />
    </div>
  );
}

function Container5() {
  return (
    <div className="content-stretch flex flex-col gap-[10px] items-start relative shrink-0 w-full" data-name="container">
      <p className="font-['Geist:Semibold',sans-serif] leading-[28.8px] not-italic relative shrink-0 text-[24px] text-black tracking-[-1px] whitespace-nowrap">3 Bedroom Duplex - Bodija</p>
      <Container6 />
    </div>
  );
}

function Container4() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-name="container">
      <Container5 />
      <p className="font-['Geist:Semibold',sans-serif] leading-[28px] not-italic relative shrink-0 text-[18px] text-black tracking-[-0.6px] whitespace-nowrap">NGN 1,800,000/year</p>
    </div>
  );
}

function Button4() {
  return (
    <div className="bg-[#0a7b67] max-h-[40px] min-h-[40px] relative rounded-[100000000px] shrink-0 w-full" data-name="button">
      <div className="flex flex-row items-center justify-center max-h-[inherit] min-h-[inherit] overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center justify-center max-h-[inherit] min-h-[inherit] p-[16px] relative w-full">
          <div className="flex flex-col font-['Geist:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[13px] text-center text-white tracking-[-0.6px] whitespace-nowrap">
            <p className="leading-[20px]">Book now</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Container10() {
  return (
    <div className="content-stretch flex flex-col gap-[10px] items-start relative shrink-0 w-full" data-name="container">
      <div className="content-stretch flex flex-col items-start relative rounded-[100000000px] shrink-0 w-full" data-name="Rounded default button">
        <Button4 />
      </div>
      <div className="flex flex-col font-['Geist:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#828282] text-[12px] text-center tracking-[-0.4px] w-[338px]">
        <p className="leading-[18px]">100% of the online booking amount is refunded, if the criteria is not met or you wish to cancel under 24 hours of booking</p>
      </div>
    </div>
  );
}

function Container3() {
  return (
    <div className="bg-white flex-[1_0_0] min-h-px min-w-px relative rounded-[16px] shadow-[0px_1px_4px_0px_rgba(12,12,13,0.05)]" data-name="container">
      <div className="flex flex-col justify-center size-full">
        <div className="content-stretch flex flex-col gap-[32px] items-start justify-center p-[24px] relative w-full">
          <Container4 />
          <Container10 />
        </div>
      </div>
    </div>
  );
}

function Container1() {
  return (
    <div className="-translate-x-1/2 absolute content-stretch flex gap-[24px] items-start left-1/2 top-[190px] w-[1200px]" data-name="container">
      <Container2 />
      <Container3 />
    </div>
  );
}

function Container11() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[16px] items-start left-[120px] text-[#1b1e23] top-[690px] w-[772px]" data-name="container">
      <p className="font-['Geist:Semibold',sans-serif] leading-[28.8px] not-italic relative shrink-0 text-[24px] tracking-[-1px] w-full">Overview</p>
      <div className="font-['Geist:Regular',sans-serif] font-normal leading-[0] relative shrink-0 text-[14px] tracking-[-0.6px] w-full whitespace-pre-wrap">
        <p className="leading-[24px] mb-0">
          Welcome to your stylish retreat in Accra’s prime Airport Residential area at the Essence Apartments.
          <br aria-hidden="true" />
          <br aria-hidden="true" />
          This elegant cozy studio is centrally located with easy access to the city’s best attractions. You will enjoy modern comfort with all amenities you need - back up power, work station, HDTV, premium cable, highspeed WiFi, full kitchen - the perfect blend of convenience and tranquility.
          <br aria-hidden="true" />
          <br aria-hidden="true" />
          Here for business or leisure, you will love this comfortable and well-equipped home away from home!
        </p>
        <p className="leading-[24px] mb-0">Other things to note</p>
        <p className="leading-[24px]">We occasionally refresh the décor with new rugs and accents, but the layout and amenities remain the same</p>
      </div>
    </div>
  );
}

function Container12() {
  return (
    <div className="absolute content-stretch flex gap-[4px] items-center left-[120px] top-[145px]" data-name="container">
      <div className="overflow-clip relative shrink-0 size-[20px]" data-name="arrow_back_ios">
        <div className="absolute inset-[8.75%_25.69%]" data-name="Vector">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.725 16.5">
            <path d={svgPaths.p1a83b180} fill="var(--fill-0, #1B1E23)" id="Vector" />
          </svg>
        </div>
      </div>
      <p className="font-['Geist:Medium',sans-serif] font-medium leading-[25.2px] relative shrink-0 text-[#1b1e23] text-[16px] tracking-[-0.6px] w-[772px]">Back</p>
    </div>
  );
}

export default function Bg() {
  return (
    <div className="bg-[#fdfdfd] relative size-full" data-name="BG">
      <div className="absolute bg-white h-[120px] left-0 shadow-[0px_0px_4px_0px_rgba(0,0,0,0.06)] top-0 w-[1440px]" />
      <p className="-translate-x-1/2 absolute font-['Geist:Medium',sans-serif] font-medium leading-[25.2px] left-[71px] text-[16px] text-black text-center top-[47px] tracking-[-0.6px] whitespace-nowrap">Homebase</p>
      <SearchField />
      <Container />
      <Container1 />
      <Container11 />
      <Container12 />
    </div>
  );
}