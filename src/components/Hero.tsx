// import React from 'react';
// import { BackgroundRippleEffect } from "./ui/background-ripple-effect";

// // export function Hero({ logoUrl = "https://res.cloudinary.com/dhckg4kuj/image/upload/v1761068640/zen-x2_du7jiy.svg" }) {
//   export function Hero({ logoUrl = "" }) {
//   return (
//     <div className="relative min-h-screen bg-[#F1F3F5] overflow-hidden">
//       <BackgroundRippleEffect />
      
//       <main className="relative z-10">
//         {/* Logo at Top */}
//         <div className="w-full px-7 pt-8 pb-4 animate-slideDown">
//           <div className="max-w-[132rem] mx-auto">
//             <img 
//               src={logoUrl} 
//               alt="Logo" 
//               className="h-30 w-auto max-lg:h-16 max-md:h-14"
//             />
//           </div>
//         </div>

//         {/* Hero Section */}
//         <section className="w-full px-7">
//           <div className="max-w-[132rem] mx-auto grid grid-cols-2 h-[calc(100vh-12rem)] 
//                           max-lg:grid-cols-1 max-lg:h-fit max-lg:py-20 max-lg:gap-y-16">
            
//             {/* Hero Text */}
//             <div className="flex flex-col justify-center animate-slideInLeft">
//               <h1 className="text-[6.4rem] text-black font-normal leading-[120%]
//                            max-[450px]:text-[5.5rem] max-[450px]:leading-[7.5rem]">
//                 Providing affordable <br className="max-md:hidden" />cloud services
//               </h1>
//               <p className="text-[1.6rem] text-black/60 mt-12 mb-16 
//                           max-lg:mr-[40%] max-md:mr-[25%] max-[450px]:mr-0">
//                 Discover secure, affordable, and efficient cloud solutions. Simplify storage, 
//                 enhance productivity, and focus on your growth.
//               </p>
//             </div>

//             {/* Hero Image */}
//             <img 
//               src="img/bg-image.png" 
//               alt="Cloud Services" 
//               className="w-full my-auto animate-slideInRight
//                        max-lg:px-[10%] max-[450px]:px-0"
//             />
//           </div>
//         </section>
//       </main>

//       <style dangerouslySetInnerHTML={{__html: `
//         @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@100;200;300;400;500;600;700;800;900&display=swap');
        
//         * {
//           font-family: 'Poppins', sans-serif;
//         }

//         html {
//           font-size: 62.5%;
//         }

//         @media (max-width: 991px) {
//           html {
//             font-size: 60%;
//           }
//         }

//         @media (max-width: 450px) {
//           html {
//             font-size: 55%;
//           }
//         }

//         @keyframes slideDown {
//           from {
//             opacity: 0;
//             transform: translateY(-100%);
//           }
//           to {
//             opacity: 1;
//             transform: translateY(0);
//           }
//         }

//         @keyframes slideInLeft {
//           from {
//             opacity: 0;
//             transform: translateX(-4rem);
//           }
//           to {
//             opacity: 1;
//             transform: translateX(0);
//           }
//         }

//         @keyframes slideInRight {
//           from {
//             opacity: 0;
//             transform: translateX(4rem);
//           }
//           to {
//             opacity: 1;
//             transform: translateX(0);
//           }
//         }

//         .animate-slideDown {
//           animation: slideDown 0.6s ease;
//         }

//         .animate-slideInLeft {
//           animation: slideInLeft 0.6s ease;
//         }

//         .animate-slideInRight {
//           animation: slideInRight 0.6s ease;
//         }
//       `}} />
//     </div>
//   );
// }


import { BackgroundRippleEffect } from "./ui/background-ripple-effect";

export function Hero({ logoUrl = "" }) {
  return (
<div className="relative h-[70vh] min-h-[900px] bg-[#F1F3F5] overflow-hidden">
      <BackgroundRippleEffect />
      
      <main className="relative z-10">
        {/* Logo at Top */}
        {logoUrl && (
          <div className="w-full px-7 pt-8 pb-4 animate-slideDown">
            <div className="max-w-[132rem] mx-auto">
              <img 
                src={logoUrl} 
                alt="Logo" 
                className="h-20 w-auto max-lg:h-16 max-md:h-14"
              />
            </div>
          </div>
        )}

        {/* Hero Section */}
        <section className="w-full px-7">
          <div className="max-w-[132rem] mx-auto grid grid-cols-2 h-[calc(100vh-12rem)] 
                          max-lg:grid-cols-1 max-lg:h-fit max-lg:py-20 max-lg:gap-y-16">
            
            {/* Hero Text */}
            <div className="flex flex-col justify-center animate-slideInLeft">
              <h1 className="text-[6.4rem] text-black font-normal leading-[120%]
                           max-[450px]:text-[5.5rem] max-[450px]:leading-[7.5rem]">
                Providing affordable <br className="max-md:hidden" />cloud services
              </h1>
              <p className="text-[1.6rem] text-black/60 mt-12 mb-16 
                          max-lg:mr-[40%] max-md:mr-[25%] max-[450px]:mr-0">
                Discover secure, affordable, and efficient cloud solutions. Simplify storage, 
                enhance productivity, and focus on your growth.
              </p>
            </div>

            {/* Hero Image */}
            <img 
              src="https://res.cloudinary.com/dhckg4kuj/image/upload/v1761069854/bg-image_jruika.png" 
              alt="Cloud Services" 
              className="w-full my-auto animate-slideInRight
                       max-lg:px-[10%] max-[450px]:px-0"
            />
          </div>
        </section>
      </main>

      <style dangerouslySetInnerHTML={{__html: `
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@100;200;300;400;500;600;700;800;900&display=swap');
        
        * {
          font-family: 'Poppins', sans-serif;
        }

        html {
          font-size: 62.5%;
        }

        @media (max-width: 991px) {
          html {
            font-size: 60%;
          }
        }

        @media (max-width: 450px) {
          html {
            font-size: 55%;
          }
        }

        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-100%);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slideInLeft {
          from {
            opacity: 0;
            transform: translateX(-4rem);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(4rem);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        .animate-slideDown {
          animation: slideDown 0.6s ease;
        }

        .animate-slideInLeft {
          animation: slideInLeft 0.6s ease;
        }

        .animate-slideInRight {
          animation: slideInRight 0.6s ease;
        }
      `}} />
    </div>
  );
}