import svgPaths from "./svg-aea579b76f";
import imgContainer from "figma:asset/e93d12ea148e6f48ba8f907abe438324818d15c3.png";
import imgContainer1 from "figma:asset/6aaa9f6cf78029c90e0b40150301dd58e6b1debd.png";
import imgContainer2 from "figma:asset/c121ab621508690e0678114c06f1db7b45f4157d.png";
import imgContainer3 from "figma:asset/13b192dd87e95abe8ceab2d660f764970db02e3f.png";
import imgContainer4 from "figma:asset/295024a56467a7ebb63421f15214c01d98c75258.png";
import imgContainer5 from "figma:asset/fde7b69fac6e8b37f23d7b05fa3fb982b6e7ad82.png";
import imgContainer6 from "figma:asset/88c744e5194c167c3f2c89fe15a3d9c4661f979c.png";
import imgContainer7 from "figma:asset/8c74d72d17f556353cdab86315814d916586dadf.png";
import imgContainer8 from "figma:asset/7de1c2dc43007c519729035dadd7c5cf9f8b3f07.png";
import imgHero from "figma:asset/bb9e5f7c8a37b15ca526a440b033c469bd206956.png";
import { imgVector, imgVector1 } from "./svg-h0sro";

function Container1() {
  return (
    <div className="content-stretch flex flex-col gap-[2px] items-start relative shrink-0" data-name="Container">
      <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="Header">
        <p className="font-['Geist:Bold',sans-serif] font-bold leading-[28px] relative shrink-0 text-[20px] text-black tracking-[-0.8px] whitespace-nowrap">Properties near you</p>
        <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Chevron right">
          <div className="absolute bottom-1/4 left-[37.5%] right-[37.5%] top-1/4" data-name="Icon">
            <div className="absolute inset-[-10.42%_-20.83%]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.5 14.5">
                <path d={svgPaths.p1736cec0} id="Icon" stroke="var(--stroke-0, #1E1E1E)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <p className="font-['Geist:Regular',sans-serif] font-normal leading-[24px] relative shrink-0 text-[#6d7179] text-[14px] tracking-[-0.6px] whitespace-nowrap">Homes available around your current location</p>
    </div>
  );
}

function Container4() {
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

function Container3() {
  return (
    <div className="h-[176px] relative rounded-[12px] shrink-0 w-full" data-name="container">
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[12px]">
        <div className="absolute bg-[#d9d9d9] inset-0 rounded-[12px]" />
        <img alt="" className="absolute max-w-none object-cover rounded-[12px] size-full" src={imgContainer} />
      </div>
      <div className="flex flex-col items-end justify-end size-full">
        <div className="content-stretch flex flex-col items-end justify-end p-[6px] relative size-full">
          <div className="content-stretch flex items-start relative rounded-[100000000px] shrink-0" data-name="Tag">
            <Container4 />
          </div>
        </div>
      </div>
    </div>
  );
}

function Container7() {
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

function Container6() {
  return (
    <div className="content-stretch flex gap-[5px] items-center relative shrink-0 w-full" data-name="container">
      <p className="font-['Geist:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#6d7179] text-[13px] text-center tracking-[-0.6px] whitespace-nowrap">3 Bedroom</p>
      <Container7 />
    </div>
  );
}

function Details1() {
  return (
    <div className="content-stretch flex flex-col gap-[2px] items-start relative shrink-0 w-full" data-name="Details">
      <p className="font-['Geist:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#6d7179] text-[13px] text-center tracking-[-0.6px] whitespace-nowrap">Bodija, Ibadan</p>
      <Container6 />
    </div>
  );
}

function Container5() {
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
      <Container5 />
      <p className="font-['Geist:Bold',sans-serif] font-bold leading-[24px] relative shrink-0 text-[#363b45] text-[14px] tracking-[-0.6px] w-full">NGN 1,800,000/year</p>
    </div>
  );
}

function Container9() {
  return (
    <div className="bg-[#eeeff1] content-stretch flex gap-[2px] items-center justify-center px-[6px] relative rounded-[100000000px] shrink-0" data-name="container">
      <div className="flex flex-col font-['Geist:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#1b1e23] text-[12px] tracking-[-0.4px] whitespace-nowrap">
        <p className="leading-[18px]">Available on 25-10-2025</p>
      </div>
    </div>
  );
}

function Container8() {
  return (
    <div className="h-[176px] relative rounded-[12px] shrink-0 w-full" data-name="container">
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[12px]">
        <div className="absolute bg-[#d9d9d9] inset-0 rounded-[12px]" />
        <img alt="" className="absolute max-w-none object-cover rounded-[12px] size-full" src={imgContainer1} />
      </div>
      <div className="flex flex-col items-end justify-end size-full">
        <div className="content-stretch flex flex-col items-end justify-end p-[6px] relative size-full">
          <div className="content-stretch flex items-start relative rounded-[100000000px] shrink-0" data-name="Tag">
            <Container9 />
          </div>
        </div>
      </div>
    </div>
  );
}

function Container12() {
  return (
    <div className="content-stretch flex gap-[5px] items-center relative shrink-0" data-name="container">
      <div className="relative shrink-0 size-[4px]">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4 4">
          <circle cx="2" cy="2" fill="var(--fill-0, #AFB5C0)" id="Ellipse 891" r="2" />
        </svg>
      </div>
      <p className="font-['Geist:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#6d7179] text-[13px] text-center tracking-[-0.6px] whitespace-nowrap">1 Bathroom</p>
    </div>
  );
}

function Container11() {
  return (
    <div className="content-stretch flex gap-[5px] items-center relative shrink-0 w-[208px]" data-name="container">
      <p className="font-['Geist:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#6d7179] text-[13px] text-center tracking-[-0.6px] whitespace-nowrap">1 Bedroom</p>
      <Container12 />
    </div>
  );
}

function Details3() {
  return (
    <div className="content-stretch flex flex-col gap-[2px] items-start relative shrink-0 w-full" data-name="Details">
      <p className="font-['Geist:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#6d7179] text-[13px] text-center tracking-[-0.6px] whitespace-nowrap">Bodija, Ibadan</p>
      <Container11 />
    </div>
  );
}

function Container10() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="container">
      <p className="font-['Geist:Semibold',sans-serif] leading-[25.2px] not-italic overflow-hidden relative shrink-0 text-[#1b1e23] text-[16px] text-ellipsis tracking-[-0.6px] w-full whitespace-nowrap">1 Bedroom Studio - Bodija</p>
      <Details3 />
    </div>
  );
}

function Details2() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="Details">
      <Container10 />
      <p className="font-['Geist:Bold',sans-serif] font-bold leading-[24px] relative shrink-0 text-[#363b45] text-[14px] tracking-[-0.6px] w-full">NGN 600,000/year</p>
    </div>
  );
}

function Container14() {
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

function Container13() {
  return (
    <div className="h-[176px] relative rounded-[12px] shrink-0 w-full" data-name="container">
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[12px]">
        <div className="absolute bg-[#d9d9d9] inset-0 rounded-[12px]" />
        <img alt="" className="absolute max-w-none object-cover rounded-[12px] size-full" src={imgContainer2} />
      </div>
      <div className="flex flex-col items-end justify-end size-full">
        <div className="content-stretch flex flex-col items-end justify-end p-[6px] relative size-full">
          <div className="content-stretch flex items-start relative rounded-[100000000px] shrink-0" data-name="Tag">
            <Container14 />
          </div>
        </div>
      </div>
    </div>
  );
}

function Container17() {
  return (
    <div className="content-stretch flex gap-[5px] items-center relative shrink-0" data-name="container">
      <div className="relative shrink-0 size-[4px]">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4 4">
          <circle cx="2" cy="2" fill="var(--fill-0, #AFB5C0)" id="Ellipse 891" r="2" />
        </svg>
      </div>
      <p className="font-['Geist:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#6d7179] text-[13px] text-center tracking-[-0.6px] whitespace-nowrap">2 Bathroom</p>
    </div>
  );
}

function Container16() {
  return (
    <div className="content-stretch flex gap-[5px] items-center relative shrink-0 w-[208px]" data-name="container">
      <p className="font-['Geist:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#6d7179] text-[13px] text-center tracking-[-0.6px] whitespace-nowrap">4 Bedroom</p>
      <Container17 />
    </div>
  );
}

function Details5() {
  return (
    <div className="content-stretch flex flex-col gap-[2px] items-start relative shrink-0 w-full" data-name="Details">
      <p className="font-['Geist:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#6d7179] text-[13px] text-center tracking-[-0.6px] whitespace-nowrap">Bodija, Ibadan</p>
      <Container16 />
    </div>
  );
}

function Container15() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="container">
      <p className="font-['Geist:Semibold',sans-serif] leading-[25.2px] not-italic overflow-hidden relative shrink-0 text-[#1b1e23] text-[16px] text-ellipsis tracking-[-0.6px] w-full whitespace-nowrap">4 Bedroom Bungalow - Bodija</p>
      <Details5 />
    </div>
  );
}

function Details4() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="Details">
      <Container15 />
      <p className="font-['Geist:Bold',sans-serif] font-bold leading-[24px] relative shrink-0 text-[#363b45] text-[14px] tracking-[-0.6px] w-full">NGN 2,500,000/year</p>
    </div>
  );
}

