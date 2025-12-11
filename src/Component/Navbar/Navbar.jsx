import React, { useState, useEffect } from "react";
import { Turn as Hamburger } from 'hamburger-react'
import { Tooltip } from "reactstrap";
import { Link } from "react-router-dom";
import { FaFacebookF } from "react-icons/fa";
import { LazyLoadImage } from 'react-lazy-load-image-component';
import Logo from '../../assets/leadership-achievement-awards-generic.png'
import { FaHouse , FaXTwitter , FaLinkedinIn ,FaInstagram , FaYoutube , FaRss , FaRedditAlien   } from "react-icons/fa6";
import { FaCalendarAlt } from "react-icons/fa";
// import CountdownTimer from "../CounterTimer/CountdownTimer";

export default function Navbar() {
const [isNavbarOpen, setIsNavbarOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const toggleNavbar = () => {
    setIsNavbarOpen(!isNavbarOpen);
  };
  const toggleDropdown = (menuId) => {
    setOpenDropdown(openDropdown === menuId ? null : menuId);
  };
  const [isOpen, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
    };

    window.addEventListener('scroll', handleScroll);

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

    const [tooltipOpen, setTooltipOpen] = useState({
        facebook: false,
        twitter: false,
        linkedin: false,
        instagram: false,
        youtube: false,
        rss: false,
        reddit: false,
      });
      const toggle = (key) => {
        setTooltipOpen((prev) => ({ ...prev, [key]: !prev[key] }));
      };
    const today = new Date();
    const formattedDate = today.toLocaleDateString("en-GB", {
        weekday: "long",
        day: "2-digit",
        month: "long",
        year: "numeric",
      });
  return (
    <React.Fragment>
        <header>
          <div className="top-header">
        <div className="container">
		<div className="d-sm-flex justify-content-sm-between align-items-sm-center">			
			<Link className="navbar-brand text-decoration-none pb-2 d-block" to="">
				
                <LazyLoadImage  className="navbar-brand-item light-mode-item  h-auto w-100" src={Logo} />	
                <div className='current_date  text-dark mt-2'> <FaCalendarAlt /> {formattedDate}</div>		
			</Link>			
			<div className='follow_us d-lg-block d-md-block d-none'>
                <div className='follow_us_title'>Follow us on</div>
                <a  href="https://www.facebook.com/TheAsianBanker" target="_blank" id="facebook">
        <FaFacebookF />
      </a>
      <Tooltip placement="bottom" isOpen={tooltipOpen.facebook} target="facebook" toggle={() => toggle("facebook")}>
        Facebook
      </Tooltip>

      <a href="https://twitter.com/theasianbanker" target="_blank" id="twitter">
        <FaXTwitter />
      </a>
      <Tooltip placement="bottom" isOpen={tooltipOpen.twitter} target="twitter" toggle={() => toggle("twitter")}>
        Twitter
      </Tooltip>

      <a href="https://www.linkedin.com/company/the-asian-banker" target="_blank" id="linkedin">
        <FaLinkedinIn />
      </a>
      <Tooltip placement="bottom" isOpen={tooltipOpen.linkedin} target="linkedin" toggle={() => toggle("linkedin")}>
        LinkedIn
      </Tooltip>

      <a href="https://instagram.com/theasianbankerofficial/" target="_blank" id="instagram">
        <FaInstagram />
      </a>
      <Tooltip placement="bottom" isOpen={tooltipOpen.instagram} target="instagram" toggle={() => toggle("instagram")}>
        Instagram
      </Tooltip>

      <a href="https://www.youtube.com/user/theasianbanker?sub_confirmation=1" target="_blank" id="youtube">
        <FaYoutube />
      </a>
      <Tooltip placement="bottom" isOpen={tooltipOpen.youtube} target="youtube" toggle={() => toggle("youtube")}>
        YouTube
      </Tooltip>

      <a href="http://www.theasianbanker.com/rss/rss-feed-news.xml" target="_blank" id="rss">
        <FaRss />
      </a>
      <Tooltip placement="bottom" isOpen={tooltipOpen.rss} target="rss" toggle={() => toggle("rss")}>
        RSS Feed
      </Tooltip>

      <a href="https://www.reddit.com/user/tabofficial" target="_blank" id="reddit">
        <FaRedditAlien />
      </a>
      <Tooltip placement="bottom" isOpen={tooltipOpen.reddit} target="reddit" toggle={() => toggle("reddit")}>
        Reddit
      </Tooltip>

			</div>
		</div>
	</div> 
  </div>
  <div className={`navbar-sticky header-static ${scrolled ? 'navbar-sticky-on' : ''}`}>
	<nav className="navbar navbar-dark nav-custome navbar-expand-lg">
		<div className="container container-auto-mobile">
			<div className="w-100 bg-dark mobile-bg d-flex align-items-center justify-content-between">		
                     <div className='d-lg-none d-block'>
                         <Link className="nav-link ms-4 text-white" to="/"><FaHouse /></Link>	
                     </div>
				<button
              className={`navbar-toggler ms-auto me-3 ${isNavbarOpen ? 'collapsed' : ''}`}
              type="button"
              onClick={toggleNavbar}
              aria-controls="navbarCollapse"
              aria-expanded={isNavbarOpen}
              aria-label="Toggle navigation"
            >
              <Hamburger size={25}   toggled={isOpen} toggle={setOpen} />
              {/* <span className="navbar-toggler-icon me-4"></span> */}
				</button>
        
                <div className={`collapse navbar-collapse ${isNavbarOpen ? 'show' : ''}`} id="navbarCollapse">
				        	<ul className="navbar-nav navbar-nav-scroll navbar-lh-sm">
                    {/* <li className="nav-item nav-active-bg d-block d-lg-none"> <a className="nav-link" href="/"><FaHouse /></a></li>					 */}
                    <li className="nav-item nav-active-bg dropdown">
                  <a className="nav-link dropdown-toggle"  href="#" id="browseMenu" onClick={() => toggleDropdown('home')} aria-haspopup="true" aria-expanded={openDropdown === 'home'}>
                  <FaHouse />
                  </a>
                   <ul className={`dropdown-menu ${openDropdown === 'home' ? 'show' : ''}`} aria-labelledby="home">
							       <li><Link className="dropdown-item" to="/">The Asian Banker Awards Programme </Link></li>	
                     <li><a className="dropdown-item" href="https://awards.asianbankerforums.com/" target="_blank">Asian Banker Forums</a></li>
                     <li><a className="dropdown-item" href="https://www.asianbankerawards.com/" target="_blank">Asian Banker Awards</a></li>
                     <li><a className="dropdown-item" href="https://www.theasianbanker.com/" target="_blank">The Asian Banker</a></li>
                     <li><a className="dropdown-item" href="https://tab.global/" target="_blank">TAB Global</a></li>						
							</ul>
						</li>

            <li className="nav-item"><Link to='/' className="nav-link">Award</Link></li>
            <li className="nav-item"><Link to='/' className="nav-link"> William “Bill” Seidman Award </Link></li>
            <li className="nav-item"><Link to='/' className="nav-link">The Awards Criteria </Link></li>
            <li className="nav-item"><Link to='/' className="nav-link">Winner </Link></li>
            <li className="nav-item dropdown">
                  <a className="nav-link dropdown-toggle"  href="#" id="browseMenu" onClick={() => toggleDropdown('media')} aria-haspopup="true" aria-expanded={openDropdown === 'media'}>
                    Media
                  </a>
                            <ul className={`dropdown-menu ${openDropdown === 'media' ? 'show' : ''}`} aria-labelledby="media">
							  
                       <li><a className="dropdown-item" href="https://www.facebook.com/media/set/?set=a.714324064037069&type=3" target="_blank">Photo Gallery 2023</a></li>
                       <li><a className="dropdown-item" href="https://www.facebook.com/media/set/?set=a.10160166616759804&type=3" target="_blank">Photo Gallery 2022</a></li>
                       <li><a className="dropdown-item" href="https://www.facebook.com/media/set/?set=a.10159594244819804&type=3" target="_blank">Photo Gallery 2021</a></li>
                       <li><a className="dropdown-item" href="https://www.facebook.com/TheAsianBanker/photos/?tab=album&amp;album_id=10157252471144804" target="_blank">Photo Gallery 2019</a></li>
                       <li><a className="dropdown-item" href="https://www.facebook.com/TheAsianBanker/photos/?tab=album&amp;album_id=10156340962649804" target="_blank">Photo Gallery 2018</a></li> 
                       <li><a className="dropdown-item" href="https://www.facebook.com/TheAsianBanker/photos/?tab=album&amp;album_id=10155307136939804" target="_blank">Photo Gallery 2017</a></li> 
                       <li><a className="dropdown-item" href="https://www.facebook.com/TheAsianBanker/photos/?tab=album&amp;album_id=10154152240309804" target="_blank">Photo Gallery 2016</a></li> 
                       <li><a className="dropdown-item" href="https://www.facebook.com/TheAsianBanker/photos/?tab=album&amp;album_id=10153248811659804" target="_blank">Photo Gallery 2015</a></li> 
                       <li><a className="dropdown-item" href="https://www.facebook.com/TheAsianBanker/photos/?tab=album&amp;album_id=10152479561574804" target="_blank">Photo Gallery 2014</a></li> 
                       <li><a className="dropdown-item" href="https://www.facebook.com/TheAsianBanker/photos/?tab=album&amp;album_id=10151648013354804" target="_blank">Photo Gallery 2013</a></li>  
                        <li><Link className="dropdown-item" to="/"> Photo Gallery 2011</Link></li>
                        <li><Link className="dropdown-item" to="/"> Photo Gallery 2010</Link></li>
                        <li><Link className="dropdown-item" to="/"> Photo Gallery 2009</Link></li>
                        <li><Link className="dropdown-item" to="/"> Photo Gallery 2008</Link></li>
                        <li><Link className="dropdown-item" to="/"> Photo Gallery 2007</Link></li>						
							</ul>
						</li>
            <li className="nav-item"><Link to="/" className="nav-link">Advisory Council</Link></li>
            <li className="nav-item"><Link to="/" className="nav-link">Contact Us</Link></li>
            

						
           
					</ul>
				</div>
				
			</div>
		</div>
	</nav>
</div>
      {/* <div className="countdown-timer">
      <CountdownTimer targetDate="2025-05-21T12:00:00" />
    </div> */}
        </header>
    </React.Fragment>
  )
}
