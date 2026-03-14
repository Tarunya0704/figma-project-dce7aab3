import React from 'react'
import Image from 'next/image'

export default function ContentManagement() {
  return (
    <div className="flex flex-row w-screen h-screen overflow-hidden bg-[#f9f9f9]">
      <div className="flex flex-col justify-start items-start w-[296px] bg-white h-screen sticky top-0 overflow-y-auto flex-shrink-0">
        <div className="flex flex-col justify-start items-start gap-[35px]">
          <div className="flex flex-row justify-start items-center gap-4 pl-5">
            <div className="w-[24px] h-[24px] w-full relative">
              <div className="w-[24px] h-[24px] absolute left-0 top-0 relative">
                <div className="w-[24px] h-[24px] absolute left-0 top-0 relative">
                  <div className="w-[21px] h-[21px] w-full absolute left-[1px] top-[1px]">
                  </div>
                  <div className="w-[1px] h-[4px] w-full absolute left-[11px] top-[14px]">
                  </div>
                  <div className="w-[24px] h-[24px] opacity-[0.0] w-full absolute left-0 top-0">
                  </div>
                </div>
              </div>
            </div>
            <p className="text-sm font-semibold text-center leading-[17px] text-[#52545c] w-full">
              Dashboard
            </p>
          </div>
          <div className="flex flex-col justify-start items-start gap-2.5 py-4 px-5 w-[233px] bg-[#1c1442] rounded-xl">
            <div className="flex flex-row justify-start items-center gap-4">
              <div className="w-[24px] h-[24px] w-full relative">
                <div className="w-[24px] h-[24px] absolute left-0 top-0 relative">
                  <div className="w-[24px] h-[24px] absolute left-0 top-0 relative">
                    <div className="w-[21px] h-[21px] w-full absolute left-[1px] top-[1px]">
                    </div>
                    <div className="w-[9px] h-[9px] w-full absolute left-[13px] top-[1px]">
                    </div>
                    <div className="w-[7px] h-[1px] w-full absolute left-[6px] top-[12px]">
                    </div>
                    <div className="w-[5px] h-[1px] w-full absolute left-[6px] top-[16px]">
                    </div>
                    <div className="w-[24px] h-[24px] opacity-[0.0] w-full absolute left-0 top-0">
                    </div>
                  </div>
                </div>
              </div>
              <p className="text-sm font-semibold text-center leading-[17px] text-white w-full">
                Content
              </p>
            </div>
          </div>
          <div className="flex flex-row justify-start items-center gap-4 pl-5">
            <div className="w-[24px] h-[24px] w-full relative">
              <div className="w-[24px] h-[24px] absolute left-0 top-0 relative">
                <div className="w-[24px] h-[24px] absolute left-0 top-0 relative">
                  <div className="w-[13px] h-[6px] w-full absolute left-[5px] top-[16px]">
                  </div>
                  <div className="w-[20px] h-[19px] border-[1px] border-[#292d32] w-full absolute left-[2px] top-[2px]">
                  </div>
                  <div className="w-[8px] h-[8px] w-full absolute left-[7px] top-[6px]">
                  </div>
                  <div className="w-[24px] h-[24px] opacity-[0.0] w-full absolute left-0 top-0">
                  </div>
                </div>
              </div>
            </div>
            <p className="text-sm font-semibold text-center leading-[17px] text-[#52545c] w-full">
              User
            </p>
          </div>
          <div className="flex flex-row justify-start items-center gap-4 pl-5">
            <div className="w-[24px] h-[24px] w-full relative">
              <div className="w-[24px] h-[24px] absolute left-0 top-0 relative">
                <div className="w-[24px] h-[24px] absolute left-0 top-0 relative">
                  <div className="w-[10px] h-[10px] w-full absolute left-[3px] top-[1px]">
                  </div>
                  <div className="w-[5px] h-[8px] w-full absolute left-[15px] top-[3px]">
                  </div>
                  <div className="w-[15px] h-[10px] w-full absolute left-[1px] top-[12px]">
                  </div>
                  <div className="w-[24px] h-[24px] opacity-[0.0] w-full absolute left-0 top-0">
                  </div>
                  <div className="w-[4px] h-[7px] w-full absolute left-[17px] top-[13px]">
                  </div>
                </div>
              </div>
            </div>
            <p className="text-sm font-semibold text-center leading-[17px] text-[#52545c] w-full">
              Task
            </p>
          </div>
          <div className="flex flex-row justify-start items-center gap-4 pl-5">
            <div className="w-[24px] h-[24px] w-full relative">
              <div className="w-[24px] h-[24px] absolute left-0 top-0 relative">
                <div className="w-[24px] h-[24px] absolute left-0 top-0 relative">
                  <div className="w-[20px] h-[15px] w-full absolute left-[1px] top-[1px]">
                  </div>
                  <div className="w-[1px] h-[6px] w-full absolute left-[9px] top-[16px]">
                  </div>
                  <div className="w-[9px] h-[1px] w-full absolute left-[1px] top-[12px]">
                  </div>
                  <div className="w-[4px] h-[1px] w-full absolute left-[5px] top-[20px]">
                  </div>
                  <div className="w-[10px] h-[13px] w-full absolute left-[11px] top-[9px]">
                  </div>
                  <div className="w-[2px] h-[1px] w-full absolute left-[16px] top-[16px]">
                  </div>
                  <div className="w-[24px] h-[24px] opacity-[0.0] w-full absolute left-0 top-0">
                  </div>
                </div>
              </div>
            </div>
            <p className="text-sm font-semibold text-center leading-[17px] text-[#52545c] w-full">
              App/Web
            </p>
          </div>
          <div className="flex flex-row justify-start items-center gap-4 pl-5">
            <div className="w-[24px] h-[24px] w-full relative">
              <div className="w-[24px] h-[24px] absolute left-0 top-0 relative">
                <div className="w-[24px] h-[24px] absolute left-0 top-0 relative">
                  <div className="w-[1px] h-[3px] w-full absolute left-[6px] top-[15px]">
                  </div>
                  <div className="w-[1px] h-[5px] w-full absolute left-[11px] top-[13px]">
                  </div>
                  <div className="w-[1px] h-[7px] w-full absolute left-[16px] top-[11px]">
                  </div>
                  <div className="w-[11px] h-[8px] w-full absolute left-[6px] top-[5px]">
                  </div>
                  <div className="w-[4px] h-[4px] w-full absolute left-[13px] top-[5px]">
                  </div>
                  <div className="w-[21px] h-[21px] w-full absolute left-[1px] top-[1px]">
                  </div>
                  <div className="w-[24px] h-[24px] opacity-[0.0] w-full absolute left-0 top-0">
                  </div>
                </div>
              </div>
            </div>
            <p className="text-sm font-semibold text-center leading-[17px] text-[#52545c] w-full">
              Analytics
            </p>
          </div>
          <div className="flex flex-row justify-start items-center gap-4 pl-5">
            <div className="w-[24px] h-[24px] w-full relative">
              <div className="w-[24px] h-[24px] absolute left-0 top-0 relative">
                <div className="w-[24px] h-[24px] absolute left-0 top-0 relative">
                  <div className="w-[21px] h-[21px] w-full absolute left-[1px] top-[1px]">
                  </div>
                  <div className="w-[8px] h-[8px] w-full absolute left-[8px] top-[7px]">
                  </div>
                  <div className="w-[24px] h-[24px] opacity-[0.0] w-full absolute left-0 top-0">
                  </div>
                </div>
              </div>
            </div>
            <p className="text-sm font-semibold text-center leading-[17px] text-[#52545c] w-full">
              Media
            </p>
          </div>
          <div className="flex flex-row justify-start items-center gap-4 pl-5">
            <div className="w-[24px] h-[24px] overflow-hidden relative">
              <div className="w-[20px] h-[20px] w-full absolute left-[2px] top-[2px]">
              </div>
            </div>
            <p className="text-sm font-semibold text-center leading-[17px] text-[#53545c]">
              Customize
            </p>
          </div>
          <div className="flex flex-row justify-start items-center gap-4 pl-5">
            <div className="w-[24px] h-[24px] w-full relative">
              <div className="w-[24px] h-[24px] absolute left-0 top-0 relative">
                <div className="w-[24px] h-[24px] absolute left-0 top-0 relative">
                  <div className="w-[17px] h-[18px] w-full absolute left-[3px] top-[2px]">
                  </div>
                  <div className="w-[5px] h-[2px] w-full absolute left-[9px] top-[1px]">
                  </div>
                  <div className="w-[7px] h-[3px] w-full absolute left-[8px] top-[19px]">
                  </div>
                  <div className="w-[24px] h-[24px] opacity-[0.0] w-full absolute left-0 top-0">
                  </div>
                </div>
              </div>
            </div>
            <p className="text-sm font-semibold text-center leading-[17px] text-[#52545c] w-full">
              Notifications
            </p>
          </div>
          <div className="flex flex-row justify-start items-center gap-4 pl-5">
            <div className="w-[24px] h-[24px] w-full overflow-hidden relative">
              <div className="w-[21px] h-[14px] rounded-[5px] w-full absolute left-[1px] top-[7px]">
              </div>
              <div className="w-[6px] h-[7px] w-full absolute left-[9px] top-[10px]">
              </div>
              <div className="w-[16px] h-[1px] w-full absolute left-[4px] top-[5px]">
              </div>
              <div className="w-[12px] h-[1px] w-full absolute left-[6px] top-[2px]">
              </div>
            </div>
            <p className="text-sm font-semibold text-center leading-[17px] text-[#52545c] w-full">
              Subscription
            </p>
          </div>
          <div className="flex flex-row justify-start items-center gap-4 pl-5">
            <div className="w-[24px] h-[24px] w-full relative">
              <div className="w-[17px] h-[19px] absolute left-[3px] top-[2px] relative">
                <div className="w-[17px] h-[19px] border-[1px] border-[#52545c] w-full absolute left-0 top-0">
                </div>
                <div className="w-[5px] h-[5px] border-[1px] border-[#52545c] w-full absolute left-[6px] top-[6px]">
                </div>
              </div>
            </div>
            <p className="text-sm font-semibold text-center leading-[17px] text-[#52545c] w-full">
              Settings
            </p>
          </div>
        </div>
        <div className="flex flex-col justify-start items-start gap-2.5 py-[11px] px-4 w-[232px] bg-[#e8e9ff] rounded-[10px]">
          <div className="flex flex-row justify-start items-center gap-3">
            <div className="w-[24px] h-[24px] overflow-hidden relative">
              <div className="w-[18px] h-[15px] border-[2px] border-black w-full absolute left-[3px] top-[3px]">
              </div>
              <div className="w-[18px] h-[7px] border-[2px] border-black w-full absolute left-[3px] top-[14px]">
              </div>
            </div>
            <p className="text-sm font-normal leading-tight text-[#1c1d22] w-full">
              Contact Support
            </p>
          </div>
        </div>
      </div>
   <div className="flex-1 min-w-0 h-screen overflow-y-auto relative">
        <div className="flex flex-row justify-center items-center gap-[15px] absolute left-[52px] top-[234px]">
          <div className="flex flex-row justify-start items-start gap-1.5 p-[15px] bg-[#1c1442] rounded-[10px]">
            <h3 className="text-xl font-semibold text-right leading-[24px] tracking-[-0.4px] text-white">
              All (4,500)
            </h3>
          </div>
          <div className="flex flex-row justify-start items-start gap-1.5 p-[15px] bg-[#e7e8ef] rounded-[10px]">
            <h3 className="text-xl font-semibold text-right leading-[24px] tracking-[-0.4px] text-[#212121]">
              Draft (1,203)
            </h3>
          </div>
          <div className="flex flex-row justify-start items-start gap-1.5 p-[15px] bg-[#e7e8ef] rounded-[10px]">
            <h3 className="text-xl font-semibold text-right leading-[24px] tracking-[-0.4px] text-[#212121]">
              Pending (890)
            </h3>
          </div>
          <div className="flex flex-row justify-start items-start gap-1.5 p-[15px] bg-[#e7e8ef] rounded-[10px]">
            <h3 className="text-xl font-semibold text-right leading-[24px] tracking-[-0.4px] text-[#212121]">
              Published (2,432)
            </h3>
          </div>
          <div className="flex flex-row justify-start items-start gap-1.5 p-[15px] bg-[#e7e8ef] rounded-[10px]">
            <h3 className="text-xl font-semibold text-right leading-[24px] tracking-[-0.4px] text-[#212121]">
              Archived (320)
            </h3>
          </div>
        </div>
        <div className="flex flex-row justify-start items-start gap-[30px] absolute left-[52px] top-[317px]">
          <div className="w-[340px] h-[500px] bg-white rounded-[10px] overflow-hidden relative">
            <Image
              src="/images/9553_721.png"
              alt="Rectangle 685"
              width={340}
              height={500}
              className="w-[340px] h-[500px] rounded-[10px] absolute left-0 top-0"
            />
            <div className="w-[232px] h-[55px] rounded-[10px] absolute left-[20px] top-[428px] relative">
              <div className="w-[232px] h-[55px] bg-[#e8e9ff] rounded-[10px] absolute left-0 top-0">
              </div>
              <p className="w-[41px] h-[22px] text-lg font-semibold leading-[22px] text-[#1c1442] absolute left-[96px] top-[17px]">
                View 
              </p>
            </div>
            <div className="w-[302px] h-[107px] absolute left-[19px] top-[308px] relative">
              <h2 className="w-[302px] h-[72px] text-2xl font-semibold leading-normal text-white absolute left-0 top-0">
                How 7 lines code turned into
                <br />
                $36 Billion Empire
              </h2>
              <p className="w-[76px] h-[24px] text-base font-bold leading-normal text-white absolute left-0 top-[77px]">
                BUSINESS
              </p>
              <p className="w-[91px] h-[24px] text-base font-semibold text-right leading-normal text-[#a0a3bd] absolute left-[94px] top-[77px]">
                20 Sep 2022
              </p>
              <div className="w-[5px] h-[5px] bg-[#d9d9d9] absolute left-[80px] top-[84px]">
              </div>
              <div className="flex flex-row justify-start items-start gap-2.5 py-2.5 px-5 bg-[#e3fff7] rounded-[5px] absolute left-[194px] top-[67px]">
                <p className="text-base font-semibold leading-[19px] text-[#0dad81]">
                  Published
                </p>
              </div>
            </div>
            <div className="flex flex-row justify-center items-center gap-[5px] py-[5px] px-2.5 bg-white/80 rounded-[5px] absolute left-[219px] top-[12px]">
              <div className="w-[16px] h-[16px] overflow-hidden relative">
                <div className="w-[14px] h-[10px] w-full absolute left-0 top-[3px]">
                </div>
              </div>
              <p className="text-xs font-semibold leading-[14px] text-[#1c1442]">
                428
              </p>
            </div>
            <div className="flex flex-row justify-center items-center gap-[5px] py-[5px] px-2.5 bg-white/80 rounded-[5px] absolute left-[285px] top-[12px]">
              <div className="w-[16px] h-[16px] w-full relative">
                <div className="w-[16px] h-[16px] absolute left-0 top-0 relative">
                  <div className="w-[16px] h-[16px] absolute left-0 top-0 relative">
                    <div className="w-[1px] h-[2px] w-full absolute left-[4px] top-[10px]">
                    </div>
                    <div className="w-[1px] h-[3px] w-full absolute left-[7px] top-[8px]">
                    </div>
                    <div className="w-[1px] h-[5px] w-full absolute left-[10px] top-[7px]">
                    </div>
                    <div className="w-[7px] h-[5px] w-full absolute left-[4px] top-[3px]">
                    </div>
                    <div className="w-[2px] h-[2px] w-full absolute left-[8px] top-[3px]">
                    </div>
                    <div className="w-[14px] h-[14px] w-full absolute left-0 top-0">
                    </div>
                    <div className="w-[16px] h-[16px] opacity-[0.0] w-full absolute left-0 top-0">
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex flex-row justify-center items-center gap-1.5 p-[15px] w-[59px] h-[55px] bg-[#f9f9f9] rounded-[10px] absolute left-[262px] top-[428px]">
              <div className="w-[20px] h-[5px] w-full relative">
                <div className="w-[5px] h-[5px] bg-[#1c1442] w-full absolute left-0 top-0">
                </div>
                <div className="w-[5px] h-[5px] bg-[#1c1442] w-full absolute left-[7px] top-0">
                </div>
                <div className="w-[5px] h-[5px] bg-[#1c1442] w-full absolute left-[14px] top-0">
                </div>
              </div>
            </div>
          </div>
          <Image
            src="/images/9553_743.png"
            alt="Story"
            width={340}
            height={500}
            className="w-[340px] h-[500px] bg-white rounded-[10px] overflow-hidden relative"
          />
          <div className="w-[340px] h-[500px] bg-white rounded-[10px] overflow-hidden relative">
            <Image
              src="/images/9553_767.png"
              alt="Rectangle 685"
              width={340}
              height={500}
              className="w-[340px] h-[500px] rounded-[10px] absolute left-0 top-0"
            />
            <div className="w-[232px] h-[55px] rounded-[10px] absolute left-[20px] top-[428px] relative">
              <div className="w-[232px] h-[55px] bg-[#e8e9ff] rounded-[10px] absolute left-0 top-0">
              </div>
              <p className="w-[41px] h-[22px] text-lg font-semibold leading-[22px] text-[#1c1442] absolute left-[96px] top-[17px]">
                View 
              </p>
            </div>
            <div className="w-[302px] h-[107px] absolute left-[19px] top-[308px] relative">
              <h2 className="w-[302px] h-[72px] text-2xl font-semibold leading-normal text-white absolute left-0 top-0">
                Teknion wins Gold at 2022 
                <br />
                International Design Awards
              </h2>
              <p className="w-[51px] h-[24px] text-base font-bold leading-normal text-white absolute left-0 top-[77px]">
                Politics
              </p>
              <p className="w-[91px] h-[24px] text-base font-semibold text-right leading-normal text-[#a0a3bd] absolute left-[74px] top-[77px]">
                20 Sep 2022
              </p>
              <div className="w-[5px] h-[5px] bg-[#d9d9d9] absolute left-[60px] top-[84px]">
              </div>
              <div className="flex flex-row justify-center items-center gap-2.5 py-2.5 px-5 w-[108px] bg-[#f4f4f4] rounded-[5px] absolute left-[194px] top-[67px]">
                <p className="text-base font-semibold leading-[19px] text-[#a0a3bd]">
                  Draft
                </p>
              </div>
            </div>
            <div className="flex flex-row justify-center items-center gap-[5px] py-[5px] px-2.5 bg-white/80 rounded-[5px] absolute left-[219px] top-[12px]">
              <div className="w-[16px] h-[16px] overflow-hidden relative">
                <div className="w-[14px] h-[10px] w-full absolute left-0 top-[3px]">
                </div>
              </div>
              <p className="text-xs font-semibold leading-[14px] text-[#1c1442]">
                428
              </p>
            </div>
            <div className="flex flex-row justify-center items-center gap-[5px] py-[5px] px-2.5 bg-white/80 rounded-[5px] absolute left-[285px] top-[12px]">
              <div className="w-[16px] h-[16px] w-full relative">
                <div className="w-[16px] h-[16px] absolute left-0 top-0 relative">
                  <div className="w-[16px] h-[16px] absolute left-0 top-0 relative">
                    <div className="w-[1px] h-[2px] w-full absolute left-[4px] top-[10px]">
                    </div>
                    <div className="w-[1px] h-[3px] w-full absolute left-[7px] top-[8px]">
                    </div>
                    <div className="w-[1px] h-[5px] w-full absolute left-[10px] top-[7px]">
                    </div>
                    <div className="w-[7px] h-[5px] w-full absolute left-[4px] top-[3px]">
                    </div>
                    <div className="w-[2px] h-[2px] w-full absolute left-[8px] top-[3px]">
                    </div>
                    <div className="w-[14px] h-[14px] w-full absolute left-0 top-0">
                    </div>
                    <div className="w-[16px] h-[16px] opacity-[0.0] w-full absolute left-0 top-0">
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex flex-row justify-center items-center gap-1.5 p-[15px] w-[59px] h-[55px] bg-[#f9f9f9] rounded-[10px] absolute left-[262px] top-[428px]">
              <div className="w-[20px] h-[5px] w-full relative">
                <div className="w-[5px] h-[5px] bg-[#1c1442] w-full absolute left-0 top-0">
                </div>
                <div className="w-[5px] h-[5px] bg-[#1c1442] w-full absolute left-[7px] top-0">
                </div>
                <div className="w-[5px] h-[5px] bg-[#1c1442] w-full absolute left-[14px] top-0">
                </div>
              </div>
            </div>
          </div>
          <Image
            src="/images/9553_789.png"
            alt="Story"
            width={340}
            height={500}
            className="w-[340px] h-[500px] bg-white rounded-[10px] overflow-hidden relative"
          />
        </div>
        <div className="flex flex-row justify-start items-start gap-[30px] absolute left-[52px] top-[847px]">
          <div className="w-[340px] h-[500px] bg-white rounded-[10px] overflow-hidden relative">
            <Image
              src="/images/9553_814.png"
              alt="Rectangle 685"
              width={340}
              height={500}
              className="w-[340px] h-[500px] rounded-[10px] absolute left-0 top-0"
            />
            <div className="w-[232px] h-[55px] rounded-[10px] absolute left-[20px] top-[428px] relative">
              <div className="w-[232px] h-[55px] bg-[#e8e9ff] rounded-[10px] absolute left-0 top-0">
              </div>
              <p className="w-[41px] h-[22px] text-lg font-semibold leading-[22px] text-[#1c1442] absolute left-[96px] top-[17px]">
                View 
              </p>
            </div>
            <div className="w-[302px] h-[107px] absolute left-[19px] top-[308px] relative">
              <h2 className="w-[302px] h-[72px] text-2xl font-semibold leading-normal text-white absolute left-0 top-0">
                How 7 lines code turned into
                <br />
                $36 Billion Empire
              </h2>
              <p className="w-[76px] h-[24px] text-base font-bold leading-normal text-white absolute left-0 top-[77px]">
                BUSINESS
              </p>
              <p className="w-[91px] h-[24px] text-base font-semibold text-right leading-normal text-[#a0a3bd] absolute left-[94px] top-[77px]">
                20 Sep 2022
              </p>
              <div className="w-[5px] h-[5px] bg-[#d9d9d9] absolute left-[80px] top-[84px]">
              </div>
              <div className="flex flex-row justify-start items-start gap-2.5 py-2.5 px-5 bg-[#e3fff7] rounded-[5px] absolute left-[194px] top-[67px]">
                <p className="text-base font-semibold leading-[19px] text-[#0dad81]">
                  Published
                </p>
              </div>
            </div>
            <div className="flex flex-row justify-center items-center gap-[5px] py-[5px] px-2.5 bg-white/80 rounded-[5px] absolute left-[219px] top-[12px]">
              <div className="w-[16px] h-[16px] overflow-hidden relative">
                <div className="w-[14px] h-[10px] w-full absolute left-0 top-[3px]">
                </div>
              </div>
              <p className="text-xs font-semibold leading-[14px] text-[#1c1442]">
                428
              </p>
            </div>
            <div className="flex flex-row justify-center items-center gap-[5px] py-[5px] px-2.5 bg-white/80 rounded-[5px] absolute left-[285px] top-[12px]">
              <div className="w-[16px] h-[16px] w-full relative">
                <div className="w-[16px] h-[16px] absolute left-0 top-0 relative">
                  <div className="w-[16px] h-[16px] absolute left-0 top-0 relative">
                    <div className="w-[1px] h-[2px] w-full absolute left-[4px] top-[10px]">
                    </div>
                    <div className="w-[1px] h-[3px] w-full absolute left-[7px] top-[8px]">
                    </div>
                    <div className="w-[1px] h-[5px] w-full absolute left-[10px] top-[7px]">
                    </div>
                    <div className="w-[7px] h-[5px] w-full absolute left-[4px] top-[3px]">
                    </div>
                    <div className="w-[2px] h-[2px] w-full absolute left-[8px] top-[3px]">
                    </div>
                    <div className="w-[14px] h-[14px] w-full absolute left-0 top-0">
                    </div>
                    <div className="w-[16px] h-[16px] opacity-[0.0] w-full absolute left-0 top-0">
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex flex-row justify-center items-center gap-1.5 p-[15px] w-[59px] h-[55px] bg-[#f9f9f9] rounded-[10px] absolute left-[262px] top-[428px]">
              <div className="w-[20px] h-[5px] w-full relative">
                <div className="w-[5px] h-[5px] bg-[#1c1442] w-full absolute left-0 top-0">
                </div>
                <div className="w-[5px] h-[5px] bg-[#1c1442] w-full absolute left-[7px] top-0">
                </div>
                <div className="w-[5px] h-[5px] bg-[#1c1442] w-full absolute left-[14px] top-0">
                </div>
              </div>
            </div>
          </div>
          <div className="w-[340px] h-[500px] bg-white rounded-[10px] overflow-hidden relative">
            <Image
              src="/images/9553_837.png"
              alt="Rectangle 685"
              width={340}
              height={500}
              className="w-[340px] h-[500px] rounded-[10px] absolute left-0 top-0"
            />
            <div className="w-[232px] h-[55px] rounded-[10px] absolute left-[20px] top-[428px] relative">
              <div className="w-[232px] h-[55px] bg-[#e8e9ff] rounded-[10px] absolute left-0 top-0">
              </div>
              <p className="w-[41px] h-[22px] text-lg font-semibold leading-[22px] text-[#1c1442] absolute left-[96px] top-[17px]">
                View 
              </p>
            </div>
            <div className="w-[302px] h-[107px] absolute left-[19px] top-[308px] relative">
              <h2 className="w-[302px] h-[72px] text-2xl font-semibold leading-normal text-white absolute left-0 top-0">
                Chez pierre restaurant in Monte Carlo by Vuidafieri
              </h2>
              <p className="w-[76px] h-[24px] text-base font-bold leading-normal text-white absolute left-0 top-[77px]">
                BUSINESS
              </p>
              <p className="w-[91px] h-[24px] text-base font-semibold text-right leading-normal text-[#a0a3bd] absolute left-[94px] top-[77px]">
                20 Sep 2022
              </p>
              <div className="w-[5px] h-[5px] bg-[#d9d9d9] absolute left-[80px] top-[84px]">
              </div>
              <div className="flex flex-row justify-start items-start gap-2.5 py-2.5 px-5 bg-[#e3fff7] rounded-[5px] absolute left-[194px] top-[67px]">
                <p className="text-base font-semibold leading-[19px] text-[#0dad81]">
                  Published
                </p>
              </div>
            </div>
            <div className="flex flex-row justify-center items-center gap-[5px] py-[5px] px-2.5 bg-white/80 rounded-[5px] absolute left-[219px] top-[12px]">
              <div className="w-[16px] h-[16px] overflow-hidden relative">
                <div className="w-[14px] h-[10px] w-full absolute left-0 top-[3px]">
                </div>
              </div>
              <p className="text-xs font-semibold leading-[14px] text-[#1c1442]">
                428
              </p>
            </div>
            <div className="flex flex-row justify-center items-center gap-[5px] py-[5px] px-2.5 bg-white/80 rounded-[5px] absolute left-[285px] top-[12px]">
              <div className="w-[16px] h-[16px] w-full relative">
                <div className="w-[16px] h-[16px] absolute left-0 top-0 relative">
                  <div className="w-[16px] h-[16px] absolute left-0 top-0 relative">
                    <div className="w-[1px] h-[2px] w-full absolute left-[4px] top-[10px]">
                    </div>
                    <div className="w-[1px] h-[3px] w-full absolute left-[7px] top-[8px]">
                    </div>
                    <div className="w-[1px] h-[5px] w-full absolute left-[10px] top-[7px]">
                    </div>
                    <div className="w-[7px] h-[5px] w-full absolute left-[4px] top-[3px]">
                    </div>
                    <div className="w-[2px] h-[2px] w-full absolute left-[8px] top-[3px]">
                    </div>
                    <div className="w-[14px] h-[14px] w-full absolute left-0 top-0">
                    </div>
                    <div className="w-[16px] h-[16px] opacity-[0.0] w-full absolute left-0 top-0">
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex flex-row justify-center items-center gap-1.5 p-[15px] w-[59px] h-[55px] bg-[#f9f9f9] rounded-[10px] absolute left-[262px] top-[428px]">
              <div className="w-[20px] h-[5px] w-full relative">
                <div className="w-[5px] h-[5px] bg-[#1c1442] w-full absolute left-0 top-0">
                </div>
                <div className="w-[5px] h-[5px] bg-[#1c1442] w-full absolute left-[7px] top-0">
                </div>
                <div className="w-[5px] h-[5px] bg-[#1c1442] w-full absolute left-[14px] top-0">
                </div>
              </div>
            </div>
          </div>
          <div className="w-[340px] h-[500px] bg-white rounded-[10px] overflow-hidden relative">
            <Image
              src="/images/9553_860.png"
              alt="Rectangle 685"
              width={340}
              height={500}
              className="w-[340px] h-[500px] rounded-[10px] absolute left-0 top-0"
            />
            <div className="w-[232px] h-[55px] rounded-[10px] absolute left-[20px] top-[428px] relative">
              <div className="w-[232px] h-[55px] bg-[#e8e9ff] rounded-[10px] absolute left-0 top-0">
              </div>
              <p className="w-[41px] h-[22px] text-lg font-semibold leading-[22px] text-[#1c1442] absolute left-[96px] top-[17px]">
                View 
              </p>
            </div>
            <div className="w-[302px] h-[107px] absolute left-[19px] top-[308px] relative">
              <h2 className="w-[302px] h-[72px] text-2xl font-semibold leading-normal text-white absolute left-0 top-0">
                Teknion wins Gold at 2022 
                <br />
                International Design Awards
              </h2>
              <p className="w-[51px] h-[24px] text-base font-bold leading-normal text-white absolute left-0 top-[77px]">
                Politics
              </p>
              <p className="w-[91px] h-[24px] text-base font-semibold text-right leading-normal text-[#a0a3bd] absolute left-[74px] top-[77px]">
                20 Sep 2022
              </p>
              <div className="w-[5px] h-[5px] bg-[#d9d9d9] absolute left-[60px] top-[84px]">
              </div>
              <div className="flex flex-row justify-start items-start gap-2.5 py-2.5 px-5 bg-[#e3fff7] rounded-[5px] absolute left-[194px] top-[67px]">
                <p className="text-base font-semibold leading-[19px] text-[#0dad81]">
                  Published
                </p>
              </div>
            </div>
            <div className="flex flex-row justify-center items-center gap-[5px] py-[5px] px-2.5 bg-white/80 rounded-[5px] absolute left-[219px] top-[12px]">
              <div className="w-[16px] h-[16px] overflow-hidden relative">
                <div className="w-[14px] h-[10px] w-full absolute left-0 top-[3px]">
                </div>
              </div>
              <p className="text-xs font-semibold leading-[14px] text-[#1c1442]">
                428
              </p>
            </div>
            <div className="flex flex-row justify-center items-center gap-[5px] py-[5px] px-2.5 bg-white/80 rounded-[5px] absolute left-[285px] top-[12px]">
              <div className="w-[16px] h-[16px] w-full relative">
                <div className="w-[16px] h-[16px] absolute left-0 top-0 relative">
                  <div className="w-[16px] h-[16px] absolute left-0 top-0 relative">
                    <div className="w-[1px] h-[2px] w-full absolute left-[4px] top-[10px]">
                    </div>
                    <div className="w-[1px] h-[3px] w-full absolute left-[7px] top-[8px]">
                    </div>
                    <div className="w-[1px] h-[5px] w-full absolute left-[10px] top-[7px]">
                    </div>
                    <div className="w-[7px] h-[5px] w-full absolute left-[4px] top-[3px]">
                    </div>
                    <div className="w-[2px] h-[2px] w-full absolute left-[8px] top-[3px]">
                    </div>
                    <div className="w-[14px] h-[14px] w-full absolute left-0 top-0">
                    </div>
                    <div className="w-[16px] h-[16px] opacity-[0.0] w-full absolute left-0 top-0">
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex flex-row justify-center items-center gap-1.5 p-[15px] w-[59px] h-[55px] bg-[#f9f9f9] rounded-[10px] absolute left-[262px] top-[428px]">
              <div className="w-[20px] h-[5px] w-full relative">
                <div className="w-[5px] h-[5px] bg-[#1c1442] w-full absolute left-0 top-0">
                </div>
                <div className="w-[5px] h-[5px] bg-[#1c1442] w-full absolute left-[7px] top-0">
                </div>
                <div className="w-[5px] h-[5px] bg-[#1c1442] w-full absolute left-[14px] top-0">
                </div>
              </div>
            </div>
          </div>
          <div className="w-[340px] h-[500px] bg-white rounded-[10px] overflow-hidden relative">
            <Image
              src="/images/9553_883.png"
              alt="Rectangle 685"
              width={340}
              height={500}
              className="w-[340px] h-[500px] rounded-[10px] absolute left-0 top-0"
            />
            <div className="w-[232px] h-[55px] rounded-[10px] absolute left-[20px] top-[428px] relative">
              <div className="w-[232px] h-[55px] bg-[#e8e9ff] rounded-[10px] absolute left-0 top-0">
              </div>
              <p className="w-[41px] h-[22px] text-lg font-semibold leading-[22px] text-[#1c1442] absolute left-[96px] top-[17px]">
                View 
              </p>
            </div>
            <div className="w-[302px] h-[107px] absolute left-[19px] top-[308px] relative">
              <h2 className="w-[302px] h-[72px] text-2xl font-semibold leading-normal text-white absolute left-0 top-0">
                How 7 lines code turned into
                <br />
                $36 Billion Empire
              </h2>
              <p className="w-[76px] h-[24px] text-base font-bold leading-normal text-white absolute left-0 top-[77px]">
                BUSINESS
              </p>
              <p className="w-[91px] h-[24px] text-base font-semibold text-right leading-normal text-[#a0a3bd] absolute left-[94px] top-[77px]">
                20 Sep 2022
              </p>
              <div className="w-[5px] h-[5px] bg-[#d9d9d9] absolute left-[80px] top-[84px]">
              </div>
              <div className="flex flex-row justify-start items-start gap-2.5 py-2.5 px-5 bg-[#e3fff7] rounded-[5px] absolute left-[194px] top-[67px]">
                <p className="text-base font-semibold leading-[19px] text-[#0dad81]">
                  Published
                </p>
              </div>
            </div>
            <div className="flex flex-row justify-center items-center gap-[5px] py-[5px] px-2.5 bg-white/80 rounded-[5px] absolute left-[219px] top-[12px]">
              <div className="w-[16px] h-[16px] overflow-hidden relative">
                <div className="w-[14px] h-[10px] w-full absolute left-0 top-[3px]">
                </div>
              </div>
              <p className="text-xs font-semibold leading-[14px] text-[#1c1442]">
                428
              </p>
            </div>
            <div className="flex flex-row justify-center items-center gap-[5px] py-[5px] px-2.5 bg-white/80 rounded-[5px] absolute left-[285px] top-[12px]">
              <div className="w-[16px] h-[16px] w-full relative">
                <div className="w-[16px] h-[16px] absolute left-0 top-0 relative">
                  <div className="w-[16px] h-[16px] absolute left-0 top-0 relative">
                    <div className="w-[1px] h-[2px] w-full absolute left-[4px] top-[10px]">
                    </div>
                    <div className="w-[1px] h-[3px] w-full absolute left-[7px] top-[8px]">
                    </div>
                    <div className="w-[1px] h-[5px] w-full absolute left-[10px] top-[7px]">
                    </div>
                    <div className="w-[7px] h-[5px] w-full absolute left-[4px] top-[3px]">
                    </div>
                    <div className="w-[2px] h-[2px] w-full absolute left-[8px] top-[3px]">
                    </div>
                    <div className="w-[14px] h-[14px] w-full absolute left-0 top-0">
                    </div>
                    <div className="w-[16px] h-[16px] opacity-[0.0] w-full absolute left-0 top-0">
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex flex-row justify-center items-center gap-1.5 p-[15px] w-[59px] h-[55px] bg-[#f9f9f9] rounded-[10px] absolute left-[262px] top-[428px]">
              <div className="w-[20px] h-[5px] w-full relative">
                <div className="w-[5px] h-[5px] bg-[#1c1442] w-full absolute left-0 top-0">
                </div>
                <div className="w-[5px] h-[5px] bg-[#1c1442] w-full absolute left-[7px] top-0">
                </div>
                <div className="w-[5px] h-[5px] bg-[#1c1442] w-full absolute left-[14px] top-0">
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="w-[1555px] h-[93px] absolute left-[30px] top-[122px] relative">
          <div className="w-[1555px] h-[93px] bg-white rounded-[10px] absolute left-0 top-0">
          </div>
          <div className="w-[890px] h-[54px] absolute left-[623px] top-[20px] relative">
            <div className="flex flex-row justify-center items-center gap-1.5 py-[15px] px-[30px] w-[160px] bg-[#1c1442] rounded-[10px] absolute left-[730px] top-0">
              <h3 className="text-xl font-semibold text-center leading-[24px] tracking-[-0.4px] text-white">
                Add New Story
              </h3>
            </div>
            <div className="w-[649px] h-[54px] absolute left-0 top-0 relative">
              <div className="w-[501px] h-[50px] bg-[#f8fafb] border-[0px] border-[#a0a3bd] rounded-[10px] shadow-[0px_0px_5px_rgba(0,0,0,0.25)] w-full overflow-hidden absolute left-0 top-[2px] relative">
                <div className="w-[94px] h-[23px] absolute left-[16px] top-[14px] relative">
                  <div className="w-[22px] h-[22px] w-full absolute left-0 top-0 relative">
                    <div className="w-[17px] h-[17px] absolute left-[2px] top-[2px] relative">
                      <div className="w-[16px] h-[16px] border-[1px] border-[#a0a3bd] w-full absolute left-0 top-0">
                      </div>
                      <div className="w-[3px] h-[3px] border-[1px] border-[#a0a3bd] w-full absolute left-[14px] top-[14px]">
                      </div>
                    </div>
                  </div>
                  <p className="w-[55px] h-[23px] text-[15px] font-normal leading-normal text-[#a0a3bd] absolute left-[38px] top-0">
                    Search
                  </p>
                </div>
              </div>
              <div className="flex flex-row justify-center items-center w-[54px] h-[54px] bg-[#e7e8ef] rounded-[10px] absolute left-[521px] top-0">
                <div className="w-[26px] h-[26px] relative">
                  <div className="w-[26px] h-[26px] absolute left-0 top-0 relative">
                    <div className="w-[26px] h-[26px] absolute left-0 top-0 relative">
                      <div className="w-[26px] h-[26px] opacity-[0.0] w-full absolute left-0 top-0">
                      </div>
                      <div className="w-[19px] h-[7px] w-full absolute left-[3px] top-[1px]">
                      </div>
                      <div className="w-[19px] h-[13px] w-full absolute left-[3px] top-[10px]">
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex flex-row justify-center items-center w-[54px] h-[54px] bg-[#e7e8ef] rounded-[10px] absolute left-[595px] top-0">
                <div className="w-[26px] h-[26px] overflow-hidden relative">
                  <div className="w-[21px] h-[16px] w-full absolute left-[2px] top-[4px]">
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="w-[10px] h-[586px] bg-[#a0a3bd] rounded-[20px] opacity-[0.5] absolute left-[1562px] top-[293px]">
        </div>
        <div className="w-[1623px] h-[92px] bg-white shadow-[0px_4px_10px_rgba(181,181,181,0.1)] overflow-hidden absolute left-0 top-0 relative">
          <div className="flex flex-row justify-start items-center gap-4 w-[297px] h-[56px] absolute left-[1246px] top-[18px]">
            <div className="flex flex-row justify-start items-center gap-2.5 py-2.5 px-2 flex-1 min-w-0 h-[53px] bg-[#fcfcfd] border-[1px] border-[#e8eff7] rounded-lg">
              <Image
                src="/images/9553_973.png"
                alt="image 11"
                width={33}
                height={33}
                className="w-[33px] h-[33px] rounded-[5px]"
              />
              <div className="flex flex-col justify-start items-start flex-1 min-w-0">
                <p className="h-[14px] w-full text-[10px] font-medium leading-[12px] text-[#373b5c]">
                  Welcome back,
                </p>
                <p className="h-[24px] w-full text-[17px] font-medium leading-[20px] text-[#373b5c]">
                  Akshita Patel
                </p>
              </div>
              <div className="w-[24px] h-[24px] bg-transparent w-full overflow-hidden relative">
                <div className="w-[15px] h-[8px] w-full absolute left-[4px] top-[7px] relative">
                  <div className="w-[15px] h-[8px] w-full absolute left-0 top-0 relative">
                    <div className="w-[15px] h-[8px] w-full absolute left-0 top-0">
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <h2 className="w-[93px] h-[36px] text-3xl font-bold leading-[36px] text-[#1d1d1b] w-full absolute left-[103px] top-[31px]">
            Stories
          </h2>
          <div className="w-[30px] h-[30px] overflow-hidden absolute left-[53px] top-[33px] relative">
            <div className="w-[24px] h-[13px] w-full absolute left-[2px] top-[8px] relative">
              <div className="w-[24px] h-[13px] w-full absolute left-0 top-0">
              </div>
            </div>
          </div>
        </div>
   </div>
    </div>
  )
}