function Container19() {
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

function Container18() {
  return (
    <div className="h-[176px] relative rounded-[12px] shrink-0 w-full" data-name="container">
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[12px]">
        <div className="absolute bg-[#d9d9d9] inset-0 rounded-[12px]" />
        <img alt="" className="absolute max-w-none object-cover rounded-[12px] size-full" src={imgContainer3} />
      </div>
      <div className="flex flex-col items-end justify-end size-full">
        <div className="content-stretch flex flex-col items-end justify-end p-[6px] relative size-full">
          <div className="content-stretch flex items-start relative rounded-[100000000px] shrink-0" data-name="Tag">
            <Container19 />
          </div>
        </div>
      </div>
    </div>
  );
}

function Container22() {
  return (
    <div className="content-stretch flex gap-[5px] items-center relative shrink-0" data-name="container">
      <div className="relative shrink-0 size-[4px]">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4 4">
          <circle cx="2" cy="2" fill="var(--fill-0, #AFB5C0)" id="Ellipse 891" r="2" />
        </svg>
      </div>
      <p className="font-['Geist:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#6d7179] text-[13px] text-center tracking-[-0.6px] whitespace-nowrap">1 Bathroom</p>
    </div>
  );
}

function Container21() {
  return (
    <div className="content-stretch flex gap-[5px] items-center relative shrink-0 w-[208px]" data-name="container">
      <p className="font-['Geist:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#6d7179] text-[13px] text-center tracking-[-0.6px] whitespace-nowrap">2 Bedroom</p>
      <Container22 />
    </div>
  );
}

function Details7() {
  return (
    <div className="content-stretch flex flex-col gap-[2px] items-start relative shrink-0 w-full" data-name="Details">
      <p className="font-['Geist:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#6d7179] text-[13px] text-center tracking-[-0.6px] whitespace-nowrap">Bodija, Ibadan</p>
      <Container21 />
    </div>
  );
}

function Container20() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="container">
      <p className="font-['Geist:Semibold',sans-serif] leading-[25.2px] not-italic overflow-hidden relative shrink-0 text-[#1b1e23] text-[16px] text-ellipsis tracking-[-0.6px] w-full whitespace-nowrap">2 Bedroom Flat - Bodija</p>
      <Details7 />
    </div>
  );
}

function Details6() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="Details">
      <Container20 />
      <p className="font-['Geist:Bold',sans-serif] font-bold leading-[24px] relative shrink-0 text-[#363b45] text-[14px] tracking-[-0.6px] w-full">NGN 900,000/year</p>
    </div>
  );
}

function Container24() {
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

function Container23() {
  return (
    <div className="h-[176px] relative rounded-[12px] shrink-0 w-full" data-name="container">
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[12px]">
        <div className="absolute bg-[#d9d9d9] inset-0 rounded-[12px]" />
        <img alt="" className="absolute max-w-none object-cover rounded-[12px] size-full" src={imgContainer4} />
      </div>
      <div className="flex flex-col items-end justify-end size-full">
        <div className="content-stretch flex flex-col items-end justify-end p-[6px] relative size-full">
          <div className="content-stretch flex items-start relative rounded-[100000000px] shrink-0" data-name="Tag">
            <Container24 />
          </div>
        </div>
      </div>
    </div>
  );
}

function Container27() {
  return (
    <div className="content-stretch flex gap-[5px] items-center relative shrink-0" data-name="container">
      <div className="relative shrink-0 size-[4px]">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4 4">
          <circle cx="2" cy="2" fill="var(--fill-0, #AFB5C0)" id="Ellipse 891" r="2" />
        </svg>
      </div>
      <p className="font-['Geist:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#6d7179] text-[13px] text-center tracking-[-0.6px] whitespace-nowrap">6 Bathroom</p>
    </div>
  );
}

function Container26() {
  return (
    <div className="content-stretch flex gap-[5px] items-center relative shrink-0 w-[208px]" data-name="container">
      <p className="font-['Geist:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#6d7179] text-[13px] text-center tracking-[-0.6px] whitespace-nowrap">5 Bedroom</p>
      <Container27 />
    </div>
  );
}

function Details9() {
  return (
    <div className="content-stretch flex flex-col gap-[2px] items-start relative shrink-0 w-full" data-name="Details">
      <p className="font-['Geist:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#6d7179] text-[13px] text-center tracking-[-0.6px] whitespace-nowrap">Bodija, Ibadan</p>
      <Container26 />
    </div>
  );
}

function Container25() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="container">
      <p className="font-['Geist:Semibold',sans-serif] leading-[25.2px] not-italic overflow-hidden relative shrink-0 text-[#1b1e23] text-[16px] text-ellipsis tracking-[-0.6px] w-full whitespace-nowrap">5 Bedroom Mansion - Bodija</p>
      <Details9 />
    </div>
  );
}

function Details8() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="Details">
      <Container25 />
      <p className="font-['Geist:Bold',sans-serif] font-bold leading-[24px] relative shrink-0 text-[#363b45] text-[14px] tracking-[-0.6px] w-full">NGN 3,500,000/year</p>
    </div>
  );
}

function Container2() {
  return (
    <div className="content-stretch flex gap-[20px] items-center relative shrink-0 w-full" data-name="Container">
      <div className="content-stretch flex flex-[1_0_0] flex-col gap-[16px] h-[292px] items-start min-h-px min-w-px relative" data-name="container">
        <Container3 />
        <Details />
      </div>
      <div className="content-stretch flex flex-[1_0_0] flex-col gap-[16px] h-[292px] items-start min-h-px min-w-px relative" data-name="container">
        <Container8 />
        <Details2 />
      </div>
      <div className="content-stretch flex flex-[1_0_0] flex-col gap-[16px] h-[292px] items-start min-h-px min-w-px relative" data-name="container">
        <Container13 />
        <Details4 />
      </div>
      <div className="content-stretch flex flex-[1_0_0] flex-col gap-[16px] h-[292px] items-start min-h-px min-w-px relative" data-name="container">
        <Container18 />
        <Details6 />
      </div>
      <div className="content-stretch flex flex-[1_0_0] flex-col gap-[16px] h-[292px] items-start min-h-px min-w-px relative" data-name="container">
        <Container23 />
        <Details8 />
      </div>
    </div>
  );
}

function Container() {
  return (
    <div className="-translate-x-1/2 absolute content-stretch flex flex-col gap-[24px] items-start left-1/2 top-[759px] w-[1200px]" data-name="container">
      <Container1 />
      <Container2 />
    </div>
  );
}

function Container29() {
  return (
    <div className="content-stretch flex flex-col gap-[2px] items-start relative shrink-0" data-name="container">
      <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="Header">
        <p className="font-['Geist:Bold',sans-serif] font-bold leading-[28px] relative shrink-0 text-[20px] text-black tracking-[-0.8px] whitespace-nowrap">Properties in ibadan</p>
        <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Chevron right">
          <div className="absolute bottom-1/4 left-[37.5%] right-[37.5%] top-1/4" data-name="Icon">
            <div className="absolute inset-[-10.42%_-20.83%]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.5 14.5">
                <path d={svgPaths.p1736cec0} id="Icon" stroke="var(--stroke-0, #1E1E1E)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <p className="font-['Geist:Regular',sans-serif] font-normal leading-[24px] relative shrink-0 text-[#6d7179] text-[14px] tracking-[-0.6px] whitespace-nowrap">Verified listings currently open in Ibadan</p>
    </div>
  );
}

function Container32() {
  return (
    <div className="bg-[#dffad1] content-stretch flex gap-[2px] items-center justify-center px-[6px] relative rounded-[100000000px] shrink-0" data-name="container">
      <div className="relative shrink-0 size-[4px]" data-name="indicator">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4 4">
          <circle cx="2" cy="2" fill="var(--fill-0, #255C0A)" id="indicator" r="2" />
        </svg>
      </div>
      <div className="flex flex-col font-['Geist:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#255c0a] text-[12px] tracking-[-0.4px] whitespace-nowrap">
        <p className="leading-[18px]">For immediate occupancy</p>
      </div>
    </div>
  );
}

function Container31() {
  return (
    <div className="h-[176px] relative rounded-[12px] shrink-0 w-full" data-name="container">
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[12px]">
        <div className="absolute bg-[#d9d9d9] inset-0 rounded-[12px]" />
        <img alt="" className="absolute max-w-none object-cover rounded-[12px] size-full" src={imgContainer5} />
      </div>
      <div className="flex flex-col items-end justify-end size-full">
        <div className="content-stretch flex flex-col items-end justify-end p-[6px] relative size-full">
          <div className="content-stretch flex items-start relative rounded-[100000000px] shrink-0" data-name="Tag">
            <Container32 />
          </div>
        </div>
      </div>
    </div>
  );
}

function Container35() {
  return (
    <div className="content-stretch flex gap-[5px] items-center relative shrink-0" data-name="container">
      <div className="relative shrink-0 size-[4px]">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4 4">
          <circle cx="2" cy="2" fill="var(--fill-0, #AFB5C0)" id="Ellipse 891" r="2" />
        </svg>
      </div>
      <p className="font-['Geist:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#6d7179] text-[13px] text-center tracking-[-0.6px] whitespace-nowrap">1 Bathroom</p>
    </div>
  );
}

function Container34() {
  return (
    <div className="content-stretch flex gap-[5px] items-center relative shrink-0 w-[208px]" data-name="container">
      <p className="font-['Geist:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#6d7179] text-[13px] text-center tracking-[-0.6px] whitespace-nowrap">2 Bedroom</p>
      <Container35 />
    </div>
  );
}

function Details11() {
  return (
    <div className="content-stretch flex flex-col gap-[2px] items-start relative shrink-0 w-full" data-name="Details">
      <p className="font-['Geist:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#6d7179] text-[13px] text-center tracking-[-0.6px] whitespace-nowrap">Dugbe, Ibadan</p>
      <Container34 />
    </div>
  );
}

function Container33() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="container">
      <p className="font-['Geist:Semibold',sans-serif] leading-[25.2px] not-italic overflow-hidden relative shrink-0 text-[#1b1e23] text-[16px] text-ellipsis tracking-[-0.6px] w-full whitespace-nowrap">2 Bedroom Studio - Dugbe</p>
      <Details11 />
    </div>
  );
}

