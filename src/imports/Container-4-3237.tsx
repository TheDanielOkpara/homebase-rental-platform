import svgPaths from "./svg-b6adyvetpi";
import imgContainer from "figma:asset/e93d12ea148e6f48ba8f907abe438324818d15c3.png";
import imgContainer1 from "figma:asset/6aaa9f6cf78029c90e0b40150301dd58e6b1debd.png";
import imgContainer2 from "figma:asset/c121ab621508690e0678114c06f1db7b45f4157d.png";
import imgContainer3 from "figma:asset/13b192dd87e95abe8ceab2d660f764970db02e3f.png";
import imgContainer4 from "figma:asset/295024a56467a7ebb63421f15214c01d98c75258.png";

function Container2() {
  return (
    <div className="content-stretch flex flex-col gap-[2px] items-start relative shrink-0" data-name="container">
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

function Container6() {
  return (
    <div className="content-stretch flex h-full items-center justify-center relative shrink-0" data-name="Container">
      <div className="relative shrink-0 size-[12px]" data-name="Component 3">
        <div className="absolute inset-[12.5%_37.5%_12.5%_26.29%]" data-name="Vector">
          <div className="absolute inset-[-5.89%_-12.21%_-5.89%_-17.26%]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5.62503 10.0607">
              <path d={svgPaths.p1694d400} id="Vector" stroke="var(--stroke-0, #AFB5C0)" strokeWidth="1.5" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Container7() {
  return (
    <div className="content-stretch flex h-full items-center justify-center relative shrink-0" data-name="Container">
      <div className="relative shrink-0 size-[12px]" data-name="Component 3">
        <div className="absolute inset-[12.5%_26.29%_12.5%_37.5%]" data-name="Vector">
          <div className="absolute inset-[-5.89%_-17.26%_-5.89%_-12.21%]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5.62503 10.0607">
              <path d={svgPaths.p2994ef80} id="Vector" stroke="var(--stroke-0, #1B1E23)" strokeWidth="1.5" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Container5() {
  return (
    <div className="content-stretch flex gap-[4px] items-start relative shrink-0" data-name="Container">
      <div className="bg-white content-stretch flex items-center justify-center opacity-50 relative rounded-[14px] shrink-0 size-[28px]" data-name="Component 8">
        <div className="-translate-x-1/2 -translate-y-1/2 absolute bg-[#eeeff1] left-1/2 rounded-[14px] size-[28px] top-1/2" data-name="Background" />
        <Container6 />
      </div>
      <div className="bg-white content-stretch flex items-center justify-center relative rounded-[14px] shrink-0 size-[28px]" data-name="Component 8">
        <div className="-translate-x-1/2 -translate-y-1/2 absolute bg-[#eeeff1] left-1/2 rounded-[14px] size-[28px] top-1/2" data-name="Background" />
        <Container7 />
      </div>
    </div>
  );
}

function Container4() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Container">
      <Container5 />
    </div>
  );
}

function Container3() {
  return (
    <div className="content-stretch flex flex-col items-end relative self-stretch shrink-0" data-name="Container">
      <Container4 />
    </div>
  );
}

function Container1() {
  return (
    <div className="content-stretch flex items-start justify-between relative shrink-0 w-full" data-name="container">
      <Container2 />
      <Container3 />
    </div>
  );
}

function Container10() {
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

function Container9() {
  return (
    <div className="h-[176px] relative rounded-[12px] shrink-0 w-full" data-name="container">
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[12px]">
        <div className="absolute bg-[#d9d9d9] inset-0 rounded-[12px]" />
        <img alt="" className="absolute max-w-none object-cover rounded-[12px] size-full" src={imgContainer} />
      </div>
      <div className="flex flex-col items-end justify-end size-full">
        <div className="content-stretch flex flex-col items-end justify-end p-[6px] relative size-full">
          <div className="content-stretch flex items-start relative rounded-[100000000px] shrink-0" data-name="Tag">
            <Container10 />
          </div>
        </div>
      </div>
    </div>
  );
}

function Container13() {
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

function Container12() {
  return (
    <div className="content-stretch flex gap-[5px] items-center relative shrink-0 w-full" data-name="container">
      <p className="font-['Geist:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#6d7179] text-[13px] text-center tracking-[-0.6px] whitespace-nowrap">3 Bedroom</p>
      <Container13 />
    </div>
  );
}

function Details1() {
  return (
    <div className="content-stretch flex flex-col gap-[2px] items-start relative shrink-0 w-full" data-name="Details">
      <p className="font-['Geist:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#6d7179] text-[13px] text-center tracking-[-0.6px] whitespace-nowrap">Bodija, Ibadan</p>
      <Container12 />
    </div>
  );
}

function Container11() {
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
      <Container11 />
      <p className="font-['Geist:Bold',sans-serif] font-bold leading-[24px] relative shrink-0 text-[#363b45] text-[14px] tracking-[-0.6px] w-full">NGN 1,800,000/year</p>
    </div>
  );
}

function Container15() {
  return (
    <div className="bg-[#eeeff1] content-stretch flex gap-[2px] items-center justify-center px-[6px] relative rounded-[100000000px] shrink-0" data-name="container">
      <div className="flex flex-col font-['Geist:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#1b1e23] text-[12px] tracking-[-0.4px] whitespace-nowrap">
        <p className="leading-[18px]">Available on 25-10-2025</p>
      </div>
    </div>
  );
}

function Container14() {
  return (
    <div className="h-[176px] relative rounded-[12px] shrink-0 w-full" data-name="container">
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[12px]">
        <div className="absolute bg-[#d9d9d9] inset-0 rounded-[12px]" />
        <img alt="" className="absolute max-w-none object-cover rounded-[12px] size-full" src={imgContainer1} />
      </div>
      <div className="flex flex-col items-end justify-end size-full">
        <div className="content-stretch flex flex-col items-end justify-end p-[6px] relative size-full">
          <div className="content-stretch flex items-start relative rounded-[100000000px] shrink-0" data-name="Tag">
            <Container15 />
          </div>
        </div>
      </div>
    </div>
  );
}

function Container18() {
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

function Container17() {
  return (
    <div className="content-stretch flex gap-[5px] items-center relative shrink-0 w-[208px]" data-name="container">
      <p className="font-['Geist:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#6d7179] text-[13px] text-center tracking-[-0.6px] whitespace-nowrap">1 Bedroom</p>
      <Container18 />
    </div>
  );
}

function Details3() {
  return (
    <div className="content-stretch flex flex-col gap-[2px] items-start relative shrink-0 w-full" data-name="Details">
      <p className="font-['Geist:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#6d7179] text-[13px] text-center tracking-[-0.6px] whitespace-nowrap">Bodija, Ibadan</p>
      <Container17 />
    </div>
  );
}

function Container16() {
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
      <Container16 />
      <p className="font-['Geist:Bold',sans-serif] font-bold leading-[24px] relative shrink-0 text-[#363b45] text-[14px] tracking-[-0.6px] w-full">NGN 600,000/year</p>
    </div>
  );
}

function Container20() {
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

function Container19() {
  return (
    <div className="h-[176px] relative rounded-[12px] shrink-0 w-full" data-name="container">
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[12px]">
        <div className="absolute bg-[#d9d9d9] inset-0 rounded-[12px]" />
        <img alt="" className="absolute max-w-none object-cover rounded-[12px] size-full" src={imgContainer2} />
      </div>
      <div className="flex flex-col items-end justify-end size-full">
        <div className="content-stretch flex flex-col items-end justify-end p-[6px] relative size-full">
          <div className="content-stretch flex items-start relative rounded-[100000000px] shrink-0" data-name="Tag">
            <Container20 />
          </div>
        </div>
      </div>
    </div>
  );
}

function Container23() {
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

function Container22() {
  return (
    <div className="content-stretch flex gap-[5px] items-center relative shrink-0 w-[208px]" data-name="container">
      <p className="font-['Geist:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#6d7179] text-[13px] text-center tracking-[-0.6px] whitespace-nowrap">4 Bedroom</p>
      <Container23 />
    </div>
  );
}

function Details5() {
  return (
    <div className="content-stretch flex flex-col gap-[2px] items-start relative shrink-0 w-full" data-name="Details">
      <p className="font-['Geist:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#6d7179] text-[13px] text-center tracking-[-0.6px] whitespace-nowrap">Bodija, Ibadan</p>
      <Container22 />
    </div>
  );
}

function Container21() {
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
      <Container21 />
      <p className="font-['Geist:Bold',sans-serif] font-bold leading-[24px] relative shrink-0 text-[#363b45] text-[14px] tracking-[-0.6px] w-full">NGN 2,500,000/year</p>
    </div>
  );
}

function Container25() {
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

function Container24() {
  return (
    <div className="h-[176px] relative rounded-[12px] shrink-0 w-full" data-name="container">
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[12px]">
        <div className="absolute bg-[#d9d9d9] inset-0 rounded-[12px]" />
        <img alt="" className="absolute max-w-none object-cover rounded-[12px] size-full" src={imgContainer3} />
      </div>
      <div className="flex flex-col items-end justify-end size-full">
        <div className="content-stretch flex flex-col items-end justify-end p-[6px] relative size-full">
          <div className="content-stretch flex items-start relative rounded-[100000000px] shrink-0" data-name="Tag">
            <Container25 />
          </div>
        </div>
      </div>
    </div>
  );
}

function Container28() {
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

function Container27() {
  return (
    <div className="content-stretch flex gap-[5px] items-center relative shrink-0 w-[208px]" data-name="container">
      <p className="font-['Geist:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#6d7179] text-[13px] text-center tracking-[-0.6px] whitespace-nowrap">2 Bedroom</p>
      <Container28 />
    </div>
  );
}

function Details7() {
  return (
    <div className="content-stretch flex flex-col gap-[2px] items-start relative shrink-0 w-full" data-name="Details">
      <p className="font-['Geist:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#6d7179] text-[13px] text-center tracking-[-0.6px] whitespace-nowrap">Bodija, Ibadan</p>
      <Container27 />
    </div>
  );
}

function Container26() {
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
      <Container26 />
      <p className="font-['Geist:Bold',sans-serif] font-bold leading-[24px] relative shrink-0 text-[#363b45] text-[14px] tracking-[-0.6px] w-full">NGN 900,000/year</p>
    </div>
  );
}

function Container30() {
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

function Container29() {
  return (
    <div className="h-[176px] relative rounded-[12px] shrink-0 w-full" data-name="container">
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[12px]">
        <div className="absolute bg-[#d9d9d9] inset-0 rounded-[12px]" />
        <img alt="" className="absolute max-w-none object-cover rounded-[12px] size-full" src={imgContainer4} />
      </div>
      <div className="flex flex-col items-end justify-end size-full">
        <div className="content-stretch flex flex-col items-end justify-end p-[6px] relative size-full">
          <div className="content-stretch flex items-start relative rounded-[100000000px] shrink-0" data-name="Tag">
            <Container30 />
          </div>
        </div>
      </div>
    </div>
  );
}

function Container33() {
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

function Container32() {
  return (
    <div className="content-stretch flex gap-[5px] items-center relative shrink-0 w-[208px]" data-name="container">
      <p className="font-['Geist:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#6d7179] text-[13px] text-center tracking-[-0.6px] whitespace-nowrap">5 Bedroom</p>
      <Container33 />
    </div>
  );
}

function Details9() {
  return (
    <div className="content-stretch flex flex-col gap-[2px] items-start relative shrink-0 w-full" data-name="Details">
      <p className="font-['Geist:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#6d7179] text-[13px] text-center tracking-[-0.6px] whitespace-nowrap">Bodija, Ibadan</p>
      <Container32 />
    </div>
  );
}

function Container31() {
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
      <Container31 />
      <p className="font-['Geist:Bold',sans-serif] font-bold leading-[24px] relative shrink-0 text-[#363b45] text-[14px] tracking-[-0.6px] w-full">NGN 3,500,000/year</p>
    </div>
  );
}

function Container8() {
  return (
    <div className="content-stretch flex gap-[20px] items-center relative shrink-0 w-full" data-name="Container">
      <div className="content-stretch flex flex-[1_0_0] flex-col gap-[16px] h-[292px] items-start min-h-px min-w-px relative" data-name="container">
        <Container9 />
        <Details />
      </div>
      <div className="content-stretch flex flex-[1_0_0] flex-col gap-[16px] h-[292px] items-start min-h-px min-w-px relative" data-name="container">
        <Container14 />
        <Details2 />
      </div>
      <div className="content-stretch flex flex-[1_0_0] flex-col gap-[16px] h-[292px] items-start min-h-px min-w-px relative" data-name="container">
        <Container19 />
        <Details4 />
      </div>
      <div className="content-stretch flex flex-[1_0_0] flex-col gap-[16px] h-[292px] items-start min-h-px min-w-px relative" data-name="container">
        <Container24 />
        <Details6 />
      </div>
      <div className="content-stretch flex flex-[1_0_0] flex-col gap-[16px] h-[292px] items-start min-h-px min-w-px relative" data-name="container">
        <Container29 />
        <Details8 />
      </div>
    </div>
  );
}

export default function Container() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative size-full" data-name="container">
      <Container1 />
      <Container8 />
    </div>
  );
}