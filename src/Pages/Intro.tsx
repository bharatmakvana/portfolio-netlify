import { Row, Col} from 'react-bootstrap';
import { LazyLoadImage } from 'react-lazy-load-image-component';
import {assets} from '../assets/assets';
import SocialMedia from '../Components/SocialMedia';
const Intro = () => {
  return (
    <>
      <Row className='align-items-md-center'>
        <Col md={8}>
          <h2>Get to Know Me</h2>
          <p>Hi there! Senior Frontend Developer & AI-Driven Developer | WCAG 2.2 Accessibility Specialist | 10+ Years Building Scalable & Inclusive Websites.</p>
          <p>I'm a passionate web development professional with over 10 years of hands-on experience. I stay current with the latest technologies and trends to build smart, high-performance solutions.<br></p>
          <p><strong>My Core Areas of Expertise:</strong></p>
            <ul>
              <li><strong>Frontend Development:</strong> Modern HTML5, SCSS/Tailwind/Bootstrap, TypeScrip, JavaScript, and responsive UI.</li>
              <li><strong>Accessibility:</strong> WCAG 2.1/2.2 audits, screen-reader optimisation, and ARIA implementation.</li>
              <li><strong>Performance Optimisation:</strong> Improving site speed, Core Web Vitals, loading performance, and asset optimisation.</li>
              <li><strong>TYPO3 Integration:</strong> Fluid, TypoScript, Sitepackage creation, and version upgrades.</li>
            </ul>
            <p>I use Generative AI, AI agents, and automation to make software delivery faster and more reliable, from requirement analysis and implementation planning through development, testing, debugging, and release.</p>
            <p>I work daily with tools such as Cursor and AI-powered agents to streamline repetitive tasks, improve code quality, and accelerate end-to-end delivery.
</p>
            <p>I have worked in the IT industry since March 2016, and as a Project Lead I guide teams to deliver high-quality solutions on schedule.
</p>
            <p>I specialize in converting designs from Figma, Adobe XD, Sketch, and Adobe Photoshop (PSD) into fully responsive, pixel-perfect HTML.</p>
          <p>My goal is to deliver work that not only meets deadlines but also adds real value to every project I take on.</p>
          <p>I'm a quick learner and always eager to take on new challenges.</p>
        </Col>
        <Col md={4} className='text-center text-md-end'>
          <LazyLoadImage src={assets.developerFace} alt="developer pic" className="img-fluid rounded-circle" style={{ maxHeight: "300px" }} />
        </Col>
      </Row>
      <Row>
        <Col md={12}>
          <div className="home-about-social">
            <h3>FIND ME ON</h3>
            <p>Feel free to <span className="primary-color">connect</span> with me</p>
            <div className="home-social-links">
              <SocialMedia/>
            </div>
          </div>
        </Col>
      </Row>
    </>
  );
};

export default Intro;