function Details10() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="Details">
      <Container33 />
      <p className="font-['Geist:Bold',sans-serif] font-bold leading-[24px] relative shrink-0 text-[#363b45] text-[14px] tracking-[-0.6px] w-full">NGN 900,000/year</p>
    </div>
  );
}

function Container37() {
  return (
    <div className="bg-[#dffad1] content-stretch flex gap-[2px] items-center justify-center px-[6px] relative rounded-[100000000px] shrink-0" data-name="container">
      <div className="relative shrink-0 size-[4px]" data-name="indicator">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4 4">
          <circle cx="2" cy="2" fill="var(--fill-0, #255C0A)" id="indicator" r="2" />
        </svg>
      </div>
      <div className="flex flex-col font-['Geist:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#255c0a] text-[12px] tracking-[-0.4px] whitespace-nowrap">
        <p className="leading-[18px]">Available now</p>
      </div>
    </div>
  );
}

function Container36() {
  return (
    <div className="h-[176px] relative rounded-[12px] shrink-0 w-full" data-name="container">
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[12px]">
        <div className="absolute bg-[#d9d9d9] inset-0 rounded-[12px]" />
        <img alt="" className="absolute max-w-none object-cover rounded-[12px] size-full" src={imgContainer6} />
      </div>
      <div className="flex flex-col items-end justify-end size-full">
        <div className="content-stretch flex flex-col items-end justify-end p-[6px] relative size-full">
          <div className="content-stretch flex items-start relative rounded-[100000000px] shrink-0" data-name="Tag">
            <Container37 />
          </div>
        </div>
      </div>
    </div>
  );
}

function Container40() {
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

function Container39() {
  return (
    <div className="content-stretch flex gap-[5px] items-center relative shrink-0 w-[208px]" data-name="container">
      <p className="font-['Geist:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#6d7179] text-[13px] text-center tracking-[-0.6px] whitespace-nowrap">3 Bedroom</p>
      <Container40 />
    </div>
  );
}

function Details13() {
  return (
    <div className="content-stretch flex flex-col gap-[2px] items-start relative shrink-0 w-full" data-name="Details">
      <p className="font-['Geist:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#6d7179] text-[13px] text-center tracking-[-0.6px] whitespace-nowrap">Challenge, Ibadan</p>
      <Container39 />
    </div>
  );
}

function Container38() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="container">
      <p className="font-['Geist:Semibold',sans-serif] leading-[25.2px] not-italic overflow-hidden relative shrink-0 text-[#1b1e23] text-[16px] text-ellipsis tracking-[-0.6px] w-full whitespace-nowrap">3 Bedroom Townhouse - Challenge</p>
      <Details13 />
    </div>
  );
}

function Details12() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="Details">
      <Container38 />
      <p className="font-['Geist:Bold',sans-serif] font-bold leading-[24px] relative shrink-0 text-[#363b45] text-[14px] tracking-[-0.6px] w-full">NGN 2,800,000/year</p>
    </div>
  );
}

function Container42() {
  return (
    <div className="bg-[#eeeff1] content-stretch flex gap-[2px] items-center justify-center px-[6px] relative rounded-[100000000px] shrink-0" data-name="container">
      <div className="flex flex-col font-['Geist:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#1b1e23] text-[12px] tracking-[-0.4px] whitespace-nowrap">
        <p className="leading-[18px]">Immediate availability</p>
      </div>
    </div>
  );
}

function Container41() {
  return (
    <div className="h-[176px] relative rounded-[12px] shrink-0 w-full" data-name="container">
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[12px]">
        <div className="absolute bg-[#d9d9d9] inset-0 rounded-[12px]" />
        <img alt="" className="absolute max-w-none object-cover rounded-[12px] size-full" src={imgContainer7} />
      </div>
      <div className="flex flex-col items-end justify-end size-full">
        <div className="content-stretch flex flex-col items-end justify-end p-[6px] relative size-full">
          <div className="content-stretch flex items-start relative rounded-[100000000px] shrink-0" data-name="Tag">
            <Container42 />
          </div>
        </div>
      </div>
    </div>
  );
}

function Container45() {
  return (
    <div className="content-stretch flex gap-[5px] items-center relative shrink-0" data-name="container">
      <div className="relative shrink-0 size-[4px]">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4 4">
          <circle cx="2" cy="2" fill="var(--fill-0, #AFB5C0)" id="Ellipse 891" r="2" />
        </svg>
      </div>
      <p className="font-['Geist:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#6d7179] text-[13px] text-center tracking-[-0.6px] whitespace-nowrap">4 Bathroom</p>
    </div>
  );
}

function Container44() {
  return (
    <div className="content-stretch flex gap-[5px] items-center relative shrink-0 w-[208px]" data-name="container">
      <p className="font-['Geist:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#6d7179] text-[13px] text-center tracking-[-0.6px] whitespace-nowrap">4 Bedroom</p>
      <Container45 />
    </div>
  );
}

function Details15() {
  return (
    <div className="content-stretch flex flex-col gap-[2px] items-start relative shrink-0 w-full" data-name="Details">
      <p className="font-['Geist:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#6d7179] text-[13px] text-center tracking-[-0.6px] whitespace-nowrap">Onireke, Ibadan</p>
      <Container44 />
    </div>
  );
}

function Container43() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="container">
      <p className="font-['Geist:Semibold',sans-serif] leading-[25.2px] not-italic overflow-hidden relative shrink-0 text-[#1b1e23] text-[16px] text-ellipsis tracking-[-0.6px] w-full whitespace-nowrap">4 Bedroom Compound - Onireke</p>
      <Details15 />
    </div>
  );
}

function Details14() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="Details">
      <Container43 />
      <p className="font-['Geist:Bold',sans-serif] font-bold leading-[24px] relative shrink-0 text-[#363b45] text-[14px] tracking-[-0.6px] w-full">NGN 6,000,000/year</p>
    </div>
  );
}

function Container47() {
  return (
    <div className="bg-[#dffad1] content-stretch flex gap-[2px] items-center justify-center px-[6px] relative rounded-[100000000px] shrink-0" data-name="container">
      <div className="relative shrink-0 size-[4px]" data-name="indicator">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4 4">
          <circle cx="2" cy="2" fill="var(--fill-0, #255C0A)" id="indicator" r="2" />
        </svg>
      </div>
      <div className="flex flex-col font-['Geist:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#255c0a] text-[12px] tracking-[-0.4px] whitespace-nowrap">
        <p className="leading-[18px]">Spacious and affordable</p>
      </div>
    </div>
  );
}

function Container46() {
  return (
    <div className="h-[176px] relative rounded-[12px] shrink-0 w-full" data-name="container">
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[12px]">
        <div className="absolute bg-[#d9d9d9] inset-0 rounded-[12px]" />
        <img alt="" className="absolute max-w-none object-cover rounded-[12px] size-full" src={imgContainer8} />
      </div>
      <div className="flex flex-col items-end justify-end size-full">
        <div className="content-stretch flex flex-col items-end justify-end p-[6px] relative size-full">
          <div className="content-stretch flex items-start relative rounded-[100000000px] shrink-0" data-name="Tag">
            <Container47 />
          </div>
        </div>
      </div>
    </div>
  );
}

function Container50() {
  return (
    <div className="content-stretch flex gap-[5px] items-center relative shrink-0" data-name="container">
      <div className="relative shrink-0 size-[4px]">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4 4">
          <circle cx="2" cy="2" fill="var(--fill-0, #AFB5C0)" id="Ellipse 891" r="2" />
        </svg>
      </div>
      <p className="font-['Geist:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#6d7179] text-[13px] text-center tracking-[-0.6px] whitespace-nowrap">2 Bathroom</p>
    </div>
  );
}

function Container49() {
  return (
    <div className="content-stretch flex gap-[5px] items-center relative shrink-0 w-[208px]" data-name="container">
      <p className="font-['Geist:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#6d7179] text-[13px] text-center tracking-[-0.6px] whitespace-nowrap">2 Bedroom</p>
      <Container50 />
    </div>
  );
}

function Details17() {
  return (
    <div className="content-stretch flex flex-col gap-[2px] items-start relative shrink-0 w-full" data-name="Details">
      <p className="font-['Geist:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#6d7179] text-[13px] text-center tracking-[-0.6px] whitespace-nowrap">Sango, Ibadan</p>
      <Container49 />
    </div>
  );
}

function Container48() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="container">
      <p className="font-['Geist:Semibold',sans-serif] leading-[25.2px] not-italic overflow-hidden relative shrink-0 text-[#1b1e23] text-[16px] text-ellipsis tracking-[-0.6px] w-full whitespace-nowrap">2 Bedroom Apartment - Sango</p>
      <Details17 />
    </div>
  );
}

function Details16() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="Details">
      <Container48 />
      <p className="font-['Geist:Bold',sans-serif] font-bold leading-[24px] relative shrink-0 text-[#363b45] text-[14px] tracking-[-0.6px] w-full">NGN 1,500,000/year</p>
    </div>
  );
}

function Container52() {
  return (
    <div className="bg-[#dffad1] content-stretch flex gap-[2px] items-center justify-center px-[6px] relative rounded-[100000000px] shrink-0" data-name="container">
      <div className="relative shrink-0 size-[4px]" data-name="indicator">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4 4">
          <circle cx="2" cy="2" fill="var(--fill-0, #255C0A)" id="indicator" r="2" />
        </svg>
      </div>
      <div className="flex flex-col font-['Geist:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#255c0a] text-[12px] tracking-[-0.4px] whitespace-nowrap">
        <p className="leading-[18px]">Available for quick move-in</p>
      </div>
    </div>
  );
}

