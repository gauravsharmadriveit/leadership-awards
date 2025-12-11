import React from 'react'
import { Container, Row, Col , List , ListInlineItem } from "reactstrap";
import Marquee from "react-fast-marquee";
import { FaFacebookF , FaLinkedinIn  } from "react-icons/fa";
import { FaXTwitter , FaInstagram , FaYoutube   } from "react-icons/fa6";
import './footer.css'
export default function Footer() {
  const links = [
    { label: 'About Us', url: 'https://www.theasianbanker.com/tab-about-us' },
    { label: 'Contact Us', url: '/contact' },
    { label: 'Feedback', url: '/feedback' },
    { label: 'Our Programmes', url: '/programmes' },
    { label: 'Our Faculty', url: '/faculty' },
    { label: 'Inhouse Programmes', url: '/inhouse-programmes' },
    { label: 'Privacy Policy', url: '/privacy-policy' },
    { label: 'Copyrights Requests', url: '/copyright' },
    { label: 'Legal Notice', url: '/legal' },
  ];

  return (
    <React.Fragment>
        <footer className='footer_bg'>
          <Container>
            <Row className='text-center justify-content-center align-items-center'>
               <Col xs={12} sm={12} md={12} xl={12}>
                  <div className='social_media'>
                  <List type="inline">
                        <ListInlineItem>
                          <a href="https://www.facebook.com/TheAsianBanker" target="_blank" rel="noopener noreferrer">
                            <FaFacebookF />
                          </a>
                        </ListInlineItem>
                        <ListInlineItem>
                          <a href="https://x.com/theasianbanker" target="_blank" rel="noopener noreferrer">
                          <FaXTwitter />
                          </a>
                        </ListInlineItem>
                        <ListInlineItem>
                          <a href="https://www.linkedin.com/company/the-asian-banker" target="_blank" rel="noopener noreferrer">
                            <FaLinkedinIn />
                          </a>
                        </ListInlineItem>
                        <ListInlineItem>
                          <a href="https://www.instagram.com/theasianbankerofficial/" target="_blank" rel="noopener noreferrer">
                            <FaInstagram  />
                          </a>
                        </ListInlineItem>
                        <ListInlineItem>
                          <a href="https://www.youtube.com/user/theasianbanker" target="_blank" rel="noopener noreferrer">
                            <FaYoutube  />
                          </a>
                        </ListInlineItem>
                     </List>
                  </div>
               </Col>
               <Col xs={12} sm={12} md={12} xl={12} className='footer_link'>
                  {links.map((link, index) => (
                      <React.Fragment key={index}>
                        <a href={link.url} className="" target="_blank" rel="noopener noreferrer">
                          {link.label}
                        </a>
                        {index < links.length - 1 && <span className="text-white">|</span>}
                      </React.Fragment>
                    ))}

               </Col>
               <Col xs={12} sm={12} md={12} xl={12}>
               <Marquee className='text-white mt-3 mb-3' style={{ fontSize: '13px' }}>
               The Asian Banker website does not provide financial advice, recommend or sell any financial product/service. Views and opinions expressed on this website belong strictly to individual authors/contributors and do not represent The Asian Banker. 
              </Marquee>
            </Col>
            </Row>
          </Container>
          <div className='footer_copy text-center py-3 text-white'>
            © {new Date().getFullYear()} The Asian Banker. All rights reserved.
          </div>
        </footer>
    </React.Fragment>
  )
}
