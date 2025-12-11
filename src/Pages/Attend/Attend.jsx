import React, { useState } from 'react';
import { Nav, NavItem,  NavLink, TabContent, TabPane, Container, Row, Col, } from 'reactstrap';
import classnames from 'classnames';
import './attend.css';

export default function Attend() {
  const [activeTab, setActiveTab] = useState('1');

  const toggle = (tab) => {
    if (activeTab !== tab) setActiveTab(tab);
  };

  return (
    <React.Fragment>
      <section className="attend_section">
        <Container>
          <Row>
            <Col lg={12}>
              <div className="tabs_wrapper">
                <Nav tabs className='border-0'>
                  <NavItem>
                    <NavLink
                      className={classnames({ active: activeTab === '1' })}
                      onClick={() => toggle('1')}
                    >
                      Who Attends
                    </NavLink>
                  </NavItem>
                  <NavItem>
                    <NavLink
                      className={classnames({ active: activeTab === '2' })}
                      onClick={() => toggle('2')}
                    >
                     Why Attend
                    </NavLink>
                  </NavItem>
                </Nav>

                <TabContent activeTab={activeTab} className="p-4 px-0 border-0">
                  <TabPane tabId="1">
                    <h4>JOB TITLES</h4>
                    <div className='content'>
                    <p>The reason for the prestigious nature of The Asian Banker awards is the independence, rigor, impartiality and transparency of the evaluation process. The award programmes are run by a team or research managers who conduct extensive desk and field research, including many hours of interviews with short listed candidates. Each programme is predicated by a clear methodology and transparent score cards which are published and shared with the Industry.</p>
                    <p>The reason for the prestigious nature of The Asian Banker awards is the independence, rigor, impartiality and transparency of the evaluation process. The award programmes are run by a team or research managers who conduct extensive desk and field research, including many hours of interviews with short listed candidates. Each programme is predicated by a clear methodology and transparent score cards which are published and shared with the Industry.</p>
                    </div>
                  </TabPane>
                  <TabPane tabId="2">
                    <h4>WHY ATTEND</h4>
                    <div className='content'>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Commodi ut blanditiis quas quae, beatae ipsam nobis, fuga voluptatum laborum voluptates accusantium provident, iure debitis nisi optio ducimus maiores unde obcaecati!</p>
                    <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. In totam aspernatur accusamus, obcaecati eveniet exercitationem repellendus recusandae, deserunt voluptate illo, voluptates iure veritatis! Esse quas eaque ex repellat earum id.</p>
                  </div>
                  </TabPane>
                </TabContent>
              </div>
            </Col>
          </Row>
        </Container>
      </section>
    </React.Fragment>
  );
}