function Container51() {
  return (
    <div className="h-[176px] relative rounded-[12px] shrink-0 w-full" data-name="container">
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[12px]">
        <div className="absolute bg-[#d9d9d9] inset-0 rounded-[12px]" />
        <img alt="" className="absolute max-w-none object-cover rounded-[12px] size-full" src={imgContainer} />
      </div>
      <div className="flex flex-col items-end justify-end size-full">
        <div className="content-stretch flex flex-col items-end justify-end p-[6px] relative size-full">
          <div className="content-stretch flex items-start relative rounded-[100000000px] shrink-0" data-name="Tag">
            <Container52 />
          </div>
        </div>
      </div>
    </div>
  );
}

function Container55() {
  return (
    <div className="content-stretch flex gap-[5px] items-center relative shrink-0" data-name="container">
      <div className="relative shrink-0 size-[4px]">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4 4">
          <circle cx="2" cy="2" fill="var(--fill-0, #AFB5C0)" id="Ellipse 891" r="2" />
        </svg>
      </div>
      <p className="font-['Geist:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#6d7179] text-[13px] text-center tracking-[-0.6px] whitespace-nowrap">2 Bathroom</p>
    </div>
  );
}

function Container54() {
  return (
    <div className="content-stretch flex gap-[5px] items-center relative shrink-0 w-[208px]" data-name="container">
      <p className="font-['Geist:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#6d7179] text-[13px] text-center tracking-[-0.6px] whitespace-nowrap">3 Bedroom</p>
      <Container55 />
    </div>
  );
}

function Details19() {
  return (
    <div className="content-stretch flex flex-col gap-[2px] items-start relative shrink-0 w-full" data-name="Details">
      <p className="font-['Geist:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#6d7179] text-[13px] text-center tracking-[-0.6px] whitespace-nowrap">Iwo Road, Ibadan</p>
      <Container54 />
    </div>
  );
}

function Container53() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="container">
      <p className="font-['Geist:Semibold',sans-serif] leading-[25.2px] not-italic overflow-hidden relative shrink-0 text-[#1b1e23] text-[16px] text-ellipsis tracking-[-0.6px] w-full whitespace-nowrap">3 Bedroom Villa - Iwo Road</p>
      <Details19 />
    </div>
  );
}

function Details18() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="Details">
      <Container53 />
      <p className="font-['Geist:Bold',sans-serif] font-bold leading-[24px] relative shrink-0 text-[#363b45] text-[14px] tracking-[-0.6px] w-full">NGN 2,900,000/year</p>
    </div>
  );
}

function Container30() {
  return (
    <div className="content-stretch flex gap-[20px] items-center relative shrink-0 w-full" data-name="Container">
      <div className="content-stretch flex flex-[1_0_0] flex-col gap-[16px] h-[292px] items-start min-h-px min-w-px relative" data-name="container">
        <Container31 />
        <Details10 />
      </div>
      <div className="content-stretch flex flex-[1_0_0] flex-col gap-[16px] h-[292px] items-start min-h-px min-w-px relative" data-name="container">
        <Container36 />
        <Details12 />
      </div>
      <div className="content-stretch flex flex-[1_0_0] flex-col gap-[16px] h-[292px] items-start min-h-px min-w-px relative" data-name="container">
        <Container41 />
        <Details14 />
      </div>
      <div className="content-stretch flex flex-[1_0_0] flex-col gap-[16px] h-[292px] items-start min-h-px min-w-px relative" data-name="container">
        <Container46 />
        <Details16 />
      </div>
      <div className="content-stretch flex flex-[1_0_0] flex-col gap-[16px] h-[292px] items-start min-h-px min-w-px relative" data-name="container">
        <Container51 />
        <Details18 />
      </div>
    </div>
  );
}

function Container28() {
  return (
    <div className="-translate-x-1/2 absolute content-stretch flex flex-col gap-[24px] items-start left-1/2 top-[1169px] w-[1200px]" data-name="container">
      <Container29 />
      <Container30 />
    </div>
  );
}

function Button() {
  return (
    <div className="max-h-[40px] min-h-[40px] relative rounded-[100000000px] shrink-0 w-full" data-name="button">
      <div className="flex flex-row items-center justify-center max-h-[inherit] min-h-[inherit] overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center justify-center max-h-[inherit] min-h-[inherit] p-[16px] relative w-full">
          <div className="flex flex-col font-['Geist:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#1b1e23] text-[13px] text-center tracking-[-0.6px] whitespace-nowrap">
            <p className="leading-[20px]">For Property Managers</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Button1() {
  return (
    <div className="bg-[#0a7b67] max-h-[40px] min-h-[40px] relative rounded-[100000000px] shrink-0 w-full" data-name="button">
      <div className="flex flex-row items-center justify-center max-h-[inherit] min-h-[inherit] overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center justify-center max-h-[inherit] min-h-[inherit] p-[16px] relative w-full">
          <div className="flex flex-col font-['Geist:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[13px] text-center text-white tracking-[-0.6px] whitespace-nowrap">
            <p className="leading-[20px]">Login</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Container57() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0" data-name="container">
      <div className="content-stretch flex flex-col items-start relative rounded-[100000000px] shrink-0 w-[160px]" data-name="Rounded default button">
        <Button />
      </div>
      <div className="content-stretch flex flex-col items-start relative rounded-[100000000px] shrink-0 w-[64px]" data-name="Rounded default button">
        <Button1 />
      </div>
    </div>
  );
}

function Container56() {
  return (
    <div className="absolute content-stretch flex h-[72px] items-center justify-between left-[10px] top-0 w-[1420px]" data-name="container">
      <p className="font-['Geist:Bold',sans-serif] font-bold leading-[28px] relative shrink-0 text-[#0a7b67] text-[18px] text-center tracking-[-0.6px] whitespace-nowrap">Homebase</p>
      <Container57 />
    </div>
  );
}

function Container59() {
  return (
    <div className="content-stretch flex flex-col gap-[20px] items-center leading-[0] relative shrink-0 text-center text-white w-full" data-name="container">
      <div className="flex flex-col font-['Geist:Black',sans-serif] font-black justify-center relative shrink-0 text-[0px] tracking-[-2px] whitespace-nowrap">
        <p className="leading-[72px] mb-0 text-[60px]">Find a home</p>
        <p className="text-[60px]">
          <span className="leading-[72px]">{`you can `}</span>
          <span className="font-['Instrument_Serif:Regular',sans-serif] leading-[72px] not-italic tracking-[-2px]">actually</span>
          <span className="leading-[72px]">{` trust.`}</span>
        </p>
      </div>
      <div className="flex flex-col font-['Geist:Regular',sans-serif] font-normal justify-center min-w-full relative shrink-0 text-[16px] tracking-[-0.6px] w-[min-content]">
        <p className="leading-[25.2px] mb-0">Every listing is verified. Every payment is held in escrow until you confirm your move-in.</p>
        <p className="leading-[25.2px]">No fraud, no stress.</p>
      </div>
    </div>
  );
}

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

function SearchField() {
  return (
    <div className="content-stretch flex flex-col h-[72px] items-start justify-center relative shrink-0 w-full" data-name="Search Field">
      <FieldContainer />
    </div>
  );
}

function Container58() {
  return (
    <div className="-translate-x-1/2 -translate-y-1/2 absolute content-stretch flex flex-col gap-[39px] items-center left-1/2 top-1/2 w-[648px]" data-name="container">
      <Container59 />
      <SearchField />
    </div>
  );
}

function Paragraph() {
  return (
    <div className="absolute h-[24px] left-[16px] top-0 w-[107.797px]" data-name="Paragraph">
      <p className="absolute font-['Geist:Regular',sans-serif] font-normal leading-[24px] left-0 text-[14px] text-white top-px tracking-[-0.4px] whitespace-nowrap">Verified landlords</p>
    </div>
  );
}

function Icon() {
  return (
    <div className="h-[8px] overflow-clip relative shrink-0 w-full" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 8">
        <path d={svgPaths.p65069f0} fill="var(--fill-0, white)" id="Vector" />
      </svg>
    </div>
  );
}

function Container62() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-0 size-[8px] top-[8px]" data-name="Container">
      <Icon />
    </div>
  );
}

function Container61() {
  return (
    <div className="h-[24px] relative shrink-0 w-[123.797px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Paragraph />
        <Container62 />
      </div>
    </div>
  );
}

function Paragraph1() {
  return (
    <div className="absolute h-[24px] left-[16px] top-0 w-[86.031px]" data-name="Paragraph">
      <p className="absolute font-['Geist:Regular',sans-serif] font-normal leading-[24px] left-0 text-[14px] text-white top-px tracking-[-0.4px] whitespace-nowrap">No agent fees</p>
    </div>
  );
}

function Icon1() {
  return (
    <div className="h-[8px] overflow-clip relative shrink-0 w-full" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 8">
        <path d={svgPaths.p65069f0} fill="var(--fill-0, white)" id="Vector" />
      </svg>
    </div>
  );
}

function Container64() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-0 size-[8px] top-[8px]" data-name="Container">
      <Icon1 />
    </div>
  );
}

function Container63() {
  return (
    <div className="h-[24px] relative shrink-0 w-[102.031px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Paragraph1 />
        <Container64 />
      </div>
    </div>
  );
}

function Paragraph2() {
  return (
    <div className="absolute h-[24px] left-[16px] top-0 w-[145.008px]" data-name="Paragraph">
      <p className="absolute font-['Geist:Regular',sans-serif] font-normal leading-[24px] left-0 text-[14px] text-white top-px tracking-[-0.4px] whitespace-nowrap">Pay rent securely online</p>
    </div>
  );
}

