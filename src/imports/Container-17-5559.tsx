import svgPaths from "./svg-c3m0kek1to";
import { imgRectangle, imgVector } from "./svg-vuj6g";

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

function Container2() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0" data-name="container">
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

function Container1() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0" data-name="container">
      <Container2 />
    </div>
  );
}

export default function Container() {
  return (
    <div className="content-stretch flex items-center justify-between relative size-full" data-name="container">
      <p className="font-['Geist:Bold',sans-serif] font-bold leading-[28px] relative shrink-0 text-[#0a7b67] text-[18px] text-center tracking-[-0.6px] whitespace-nowrap">Homebase</p>
      <Container1 />
    </div>
  );
}