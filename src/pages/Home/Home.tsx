import React from 'react';
import Page1 from './Page1';
import Page2 from './Page2';
import Page3 from './Page3';

const HomePage = () => {
  return (
    <div className="flex flex-col items-center justify-center bg-gray-100 px-16">
      {/* Content Set 1: Sports */}
      <Page1 
        content={{
          mainImage: {
            src: "https://uploads-sportbusiness.imgix.net/uploads/2025/08/GettyImages-2227779322.jpg?auto=compress,format&crop=faces,entropy,edges&fit=crop&w=620&h=352",
            alt: "Main sports feature"
          },
          mainCta: {
            to: "/signup"
          },
          rightSections: [
            {
              image: {
                src: "https://uploads-sportbusiness.imgix.net/uploads/sites/2/2025/08/SBM_WTA.jpg?auto=compress,format&crop=faces,entropy,edges&fit=crop&w=252&h=238",
                alt: "Media feature"
              },
              date: "7 August 2025",
              cta: {
                to: "/feature1"
              }
            },
            {
              image: {
                src: "https://uploads-sportbusiness.imgix.net/uploads/sites/3/2025/08/GettyImages-2188489512.jpg?auto=compress,format&crop=faces,entropy,edges&fit=crop&w=252&h=238",
                alt: "Sponsorship feature"
              },
              date: "7 August 2025",
              cta: {
                to: "/feature2"
              }
            }
          ]
        }}
        contentKey="content_set_1"
        reverseLayout={false}
      />


{/* Content Set 1: Sports */}
      <Page2
        content={{
          sections: [
            {
              image: {
                src: "https://uploads-sportbusiness.imgix.net/uploads/2025/08/GettyImages-2152508272.jpg?auto=compress,format&crop=faces,entropy,edges&fit=crop&w=160&h=150",
                alt: "Sports streaming"
              },
              cta: {
                to: "/streaming"
              }
            },
            {
              image: {
                src: "https://uploads-sportbusiness.imgix.net/uploads/2025/08/GettyImages-2228826282.jpg?auto=compress,format&crop=faces,entropy,edges&fit=crop&w=160&h=150",
                alt: "Sports analytics"
              },
              cta: {
                to: "/analytics"
              }
            },
            {
              image: {
                src: "https://uploads-sportbusiness.imgix.net/uploads/2025/08/GettyImages-2171071732.jpg?auto=compress,format&crop=faces,entropy,edges&fit=crop&w=160&h=150",
                alt: "Fan engagement"
              },
              cta: {
                to: "/fan-engagement"
              }
            }
          ]
        }}
        contentKey="content_set_1"
      />

    <Page3 
        content={{
          mainTitle: "Latest Media Features",
          leftSections: [
            {
              image: { src: "https://uploads-sportbusiness.imgix.net/uploads/sites/2/2025/07/GettyImages-2170869917.jpg?auto=compress,format&crop=faces,entropy,edges&fit=crop&w=252&h=238", alt: "Tennis background" },
              cta: { to: "/tennis-india" }
            },
            {
              image: { src: "https://uploads-sportbusiness.imgix.net/uploads/sites/2/2025/08/GettyImages-2185650479.jpg?auto=compress,format&crop=faces,entropy,edges&fit=crop&w=252&h=238", alt: "Football background" },
              cta: { to: "/football-mexico" }
            }
          ],
          centerSection: {
            image: { src: "https://uploads-sportbusiness.imgix.net/uploads/sites/2/2025/08/SBM_WTA.jpg?auto=compress,format&crop=faces,entropy,edges&fit=crop&w=528&h=502", alt: "WTA background" },
            cta: { to: "/wta-focus" }
          },
          rightSections: [
            {
              image: { src: "https://uploads-sportbusiness.imgix.net/uploads/sites/2/2025/07/Euroleague-photo.jpg?auto=compress,format&crop=faces,entropy,edges&fit=crop&w=252&h=238", alt: "Basketball background" },
              cta: { to: "/basketball-spain" }
            },
            {
              image: { src: "https://uploads-sportbusiness.imgix.net/uploads/sites/2/2025/07/GettyImages-2210110662.jpg?auto=compress,format&crop=faces,entropy,edges&fit=crop&w=252&h=238", alt: "LaLiga background" },
              cta: { to: "/football-india" }
            }
          ]
        }}
        contentKey="content_set_1"
        bgColor="#FFB900"
    />
    
    <Page3 
        content={{
          mainTitle: "Latest Sponsorship Features",
          leftSections: [
            {
              image: { src: "https://uploads-sportbusiness.imgix.net/uploads/sites/3/2025/08/Bombay-Sapphire-E1-_5A_0782.jpg?auto=compress,format&crop=faces,entropy,edges&fit=crop&w=252&h=238", alt: "Tennis background" },
              cta: { to: "/tennis-india" }
            },
            {
              image: { src: "https://uploads-sportbusiness.imgix.net/uploads/sites/3/2025/08/GettyImages-2224887223.jpg?auto=compress,format&crop=faces,entropy,edges&fit=crop&w=252&h=238", alt: "Football background" },
              cta: { to: "/football-mexico" }
            }
          ],
          centerSection: {
            image: { src: "https://uploads-sportbusiness.imgix.net/uploads/sites/3/2025/08/GettyImages-2188489512.jpg?auto=compress,format&crop=faces,entropy,edges&fit=crop&w=528&h=502", alt: "WTA background" },
            cta: { to: "/wta-focus" }
          },
          rightSections: [
            {
              image: { src: "https://uploads-sportbusiness.imgix.net/uploads/sites/3/2025/07/Robert-Huth-Leicester-City-Masters.jpg?auto=compress,format&crop=faces,entropy,edges&fit=crop&w=252&h=238", alt: "Basketball background" },
              cta: { to: "/basketball-spain" }
            },
            {
              image: { src: "https://uploads-sportbusiness.imgix.net/uploads/sites/3/2025/07/TCL-Chinese-Theatre-Hollywood-2.jpg?auto=compress,format&crop=faces,entropy,edges&fit=crop&w=252&h=238", alt: "LaLiga background" },
              cta: { to: "/football-india" }
            }
          ]
        }}
        contentKey="content_set_1"
        bgColor="#E83D64"
    />
    
    <Page2
        content={{
          sections: [
            {
              image: {
                src: "https://uploads-sportbusiness.imgix.net/uploads/2025/08/5cadb5d3-2bfb-430c-b99d-7bab7270e0d1.jpg?auto=compress,format&crop=faces,entropy,edges&fit=crop&w=160&h=150",
                alt: "Sports streaming"
              },
              cta: {
                to: "/streaming"
              }
            },
            {
              image: {
                src: "https://uploads-sportbusiness.imgix.net/uploads/2025/08/GettyImages-2228826282.jpg?auto=compress,format&crop=faces,entropy,edges&fit=crop&w=160&h=150",
                alt: "Sports analytics"
              },
              cta: {
                to: "/analytics"
              }
            },
            {
              image: {
                src: "https://uploads-sportbusiness.imgix.net/uploads/2025/08/GettyImages-2171071732.jpg?auto=compress,format&crop=faces,entropy,edges&fit=crop&w=160&h=150",
                alt: "Fan engagement"
              },
              cta: {
                to: "/fan-engagement"
              }
            }
          ]
        }}
        contentKey="content_set_1"
      />


  <Page1 
        content={{
          mainImage: {
            src: "https://uploads-sportbusiness.imgix.net/uploads/sites/3/2025/06/8c69e971-4b8f-47c6-b572-fc76aa1248b0.jpg?auto=compress,format&crop=faces,entropy,edges&fit=crop&w=712&h=427",
            alt: "Main sports feature"
          },
          mainCta: {
            to: "/signup"
          },
          rightSections: [
            {
              image: {
                src: "https://uploads-sportbusiness.imgix.net/uploads/sites/3/2025/06/GettyImages-1418139384.jpg?auto=compress,format&crop=faces,entropy,edges&fit=crop&w=160&h=150",
                alt: "Media feature"
              },
              date: "7 August 2025",
              cta: {
                to: "/feature1"
              }
            },
            {
              image: {
                src: "https://uploads-sportbusiness.imgix.net/uploads/2025/05/GettyImages-2213258273.jpg?auto=compress,format&crop=faces,entropy,edges&fit=crop&w=160&h=150",
                alt: "Sponsorship feature"
              },
              date: "7 August 2025",
              cta: {
                to: "/feature2"
              }
            }
          ]
        }}
        contentKey="content_set_2"
        reverseLayout={false}
      />


    
  <Page1 
        content={{
          mainImage: {
            src: "https://uploads-sportbusiness.imgix.net/uploads/2025/05/GettyImages-1795292370.jpg?auto=compress,format&crop=faces,entropy,edges&fit=crop&w=712&h=427",
            alt: "Main sports feature"
          },
          mainCta: {
            to: "/signup"
          },
          rightSections: [
            {
              image: {
                src: "https://uploads-sportbusiness.imgix.net/uploads/2025/05/GettyImages-2162030509.jpg?auto=compress,format&crop=faces,entropy,edges&fit=crop&w=160&h=150",
                alt: "Media feature"
              },
              date: "7 August 2025",
              cta: {
                to: "/feature1"
              }
            },
            {
              image: {
                src: "https://uploads-sportbusiness.imgix.net/uploads/2025/04/GettyImages-2212262980.jpg?auto=compress,format&crop=faces,entropy,edges&fit=crop&w=160&h=150",
                alt: "Sponsorship feature"
              },
              date: "7 August 2025",
              cta: {
                to: "/feature2"
              }
            }
          ]
        }}
        contentKey="content_set_3"
        reverseLayout={false}
      />  


  <Page1 
        content={{
          mainImage: {
            src: "https://uploads-sportbusiness.imgix.net/uploads/2025/05/GettyImages-2193060378.jpg?auto=compress,format&crop=faces,entropy,edges&fit=crop&w=712&h=427",
            alt: "Main sports feature"
          },
          mainCta: {
            to: "/signup"
          },
          rightSections: [
            {
              image: {
                src: "https://uploads-sportbusiness.imgix.net/uploads/2025/05/GettyImages-2212663053.jpg?auto=compress,format&crop=faces,entropy,edges&fit=crop&w=160&h=150",
                alt: "Media feature"
              },
              date: "7 August 2025",
              cta: {
                to: "/feature1"
              }
            },
            {
              image: {
                src: "https://uploads-sportbusiness.imgix.net/uploads/2025/05/Buffalo-Bills-GettyImages-1935870465-2.jpg?auto=compress,format&crop=faces,entropy,edges&fit=crop&w=160&h=150",
                alt: "Sponsorship feature"
              },
              date: "7 August 2025",
              cta: {
                to: "/feature2"
              }
            }
          ]
        }}
        contentKey="content_set_4"
        reverseLayout={false}
      />  


    </div>
  );
};

export default HomePage;