import React, { useState, useMemo } from 'react'
import Select from 'react-select'
import countryList from 'react-select-country-list'
import {Container , Row, Col,  Button, Form, FormGroup, Label, Input, FormText } from 'reactstrap';
import { UserRound , Briefcase , Building2 , Mail, Handshake , Linkedin , Twitter , Youtube , GlobeLock }  from 'lucide-react';
import PhoneInput from 'react-phone-input-2'

import 'react-phone-input-2/lib/bootstrap.css'
import './modal.css'
export default function Modal() {
    const [phone, setPhone] = useState("");
    const [value, setValue] = useState('')
    const options = useMemo(() => countryList().getData(), [])
  
    const changeHandler = value => {
      setValue(value)
    }
  return (
    <React.Fragment>
        <div className="modal fade" id="joinusnow" tabIndex="-1" aria-labelledby="joinusnow" aria-hidden="true">
  <div className="modal-dialog modal-dialog-centered modal-xl">
    <div className="modal-content rounded-0" style={{backgroundColor: "#fff1e5"}}>      
      <div className="modal-body border-0">
      
            <Row className='mb-3'>
                <Col xs={6} sm={12} lg={6} md={6}>
                 <h4 className='text-capitalize'>Join Us Now</h4>                
                </Col>
                <Col xs={6} sm={12} lg={6} md={6}>
                <div className='d-flex justify-content-end'>
                    <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                </div>
                </Col>               
            </Row>
            <Form className='row joinus_form'>
                  <Col xs={12} sm={12} lg={3} md={4}>
                    <FormGroup className='mb-3 position-relative'>                      
                        <Input type="text" name="" id="" placeholder="" required/>
                        <Label for="fullname" className='text-capitalize label_text'>Full Name</Label>
                        <span className='position-relative'>
                          <UserRound size={20}/>
                        </span>
                    </FormGroup>
                </Col>
                <Col xs={12} sm={12} lg={3} md={4}>
                    <FormGroup className='mb-3 position-relative'>                      
                        <Input type="text" name="" id="" placeholder="" required/>
                        <Label for="Email" className='text-capitalize label_text'>Email</Label>
                        <span className='position-relative'>
                        <Mail size={20}/>
                        </span>
                    </FormGroup>
                </Col>
               
                <Col xs={12} sm={12} lg={3} md={4}>
                    <FormGroup className='mb-3 position-relative'>                      
                    <Select options={options} value={value} onChange={changeHandler} placeholder="Select Country..."  />                      
                   </FormGroup>
                </Col>

                <Col xs={12} sm={12} lg={3} md={4}>
                    <FormGroup className='mb-3 position-relative'>                      
                        {/* <Input type="text" name="fullname" id="fullname" placeholder="" required/> */}
                        <PhoneInput className="w-100" country={"eg"} enableSearch={true} value={phone} onChange={(phone) => setPhone(phone)} />                        
                    </FormGroup>
                </Col>
                <Col xs={12} sm={12} lg={3} md={4}>
                    <FormGroup className='mb-3 position-relative'>                      
                        <Input type="text" name="" id="" placeholder="" required/>
                        <Label for="Company Name" className='text-capitalize label_text'>Company Name</Label>
                        <span className='position-relative'>
                        <Building2 size={20}/>
                        </span>
                    </FormGroup>
                </Col>
                <Col xs={12} sm={12} lg={3} md={4}>
                    <FormGroup className='mb-3 position-relative'>                      
                        <Input type="text" name="" id="" placeholder="" required/>
                        <Label for="Job Title" className='text-capitalize label_text'>Job Title</Label>
                        <span className='position-relative'>
                        <Briefcase size={20} />
                        </span>
                    </FormGroup>
                </Col>
                
                 
                  <Col xs={12} sm={12} lg={3} md={4}>
                    <FormGroup className='mb-3 position-relative'>                      
                        <Input type="text" name="presentation_title" id="presentation_title " placeholder="" required/>
                        <Label for="Presentation Title " className='text-capitalize label_text'>Presentation Title </Label>
                        <span className='position-relative'>
                          <Handshake size={20}/>
                        </span>
                    </FormGroup>
                </Col>
                  <Col xs={12} sm={12} lg={3} md={4}>
                    <FormGroup className='mb-3 position-relative'>                      
                        <Input type="file" name="presentation_title" id="presentation_title " placeholder="" required/>
                      </FormGroup>
                </Col>
                  <Col xs={12} sm={12} lg={3} md={4}>
                    <FormGroup className='mb-3 position-relative'>                      
                        <Input type="text" name="Linkedin" id="Linkedin " placeholder="" required/>
                        <Label for="Linkedin " className='text-capitalize label_text'>Linkedin </Label>
                        <span className='position-relative'>
                        <Linkedin size={20}/>
                        </span>
                      </FormGroup>
                </Col>
                  <Col xs={12} sm={12} lg={3} md={4}>
                    <FormGroup className='mb-3 position-relative'>                      
                        <Input type="text" name="Twitter" id="Twitter " placeholder="" required/>
                        <Label for="Twitter " className='text-capitalize label_text'>Twitter  </Label>
                        <span className='position-relative'>
                            <Twitter size={20}/>
                        </span>
                      </FormGroup>
                </Col>
                  <Col xs={12} sm={12} lg={3} md={4}>
                    <FormGroup className='mb-3 position-relative'>                      
                        <Input type="text" name="Twitter" id="Twitter " placeholder="" required/>
                        <Label for="Twitter " className='text-capitalize label_text'>Twitter  </Label>
                        <span className='position-relative'>
                        <Youtube size={20}/>
                        </span>
                      </FormGroup>
                </Col>
                  <Col xs={12} sm={12} lg={3} md={4}>
                    <FormGroup className='mb-3 position-relative'>                      
                        <Input type="text" name="personalwebsite" id="personalwebsite " placeholder="" required/>
                        <Label for="personalwebsite " className='text-capitalize label_text'>Personal Website  </Label>
                        <span className='position-relative'>
                        <GlobeLock  size={20}/>
                        </span>
                      </FormGroup>
                </Col>
               
                <Container>
                <Row>
                <Col xs={12} sm={12} lg={12} md={12}>
                  <div className='proposing'>
                      <h6>Select the format most appropriate for the idea you are proposing *</h6>
                  </div>                  
                 </Col>
                <Col xs={12} sm={12} lg={1} md={4}>
                     <FormGroup className='mb-3' check inline>   
                        <Input type="checkbox" />
                        <Label check className='text-dark'> 1:1 </Label>
                      </FormGroup>
                      </Col>
                <Col xs={12} sm={12} lg={3} md={4}>
                     <FormGroup className='mb-3' check inline>   
                        <Input type="checkbox" />
                        <Label check className='text-dark'> Panel Discussion </Label>
                      </FormGroup>
                      </Col>
                <Col xs={12} sm={12} lg={2} md={4}>
                     <FormGroup className='mb-3' check inline>   
                        <Input type="checkbox" />
                        <Label check className='text-dark'> Presentation</Label>
                      </FormGroup>
                      </Col>
                      <Col xs={12} sm={12} lg={12} md={12}>
                  <div className='proposing'>
                      <h6>Which Summit track most applies to your submission? *</h6>
                  </div>                  
                 </Col>
                 <Col xs={12} sm={12} lg={4} md={4}>
                     <FormGroup className='mb-3' check inline>   
                        <Input type="checkbox" />
                        <Label check className='text-dark'> Transaction Finance Re-invented Conference</Label>
                      </FormGroup>
                      </Col>
                 <Col xs={12} sm={12} lg={4} md={4}>
                     <FormGroup className='mb-3' check inline>   
                        <Input type="checkbox" />
                        <Label check className='text-dark'> Financial Technology Innovation Conference</Label>
                      </FormGroup>
                      </Col>
                       <Col xs={12} sm={12} lg={4} md={4}>
                     <FormGroup className='mb-3' check inline>   
                        <Input type="checkbox" />
                        <Label check className='text-dark'> Heads of Risk Dialogue</Label>
                      </FormGroup>
                      </Col>
                  </Row>
                </Container>
                <Col xs={12} sm={12} lg={12} md={12}>
                    <FormGroup className='mb-3 position-relative'>                      
                        <Input type="textarea" name="personalwebsite" id="personalwebsite " placeholder="Briefly share the idea which you would like to present at the event (280 characters or less) " required/>
                  </FormGroup>
                </Col>
                <Col xs={12} sm={12} lg={12} md={12}>
                    <button className='btn btn-sumbit'>Submit</button>
                </Col>
            </Form>

      </div>     
    </div>
  </div>
</div>
    </React.Fragment>
  )
}
