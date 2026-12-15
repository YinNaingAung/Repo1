import web from "../../assets/image/web.jpg";
import analytics from "../../assets/image/analytics.png";   
import observation from "../../assets/image/observation.png";  
import research from "../../assets/image/research.png";
import search from "../../assets/image/search.png"; 

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

import { faAngleRight } from '@fortawesome/free-solid-svg-icons'
import { NavLink } from "react-router";
 
import {Helmet} from "react-helmet";
import ScrollReveal from "scrollreveal";
import { useEffect } from "react";
function Home(){

    let cardData = [
        {
            id:0,
            title: "Card title",
            text: "Some quick example text to build on the card title and make up the bulk of the card’s content.",
            img: web,
        },
         {
            id:1,
            title: "Card title",
            text: "Some quick example text to build on the card title and make up the bulk of the card’s content.",
            img: web,
        },
        {
            id:2,
            title: "Card title",
            text: "Some quick example text to build on the card title and make up the bulk of the card’s content.",
            img: web,
        },
        {
            id:3,
            title: "Card title",
            text: "Some quick example text to build on the card title and make up the bulk of the card’s content.",
            img: web,
        },

    ];

    let service = [
        { 
            id:1,
            title: "Service title",
            text: "Some quick example text to build on the service title and make up the bulk of the service’s content.",
            img: analytics,
        },
        { 
            id:2,
            title: "Service title",
            text: "Some quick example text to build on the service title and make up the bulk of the service’s content.",
            img: observation,
        },
        { 
            id:3,
            title: "Service title",
            text: "Some quick example text to build on the service title and make up the bulk of the service’s content.",
            img: research,
        },
        { 
            id:4,
            title: "Service title",
            text: "Some quick example text to build on the service title and make up the bulk of the service’s content.",
            img: search,
        }
    ]

    useEffect(() => {
         ScrollReveal().reveal('.reveal', 
    { delay: 500,
        distance: '50px',
        origin: 'bottom',
        duration: 1000,
        interval: 300,
        origin:'bottom',
        reset: false
     }
)}, []);
   ;
    return (
        <div className="">
            
        {/* 
        note
        row and column workflow

            container
                row
                    col-10
                        container
                                row
                                    col-12 => 12 for full 
        
        */}
        <Helmet>
            
<title>RepoHub</title>
<meta name="title" content="RepoHub" />
<meta name="description" content="
RepoHub practise with react/bootstrap
" />


<meta property="og:type" content="website" />
<meta property="og:url" content="https://metatags.io/" />
<meta property="og:title" content="RepoHub" />
<meta property="og:description" content="
RepoHub practise with react/bootstrap
" />
<meta property="og:image" content="https://metatags.io/images/meta-tags.png" />

<meta property="twitter:card" content="summary_large_image" />
<meta property="twitter:url" content="https://metatags.io/" />
<meta property="twitter:title" content="RepoHub" />
<meta property="twitter:description" content="
RepoHub practise with react/bootstrap
" />
<meta property="twitter:image" content="https://metatags.io/images/meta-tags.png" />

        </Helmet>

            {/* hero section  */}
            <section className="container ">
                    <div className="row justify-content-center">
                        <div className="col-10">
                            <div className="row">
                                <div className="col-12 mt-5 ">
                                    <h1 className='reveal '>Digital Agency</h1>
                                    <h5 className='mb-3 reveal'>We developer complex interface systems for web mobile and andriod</h5>
                                    <img src={web} className="tagline w-100 rounded-3 mt-3 reveal" alt="Web Development" />
                                </div>
                            </div>
                        </div>
                    </div>
            </section>
            
            {/* work section  */}
            <div className=" bg-dark-subtle">
                 <section className="container mt-5">
                     <div className="row justify-content-center">
                        <div className="col-10">
                            <div className="row">
                                <div className="col-12 mt-5 ">
                                    <h1 className=' text-center mb-4 reveal'>Our Work</h1>
                                    <div className="row row-cols-1 row-cols-md-2 gap-3">
                                        {cardData.map(item => {
                                            return(
                                                <div key={item.id} className='row reveal'>
                                                    <div  className="card p-0" >
                                                            <img src={web} className="card-img-top" alt="..."/>
                                                            <div className="card-body">
                                                                <h5 className="card-title">{item.title}</h5>
                                                                <p className="card-text">{item.text}</p>

                                                            </div>
                                                    </div>
                                                </div>

                                                     
                                            )
                                        })}
                                       
                                
                                   
                                        
                                    </div>
                                         
                                </div>
                            </div>
                        </div>
                    </div>
                 </section>
            </div>
           
            {/* Service section  */}
            <div className="bg-dark-subtle">
                    <section className="container">
                    <div className="row justify-content-center">
                        <div className="col-10">
                            <div className="row">
                                <div className="col-12 mt-5 ">
                                        
                                        <div className="row row-cols-md-2">
                                            <div className="row reveal">
                                                <h2>Our Services</h2>
                                            </div>
                                            <div className="row reveal">
                                                <p>Provide a valid, navigable address as the href value. If you cannot provide a valid href, but still need the element to resemble a link</p>
                                            </div>
                                            
                                            
                                        </div>

                                        {/* service card */}
                                        <div className="row row-cols-2 row-cols-lg-4 ">
                                            {service.map(item =>{
                                                return(
                                                    <div key={item.id} className="col g-3 reveal">
                                                        <div className="card w-100 p-5  ">
                                                            <img src={item.img} className="card-img-top  " alt="..."/>
                                                           
                                                        </div>
                                                    </div>
                                                )
                                            })}
                                        </div>

                                        <div className=" text-end mt-3 pb-5 px-5">
                                            <h6>Explore more <FontAwesomeIcon icon={faAngleRight} /> </h6>
                                        </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    </section>
            </div>
            

            {/* Story section  */}
             <section className="container ">
                    <div className="row justify-content-center">
                        <div className="col-10">
                            <div className="row">
                                <div className="col-12 mt-5 ">
                                    <div className='p-5 reveal  '>
                                            <h6 className=' text-center mb-2'>Next</h6>
                                            <h3 className=' text-center mb-2'>Our Story</h3>
                                            <h6 className=' text-center mb-2'>Story</h6>
                                    </div>
                                   
                                </div>
                            </div>
                        </div>
                    </div>
            </section>
       
         
{/* Footer */}
<footer className="border-top border-2 border-dark-subtle py-4 py-lg-5 mt-5">
  <div className="container">
    <div className="row align-items-center gy-3 text-center text-md-start">
      
      {/* Left Column: Primary Links (All 5 links stay together on mobile & md) */}
      <div className="col-12 col-md-9 col-lg-5">
        <div className="d-flex flex-wrap justify-content-center justify-content-md-start gap-3 gap-md-4">
          <NavLink to="/" className="text-decoration-none text-dark">
            Home
          </NavLink>
          <NavLink to="/about" className="text-decoration-none text-dark">
            About
          </NavLink>
          <NavLink to="/story" className="text-decoration-none text-dark">
            Story
          </NavLink>
          <NavLink to="/careers" className="text-decoration-none text-dark d-lg-none">
            Careers
          </NavLink>
          <NavLink to="/contact" className="text-decoration-none text-dark text-nowrap d-lg-none">
            Contact us
          </NavLink>
        </div>
      </div>

      {/* Center / Right Column: Brand Name */}
      <div className="col-12 col-md-3 col-lg-2 text-center text-md-end text-lg-center order-first order-md-0">
        <h4 className="mb-0 fw-bold">RepoHub</h4>
      </div>

      {/* Right Column: Secondary Links (Desktop lg and above only) */}
      <div className="col-lg-5 d-none d-lg-block">
        <div className="d-flex justify-content-end gap-4">
          <NavLink to="/careers" className="text-decoration-none text-dark">
            Careers
          </NavLink>
          <NavLink to="/contact" className="text-decoration-none text-dark text-nowrap">
            Contact us
          </NavLink>
        </div>
      </div>

    </div>
  </div>
</footer>
        </div>
    )   
}
export default Home