function Icon2() {
  return (
    <div className="h-[8px] overflow-clip relative shrink-0 w-full" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 8">
        <path d={svgPaths.p65069f0} fill="var(--fill-0, white)" id="Vector" />
      </svg>
    </div>
  );
}

function Container66() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-0 size-[8px] top-[8px]" data-name="Container">
      <Icon2 />
    </div>
  );
}

function Container65() {
  return (
    <div className="h-[24px] relative shrink-0 w-[161.008px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Paragraph2 />
        <Container66 />
      </div>
    </div>
  );
}

function Container60() {
  return (
    <div className="-translate-x-1/2 absolute content-stretch flex gap-[48px] h-[24px] items-center justify-center left-[calc(50%+0.42px)] top-[517px] w-[482.836px]" data-name="Container">
      <Container61 />
      <Container63 />
      <Container65 />
    </div>
  );
}

function Hero() {
  return (
    <div className="-translate-x-1/2 absolute h-[632px] left-1/2 rounded-[24px] shadow-[0px_0px_4px_0px_rgba(0,0,0,0.06)] top-[72px] w-[1420px]" data-name="Hero">
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[24px]">
        <img alt="" className="absolute max-w-none object-cover rounded-[24px] size-full" src={imgHero} />
        <div className="absolute bg-[rgba(2,62,51,0.8)] inset-0 rounded-[24px]" />
      </div>
      <Container58 />
      <Container60 />
    </div>
  );
}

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

function Container68() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <LeftHeader />
    </div>
  );
}

function Button2() {
  return (
    <div className="bg-[#363b45] overflow-clip relative rounded-[2000px] shrink-0 size-[32px]" data-name="Button">
      <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 size-[24px] top-1/2" data-name="remove">
        <div className="absolute inset-[46.88%_22.92%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-5.5px_-11.25px] mask-size-[24px_24px]" data-name="vector" style={{ maskImage: `url('${imgVector1}')` }}>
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
          <Container68 />
          <Button2 />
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

function Container69() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <LeftHeader1 />
    </div>
  );
}

function Button3() {
  return (
    <div className="bg-[#363b45] overflow-clip relative rounded-[2000px] shrink-0 size-[32px]" data-name="Button">
      <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 size-[24px] top-1/2" data-name="add">
        <div className="absolute inset-[22.92%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-5.5px_-5.5px] mask-size-[24px_24px]" data-name="vector" style={{ maskImage: `url('${imgVector1}')` }}>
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
          <Container69 />
          <Button3 />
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

function Container70() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <LeftHeader2 />
    </div>
  );
}

function Button4() {
  return (
    <div className="bg-[#363b45] overflow-clip relative rounded-[2000px] shrink-0 size-[32px]" data-name="Button">
      <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 size-[24px] top-1/2" data-name="add">
        <div className="absolute inset-[22.92%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-5.5px_-5.5px] mask-size-[24px_24px]" data-name="vector" style={{ maskImage: `url('${imgVector1}')` }}>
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
          <Container70 />
          <Button4 />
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

function Container71() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <LeftHeader3 />
    </div>
  );
}

function Button5() {
  return (
    <div className="bg-[#363b45] overflow-clip relative rounded-[2000px] shrink-0 size-[32px]" data-name="Button">
      <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 size-[24px] top-1/2" data-name="add">
        <div className="absolute inset-[22.92%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-5.5px_-5.5px] mask-size-[24px_24px]" data-name="vector" style={{ maskImage: `url('${imgVector1}')` }}>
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
          <Container71 />
          <Button5 />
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

function Container72() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <LeftHeader4 />
    </div>
  );
}

function Button6() {
  return (
    <div className="bg-[#363b45] overflow-clip relative rounded-[2000px] shrink-0 size-[32px]" data-name="Button">
      <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 size-[24px] top-1/2" data-name="add">
        <div className="absolute inset-[22.92%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-5.5px_-5.5px] mask-size-[24px_24px]" data-name="vector" style={{ maskImage: `url('${imgVector1}')` }}>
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
          <Container72 />
          <Button6 />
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

function Container73() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <LeftHeader5 />
    </div>
  );
}

function Button7() {
  return (
    <div className="bg-[#363b45] overflow-clip relative rounded-[2000px] shrink-0 size-[32px]" data-name="Button">
      <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 size-[24px] top-1/2" data-name="add">
        <div className="absolute inset-[22.92%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-5.5px_-5.5px] mask-size-[24px_24px]" data-name="vector" style={{ maskImage: `url('${imgVector1}')` }}>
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
          <Container73 />
          <Button7 />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#363b45] border-solid inset-0 pointer-events-none rounded-[16px]" />
    </div>
  );
}

function Frame3() {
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

function Frame4() {
  return (
    <div className="bg-[#1a1a1a] relative rounded-[24px] shadow-[0px_8px_16px_0px_rgba(0,0,0,0.16)] shrink-0 w-full">
      <div className="content-stretch flex flex-col items-start p-[8px] relative w-full">
        <Frame3 />
      </div>
    </div>
  );
}

function Container67() {
  return (
    <div className="-translate-x-1/2 absolute content-stretch flex flex-col gap-[24px] items-start left-1/2 top-[2289px] w-[1200px]" data-name="Container">
      <Contatiner />
      <Frame4 />
    </div>
  );
}

function Container78() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Geist:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#2dcea0] text-[14px] tracking-[-0.6px] uppercase w-full">
        <p className="leading-[24px]">For tenants</p>
      </div>
    </div>
  );
}

function LeftHeader6() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-name="Left Header">
      <p className="font-['Geist:Black',sans-serif] font-black leading-[28.8px] relative shrink-0 text-[24px] text-white tracking-[-1px] w-full">Find a place you can trust before you pay anything.</p>
      <p className="font-['Geist:Regular',sans-serif] font-normal leading-[25.2px] relative shrink-0 text-[#dddfe3] text-[16px] tracking-[-0.6px] w-full">{`Browse verified listings, apply for free, and only pay once you've been accepted. Your money stays in escrow until you walk through the door.`}</p>
    </div>
  );
}

function Container79() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <LeftHeader6 />
    </div>
  );
}

function Container77() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-name="container">
      <Container78 />
      <Container79 />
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

function Container82() {
  return (
    <div className="content-stretch flex flex-col items-start pr-[49.19px] relative self-stretch shrink-0" data-name="Container">
      <div className="flex flex-col font-['Geist:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[14px] text-white tracking-[-0.6px] whitespace-nowrap">
        <p className="leading-[24px]">No agent fees</p>
      </div>
    </div>
  );
}

function Container81() {
  return (
    <div className="content-stretch flex gap-[4px] items-start relative shrink-0 w-full" data-name="Container">
      <SvgMargin />
      <Container82 />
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

function Container84() {
  return (
    <div className="content-stretch flex flex-col items-start pr-[62.94px] relative self-stretch shrink-0" data-name="Container">
      <div className="flex flex-col font-['Geist:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[14px] text-white tracking-[-0.6px] whitespace-nowrap">
        <p className="leading-[24px]">Escrow-protected payments</p>
      </div>
    </div>
  );
}

function Container83() {
  return (
    <div className="content-stretch flex gap-[4px] items-start relative shrink-0 w-full" data-name="Container">
      <SvgMargin1 />
      <Container84 />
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

function Container86() {
  return (
    <div className="content-stretch flex flex-col items-start pr-[22.35px] relative self-stretch shrink-0" data-name="Container">
      <div className="flex flex-col font-['Geist:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[14px] text-white tracking-[-0.6px] whitespace-nowrap">
        <p className="leading-[24px]">Verified landlords only</p>
      </div>
    </div>
  );
}

function Container85() {
  return (
    <div className="content-stretch flex gap-[4px] items-start relative shrink-0 w-full" data-name="Container">
      <SvgMargin2 />
      <Container86 />
    </div>
  );
}

function Container80() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full" data-name="Container">
      <Container81 />
      <Container83 />
      <Container85 />
    </div>
  );
}

function Container76() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-name="container">
      <Container77 />
      <Container80 />
    </div>
  );
}

function Button8() {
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

function Container75() {
  return (
    <div className="relative shrink-0 w-full" data-name="container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[50px] items-start relative w-full">
        <Container76 />
        <div className="content-stretch flex flex-col items-start relative rounded-[100000000px] shrink-0 w-[100px]" data-name="Rounded default button">
          <div aria-hidden="true" className="absolute border-[#bcc0c8] border-[1.379px] border-solid inset-[-1.379px] pointer-events-none rounded-[100000001.379px]" />
          <Button8 />
        </div>
      </div>
    </div>
  );
}

function Border() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative rounded-[16px]" data-name="Border">
      <div className="content-stretch flex flex-col items-start p-[32px] relative w-full">
        <Container75 />
      </div>
    </div>
  );
}

function Container90() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Geist:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#2dcea0] text-[14px] tracking-[-0.6px] uppercase w-full">
        <p className="leading-[24px]">For property managers</p>
      </div>
    </div>
  );
}

function LeftHeader7() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-name="Left Header">
      <p className="font-['Geist:Black',sans-serif] font-black leading-[28.8px] relative shrink-0 text-[24px] text-white tracking-[-1px] w-full">{`Stop chasing tenants who can't or won't pay.`}</p>
      <p className="font-['Geist:Regular',sans-serif] font-normal leading-[25.2px] relative shrink-0 text-[#dddfe3] text-[16px] tracking-[-0.6px] w-full">{`Every tenant on Homebase has passed identity verification. You review their profile before accepting. Payment goes into escrow the moment they're accepted.`}</p>
    </div>
  );
}

function Container91() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <LeftHeader7 />
    </div>
  );
}

function Container89() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-name="container">
      <Container90 />
      <Container91 />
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

function Container94() {
  return (
    <div className="content-stretch flex flex-col items-start pr-[49.19px] relative self-stretch shrink-0" data-name="Container">
      <div className="flex flex-col font-['Geist:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[14px] text-white tracking-[-0.6px] whitespace-nowrap">
        <p className="leading-[24px]">Pre-screened, verified tenants</p>
      </div>
    </div>
  );
}

function Container93() {
  return (
    <div className="content-stretch flex gap-[4px] items-start relative shrink-0 w-full" data-name="Container">
      <SvgMargin3 />
      <Container94 />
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

function Container96() {
  return (
    <div className="content-stretch flex flex-col items-start pr-[62.94px] relative self-stretch shrink-0" data-name="Container">
      <div className="flex flex-col font-['Geist:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[14px] text-white tracking-[-0.6px] whitespace-nowrap">
        <p className="leading-[24px]">Guaranteed payment via escrow</p>
      </div>
    </div>
  );
}

function Container95() {
  return (
    <div className="content-stretch flex gap-[4px] items-start relative shrink-0 w-full" data-name="Container">
      <SvgMargin4 />
      <Container96 />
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

function Container98() {
  return (
    <div className="content-stretch flex flex-col items-start pr-[22.35px] relative self-stretch shrink-0" data-name="Container">
      <div className="flex flex-col font-['Geist:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[14px] text-white tracking-[-0.6px] whitespace-nowrap">
        <p className="leading-[24px]">Digital lease, zero paperwork</p>
      </div>
    </div>
  );
}

function Container97() {
  return (
    <div className="content-stretch flex gap-[4px] items-start relative shrink-0 w-full" data-name="Container">
      <SvgMargin5 />
      <Container98 />
    </div>
  );
}

function Container92() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full" data-name="Container">
      <Container93 />
      <Container95 />
      <Container97 />
    </div>
  );
}

function Container88() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-name="container">
      <Container89 />
      <Container92 />
    </div>
  );
}

function Button9() {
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

function Container87() {
  return (
    <div className="relative shrink-0 w-full" data-name="container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[50px] items-start relative w-full">
        <Container88 />
        <div className="content-stretch flex flex-col items-start relative rounded-[100000000px] shrink-0 w-[112px]" data-name="Rounded default button">
          <div aria-hidden="true" className="absolute border-[#bcc0c8] border-[1.379px] border-solid inset-[-1.379px] pointer-events-none rounded-[100000001.379px]" />
          <Button9 />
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
        <Container87 />
      </div>
    </div>
  );
}

function Container74() {
  return (
    <div className="-translate-x-1/2 absolute bg-[#025042] content-stretch flex items-center left-1/2 rounded-[24px] top-[3169px] w-[1200px]" data-name="container">
      <Border />
      <Border1 />
    </div>
  );
}

function LeftHeader8() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-name="Left Header">
      <p className="font-['Geist:Black',sans-serif] font-black leading-[28.8px] relative shrink-0 text-[#eeeff1] text-[24px] tracking-[-1px] w-full">Homebase</p>
      <p className="font-['Geist:Regular',sans-serif] font-normal leading-[25.2px] relative shrink-0 text-[16px] text-white tracking-[-0.6px] w-full">{`Trusted rentals and safe payments for tenants and property managers in Nigeria. `}</p>
    </div>
  );
}

function Container100() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px relative" data-name="Container">
      <LeftHeader8 />
    </div>
  );
}

function Item() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[7.9px] pt-[7.5px] relative shrink-0 w-full" data-name="Item">
      <div className="flex flex-col font-['Geist:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[0px] text-white tracking-[-0.6px] w-full">
        <p className="leading-[24px] text-[14px]">Search properties</p>
      </div>
    </div>
  );
}

function Item1() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[7.9px] pt-[7.5px] relative shrink-0 w-full" data-name="Item">
      <div className="flex flex-col font-['Geist:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[0px] text-white tracking-[-0.6px] w-full">
        <p className="leading-[24px] text-[14px]">List a property</p>
      </div>
    </div>
  );
}

function Item2() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[7.9px] pt-[7.5px] relative shrink-0 w-full" data-name="Item">
      <div className="flex flex-col font-['Geist:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[0px] text-white tracking-[-0.6px] w-full">
        <p className="leading-[24px] text-[14px]">How it works</p>
      </div>
    </div>
  );
}

function Item3() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[7.9px] pt-[7.5px] relative shrink-0 w-full" data-name="Item">
      <div className="flex flex-col font-['Geist:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[0px] text-white tracking-[-0.6px] w-full">
        <p className="leading-[24px] text-[14px]">Create account</p>
      </div>
    </div>
  );
}

function List() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="List">
      <Item />
      <Item1 />
      <Item2 />
      <Item3 />
    </div>
  );
}

function Container102() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px relative w-full" data-name="Container">
      <div className="content-stretch flex items-center pb-[5.9px] pt-[5.5px] relative shrink-0 w-full" data-name="Component 5">
        <div className="flex flex-col font-['Geist:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#2dcea0] text-[14px] text-center tracking-[-0.6px] whitespace-nowrap">
          <p className="leading-[24px]">PLATFORM</p>
        </div>
      </div>
      <List />
    </div>
  );
}

function Margin() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col h-[291px] items-start justify-center min-h-px min-w-px pb-[16px] relative" data-name="Margin">
      <Container102 />
    </div>
  );
}

function Item4() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[7.9px] pt-[7.5px] relative shrink-0 w-full" data-name="Item">
      <div className="flex flex-col font-['Geist:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[0px] text-white tracking-[-0.6px] w-full">
        <p className="leading-[24px] text-[14px]">About Homebase</p>
      </div>
    </div>
  );
}

function Item5() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[7.9px] pt-[7.5px] relative shrink-0 w-full" data-name="Item">
      <div className="flex flex-col font-['Geist:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[0px] text-white tracking-[-0.6px] w-full">
        <p className="leading-[24px] text-[14px]">Contact us</p>
      </div>
    </div>
  );
}

function Item6() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[7.9px] pt-[7.5px] relative shrink-0 w-full" data-name="Item">
      <div className="flex flex-col font-['Geist:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[0px] text-white tracking-[-0.6px] w-full">
        <p className="leading-[24px] text-[14px]">Terms of service</p>
      </div>
    </div>
  );
}

function Item7() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[7.9px] pt-[7.5px] relative shrink-0 w-full" data-name="Item">
      <div className="flex flex-col font-['Geist:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[0px] text-white tracking-[-0.6px] w-full">
        <p className="leading-[24px] text-[14px]">Privacy policy</p>
      </div>
    </div>
  );
}

function List1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="List">
      <Item4 />
      <Item5 />
      <Item6 />
      <Item7 />
    </div>
  );
}

function Container103() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col h-full items-start min-h-px min-w-px relative" data-name="Container">
      <div className="content-stretch flex items-center pb-[5.9px] pt-[5.5px] relative shrink-0 w-full" data-name="Component 5">
        <div className="flex flex-col font-['Geist:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#2dcea0] text-[14px] text-center tracking-[-0.6px] whitespace-nowrap">
          <p className="leading-[24px]">COMPANY</p>
        </div>
      </div>
      <List1 />
    </div>
  );
}

function Link() {
  return (
    <div className="content-stretch flex h-[40px] items-center justify-center relative shrink-0 w-[18px]" data-name="Link">
      <div className="overflow-clip relative shrink-0 size-[18px]" data-name="Component 1">
        <div className="absolute inset-[2.44%_2.15%_2.42%_2.15%]" data-name="Vector">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17.2266 17.1246">
            <path d={svgPaths.p12c7e400} fill="var(--fill-0, white)" id="Vector" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Link1() {
  return (
    <div className="content-stretch flex h-[40px] items-center justify-center relative shrink-0 w-[18px]" data-name="Link">
      <div className="overflow-clip relative shrink-0 size-[18px]" data-name="Component 1">
        <div className="absolute inset-[0_2.15%_0_0]" data-name="Vector">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17.613 18">
            <path d={svgPaths.p3f84f5f0} fill="var(--fill-0, white)" id="Vector" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Link2() {
  return (
    <div className="content-stretch flex h-[40px] items-center justify-center relative shrink-0 w-[18px]" data-name="Link">
      <div className="overflow-clip relative shrink-0 size-[18px]" data-name="Component 1">
        <div className="absolute inset-[0.8%_0.76%_0.78%_0.8%]" data-name="Vector">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17.7188 17.7152">
            <path d={svgPaths.p1b49ee80} fill="var(--fill-0, white)" id="Vector" />
          </svg>
        </div>
        <div className="absolute inset-[24.73%]" data-name="Vector">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.09844 9.09844">
            <path d={svgPaths.p19830470} fill="var(--fill-0, white)" id="Vector" />
          </svg>
        </div>
        <div className="absolute inset-[17.83%_17.83%_70.37%_70.37%]" data-name="Vector">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2.12344 2.12344">
            <path d={svgPaths.p262bbe80} fill="var(--fill-0, white)" id="Vector" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Container105() {
  return (
    <div className="-translate-x-1/2 absolute content-stretch flex gap-[18px] items-center left-[calc(50%-80.67px)] top-[35px]" data-name="Container">
      <Link />
      <Link1 />
      <Link2 />
    </div>
  );
}

function Container104() {
  return (
    <div className="flex-[1_0_0] h-[434.38px] min-h-px min-w-px relative" data-name="Container">
      <div className="absolute content-stretch flex items-center left-[-0.42px] pb-[5.9px] pt-[5.5px] right-[-0.25px] top-0" data-name="Component 5">
        <div className="flex flex-col font-['Geist:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#2dcea0] text-[14px] text-center tracking-[-0.6px] whitespace-nowrap">
          <p className="leading-[24px]">GET IN TOUCH</p>
        </div>
      </div>
      <Container105 />
    </div>
  );
}

function Container101() {
  return (
    <div className="content-stretch flex gap-[10px] h-[291px] items-start relative shrink-0 w-[772px]" data-name="Container">
      <Margin />
      <Container103 />
      <Container104 />
    </div>
  );
}

function Container106() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-0 pr-[48px] top-[233px] w-[250.5px]" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-white whitespace-nowrap">
        <p className="leading-[19.2px] mb-0">Copyright © 2026</p>
        <p className="leading-[19.2px]">All rights reserved.</p>
      </div>
    </div>
  );
}

function Container99() {
  return (
    <div className="content-stretch flex gap-[40px] h-[445px] items-start py-[80px] relative shrink-0 w-full" data-name="Container">
      <Container100 />
      <Container101 />
      <Container106 />
    </div>
  );
}

function Background() {
  return (
    <div className="h-[445px] max-w-[1400px] relative shrink-0 w-full" data-name="Background">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start max-w-[inherit] relative size-full">
        <Container99 />
      </div>
    </div>
  );
}

function Footer() {
  return (
    <div className="absolute bg-[#0a7b67] bottom-0 content-stretch flex flex-col h-[446px] items-start left-0 pt-px px-[120px] right-0" data-name="Footer">
      <div aria-hidden="true" className="absolute border-[rgba(255,255,255,0.05)] border-solid border-t inset-0 pointer-events-none" />
      <Background />
    </div>
  );
}

function Contatiner1() {
  return (
    <div className="content-stretch flex flex-col gap-[9px] items-start leading-[0] relative shrink-0 w-[378px]" data-name="contatiner">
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

function Container107() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-name="container">
      <Contatiner1 />
      <p className="font-['Geist:Regular',sans-serif] font-normal leading-[25.2px] relative shrink-0 text-[#1b1e23] text-[16px] tracking-[-0.6px] w-[434px]">No agents, no guesswork. Every step is structured so you know exactly what happens with your money</p>
    </div>
  );
}

function WiredLineal3292HouseMagnifierHoverPinch() {
  return (
    <div className="absolute left-[8px] overflow-clip size-[40px] top-[8px]" data-name="wired-lineal-3292-house-magnifier-hover-pinch 1">
      <div className="absolute inset-[10.75%_15.87%_12.76%_15.86%]" data-name="Vector">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 27.3079 30.5932">
          <path d={svgPaths.pc0bfb00} fill="var(--fill-0, #EBE6EF)" id="Vector" />
        </svg>
      </div>
      <div className="absolute inset-[39.82%_15.87%_12.76%_15.86%]" data-name="Vector">
        <div className="absolute inset-[-1.72%_-1.19%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 27.9591 19.6165">
            <path d={svgPaths.p23412e80} id="Vector" stroke="var(--stroke-0, #053B31)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.651163" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[10.75%_43.78%_12.76%_15.86%] mix-blend-multiply" data-name="Vector">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.1416 30.5932">
          <g id="Vector" opacity="0.5" style={{ mixBlendMode: "multiply" }}>
            <path d={svgPaths.pef6ee80} fill="var(--fill-0, #EBE6EF)" />
          </g>
        </svg>
      </div>
      <div className="absolute inset-[12.76%_25.18%_69.65%_62.41%]" data-name="Vector">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4.96465 7.03349">
          <path d={svgPaths.p38a78800} fill="var(--fill-0, #3A3347)" id="Vector" />
        </svg>
      </div>
      <div className="absolute inset-[12.76%_33.13%_76.2%_62.41%] mix-blend-multiply" data-name="Vector">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1.78233 4.41702">
          <g id="Vector" opacity="0.5" style={{ mixBlendMode: "multiply" }}>
            <path d={svgPaths.p36e35a80} fill="var(--fill-0, #3A3347)" />
          </g>
        </svg>
      </div>
      <div className="absolute inset-[12.76%_25.17%_69.65%_62.41%]" data-name="Vector">
        <div className="absolute inset-[-4.63%_-6.56%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5.61674 7.68465">
            <path d={svgPaths.pb15f480} id="Vector" stroke="var(--stroke-0, #053B31)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.651163" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[6.51%_7.79%_54.77%_7.79%]" data-name="Vector">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 33.7674 15.4884">
          <path clipRule="evenodd" d={svgPaths.p3ca4100} fill="var(--fill-0, #F24C00)" fillRule="evenodd" id="Vector" />
        </svg>
      </div>
      <div className="absolute inset-[6.51%_7.79%_54.77%_7.79%]" data-name="Vector">
        <div className="absolute inset-[-2.1%_-0.96%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 34.4186 16.1395">
            <path d={svgPaths.p2ae03a00} id="Vector" stroke="var(--stroke-0, #053B31)" strokeLinejoin="round" strokeWidth="0.651163" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[40.95%_37.17%_31.1%_34.88%]" data-name="Vector">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.1799 11.1784">
          <path d={svgPaths.p1afe9200} fill="var(--fill-0, #053B31)" id="Vector" />
        </svg>
      </div>
      <div className="absolute inset-[41.15%_37.36%_31.3%_35.08%] mix-blend-multiply" data-name="Vector">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.0237 11.022">
          <g id="Vector" opacity="0.5" style={{ mixBlendMode: "multiply" }}>
            <path d={svgPaths.p3c3ccd00} fill="var(--fill-0, #053B31)" />
          </g>
        </svg>
      </div>
      <div className="absolute inset-[40.95%_32.56%_26.69%_34.88%]" data-name="Vector">
        <div className="absolute inset-[-2.52%_-2.5%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.6744 13.5959">
            <path d={svgPaths.p22084980} id="Vector" stroke="var(--stroke-0, #053B31)" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit="14" strokeWidth="0.651163" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Frame() {
  return (
    <div className="bg-white overflow-clip relative rounded-[8px] shrink-0 size-[56px]">
      <WiredLineal3292HouseMagnifierHoverPinch />
    </div>
  );
}

function LeftHeader9() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-name="Left Header">
      <p className="font-['Geist:Black',sans-serif] font-black leading-[28.8px] relative shrink-0 text-[#053b31] text-[24px] tracking-[-1px] whitespace-nowrap">Search verified listings</p>
      <p className="font-['Geist:Regular',sans-serif] font-normal leading-[25.2px] min-w-full relative shrink-0 text-[#363b45] text-[16px] tracking-[-0.6px] w-[min-content]">Every property on Homebase has been reviewed and approved by our team. No fake listings, no catfishing.</p>
    </div>
  );
}

function Container109() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <LeftHeader9 />
    </div>
  );
}

function LeftSection6() {
  return (
    <div className="bg-[#97f6e6] flex-[1_0_0] min-h-px min-w-px relative rounded-[24px]" data-name="Left Section">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[24px] items-start pb-[48px] pl-[24px] pr-[40px] pt-[40px] relative w-full">
          <Frame />
          <Container109 />
        </div>
      </div>
    </div>
  );
}

function WiredLineal2752BanknoteHoverPinch() {
  return (
    <div className="absolute left-[8px] overflow-clip size-[40px] top-[8px]" data-name="wired-lineal-2752-banknote-hover-pinch 1">
      <div className="absolute inset-[27.91%_6.98%_18.6%_17.44%]" data-name="Vector">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 30.2326 21.3953">
          <path d="M0 0H30.2326V21.3953H0V0Z" fill="var(--fill-0, #2CA58D)" id="Vector" />
        </svg>
      </div>
      <div className="absolute inset-[27.91%_6.98%_18.6%_17.44%] mix-blend-multiply" data-name="Vector">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 30.2326 21.3953">
          <g id="Vector" opacity="0.8" style={{ mixBlendMode: "multiply" }}>
            <path d="M0 0H30.2326V21.3953H0V0Z" fill="var(--fill-0, #2CA58D)" />
          </g>
        </svg>
      </div>
      <div className="absolute inset-[27.91%_6.98%_18.6%_17.44%]" data-name="Vector">
        <div className="absolute inset-[-1.52%_-1.08%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 30.8837 22.0465">
            <path d={svgPaths.p1d3ea080} id="Vector" stroke="var(--stroke-0, #053B31)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.651163" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[18.6%_16.28%_27.91%_8.14%]" data-name="Vector">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 30.2326 21.3953">
          <path d="M0 0H30.2326V21.3953H0V0Z" fill="var(--fill-0, #2CA58D)" id="Vector" />
        </svg>
      </div>
      <div className="absolute inset-[18.6%_88.37%_27.91%_8.14%] mix-blend-multiply" data-name="Vector">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1.39535 21.3953">
          <g id="Vector" opacity="0.5" style={{ mixBlendMode: "multiply" }}>
            <path d={svgPaths.p2f884800} fill="var(--fill-0, #2CA58D)" />
          </g>
        </svg>
      </div>
      <div className="absolute inset-[26.74%_24.42%_36.05%_16.28%]" data-name="Vector">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 23.7209 14.8837">
          <path d={svgPaths.p4e54b00} fill="var(--fill-0, #EBE6EF)" id="Vector" />
        </svg>
      </div>
      <div className="absolute inset-[26.74%_54.07%_36.05%_16.28%] mix-blend-multiply" data-name="Vector">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.8605 14.8837">
          <g id="Vector" opacity="0.5" style={{ mixBlendMode: "multiply" }}>
            <path d={svgPaths.pf599c80} fill="var(--fill-0, #EBE6EF)" />
          </g>
        </svg>
      </div>
      <div className="absolute inset-[37.21%_45.93%_46.51%_37.79%]" data-name="Vector">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6.51163 6.51163">
          <path d={svgPaths.p20d4d800} fill="var(--fill-0, #FFC738)" id="Vector" />
        </svg>
      </div>
      <div className="absolute inset-[37.64%_47.96%_46.51%_37.79%] mix-blend-multiply" data-name="Vector">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5.69749 6.33981">
          <g id="Vector" opacity="0.5" style={{ mixBlendMode: "multiply" }}>
            <path d={svgPaths.pb953380} fill="var(--fill-0, #FFC738)" />
          </g>
        </svg>
      </div>
      <div className="absolute inset-[18.6%_16.28%_27.91%_8.14%]" data-name="Vector">
        <div className="absolute inset-[-1.52%_-1.08%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 30.8837 22.0465">
            <path d={svgPaths.p1d3ea080} id="Vector" stroke="var(--stroke-0, #053B31)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.651163" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[26.74%_24.42%_36.05%_16.28%]" data-name="Vector">
        <div className="absolute inset-[-2.19%_-1.37%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24.3721 15.5349">
            <path d={svgPaths.p30e57700} id="Vector" stroke="var(--stroke-0, #053B31)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.651163" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[37.21%_45.93%_46.51%_37.79%]" data-name="Vector">
        <div className="absolute inset-[-5%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.16279 7.16279">
            <path d={svgPaths.p30dd9830} id="Vector" stroke="var(--stroke-0, #053B31)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.651163" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[44.19%_69.19%_53.49%_28.49%]" data-name="Vector">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 0.930233 0.930233">
          <path d={svgPaths.p369c8800} fill="var(--fill-0, #053B31)" id="Vector" />
        </svg>
      </div>
      <div className="absolute inset-[44.19%_36.63%_53.49%_61.04%]" data-name="Vector">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 0.930233 0.930233">
          <path d={svgPaths.p369c8800} fill="var(--fill-0, #053B31)" id="Vector" />
        </svg>
      </div>
    </div>
  );
}

function Frame1() {
  return (
    <div className="bg-white overflow-clip relative rounded-[8px] shrink-0 size-[56px]">
      <WiredLineal2752BanknoteHoverPinch />
    </div>
  );
}

function LeftHeader10() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-name="Left Header">
      <p className="font-['Geist:Black',sans-serif] font-black leading-[28.8px] relative shrink-0 text-[#053b31] text-[24px] tracking-[-1px] whitespace-nowrap">Pay into secure escrow</p>
      <p className="font-['Geist:Regular',sans-serif] font-normal leading-[25.2px] min-w-full relative shrink-0 text-[#363b45] text-[16px] tracking-[-0.6px] w-[min-content]">Your rent goes into a protected escrow account, not to the landlord. Your money is safe until you physically move in.</p>
    </div>
  );
}

function Container110() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <LeftHeader10 />
    </div>
  );
}

function LeftSection7() {
  return (
    <div className="bg-[#97f6e6] flex-[1_0_0] min-h-px min-w-px relative rounded-[24px]" data-name="Left Section">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[24px] items-start pb-[48px] pl-[24px] pr-[40px] pt-[40px] relative w-full">
          <Frame1 />
          <Container110 />
        </div>
      </div>
    </div>
  );
}

function WiredLineal63HomeHover3DRoll() {
  return (
    <div className="absolute left-[8px] overflow-clip size-[40px] top-[8px]" data-name="wired-lineal-63-home-hover-3d-roll 1">
      <div className="absolute inset-[16.37%_19.04%_12.65%_19.04%]" data-name="Vector">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24.7684 28.3944">
          <path d={svgPaths.p1f416680} fill="var(--fill-0, #EBE6EF)" id="Vector" />
        </svg>
      </div>
      <div className="absolute inset-[16.37%_44.64%_12.65%_19.04%] mix-blend-multiply" data-name="Vector">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.5274 28.3944">
          <g id="Vector" opacity="0.5" style={{ mixBlendMode: "multiply" }}>
            <path d={svgPaths.p14325800} fill="var(--fill-0, #EBE6EF)" />
          </g>
        </svg>
      </div>
      <div className="absolute inset-[55.36%_39.32%_12.65%_39.33%]" data-name="Vector">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.53953 12.7991">
          <path d={svgPaths.p1194b200} fill="var(--fill-0, #B26836)" id="Vector" />
        </svg>
      </div>
      <div className="absolute inset-[55.34%_55.98%_12.65%_39.33%] mix-blend-multiply" data-name="Vector">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1.87721 12.8037">
          <g id="Vector" opacity="0.5" style={{ mixBlendMode: "multiply" }}>
            <path d={svgPaths.p19504f40} fill="var(--fill-0, #B26836)" />
          </g>
        </svg>
      </div>
      <div className="absolute inset-[16.02%_26.09%_65.77%_62.94%]" data-name="Vector">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4.38511 7.28744">
          <path d={svgPaths.p3bea0800} fill="var(--fill-0, #3A3347)" id="Vector" />
        </svg>
      </div>
      <div className="absolute inset-[16.37%_19.04%_12.65%_19.04%]" data-name="Vector">
        <div className="absolute inset-[-1.15%_-1.31%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 25.4195 29.0456">
            <path d={svgPaths.pc22f2b0} id="Vector" stroke="var(--stroke-0, #053B31)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.651163" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[16.02%_33.51%_72.64%_62.94%] mix-blend-multiply" data-name="Vector">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1.4186 4.53767">
          <g id="Vector" opacity="0.5" style={{ mixBlendMode: "multiply" }}>
            <path d={svgPaths.p4612400} fill="var(--fill-0, #3A3347)" />
          </g>
        </svg>
      </div>
      <div className="absolute inset-[16.02%_26.09%_65.77%_62.94%]" data-name="Vector">
        <div className="absolute inset-[-4.47%_-7.42%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5.03628 7.93861">
            <path d={svgPaths.p25c6a300} id="Vector" stroke="var(--stroke-0, #053B31)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.651163" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[12.65%_10.68%_48.38%_10.68%]" data-name="Vector">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 31.4567 15.5897">
          <path d={svgPaths.pc382500} fill="var(--fill-0, #F24C00)" id="Vector" />
        </svg>
      </div>
      <div className="absolute inset-[12.65%_10.68%]" data-name="Vector">
        <div className="absolute inset-[-1.09%_-1.04%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32.1079 30.5339">
            <path d={svgPaths.p3a50bb70} id="Vector" stroke="var(--stroke-0, #053B31)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.651163" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Frame2() {
  return (
    <div className="bg-white overflow-clip relative rounded-[8px] shrink-0 size-[56px]">
      <WiredLineal63HomeHover3DRoll />
    </div>
  );
}

function LeftHeader11() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-name="Left Header">
      <p className="font-['Geist:Black',sans-serif] font-black leading-[28.8px] relative shrink-0 text-[#053b31] text-[24px] tracking-[-1px] whitespace-nowrap">Move in, then confirm</p>
      <p className="font-['Geist:Regular',sans-serif] font-normal leading-[25.2px] relative shrink-0 text-[#363b45] text-[16px] tracking-[-0.6px] w-[312px]">{`Once you've received the keys and done your walkthrough, you confirm move-in on the platform. Only then does the landlord get paid.`}</p>
    </div>
  );
}

function Container111() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <LeftHeader11 />
    </div>
  );
}

function LeftSection8() {
  return (
    <div className="bg-[#97f6e6] flex-[1_0_0] min-h-px min-w-px relative rounded-[24px]" data-name="Left Section">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[24px] items-start pb-[48px] pl-[24px] pr-[40px] pt-[40px] relative w-full">
          <Frame2 />
          <Container111 />
        </div>
      </div>
    </div>
  );
}

function Container108() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[20px] items-start min-h-px min-w-px relative self-stretch" data-name="Container">
      <LeftSection6 />
      <LeftSection7 />
      <LeftSection8 />
      <div className="-translate-y-1/2 absolute flex flex-col font-['Instrument_Serif:Regular',sans-serif] justify-center leading-[0] left-[347px] not-italic text-[#053b31] text-[40px] top-[41px] tracking-[-2px] whitespace-nowrap">
        <p className="leading-[48px]">1</p>
      </div>
      <div className="-translate-y-1/2 absolute flex flex-col font-['Instrument_Serif:Regular',sans-serif] justify-center leading-[0] left-[753px] not-italic text-[#053b31] text-[40px] top-[41px] tracking-[-2px] whitespace-nowrap">
        <p className="leading-[48px]">2</p>
      </div>
      <div className="-translate-y-1/2 absolute flex flex-col font-['Instrument_Serif:Regular',sans-serif] justify-center leading-[0] left-[1160px] not-italic text-[#053b31] text-[40px] top-[41px] tracking-[-2px] whitespace-nowrap">
        <p className="leading-[48px]">3</p>
      </div>
    </div>
  );
}

function MainContainer() {
  return (
    <div className="content-stretch flex h-[289px] items-start relative shrink-0 w-full" data-name="Main Container">
      <Container108 />
    </div>
  );
}

function Section() {
  return (
    <div className="-translate-x-1/2 -translate-y-1/2 absolute content-stretch flex flex-col gap-[55px] items-start left-1/2 rounded-[24px] top-[calc(50%+0.5px)] w-[1200px]" data-name="section">
      <Container107 />
      <MainContainer />
    </div>
  );
}

function Frame5() {
  return (
    <div className="absolute bg-[#e7fdf9] h-[584px] left-[2px] overflow-clip top-[1626px] w-[1436px]">
      <Section />
    </div>
  );
}

export default function Bg() {
  return (
    <div className="bg-[#fdfdfd] relative size-full" data-name="BG">
      <Container />
      <Container28 />
      <Container56 />
      <Hero />
      <Container67 />
      <Container74 />
      <Footer />
      <Frame5 />
    </div>
  );
}